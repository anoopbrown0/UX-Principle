import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Globe,
  ImagePlus,
  RotateCcw,
  Search,
  Upload,
  X,
  XCircle,
} from 'lucide-react';
import { FOUNDATIONAL_PILLARS } from '../data/foundationalData';
import { UX_LAWS } from '../data/lawsData';
import { AI_CATEGORIES, AI_TOPICS } from '../data/humanAiData';
import type {
  AuditedPrinciple,
  AuditStatus,
  UxScanResult,
} from '../types/uxScan';
import {
  prepareScreenshotForScan,
  type PreparedImagePayload,
} from '../utils/imageUpload';

type ScanPhase = 'idle' | 'scanning' | 'done' | 'error';
type ScanSourceMode = 'image' | 'url';
type ResultFilter = 'all' | AuditStatus;

function detectWebsiteUrl(raw: string): string | null {
  const cleaned = raw
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    .trim()
    .replace(/^[<("']+|[>)"'.,;]+$/g, '');
  if (!cleaned) return null;

  // Extract URL even if pasted inside a short mobile share snippet
  let candidate = cleaned;
  if (/\s/.test(cleaned)) {
    const embedded = cleaned.match(/https?:\/\/[^\s<>"')]+/i);
    if (!embedded) return null;
    candidate = embedded[0].replace(/[.,;)>]+$/, '');
  }

  const hasScheme = /^https?:\/\//i.test(candidate);
  if (!hasScheme) {
    if (!/^[a-z0-9-]+(\.[a-z0-9-]+)*\.(?:[a-z]{2,}|xn--[a-z0-9-]+)(:\d{2,5})?(\/\S*)?$/i.test(candidate)) {
      return null;
    }
  }

  try {
    const parsed = new URL(hasScheme ? candidate : `https://${candidate}`);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return null;
    const host = parsed.hostname.toLowerCase();
    if (!host || !host.includes('.') || host === 'localhost') return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

async function postJsonWithRetry<T extends { error?: string }>(
  url: string,
  body: Record<string, unknown>,
  signal: AbortSignal,
  retries = 1
): Promise<{ ok: boolean; status: number; data: T | null }> {
  let lastError: unknown = null;
  for (let attempt = 0; attempt <= retries; attempt += 1) {
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
        signal,
      });
      const data = (await response.json().catch(() => null)) as T | null;
      const isTransient = response.status === 502 || response.status === 503 || response.status === 504;
      if (!response.ok && isTransient && attempt < retries) {
        await new Promise((resolve) => setTimeout(resolve, 700));
        continue;
      }
      return { ok: response.ok, status: response.status, data };
    } catch (err) {
      if ((err as Error)?.name === 'AbortError') throw err;
      lastError = err;
      if (attempt < retries) {
        await new Promise((resolve) => setTimeout(resolve, 700));
        continue;
      }
    }
  }
  throw lastError instanceof Error
    ? lastError
    : new Error('Network error while scanning. Please try again.');
}

function getSafeExternalUrl(raw?: string): string | null {
  if (!raw) return null;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

function getDisplayHost(raw?: string): string {
  if (!raw) return '';
  try {
    return new URL(raw).hostname.replace(/^www\./i, '');
  } catch {
    return raw;
  }
}

interface SearchSuggestion {
  id: string;
  kind: 'pillar' | 'law' | 'ai';
  title: string;
  subtitle: string;
  categoryLabel: string;
}

interface UXScannerHomeProps {
  onOpenLaw: (lawId: string) => void;
  onOpenPillar: (pillarId: string) => void;
  onOpenAiTopic: (topicId: string) => void;
  onExplorePrinciples: (initialQuery?: string) => void;
  onPhaseChange?: (phase: ScanPhase) => void;
  resetSignal?: number;
}

const STATUS_META: Record<
  AuditStatus,
  {
    label: string;
    textClass: string;
    barClass: string;
    icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
  }
> = {
  followed: {
    label: 'Followed',
    textClass: 'text-[#0E7C61] dark:text-[#34D399]',
    barClass: 'bg-[#0E7C61] dark:bg-[#34D399]',
    icon: CheckCircle2,
  },
  partial: {
    label: 'Partial',
    textClass: 'text-[#B45309] dark:text-[#FBBF24]',
    barClass: 'bg-[#D97706] dark:bg-[#F59E0B]',
    icon: AlertCircle,
  },
  missed: {
    label: 'Missed',
    textClass: 'text-[#BE123C] dark:text-[#FB7185]',
    barClass: 'bg-[#E11D48] dark:bg-[#F43F5E]',
    icon: XCircle,
  },
};

export function UXScannerHome({
  onOpenLaw,
  onOpenPillar,
  onOpenAiTopic,
  onExplorePrinciples,
  onPhaseChange,
  resetSignal = 0,
}: UXScannerHomeProps) {
  const [query, setQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [phase, setPhase] = useState<ScanPhase>('idle');
  const [scanMode, setScanMode] = useState<ScanSourceMode>('image');
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string>('');
  const [lastPayload, setLastPayload] = useState<PreparedImagePayload | null>(
    null
  );
  const [lastScannedUrl, setLastScannedUrl] = useState<string | null>(null);
  const [scanResult, setScanResult] = useState<UxScanResult | null>(null);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [resultFilter, setResultFilter] = useState<ResultFilter>('all');
  const [isDragActive, setIsDragActive] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const searchWrapperRef = useRef<HTMLDivElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const dragDepthRef = useRef(0);

  useEffect(() => {
    onPhaseChange?.(phase);
  }, [phase, onPhaseChange]);

  // Reset back to clean idle Google-style home when user clicks brand wordmark
  useEffect(() => {
    if (resetSignal === 0) return;
    abortRef.current?.abort();
    abortRef.current = null;
    setPhase('idle');
    setScanMode('image');
    setQuery('');
    setSearchFocused(false);
    setPreviewUrl(null);
    setFileName('');
    setLastPayload(null);
    setLastScannedUrl(null);
    setScanResult(null);
    setErrorMessage('');
    setResultFilter('all');
    setLightboxOpen(false);
  }, [resetSignal]);

  // Cleanup any in-flight scan on unmount
  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  // Build searchable catalog once across all 76 principles
  const allSearchItems = useMemo<SearchSuggestion[]>(() => {
    const pillars: SearchSuggestion[] = FOUNDATIONAL_PILLARS.map((p) => ({
      id: p.id,
      kind: 'pillar',
      title: p.name,
      subtitle: p.oneLiner,
      categoryLabel: 'Foundational Pillar',
    }));
    const laws: SearchSuggestion[] = UX_LAWS.map((l) => ({
      id: l.id,
      kind: 'law',
      title: l.name,
      subtitle: l.oneLiner,
      categoryLabel: 'UX Law',
    }));
    const ai: SearchSuggestion[] = AI_TOPICS.map((t) => {
      const cat = AI_CATEGORIES.find((c) => c.id === t.categoryId);
      return {
        id: t.id,
        kind: 'ai',
        title: t.name,
        subtitle: t.oneLiner,
        categoryLabel: cat?.shortLabel ?? 'Human–AI Guide',
      };
    });
    return [...pillars, ...laws, ...ai];
  }, []);

  const suggestions = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return [];
    return allSearchItems
      .filter(
        (item) =>
          item.title.toLowerCase().includes(trimmed) ||
          item.subtitle.toLowerCase().includes(trimmed) ||
          item.categoryLabel.toLowerCase().includes(trimmed)
      )
      .slice(0, 6);
  }, [allSearchItems, query]);

  // Close search suggestions on outside click
  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        searchWrapperRef.current &&
        !searchWrapperRef.current.contains(event.target as Node)
      ) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  // Close image lightbox on Escape
  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxOpen]);

  const runScanRequest = async (payload: PreparedImagePayload) => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setSearchFocused(false);
    setScanMode('image');
    setPreviewUrl(payload.previewDataUrl);
    setFileName(payload.fileName);
    setLastPayload(payload);
    setLastScannedUrl(null);
    setErrorMessage('');
    setScanResult(null);
    setResultFilter('all');
    setPhase('scanning');

    try {
      const { ok, data } = await postJsonWithRetry<UxScanResult & { error?: string }>(
        '/api/scan-ux',
        {
          imageBase64: payload.imageBase64,
          mimeType: payload.mimeType,
          context: detectWebsiteUrl(query) ? undefined : query.trim() || undefined,
        },
        controller.signal,
        1
      );

      if (!ok || !data) {
        throw new Error(
          data?.error || 'Could not complete the UX scan. Please try again.'
        );
      }

      if (data.error) {
        throw new Error(data.error);
      }

      setScanResult(data);
      setPhase('done');
    } catch (err) {
      if ((err as Error)?.name === 'AbortError') {
        return;
      }
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Unable to scan this screenshot right now. Please try again.'
      );
      setPhase('error');
    } finally {
      if (abortRef.current === controller) {
        abortRef.current = null;
      }
    }
  };

  const runUrlScanRequest = async (rawUrl: string) => {
    const normalized = detectWebsiteUrl(rawUrl);
    if (!normalized) {
      setErrorMessage(
        'Please enter a valid public website URL (for example, stripe.com or https://linear.app).'
      );
      setScanMode('url');
      setLastPayload(null);
      setLastScannedUrl(null);
      setScanResult(null);
      setPhase('error');
      return;
    }

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setSearchFocused(false);
    setScanMode('url');
    setPreviewUrl(null);
    setFileName('');
    setLastPayload(null);
    setLastScannedUrl(normalized);
    setErrorMessage('');
    setScanResult(null);
    setResultFilter('all');
    setPhase('scanning');

    try {
      // Step 1: Try capturing the webpage's live home screen screenshot first (non-fatal fallback)
      interface CaptureUrlResponse {
        captured?: boolean;
        scannedUrl?: string;
        pageTitle?: string;
        mimeType?: string;
        imageBase64?: string;
        screenshotDataUrl?: string;
        error?: string;
      }
      let captureData: CaptureUrlResponse | null = null;

      try {
        const captureRes = await fetch('/api/capture-url', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ url: normalized }),
          signal: controller.signal,
        });
        if (captureRes.ok) {
          captureData = (await captureRes.json().catch(() => null)) as CaptureUrlResponse | null;
        }
      } catch (capErr) {
        if ((capErr as Error)?.name === 'AbortError') throw capErr;
        captureData = null;
      }

      if (
        captureData &&
        captureData.captured &&
        captureData.imageBase64 &&
        captureData.mimeType &&
        captureData.screenshotDataUrl
      ) {
        const effectiveUrl = captureData.scannedUrl || normalized;
        setLastScannedUrl(effectiveUrl);
        setPreviewUrl(captureData.screenshotDataUrl);

        // Step 2: Analyze the real captured home screen screenshot for UI/UX principles
        const { ok: auditOk, data: auditData } = await postJsonWithRetry<
          UxScanResult & { error?: string }
        >(
          '/api/scan-ux',
          {
            imageBase64: captureData.imageBase64,
            mimeType: captureData.mimeType,
            context: `Live website home screen screenshot from ${effectiveUrl}${captureData.pageTitle ? ` (title: ${captureData.pageTitle})` : ''}. Audit this webpage UI against all 18 UX principles.`,
          },
          controller.signal,
          1
        );

        if (auditOk && auditData && !auditData.error) {
          setScanResult({
            ...auditData,
            sourceType: 'url',
            scannedUrl: effectiveUrl,
            screenshotDataUrl: captureData.screenshotDataUrl,
          });
          setPhase('done');
          return;
        }
      }

      // Fallback when headless screenshot capture or image audit is unavailable/blocked
      const { ok, data } = await postJsonWithRetry<UxScanResult & { error?: string }>(
        '/api/scan-url',
        { url: normalized },
        controller.signal,
        1
      );

      if (!ok || !data) {
        throw new Error(
          data?.error || 'Could not scan this website URL. Please try again.'
        );
      }

      if (data.error) {
        throw new Error(data.error);
      }

      setScanResult({
        ...data,
        ...(captureData?.screenshotDataUrl && !data.screenshotDataUrl
          ? { screenshotDataUrl: captureData.screenshotDataUrl }
          : {}),
      });
      setPhase('done');
    } catch (err) {
      if ((err as Error)?.name === 'AbortError') {
        return;
      }
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Unable to scan this website URL right now. Please try again or upload a screenshot.'
      );
      setPhase('error');
    } finally {
      if (abortRef.current === controller) {
        abortRef.current = null;
      }
    }
  };

  const handleFileSelected = async (file: File | null | undefined) => {
    if (!file) return;
    try {
      const prepared = await prepareScreenshotForScan(file);
      await runScanRequest(prepared);
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Could not read that file. Please choose a valid image.'
      );
      setPreviewUrl(null);
      setLastPayload(null);
      setScanResult(null);
      setPhase('error');
    }
  };

  // Support global Ctrl+V / Cmd+V screenshot or website link paste while on the scanner view
  useEffect(() => {
    const handlePaste = (event: ClipboardEvent) => {
      const items = event.clipboardData?.items;
      if (items) {
        for (const item of Array.from(items)) {
          if (item.type.startsWith('image/')) {
            const pastedFile = item.getAsFile();
            if (pastedFile) {
              event.preventDefault();
              void handleFileSelected(pastedFile);
              return;
            }
          }
        }
      }

      const pastedText = event.clipboardData?.getData('text')?.trim() ?? '';
      if (!pastedText || phase === 'scanning') return;
      const pastedUrl = detectWebsiteUrl(pastedText);
      if (pastedUrl) {
        event.preventDefault();
        setQuery(pastedText);
        void runUrlScanRequest(pastedUrl);
      }
    };
    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  });

  // Full-window drag-and-drop for screenshots
  useEffect(() => {
    const hasFiles = (e: DragEvent) =>
      Array.from(e.dataTransfer?.types ?? []).includes('Files');

    const handleDragEnter = (e: DragEvent) => {
      if (!hasFiles(e)) return;
      e.preventDefault();
      dragDepthRef.current += 1;
      setIsDragActive(true);
    };
    const handleDragOver = (e: DragEvent) => {
      if (!hasFiles(e)) return;
      e.preventDefault();
    };
    const handleDragLeave = (e: DragEvent) => {
      if (!hasFiles(e)) return;
      e.preventDefault();
      dragDepthRef.current = Math.max(0, dragDepthRef.current - 1);
      if (dragDepthRef.current === 0) {
        setIsDragActive(false);
      }
    };
    const handleDrop = (e: DragEvent) => {
      if (!hasFiles(e)) return;
      e.preventDefault();
      dragDepthRef.current = 0;
      setIsDragActive(false);
      const droppedFile = e.dataTransfer?.files?.[0];
      if (droppedFile) {
        void handleFileSelected(droppedFile);
      }
    };

    window.addEventListener('dragenter', handleDragEnter);
    window.addEventListener('dragover', handleDragOver);
    window.addEventListener('dragleave', handleDragLeave);
    window.addEventListener('drop', handleDrop);
    return () => {
      window.removeEventListener('dragenter', handleDragEnter);
      window.removeEventListener('dragover', handleDragOver);
      window.removeEventListener('dragleave', handleDragLeave);
      window.removeEventListener('drop', handleDrop);
    };
  });

  const handleOpenSuggestion = (item: SearchSuggestion) => {
    setSearchFocused(false);
    if (item.kind === 'pillar') onOpenPillar(item.id);
    else if (item.kind === 'law') onOpenLaw(item.id);
    else onOpenAiTopic(item.id);
  };

  const handleOpenAuditedPrinciple = (principle: AuditedPrinciple) => {
    if (principle.kind === 'pillar') onOpenPillar(principle.id);
    else onOpenLaw(principle.id);
  };

  const detectedUrl = useMemo(() => detectWebsiteUrl(query), [query]);

  const handleSearchSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      openFilePicker();
      return;
    }
    if (detectedUrl) {
      void runUrlScanRequest(detectedUrl);
      return;
    }
    if (suggestions.length === 1) {
      handleOpenSuggestion(suggestions[0]);
      return;
    }
    setSearchFocused(false);
    onExplorePrinciples(trimmed);
  };

  const handleResetScan = () => {
    abortRef.current?.abort();
    abortRef.current = null;
    setPhase('idle');
    setScanMode('image');
    setPreviewUrl(null);
    setFileName('');
    setLastPayload(null);
    setLastScannedUrl(null);
    setScanResult(null);
    setErrorMessage('');
    setResultFilter('all');
  };

  const openFilePicker = () => {
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
      fileInputRef.current.click();
    }
  };

  const filteredPrinciples = useMemo(() => {
    if (!scanResult) return [];
    if (resultFilter === 'all') return scanResult.principles;
    return scanResult.principles.filter((p) => p.status === resultFilter);
  }, [scanResult, resultFilter]);

  const showSuggestionsDropdown =
    searchFocused &&
    !detectedUrl &&
    query.trim().length > 0 &&
    suggestions.length > 0;

  const safeScannedHref = getSafeExternalUrl(
    scanResult?.scannedUrl ?? lastScannedUrl ?? undefined
  );
  const displayScannedHost = getDisplayHost(
    scanResult?.scannedUrl ?? lastScannedUrl ?? undefined
  );
  const activeLightboxSrc =
    scanResult?.sourceType === 'url'
      ? (scanResult.screenshotDataUrl ?? null)
      : previewUrl;

  return (
    <div className="relative w-full">
      {/* Hidden shared file input for image uploads */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={(e) => void handleFileSelected(e.target.files?.[0])}
        className="sr-only"
        aria-label="Upload an image to analyze UX and design principles"
      />

      {/* Full-viewport subtle drop overlay when dragging a screenshot */}
      <AnimatePresence>
        {isDragActive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14 }}
            className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center bg-[#F4F7FF]/85 dark:bg-[#0D1326]/88 backdrop-blur-sm p-6"
          >
            <div className="flex max-w-md flex-col items-center rounded-3xl border border-dashed border-[#2554FF] dark:border-[#7A9AFF] bg-white/95 dark:bg-[#151C2E]/95 px-10 py-12 text-center shadow-lg">
              <Upload
                className="h-8 w-8 text-[#2554FF] dark:text-[#7A9AFF]"
                aria-hidden="true"
              />
              <p className="mt-4 font-display text-xl font-bold text-[#0D0E11] dark:text-white">
                Drop your screenshot to scan
              </p>
              <p className="mt-1.5 text-sm text-zinc-500 dark:text-zinc-400">
                PNG, JPEG, WebP, or GIF
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* IDLE STATE — Clean, centered Google-style homepage */}
      {phase === 'idle' && (
        <div className="mx-auto flex min-h-[calc(100svh-12rem)] w-full max-w-[760px] flex-col items-center justify-center px-1 pb-12 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[clamp(2.05rem,4.6vw,3.45rem)] font-bold leading-[1.08] tracking-[-0.035em] text-[#0D0E11] dark:text-white text-balance"
          >
            Find out how many UX principles your page follows
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 max-w-lg text-[15px] sm:text-base leading-relaxed text-zinc-500 dark:text-slate-400 text-balance"
          >
            Enter a website URL or upload a screenshot to see how many UX principles it follows.
          </motion.p>

          {/* Prominent Google-style Centered Search Bar with URL Scan & Image Upload */}
          <motion.div
            ref={searchWrapperRef}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, delay: 0.09, ease: [0.16, 1, 0.3, 1] }}
            className="relative mt-9 w-full max-w-[650px]"
          >
            <form
              onSubmit={handleSearchSubmit}
              className={`flex h-14 sm:h-[60px] w-full items-center gap-2 rounded-full border bg-white dark:bg-[#171C29] pl-5 pr-2.5 shadow-[0_6px_28px_-14px_rgba(13,14,17,0.18)] dark:shadow-[0_12px_36px_-14px_rgba(0,0,0,0.65)] transition-all duration-150 ${
                searchFocused
                  ? 'border-[#2554FF]/55 dark:border-[#7A9AFF]/60 ring-4 ring-[#2554FF]/10 dark:ring-[#7A9AFF]/14'
                  : 'border-zinc-200/95 dark:border-white/14 hover:border-zinc-300 dark:hover:border-white/24'
              }`}
            >
              {detectedUrl ? (
                <Globe
                  className="h-[18px] w-[18px] shrink-0 text-[#2554FF] dark:text-[#86A4FF]"
                  aria-hidden="true"
                />
              ) : (
                <Search
                  className="h-[18px] w-[18px] shrink-0 text-zinc-400 dark:text-slate-400"
                  aria-hidden="true"
                />
              )}

              <input
                type="text"
                inputMode="url"
                autoComplete="off"
                spellCheck={false}
                value={query}
                onFocus={() => setSearchFocused(true)}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSearchFocused(true);
                }}
                placeholder="Paste a website URL or search UX principles..."
                aria-label="Enter a website URL to scan or search UX principles"
                className="h-full min-w-0 flex-1 bg-transparent text-[15px] sm:text-base text-[#0D0E11] dark:text-white placeholder:text-zinc-400 dark:placeholder:text-slate-500 focus:outline-none"
              />

              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear input"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-zinc-400 hover:bg-zinc-100 hover:text-[#0D0E11] dark:hover:bg-white/10 dark:hover:text-white transition-colors"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}

              {detectedUrl && (
                <button
                  type="submit"
                  className="inline-flex h-9 sm:h-10 shrink-0 items-center gap-1.5 rounded-full bg-[#2554FF] dark:bg-[#5B82FF] px-3.5 sm:px-4 text-xs sm:text-sm font-semibold text-white hover:bg-[#1D46DD] dark:hover:bg-[#4E75F5] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2554FF] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#171C29]"
                >
                  <span>Scan</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}

              <span
                aria-hidden="true"
                className="mx-0.5 h-6 w-px shrink-0 bg-zinc-200 dark:bg-white/12"
              />

              <button
                type="button"
                onClick={openFilePicker}
                aria-label="Upload screenshot to scan"
                title="Upload screenshot to scan"
                className="inline-flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full text-[#2554FF] dark:text-[#86A4FF] hover:bg-[#2554FF]/10 dark:hover:bg-[#7A9AFF]/15 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2554FF]"
              >
                <ImagePlus className="h-5 w-5" aria-hidden="true" />
              </button>
            </form>

            {/* Instant Search Suggestions Dropdown */}
            <AnimatePresence>
              {showSuggestionsDropdown && (
                <motion.div
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.14 }}
                  className="absolute top-[calc(100%+8px)] left-0 right-0 z-30 overflow-hidden rounded-2xl border border-zinc-200/90 dark:border-white/12 bg-white/98 dark:bg-[#161C2A]/98 shadow-[0_18px_42px_-16px_rgba(13,14,17,0.22)] dark:shadow-[0_22px_50px_-14px_rgba(0,0,0,0.72)] backdrop-blur-md text-left"
                >
                  <ul role="listbox" aria-label="Matching UX principles">
                    {suggestions.map((item) => (
                      <li key={`${item.kind}-${item.id}`} role="option">
                        <button
                          type="button"
                          onClick={() => handleOpenSuggestion(item)}
                          className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left hover:bg-zinc-50 dark:hover:bg-white/[0.06] transition-colors border-b last:border-b-0 border-zinc-100 dark:border-white/[0.06]"
                        >
                          <div className="min-w-0">
                            <div className="text-sm font-semibold text-[#0D0E11] dark:text-white truncate">
                              {item.title}
                            </div>
                            <div className="mt-0.5 text-xs text-zinc-500 dark:text-slate-400 truncate">
                              {item.subtitle}
                            </div>
                          </div>
                          <span className="shrink-0 text-xs font-medium text-zinc-400 dark:text-slate-500 whitespace-nowrap">
                            {item.categoryLabel}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                  <div className="border-t border-zinc-100 dark:border-white/[0.08] bg-zinc-50/70 dark:bg-white/[0.02] px-4 py-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        setSearchFocused(false);
                        onExplorePrinciples(query.trim());
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2554FF] dark:text-[#86A4FF] hover:underline"
                    >
                      <span>View all matches for “{query.trim()}”</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Quiet Google-style twin actions beneath the search bar */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 flex flex-wrap items-center justify-center gap-3"
          >
            <button
              type="button"
              onClick={openFilePicker}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#0D0E11] dark:bg-white px-5 text-sm font-semibold text-white dark:text-[#0D0E11] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2554FF] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0E121B]"
            >
              <ImagePlus className="h-4 w-4" aria-hidden="true" />
              <span>Scan screenshot</span>
            </button>

            <button
              type="button"
              onClick={() => onExplorePrinciples()}
              className="inline-flex h-10 items-center justify-center rounded-lg border border-zinc-200/90 dark:border-white/14 bg-white/85 dark:bg-[#171C29]/90 px-5 text-sm font-semibold text-zinc-700 dark:text-slate-200 hover:border-zinc-300 dark:hover:border-white/25 hover:text-[#0D0E11] dark:hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2554FF]"
            >
              Browse 76 principles
            </button>
          </motion.div>
        </div>
      )}

      {/* SCANNING STATE — Crisp preview for either screenshot or live website URL */}
      {phase === 'scanning' && (
        <div className="mx-auto flex min-h-[calc(100svh-12rem)] max-w-3xl flex-col items-center justify-center py-8 text-center">
          {scanMode === 'url' && !previewUrl ? (
            <div className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-zinc-200/90 dark:border-white/14 bg-white dark:bg-[#151B2B] px-6 py-8 shadow-[0_18px_48px_-20px_rgba(13,14,17,0.2)]">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#2554FF]/10 dark:bg-[#7A9AFF]/15 text-[#2554FF] dark:text-[#86A4FF]">
                <Globe className="h-6 w-6" aria-hidden="true" />
              </div>
              <div className="mt-4 font-mono text-sm font-medium text-[#0D0E11] dark:text-white truncate">
                {displayScannedHost || lastScannedUrl}
              </div>
              <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-zinc-200/80 dark:bg-white/10">
                <motion.div
                  aria-hidden="true"
                  initial={{ x: '-100%' }}
                  animate={{ x: '220%' }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="h-full w-1/2 rounded-full bg-[#2554FF] dark:bg-[#7A9AFF]"
                />
              </div>
            </div>
          ) : (
            <div className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-zinc-200/90 dark:border-white/14 bg-white dark:bg-[#151B2B] shadow-[0_18px_48px_-20px_rgba(13,14,17,0.22)]">
              {previewUrl && (
                <img
                  src={previewUrl}
                  alt={
                    scanMode === 'url'
                      ? `Captured home screen of ${displayScannedHost || 'website'}`
                      : 'Uploaded image being analyzed'
                  }
                  className="max-h-[380px] w-full object-cover object-top"
                />
              )}
              <motion.div
                aria-hidden="true"
                initial={{ y: '-100%' }}
                animate={{ y: '420%' }}
                transition={{
                  duration: 2.1,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-transparent via-[#2554FF]/22 to-[#2554FF]/5 border-b-2 border-[#2554FF] dark:border-[#7A9AFF]"
              />
            </div>
          )}

          <h2 className="mt-7 font-display text-2xl font-bold tracking-[-0.025em] text-[#0D0E11] dark:text-white">
            {scanMode === 'url'
              ? previewUrl
                ? `Analyzing home screen of ${displayScannedHost || 'website'}`
                : `Capturing home screen of ${displayScannedHost || 'website'}`
              : 'Analyzing your image for UX & design principles'}
          </h2>
          <p className="mt-2 max-w-md text-sm text-zinc-500 dark:text-slate-400">
            {scanMode === 'url'
              ? previewUrl
                ? 'Screenshot captured — now identifying and explaining the UI/UX principles used on this page.'
                : 'Taking a screenshot of the webpage and explaining the UI/UX principles used on it.'
              : `Looking at layout, composition, hierarchy, contrast, balance, and design principles${fileName ? ` in ${fileName}` : ''}.`}
          </p>

          <button
            type="button"
            onClick={handleResetScan}
            className="mt-6 inline-flex h-10 items-center justify-center rounded-lg border border-zinc-200/90 dark:border-white/14 bg-white/85 dark:bg-[#171C29] px-5 text-sm font-semibold text-zinc-700 dark:text-slate-200 hover:text-[#0D0E11] dark:hover:text-white transition-colors"
          >
            Cancel
          </button>
        </div>
      )}

      {/* ERROR STATE — Plain, actionable recovery */}
      {phase === 'error' && (
        <div className="mx-auto flex min-h-[calc(100svh-12rem)] max-w-xl flex-col items-center justify-center py-8 text-center">
          <div className="w-full rounded-2xl border border-zinc-200/90 dark:border-white/12 bg-white/92 dark:bg-[#171C29]/92 p-8 shadow-[0_14px_38px_-20px_rgba(13,14,17,0.16)]">
            <AlertCircle
              className="mx-auto h-7 w-7 text-[#BE123C] dark:text-[#FB7185]"
              aria-hidden="true"
            />
            <h2 className="mt-4 font-display text-xl font-bold text-[#0D0E11] dark:text-white">
              {scanMode === 'url'
                ? 'Could not scan this website URL'
                : 'Could not scan this screenshot'}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-slate-400">
              {errorMessage}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              {scanMode === 'url' && lastScannedUrl && (
                <button
                  type="button"
                  onClick={() => void runUrlScanRequest(lastScannedUrl)}
                  className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#0D0E11] dark:bg-white px-5 text-sm font-semibold text-white dark:text-[#0D0E11] hover:opacity-90 transition-opacity"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>Try again</span>
                </button>
              )}
              {scanMode === 'image' && lastPayload && (
                <button
                  type="button"
                  onClick={() => void runScanRequest(lastPayload)}
                  className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#0D0E11] dark:bg-white px-5 text-sm font-semibold text-white dark:text-[#0D0E11] hover:opacity-90 transition-opacity"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>Try again</span>
                </button>
              )}
              <button
                type="button"
                onClick={openFilePicker}
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-zinc-200/90 dark:border-white/14 bg-white dark:bg-[#1B2234] px-5 text-sm font-semibold text-zinc-700 dark:text-slate-200 hover:text-[#0D0E11] dark:hover:text-white transition-colors"
              >
                <ImagePlus className="h-4 w-4" aria-hidden="true" />
                <span>
                  {scanMode === 'url'
                    ? 'Upload screenshot instead'
                    : 'Choose another image'}
                </span>
              </button>
              <button
                type="button"
                onClick={handleResetScan}
                className="inline-flex h-10 items-center px-3 text-sm font-medium text-zinc-500 dark:text-slate-400 hover:text-[#0D0E11] dark:hover:text-white transition-colors"
              >
                Back to search
              </button>
            </div>
          </div>
        </div>
      )}

      {/* RESULTS STATE — Clean, editorial UX Principle Score & Breakdown */}
      {phase === 'done' && scanResult && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-5xl pb-16 pt-2"
        >
          {/* Compact Top Action Row */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-zinc-200/80 dark:border-white/10">
            <button
              type="button"
              onClick={handleResetScan}
              className="inline-flex h-10 items-center gap-1.5 text-sm font-semibold text-zinc-600 dark:text-slate-300 hover:text-[#0D0E11] dark:hover:text-white transition-colors whitespace-nowrap"
            >
              <span>← New search</span>
            </button>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={openFilePicker}
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#0D0E11] dark:bg-white px-4 text-xs sm:text-sm font-semibold text-white dark:text-[#0D0E11] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
              >
                <ImagePlus className="h-4 w-4" aria-hidden="true" />
                <span>
                  {scanResult.sourceType === 'url'
                    ? 'Scan screenshot'
                    : 'Scan another'}
                </span>
              </button>
            </div>
          </div>

          {scanResult.analysisMode === 'design-principles' ||
          (scanResult.sourceType === 'image' && !scanResult.isValidInterface) ? (
            <>
              {/* General Image Design Principles Overview */}
              <div className="mt-8 grid gap-8 md:grid-cols-12 items-start">
                <div className="md:col-span-5">
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    aria-label="Inspect uploaded image in larger view"
                    className="group relative block w-full overflow-hidden rounded-2xl border border-zinc-200/90 dark:border-white/12 bg-white dark:bg-[#151B2B] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2554FF]"
                  >
                    {previewUrl && (
                      <img
                        src={previewUrl}
                        alt={`Uploaded ${scanResult.pageType}`}
                        className="max-h-[320px] w-full object-contain bg-zinc-50/70 dark:bg-[#111624] transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    )}
                  </button>
                  <div className="mt-2.5 flex items-center justify-between gap-2 text-xs text-zinc-500 dark:text-slate-400">
                    <span className="truncate">{fileName || 'Uploaded image'}</span>
                    <button
                      type="button"
                      onClick={() => setLightboxOpen(true)}
                      className="shrink-0 font-medium text-[#2554FF] dark:text-[#86A4FF] hover:underline"
                    >
                      View full size
                    </button>
                  </div>
                </div>

                <div className="md:col-span-7 flex flex-col">
                  <div className="text-xs font-medium text-zinc-500 dark:text-slate-400">
                    {scanResult.pageType}
                  </div>
                  <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0D0E11] dark:text-white tabular-nums">
                    {(scanResult.designPrinciples?.length ?? 0)}{' '}
                    {(scanResult.designPrinciples?.length ?? 0) === 1
                      ? 'UX & design principle'
                      : 'UX & design principles'}{' '}
                    found in this image
                  </h1>
                  <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-zinc-600 dark:text-slate-300">
                    {scanResult.summary}
                  </p>

                  {scanResult.detectedDetails &&
                    scanResult.detectedDetails.length > 0 && (
                      <div className="mt-5 border-t border-zinc-200/80 dark:border-white/10 pt-4">
                        <div className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-slate-400">
                          Visual observations
                        </div>
                        <ul className="mt-2.5 space-y-1.5 text-sm leading-relaxed text-zinc-600 dark:text-slate-300">
                          {scanResult.detectedDetails.map((detail, idx) => (
                            <li key={idx} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2554FF] dark:bg-[#7A9AFF]"
                              />
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                </div>
              </div>

              {/* Design Principles Breakdown List */}
              {scanResult.designPrinciples &&
                scanResult.designPrinciples.length > 0 && (
                  <div className="mt-12 border-t border-zinc-200/80 dark:border-white/10 pt-8">
                    <div className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-slate-400">
                      Principles at work
                    </div>
                    <div className="mt-4 divide-y divide-zinc-200/75 dark:divide-white/10">
                      {scanResult.designPrinciples.map((item, idx) => (
                        <div
                          key={`${item.name}-${idx}`}
                          className="grid gap-3 py-6 sm:grid-cols-12 sm:gap-6 items-start"
                        >
                          <div className="sm:col-span-4 flex items-baseline gap-3">
                            <span className="font-mono text-xs font-semibold text-[#2554FF] dark:text-[#86A4FF] tabular-nums">
                              0{idx + 1}
                            </span>
                            <div>
                              <h2 className="font-display text-lg font-bold tracking-[-0.02em] text-[#0D0E11] dark:text-white">
                                {item.name}
                              </h2>
                              <div className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-zinc-400 dark:text-slate-500">
                                {item.category}
                              </div>
                            </div>
                          </div>
                          <div className="sm:col-span-8 space-y-2">
                            <p className="text-sm sm:text-[15px] leading-relaxed text-zinc-700 dark:text-slate-200">
                              {item.howItApplies}
                            </p>
                            <p className="text-xs sm:text-sm leading-relaxed text-zinc-500 dark:text-slate-400">
                              <span className="font-semibold text-zinc-700 dark:text-slate-300">
                                In design &amp; UX:
                              </span>{' '}
                              {item.takeaway}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
            </>
          ) : !scanResult.isValidInterface ? (
            <div className="mx-auto mt-10 max-w-2xl">
              <div className="grid gap-8 md:grid-cols-12 items-start">
                <div className="md:col-span-5">
                  <div className="rounded-2xl border border-zinc-200/90 dark:border-white/12 bg-white dark:bg-[#151B2B] p-6">
                    <div className="flex items-center gap-2 text-xs font-medium text-zinc-500 dark:text-slate-400">
                      <Globe
                        className="h-4 w-4 text-[#2554FF] dark:text-[#86A4FF] shrink-0"
                        aria-hidden="true"
                      />
                      <span>Website inspected</span>
                    </div>
                    <div className="mt-3 font-display text-lg font-bold text-[#0D0E11] dark:text-white break-words">
                      {displayScannedHost || 'Website'}
                    </div>
                    {safeScannedHref && (
                      <a
                        href={safeScannedHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1.5 inline-flex max-w-full items-center gap-1 font-mono text-xs text-[#2554FF] dark:text-[#86A4FF] hover:underline break-all"
                      >
                        <span className="truncate">{safeScannedHref}</span>
                        <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>

                <div className="md:col-span-7 flex flex-col">
                  <div className="text-xs font-medium text-zinc-500 dark:text-slate-400">
                    {scanResult.pageType}
                  </div>
                  <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#0D0E11] dark:text-white">
                    About this website
                  </h2>

                  <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-zinc-700 dark:text-slate-300">
                    {scanResult.summary}
                  </p>

                  {scanResult.detectedDetails &&
                    scanResult.detectedDetails.length > 0 && (
                      <div className="mt-5 border-t border-zinc-200/80 dark:border-white/10 pt-4">
                        <div className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-slate-400">
                          What we found
                        </div>
                        <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-zinc-600 dark:text-slate-300">
                          {scanResult.detectedDetails.map((detail, idx) => (
                            <li key={idx} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2554FF] dark:bg-[#7A9AFF]"
                              />
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                  {scanResult.nonUiNotice && (
                    <p className="mt-5 text-xs sm:text-sm leading-relaxed text-zinc-500 dark:text-slate-400">
                      {scanResult.nonUiNotice}
                    </p>
                  )}

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={openFilePicker}
                      className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#0D0E11] dark:bg-white px-5 text-sm font-semibold text-white dark:text-[#0D0E11] hover:opacity-90 transition-opacity"
                    >
                      <ImagePlus className="h-4 w-4" aria-hidden="true" />
                      <span>Upload a screenshot</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleResetScan}
                      className="inline-flex h-10 items-center gap-2 rounded-lg border border-zinc-200/90 dark:border-white/14 bg-white/80 dark:bg-[#171C29] px-4 text-sm font-medium text-[#0D0E11] dark:text-slate-100 hover:border-zinc-300 dark:hover:border-white/25 transition-colors"
                    >
                      <Search className="h-4 w-4" aria-hidden="true" />
                      <span>Try another URL</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <>
              {/* Score Overview Split */}
              <div className="mt-8 grid gap-8 md:grid-cols-12 items-start">
                {/* Preview: Screenshot or Live URL Card */}
                <div className="md:col-span-5">
                  {scanResult.sourceType === 'url' ? (
                    scanResult.screenshotDataUrl ? (
                      <>
                        <button
                          type="button"
                          onClick={() => setLightboxOpen(true)}
                          aria-label={`Inspect captured home screen screenshot of ${displayScannedHost || 'website'}`}
                          className="group relative block w-full overflow-hidden rounded-2xl border border-zinc-200/90 dark:border-white/12 bg-white dark:bg-[#151B2B] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2554FF]"
                        >
                          <img
                            src={scanResult.screenshotDataUrl}
                            alt={`Captured home screen of ${displayScannedHost || 'website'}`}
                            className="max-h-[300px] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                          />
                        </button>
                        <div className="mt-2.5 flex items-center justify-between gap-2 text-xs text-zinc-500 dark:text-slate-400">
                          {safeScannedHref ? (
                            <a
                              href={safeScannedHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-w-0 items-center gap-1 font-mono text-xs text-[#2554FF] dark:text-[#86A4FF] hover:underline"
                            >
                              <span className="truncate">{displayScannedHost || safeScannedHref}</span>
                              <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                            </a>
                          ) : (
                            <span className="truncate">{displayScannedHost || 'Captured home screen'}</span>
                          )}
                          <button
                            type="button"
                            onClick={() => setLightboxOpen(true)}
                            className="shrink-0 font-medium text-[#2554FF] dark:text-[#86A4FF] hover:underline"
                          >
                            View full size
                          </button>
                        </div>
                        <p className="mt-2 text-xs text-zinc-500 dark:text-slate-400">
                          Captured home screen screenshot analyzed for UI/UX principles.
                        </p>
                      </>
                    ) : (
                      <div className="rounded-2xl border border-zinc-200/90 dark:border-white/12 bg-white dark:bg-[#151B2B] p-6">
                        <div className="flex items-center gap-2.5 text-xs font-medium text-zinc-500 dark:text-slate-400">
                          <Globe
                            className="h-4 w-4 text-[#2554FF] dark:text-[#86A4FF] shrink-0"
                            aria-hidden="true"
                          />
                          <span>Live website audit</span>
                        </div>
                        <div className="mt-4 font-display text-xl font-bold text-[#0D0E11] dark:text-white break-words">
                          {displayScannedHost || 'Website'}
                        </div>
                        {safeScannedHref && (
                          <a
                            href={safeScannedHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-1.5 inline-flex max-w-full items-center gap-1 font-mono text-xs text-[#2554FF] dark:text-[#86A4FF] hover:underline break-all"
                          >
                            <span className="truncate">{safeScannedHref}</span>
                            <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                          </a>
                        )}
                        <p className="mt-5 text-xs leading-relaxed text-zinc-500 dark:text-slate-400">
                          Evaluated from live page structure, headings, navigation, labels, and copy. For exact color contrast and visual spacing checks, upload a screenshot too.
                        </p>
                        <button
                          type="button"
                          onClick={openFilePicker}
                          className="mt-5 inline-flex h-9 items-center gap-2 rounded-lg border border-zinc-200/90 dark:border-white/14 bg-zinc-50/70 dark:bg-[#1B2234] px-3.5 text-xs font-semibold text-[#0D0E11] dark:text-slate-100 hover:border-zinc-300 dark:hover:border-white/25 transition-colors"
                        >
                          <ImagePlus className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Add screenshot check</span>
                        </button>
                      </div>
                    )
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => setLightboxOpen(true)}
                        aria-label="Inspect uploaded screenshot in larger view"
                        className="group relative block w-full overflow-hidden rounded-2xl border border-zinc-200/90 dark:border-white/12 bg-white dark:bg-[#151B2B] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2554FF]"
                      >
                        {previewUrl && (
                          <img
                            src={previewUrl}
                            alt={`Scanned ${scanResult.pageType} screenshot`}
                            className="max-h-[300px] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                          />
                        )}
                      </button>
                      <div className="mt-2.5 flex items-center justify-between gap-2 text-xs text-zinc-500 dark:text-slate-400">
                        <span className="truncate">{fileName || 'Screenshot'}</span>
                        <button
                          type="button"
                          onClick={() => setLightboxOpen(true)}
                          className="shrink-0 font-medium text-[#2554FF] dark:text-[#86A4FF] hover:underline"
                        >
                          View full size
                        </button>
                      </div>
                    </>
                  )}
                </div>

                {/* Primary UX Principle Count & Score Summary */}
                <div className="md:col-span-7 flex flex-col">
                  <div className="text-xs font-medium text-zinc-500 dark:text-slate-400">
                    {scanResult.pageType}
                  </div>

                  <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0D0E11] dark:text-white tabular-nums">
                    {scanResult.followedCount} of {scanResult.totalCount} UX principles followed
                  </h1>

                  {/* Unboxed Breakdown Strip */}
                  <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs sm:text-sm tabular-nums text-zinc-600 dark:text-slate-300">
                    <span className="font-semibold text-[#0D0E11] dark:text-white">
                      {scanResult.overallScore}% score
                    </span>
                    <span aria-hidden="true" className="text-zinc-300 dark:text-slate-600">
                      ·
                    </span>
                    <span className="text-[#0E7C61] dark:text-[#34D399]">
                      {scanResult.followedCount} followed
                    </span>
                    <span aria-hidden="true" className="text-zinc-300 dark:text-slate-600">
                      ·
                    </span>
                    <span className="text-[#B45309] dark:text-[#FBBF24]">
                      {scanResult.partialCount} partial
                    </span>
                    <span aria-hidden="true" className="text-zinc-300 dark:text-slate-600">
                      ·
                    </span>
                    <span className="text-[#BE123C] dark:text-[#FB7185]">
                      {scanResult.missedCount} missed
                    </span>
                  </div>

                  {/* Proportional Distribution Bar */}
                  <div
                    className="mt-4 flex h-2.5 w-full overflow-hidden rounded-full bg-zinc-200/80 dark:bg-white/10"
                    role="img"
                    aria-label={`${scanResult.followedCount} followed, ${scanResult.partialCount} partial, ${scanResult.missedCount} missed`}
                  >
                    {scanResult.followedCount > 0 && (
                      <div
                        style={{
                          width: `${(scanResult.followedCount / scanResult.totalCount) * 100}%`,
                        }}
                        className="h-full bg-[#0E7C61] dark:bg-[#34D399]"
                      />
                    )}
                    {scanResult.partialCount > 0 && (
                      <div
                        style={{
                          width: `${(scanResult.partialCount / scanResult.totalCount) * 100}%`,
                        }}
                        className="h-full bg-[#D97706] dark:bg-[#F59E0B]"
                      />
                    )}
                    {scanResult.missedCount > 0 && (
                      <div
                        style={{
                          width: `${(scanResult.missedCount / scanResult.totalCount) * 100}%`,
                        }}
                        className="h-full bg-[#E11D48] dark:bg-[#F43F5E]"
                      />
                    )}
                  </div>

                  <p className="mt-5 text-[15px] leading-relaxed text-zinc-600 dark:text-slate-300">
                    {scanResult.summary}
                  </p>

                  {/* Top Priority Fixes */}
                  {scanResult.topFixes.length > 0 && (
                    <div className="mt-7 border-t border-zinc-200/80 dark:border-white/10 pt-5">
                      <h2 className="text-xs font-semibold text-[#0D0E11] dark:text-white">
                        Top priorities to improve
                      </h2>
                      <ol className="mt-3 space-y-2.5">
                        {scanResult.topFixes.map((fix, idx) => (
                          <li
                            key={fix}
                            className="flex items-start gap-3 text-sm leading-relaxed text-zinc-600 dark:text-slate-300"
                          >
                            <span className="font-mono text-xs font-semibold text-zinc-400 dark:text-slate-500 tabular-nums pt-0.5 shrink-0">
                              0{idx + 1}.
                            </span>
                            <span>{fix}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}
                </div>
              </div>

              {/* Breakdown Section with Interactive Segmented Filter */}
              <div className="mt-12 border-t border-zinc-200/80 dark:border-white/10 pt-8">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <h2 className="font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#0D0E11] dark:text-white">
                    Principle-by-principle breakdown
                  </h2>

                  <div
                    role="tablist"
                    aria-label="Filter scanned principles by status"
                    className="flex max-w-full flex-nowrap items-center gap-1 overflow-x-auto no-scrollbar rounded-lg bg-[#EAEAE6] dark:bg-[#171C29] p-1"
                  >
                    {(
                      [
                        { id: 'all', label: 'All', count: scanResult.totalCount },
                        {
                          id: 'followed',
                          label: 'Followed',
                          count: scanResult.followedCount,
                        },
                        {
                          id: 'partial',
                          label: 'Partial',
                          count: scanResult.partialCount,
                        },
                        {
                          id: 'missed',
                          label: 'Missed',
                          count: scanResult.missedCount,
                        },
                      ] as const
                    ).map((tab) => {
                      const active = resultFilter === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setResultFilter(tab.id)}
                          className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                            active
                              ? 'bg-[#0D0E11] text-white dark:bg-white dark:text-[#0D0E11]'
                              : 'text-zinc-600 dark:text-slate-400 hover:text-[#0D0E11] dark:hover:text-white'
                          }`}
                        >
                          <span>{tab.label}</span>
                          <span
                            className={`ml-1.5 font-mono text-[10.5px] tabular-nums ${
                              active
                                ? 'text-zinc-300 dark:text-zinc-500'
                                : 'text-zinc-400 dark:text-slate-500'
                            }`}
                          >
                            {tab.count}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Hairline-divided clean audit rows */}
                {filteredPrinciples.length === 0 ? (
                  <p className="py-10 text-center text-sm text-zinc-500 dark:text-slate-400">
                    No principles match this status filter.
                  </p>
                ) : (
                  <ul className="mt-6 divide-y divide-zinc-200/80 dark:divide-white/10 border-y border-zinc-200/80 dark:border-white/10">
                    {filteredPrinciples.map((item) => {
                      const meta = STATUS_META[item.status];
                      const StatusIcon = meta.icon;
                      return (
                        <li
                          key={item.id}
                          className="grid gap-3 py-5 sm:grid-cols-12 sm:gap-6 items-start"
                        >
                          {/* Principle Name & Status */}
                          <div className="sm:col-span-4">
                            <button
                              type="button"
                              onClick={() => handleOpenAuditedPrinciple(item)}
                              className="group text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2554FF] rounded"
                            >
                              <div className="font-display text-base font-bold text-[#0D0E11] dark:text-white group-hover:text-[#2554FF] dark:group-hover:text-[#86A4FF] transition-colors">
                                {item.name}
                              </div>
                            </button>
                            <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
                              <span
                                className={`inline-flex items-center gap-1 font-semibold ${meta.textClass}`}
                              >
                                <StatusIcon
                                  className="h-3.5 w-3.5 shrink-0"
                                  aria-hidden={true}
                                />
                                <span>{meta.label}</span>
                              </span>
                              <span
                                aria-hidden="true"
                                className="text-zinc-300 dark:text-slate-600"
                              >
                                ·
                              </span>
                              <span className="text-zinc-500 dark:text-slate-400">
                                {item.categoryLabel}
                              </span>
                            </div>
                          </div>

                          {/* Observation & Actionable Recommendation */}
                          <div className="sm:col-span-8 flex flex-col gap-1.5">
                            <p className="text-sm leading-relaxed text-zinc-700 dark:text-slate-200">
                              {item.observation}
                            </p>
                            {item.recommendation && (
                              <p className="text-sm leading-relaxed text-zinc-500 dark:text-slate-400">
                                <span className="font-medium text-[#0D0E11] dark:text-slate-200">
                                  Fix:
                                </span>{' '}
                                {item.recommendation}
                              </p>
                            )}
                            <button
                              type="button"
                              onClick={() => handleOpenAuditedPrinciple(item)}
                              className="mt-1 self-start text-xs font-semibold text-[#2554FF] dark:text-[#86A4FF] hover:underline"
                            >
                              Open principle guide →
                            </button>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </>
          )}
        </motion.div>
      )}

      {/* Full-size Screenshot Lightbox */}
      <AnimatePresence>
        {lightboxOpen && activeLightboxSrc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 sm:p-8 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="Full-size screenshot preview"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close preview"
              className="fixed top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            <img
              src={activeLightboxSrc}
              alt="Full-size scanned webpage screenshot"
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] max-w-[92vw] rounded-xl bg-white object-contain shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
