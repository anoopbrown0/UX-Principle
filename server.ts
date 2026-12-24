import 'dotenv/config';
import dns from 'dns/promises';
import express from 'express';
import fs from 'fs';
import net from 'net';
import path from 'path';
import { fileURLToPath } from 'url';
import { chromium } from 'playwright-core';
import { GoogleGenAI } from '@google/genai';

const rootDir = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const ALLOWED_MIME_TYPES = new Set([
  'image/png',
  'image/jpeg',
  'image/webp',
  'image/gif',
]);

const MAX_IMAGE_BYTES = 8 * 1024 * 1024; // 8 MB decoded

type AuditKind = 'pillar' | 'law';
type AuditStatus = 'followed' | 'partial' | 'missed';

interface AuditPrincipleDef {
  id: string;
  kind: AuditKind;
  name: string;
  categoryLabel: string;
  criteria: string;
}

const AUDIT_CATALOG: AuditPrincipleDef[] = [
  {
    id: 'visual-hierarchy',
    kind: 'pillar',
    name: 'Visual Hierarchy',
    categoryLabel: 'Foundational Pillar',
    criteria:
      'Clear size, weight, and contrast order guiding the eye from headline to key details to primary action.',
  },
  {
    id: 'usability',
    kind: 'pillar',
    name: 'Usability',
    categoryLabel: 'Foundational Pillar',
    criteria:
      'Obvious interactive affordances, clear labels, and low friction to understand what to do next.',
  },
  {
    id: 'consistency',
    kind: 'pillar',
    name: 'Consistency',
    categoryLabel: 'Foundational Pillar',
    criteria:
      'Uniform button styles, spacing rhythm, icon style, typography scale, and alignment rules across the page.',
  },
  {
    id: 'accessibility',
    kind: 'pillar',
    name: 'Accessibility',
    categoryLabel: 'Foundational Pillar',
    criteria:
      'Legible text sizes, strong foreground/background contrast, and meaning conveyed with text or icons rather than color alone.',
  },
  {
    id: 'user-control',
    kind: 'pillar',
    name: 'User Control',
    categoryLabel: 'Foundational Pillar',
    criteria:
      'Visible navigation, clear exit or back paths, and transparent controls so users feel in charge.',
  },
  {
    id: 'user-centered-design',
    kind: 'pillar',
    name: 'User-Centered Design',
    categoryLabel: 'Foundational Pillar',
    criteria:
      'Value proposition and copy written in plain human language focused on user goals rather than internal jargon.',
  },
  {
    id: 'hicks-law',
    kind: 'law',
    name: "Hick's Law",
    categoryLabel: 'UX Law',
    criteria:
      'Navigation and option counts stay focused so users can make decisions quickly without hesitation.',
  },
  {
    id: 'fitts-law',
    kind: 'law',
    name: "Fitts's Law",
    categoryLabel: 'UX Law',
    criteria:
      'Primary buttons, inputs, and links are generously sized and positioned where users expect them.',
  },
  {
    id: 'jakobs-law',
    kind: 'law',
    name: "Jakob's Law",
    categoryLabel: 'UX Law',
    criteria:
      'Page structure follows familiar web conventions (header, logo placement, search/CTA behavior, footer).',
  },
  {
    id: 'choice-overload',
    kind: 'law',
    name: 'Choice Overload',
    categoryLabel: 'UX Law',
    criteria:
      'Avoids competing equal-weight CTAs or crowded card grids that paralyze user action.',
  },
  {
    id: 'law-of-proximity',
    kind: 'law',
    name: 'Law of Proximity',
    categoryLabel: 'UX Law',
    criteria:
      'Related labels, headings, descriptions, and controls sit closer together than unrelated groups.',
  },
  {
    id: 'law-of-similarity',
    kind: 'law',
    name: 'Law of Similarity',
    categoryLabel: 'UX Law',
    criteria:
      'Elements that share the same function look alike so users recognize patterns instantaneously.',
  },
  {
    id: 'law-of-common-region',
    kind: 'law',
    name: 'Law of Common Region',
    categoryLabel: 'UX Law',
    criteria:
      'Clear whitespace, subtle borders, or surface shifts define distinct content sections cleanly.',
  },
  {
    id: 'law-of-pragnanz',
    kind: 'law',
    name: 'Law of Prägnanz',
    categoryLabel: 'UX Law',
    criteria:
      'Visual layout uses simple, clean geometry and avoids unnecessary decorative clutter.',
  },
  {
    id: 'chunking',
    kind: 'law',
    name: 'Chunking',
    categoryLabel: 'UX Law',
    criteria:
      'Information is broken into scannable units—short paragraphs, structured rows, or balanced groups.',
  },
  {
    id: 'cognitive-load',
    kind: 'law',
    name: 'Cognitive Load',
    categoryLabel: 'UX Law',
    criteria:
      'Low visual noise, generous breathing room, and calm color usage that make the page effortless to read.',
  },
  {
    id: 'von-restorff-effect',
    kind: 'law',
    name: 'Von Restorff Effect',
    categoryLabel: 'UX Law',
    criteria:
      'The single most important action or focal element stands out distinctly from surrounding elements.',
  },
  {
    id: 'aesthetic-usability-effect',
    kind: 'law',
    name: 'Aesthetic–Usability Effect',
    categoryLabel: 'UX Law',
    criteria:
      'Cohesive typography, balanced proportions, and refined visual polish that build immediate trust.',
  },
];

const CATALOG_MAP = new Map<string, AuditPrincipleDef>(
  AUDIT_CATALOG.map((item) => [item.id, item])
);

function detectMimeFromMagicBytes(buf: Buffer): string | null {
  if (buf.length < 12) return null;
  if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) {
    return 'image/png';
  }
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return 'image/jpeg';
  }
  if (buf[0] === 0x47 && buf[1] === 0x49 && buf[2] === 0x46 && buf[3] === 0x38) {
    return 'image/gif';
  }
  if (buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP') {
    return 'image/webp';
  }
  return null;
}

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  const cleaned = value.replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim();
  if (cleaned.length <= maxLen) return cleaned;
  const sliced = cleaned.slice(0, maxLen);
  const lastSpace = sliced.lastIndexOf(' ');
  return `${(lastSpace > maxLen * 0.6 ? sliced.slice(0, lastSpace) : sliced).trim()}…`;
}

function createGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

const AUDIT_RESPONSE_SCHEMA = {
  type: 'object',
  properties: {
    isValidInterface: {
      type: 'boolean',
      description:
        'Always true for any uploaded image (even general photos, portraits, objects, nature, art, or logos). For website URLs, true whenever the page can be inspected for UX/design principles; false only if the URL cannot be accessed or is completely blocked/empty.',
    },
    analysisMode: {
      type: 'string',
      enum: ['ux-audit', 'design-principles'],
      description:
        'Use "ux-audit" for UI/UX screenshots, apps, websites, wireframes, dashboards, and accessible website URLs. Use "design-principles" for any general photo, portrait, object, nature scene, artwork, food, meme, or logo image.',
    },
    pageType: {
      type: 'string',
      description:
        'Short positive label for what was uploaded (e.g., SaaS Landing Page, E-commerce Store, Portrait Photography, Nature & Composition, Product Photo, Logo & Brand Graphic).',
    },
    summary: {
      type: 'string',
      description:
        'Two concise, plain-English sentences summarizing the overall UX strengths and biggest opportunity visible in the screenshot.',
    },
    principles: {
      type: 'array',
      description:
        'Evaluation for every single UX principle ID from the provided catalog.',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          status: {
            type: 'string',
            enum: ['followed', 'partial', 'missed'],
          },
          observation: {
            type: 'string',
            description:
              'Specific, concrete 1-sentence observation describing what is visibly happening in the screenshot.',
          },
          recommendation: {
            type: 'string',
            description:
              'Concise, actionable 1-sentence improvement tip (empty string if status is followed).',
          },
        },
        required: ['id', 'status', 'observation', 'recommendation'],
      },
    },
    topFixes: {
      type: 'array',
      items: { type: 'string' },
      description:
        'Exactly 3 crisp, high-impact improvements ordered by priority (empty array if isValidInterface is false).',
    },
    detectedDetails: {
      type: 'array',
      items: { type: 'string' },
      description:
        '3 to 5 concise, factual bullet observations describing what the uploaded image or website actually shows (subject, setting, colors/style, topic, purpose, or page contents). Always provide this even when isValidInterface is false.',
    },
    designPrinciples: {
      type: 'array',
      description:
        'For design-principles mode (any general photo, person, object, nature, art, or logo), 3 to 5 relevant design, photography, composition, Gestalt, or visual principles visibly present in the image (e.g., Golden Ratio, Rule of Thirds, Figure–Ground, Leading Lines, Symmetry & Balance, Negative Space, Color Harmony, Focal Point, Visual Rhythm, Law of Proximity, Contrast). Empty array for ux-audit mode.',
      items: {
        type: 'object',
        properties: {
          name: { type: 'string' },
          category: { type: 'string' },
          howItApplies: {
            type: 'string',
            description:
              'Clear, engaging 1 to 2 sentence explanation of how this principle is visibly applied in the uploaded image.',
          },
          takeaway: {
            type: 'string',
            description:
              'Concise 1-sentence note explaining how designers commonly apply this principle in photography, branding, or UI/UX.',
          },
        },
        required: ['name', 'category', 'howItApplies', 'takeaway'],
      },
    },
    nonUiNotice: {
      type: 'string',
      description:
        'Only populated if a website URL cannot be reached or is completely blocked/login-walled. Always empty string "" for all uploaded images and all accessible website URLs.',
    },
  },
  required: [
    'isValidInterface',
    'analysisMode',
    'pageType',
    'summary',
    'principles',
    'topFixes',
    'detectedDetails',
    'designPrinciples',
    'nonUiNotice',
  ],
};

interface RawPrincipleResult {
  id?: unknown;
  status?: unknown;
  observation?: unknown;
  recommendation?: unknown;
}

interface RawDesignPrinciple {
  name?: unknown;
  category?: unknown;
  howItApplies?: unknown;
  takeaway?: unknown;
}

interface RawScanResponse {
  isValidInterface?: unknown;
  analysisMode?: unknown;
  pageType?: unknown;
  summary?: unknown;
  principles?: unknown;
  topFixes?: unknown;
  detectedDetails?: unknown;
  designPrinciples?: unknown;
  nonUiNotice?: unknown;
}

function normalizeStatus(raw: unknown): AuditStatus {
  if (raw === 'followed' || raw === 'partial' || raw === 'missed') {
    return raw;
  }
  return 'partial';
}

function extractJsonObject(rawText: string): string {
  const trimmed = rawText.trim();
  const fencedMatch = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fencedMatch && fencedMatch[1]) {
    return fencedMatch[1].trim();
  }
  const firstBrace = trimmed.indexOf('{');
  const lastBrace = trimmed.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    return trimmed.slice(firstBrace, lastBrace + 1);
  }
  return trimmed;
}

function isPrivateOrReservedIp(ip: string): boolean {
  if (net.isIPv4(ip)) {
    const parts = ip.split('.').map(Number);
    if (parts.length !== 4) return true;
    const [a, b] = parts;
    if (a === 0 || a === 10 || a === 127) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    if (a === 100 && b >= 64 && b <= 127) return true;
    if (a >= 224) return true;
    return false;
  }
  if (net.isIPv6(ip)) {
    const lower = ip.toLowerCase();
    if (lower === '::' || lower === '::1') return true;
    if (lower.startsWith('fc') || lower.startsWith('fd')) return true;
    if (lower.startsWith('fe8') || lower.startsWith('fe9') || lower.startsWith('fea') || lower.startsWith('feb')) {
      return true;
    }
    if (lower.startsWith('::ffff:')) {
      const v4 = lower.slice(7);
      if (net.isIPv4(v4)) return isPrivateOrReservedIp(v4);
    }
    return false;
  }
  return true;
}

async function validatePublicWebsiteUrl(
  rawInput: unknown
): Promise<{ ok: true; normalizedUrl: string; hostname: string } | { ok: false; error: string }> {
  if (typeof rawInput !== 'string') {
    return { ok: false, error: 'Please enter a valid website URL.' };
  }
  const cleaned = rawInput
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    .trim()
    .replace(/^[<("']+|[>)"'.,;]+$/g, '');

  const trimmed = cleaned;
  if (!trimmed || trimmed.length > 512 || /\s/.test(trimmed)) {
    return { ok: false, error: 'Please enter a valid website URL (e.g., stripe.com or https://example.com).' };
  }

  if (/^[a-z][a-z0-9+.-]*:/i.test(trimmed) && !/^https?:\/\//i.test(trimmed)) {
    return { ok: false, error: 'Only public http:// or https:// website URLs can be scanned.' };
  }

  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;

  let parsed: URL;
  try {
    parsed = new URL(candidate);
  } catch {
    return { ok: false, error: 'That URL does not look valid. Please check and try again.' };
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    return { ok: false, error: 'Only public http:// or https:// website URLs can be scanned.' };
  }
  if (parsed.username || parsed.password) {
    return { ok: false, error: 'Website URLs containing embedded credentials are not supported.' };
  }
  if (parsed.port && parsed.port !== '80' && parsed.port !== '443') {
    return { ok: false, error: 'Only standard web ports (80/443) are supported.' };
  }

  const hostname = parsed.hostname.toLowerCase().replace(/\.$/, '');
  if (
    !hostname ||
    hostname === 'localhost' ||
    hostname.endsWith('.localhost') ||
    hostname.endsWith('.local') ||
    hostname.endsWith('.internal') ||
    net.isIP(hostname) !== 0
  ) {
    return { ok: false, error: 'Please enter a public website domain (private or local addresses cannot be scanned).' };
  }

  const labels = hostname.split('.');
  const tld = labels[labels.length - 1] ?? '';
  if (labels.length < 2 || !/^(?:[a-z]{2,}|xn--[a-z0-9-]+)$/i.test(tld)) {
    return { ok: false, error: 'Please enter a complete public domain (e.g., linear.app or https://airbnb.com).' };
  }

  try {
    const resolved = await dns.lookup(hostname, { all: true });
    if (!resolved.length || resolved.some((entry) => isPrivateOrReservedIp(entry.address))) {
      return {
        ok: false,
        error: 'Private, local, or unreachable network addresses cannot be scanned.',
      };
    }
  } catch {
    // Allow downstream fetch / url_context to handle transient local DNS limits when syntax is clearly public
  }

  return {
    ok: true,
    normalizedUrl: parsed.toString(),
    hostname,
  };
}

const MAX_CONCURRENT_SCREENSHOTS = 3;
const MAX_SCREENSHOT_BYTES = 4 * 1024 * 1024;
let activeScreenshots = 0;

function findHeadlessChromiumPath(): string | null {
  const directCandidates = [
    process.env.CHROMIUM_EXECUTABLE_PATH,
    '/ms-playwright/chrome-headless-shell-linux64/chrome-headless-shell',
    '/ms-playwright/chromium_headless_shell-1247/chrome-headless-shell-linux64/chrome-headless-shell',
  ].filter((p): p is string => Boolean(p));

  for (const candidate of directCandidates) {
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }

  const baseDir = '/ms-playwright';
  if (fs.existsSync(baseDir)) {
    try {
      const entries = fs.readdirSync(baseDir);
      for (const entry of entries) {
        const subCandidates = [
          path.join(baseDir, entry, 'chrome-headless-shell-linux64', 'chrome-headless-shell'),
          path.join(baseDir, entry, 'chrome-linux', 'chrome'),
        ];
        for (const sub of subCandidates) {
          if (fs.existsSync(sub)) {
            return sub;
          }
        }
      }
    } catch {
      // Ignore unreadable directory
    }
  }

  return null;
}

function isBlockedHostnameLiteral(hostname: string): boolean {
  const lower = hostname.toLowerCase().replace(/\.$/, '');
  if (
    !lower ||
    lower === 'localhost' ||
    lower.endsWith('.localhost') ||
    lower.endsWith('.local') ||
    lower.endsWith('.internal')
  ) {
    return true;
  }
  if (net.isIP(lower) !== 0 && isPrivateOrReservedIp(lower)) {
    return true;
  }
  return false;
}

interface CapturedScreenshot {
  base64: string;
  mimeType: 'image/jpeg';
  dataUrl: string;
  finalUrl: string;
  pageTitle: string;
}

async function captureWebpageScreenshot(
  targetUrl: string
): Promise<CapturedScreenshot | null> {
  // Brief wait if screenshot slots are busy with concurrent users
  const waitDeadline = Date.now() + 4000;
  while (activeScreenshots >= MAX_CONCURRENT_SCREENSHOTS && Date.now() < waitDeadline) {
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  if (activeScreenshots >= MAX_CONCURRENT_SCREENSHOTS) {
    return null;
  }

  const executablePath = findHeadlessChromiumPath();
  if (!executablePath) {
    return null;
  }

  activeScreenshots += 1;
  let browser: Awaited<ReturnType<typeof chromium.launch>> | null = null;
  const hostSafetyCache = new Map<string, boolean>();

  const isPublicRequestUrl = async (rawReqUrl: string): Promise<boolean> => {
    if (rawReqUrl.startsWith('data:') || rawReqUrl.startsWith('blob:') || rawReqUrl === 'about:blank') {
      return true;
    }
    let parsed: URL;
    try {
      parsed = new URL(rawReqUrl);
    } catch {
      return false;
    }
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return false;
    }
    if (parsed.username || parsed.password) {
      return false;
    }
    const host = parsed.hostname.toLowerCase().replace(/\.$/, '');
    if (isBlockedHostnameLiteral(host)) {
      return false;
    }
    const cached = hostSafetyCache.get(host);
    if (cached !== undefined) {
      return cached;
    }
    try {
      const resolved = await dns.lookup(host, { all: true });
      const safe =
        resolved.length > 0 &&
        !resolved.some((entry) => isPrivateOrReservedIp(entry.address));
      hostSafetyCache.set(host, safe);
      return safe;
    } catch {
      hostSafetyCache.set(host, false);
      return false;
    }
  };

  try {
    browser = await chromium.launch({
      executablePath,
      headless: true,
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-gpu',
        '--disable-extensions',
        '--disable-sync',
        '--no-first-run',
      ],
    });

    const context = await browser.newContext({
      viewport: { width: 1280, height: 800 },
      deviceScaleFactor: 1,
      javaScriptEnabled: true,
      ignoreHTTPSErrors: false,
      serviceWorkers: 'block',
      userAgent:
        'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
    });

    await context.route('**/*', async (route) => {
      const allowed = await isPublicRequestUrl(route.request().url());
      if (!allowed) {
        await route.abort().catch(() => {});
        return;
      }
      await route.continue().catch(() => {});
    });

    const page = await context.newPage();
    page.setDefaultTimeout(14000);

    // Block secondary popup windows/tabs triggered by target pages
    context.on('page', (popup) => {
      if (popup !== page) {
        void popup.close().catch(() => {});
      }
    });

    await page.goto(targetUrl, {
      waitUntil: 'domcontentloaded',
      timeout: 15000,
    });

    // Give SPAs, web fonts, and hero media a brief moment to settle
    await page
      .waitForLoadState('networkidle', { timeout: 3000 })
      .catch(() => {});
    await page.waitForTimeout(500);

    const finalCandidate = page.url();
    const finalUrl =
      (await isPublicRequestUrl(finalCandidate)) && /^https?:\/\//i.test(finalCandidate)
        ? finalCandidate
        : targetUrl;

    const pageTitle = sanitizeText(await page.title().catch(() => ''), 120);

    const screenshotBuffer = await page.screenshot({
      type: 'jpeg',
      quality: 80,
      fullPage: false,
      animations: 'disabled',
      timeout: 15000,
    });

    if (
      !screenshotBuffer ||
      screenshotBuffer.length < 2000 ||
      screenshotBuffer.length > MAX_SCREENSHOT_BYTES
    ) {
      return null;
    }

    const base64 = screenshotBuffer.toString('base64');
    return {
      base64,
      mimeType: 'image/jpeg',
      dataUrl: `data:image/jpeg;base64,${base64}`,
      finalUrl,
      pageTitle,
    };
  } catch (err) {
    console.warn('Screenshot capture fallback:', err instanceof Error ? err.message : err);
    return null;
  } finally {
    activeScreenshots = Math.max(0, activeScreenshots - 1);
    if (browser) {
      await browser.close().catch(() => {});
    }
  }
}

interface PageHtmlSnapshot {
  finalUrl: string;
  title: string;
  description: string;
  hasViewportMeta: boolean;
  headings: string[];
  navLabels: string[];
  ctaLabels: string[];
  formCount: number;
  imageCount: number;
  imagesWithAlt: number;
  excerpt: string;
}

function stripTagsToText(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, ' ')
    .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function extractMatches(html: string, re: RegExp, maxItems: number, maxLen: number): string[] {
  const results: string[] = [];
  const seen = new Set<string>();
  let match: RegExpExecArray | null;
  while ((match = re.exec(html)) !== null && results.length < maxItems) {
    const text = sanitizeText(stripTagsToText(match[1] ?? ''), maxLen);
    if (text && text.length >= 2 && !seen.has(text.toLowerCase())) {
      seen.add(text.toLowerCase());
      results.push(text);
    }
  }
  return results;
}

async function fetchPageHtmlSnapshot(targetUrl: string): Promise<PageHtmlSnapshot | null> {
  let currentUrl = targetUrl;
  const maxRedirects = 4;

  try {
    for (let hop = 0; hop <= maxRedirects; hop += 1) {
      const check = await validatePublicWebsiteUrl(currentUrl);
      if (!check.ok) return null;

      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 7000);
      let response: Response;
      try {
        response = await fetch(check.normalizedUrl, {
          method: 'GET',
          redirect: 'manual',
          signal: controller.signal,
          headers: {
            'User-Agent':
              'Mozilla/5.0 (compatible; UXPrincipleScanner/1.0; +https://uxprinciple.com)',
            Accept: 'text/html,application/xhtml+xml;q=0.9,*/*;q=0.1',
            'Accept-Language': 'en-US,en;q=0.9',
          },
        });
      } finally {
        clearTimeout(timer);
      }

      if (response.status >= 300 && response.status < 400) {
        const location = response.headers.get('location');
        if (!location || hop === maxRedirects) return null;
        currentUrl = new URL(location, check.normalizedUrl).toString();
        continue;
      }

      if (!response.ok) return null;
      const contentType = response.headers.get('content-type')?.toLowerCase() ?? '';
      if (!contentType.includes('text/html') && !contentType.includes('xhtml')) {
        return null;
      }

      const rawText = await response.text();
      const html = rawText.slice(0, 512_000);
      if (html.length < 150) return null;

      const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
      const title = sanitizeText(stripTagsToText(titleMatch?.[1] ?? ''), 120);

      const descMatch =
        html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']+)["']/i) ??
        html.match(/<meta[^>]*content=["']([^"']+)["'][^>]*name=["']description["']/i) ??
        html.match(/<meta[^>]*property=["']og:description["'][^>]*content=["']([^"']+)["']/i);
      const description = sanitizeText(stripTagsToText(descMatch?.[1] ?? ''), 260);

      const hasViewportMeta = /<meta[^>]*name=["']viewport["']/i.test(html);
      const headings = extractMatches(html, /<h[12][^>]*>([\s\S]*?)<\/h[12]>/gi, 8, 120);

      const navBlock = html.match(/<nav[^>]*>([\s\S]*?)<\/nav>/i)?.[1] ?? '';
      const navLabels = navBlock
        ? extractMatches(navBlock, /<a[^>]*>([\s\S]*?)<\/a>/gi, 10, 40)
        : [];

      const ctaLabels = extractMatches(
        html,
        /<(?:button|a)[^>]*class=["'][^"']*(?:btn|button|cta|primary)[^"']*["'][^>]*>([\s\S]*?)<\/(?:button|a)>/gi,
        8,
        50
      );
      const fallbackButtons =
        ctaLabels.length > 0
          ? ctaLabels
          : extractMatches(html, /<button[^>]*>([\s\S]*?)<\/button>/gi, 8, 50);

      const formCount = (html.match(/<form\b/gi) ?? []).length;
      const imgTags = html.match(/<img\b[^>]*>/gi) ?? [];
      const imagesWithAlt = imgTags.filter((tag) =>
        /\balt=["'][^"']+["']/i.test(tag)
      ).length;

      const excerpt = sanitizeText(stripTagsToText(html), 1800);
      if (!title && headings.length === 0 && excerpt.length < 80) {
        return null;
      }

      return {
        finalUrl: check.normalizedUrl,
        title,
        description,
        hasViewportMeta,
        headings,
        navLabels,
        ctaLabels: fallbackButtons,
        formCount,
        imageCount: imgTags.length,
        imagesWithAlt,
        excerpt,
      };
    }
    return null;
  } catch {
    return null;
  }
}

async function withTimeout<T>(promise: Promise<T>, timeoutMs: number, label: string): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      promise,
      new Promise<never>((_resolve, reject) => {
        timer = setTimeout(() => {
          const err = new Error(`${label} timed out after ${timeoutMs}ms`);
          (err as { status?: number }).status = 504;
          reject(err);
        }, timeoutMs);
      }),
    ]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

const modelCooldownUntil = new Map<string, number>();

async function runGeminiAuditWithFallback(
  ai: GoogleGenAI,
  params: {
    systemInstruction: string;
    input: Parameters<typeof ai.interactions.create>[0]['input'];
    tools?: Parameters<typeof ai.interactions.create>[0]['tools'];
  }
): Promise<RawScanResponse> {
  // Prioritize gemini-3.5-flash-lite (high free-tier quota & fast structured output)
  // and skip any model currently in a 429 rate-limit cooldown window so scans never stall.
  const allAttempts: Array<{ model: string; thinkingLevel: 'minimal' | 'low'; timeoutMs: number }> = [
    { model: 'gemini-3.5-flash-lite', thinkingLevel: 'minimal', timeoutMs: 28000 },
    { model: 'gemini-helium', thinkingLevel: 'minimal', timeoutMs: 20000 },
    { model: 'gemini-3.5-flash-lite', thinkingLevel: 'low', timeoutMs: 28000 },
  ];

  const now = Date.now();
  const activeAttempts = allAttempts.filter(
    (attempt) => (modelCooldownUntil.get(attempt.model) ?? 0) <= now
  );
  const attempts = activeAttempts.length > 0 ? activeAttempts : [allAttempts[0]];

  let lastErr: unknown = new Error('Scan could not be completed');

  for (let i = 0; i < attempts.length; i += 1) {
    const attempt = attempts[i];
    try {
      const interaction = await withTimeout(
        ai.interactions.create({
          model: attempt.model,
          system_instruction: params.systemInstruction,
          input: params.input,
          ...(params.tools ? { tools: params.tools } : {}),
          generation_config: {
            thinking_level: attempt.thinkingLevel,
          },
          response_format: {
            type: 'text',
            mime_type: 'application/json',
            schema: AUDIT_RESPONSE_SCHEMA,
          },
          store: false,
        }),
        attempt.timeoutMs,
        `${attempt.model} (${attempt.thinkingLevel})`
      );

      const rawOutput = interaction.output_text?.trim();
      if (!rawOutput) {
        const emptyErr = new Error('Empty model response');
        (emptyErr as { status?: number }).status = 502;
        throw emptyErr;
      }

      try {
        return JSON.parse(extractJsonObject(rawOutput)) as RawScanResponse;
      } catch {
        const parseErr = new Error('Unparseable model JSON response');
        (parseErr as { status?: number }).status = 502;
        throw parseErr;
      }
    } catch (err) {
      lastErr = err;
      const errObj = err as { status?: number; code?: number; message?: string };
      const code = errObj?.status ?? errObj?.code ?? 500;
      const msg = typeof errObj?.message === 'string' ? errObj.message : '';
      const isAuthFatal =
        code === 401 ||
        code === 403 ||
        msg.includes('API_KEY_INVALID') ||
        msg.includes('PERMISSION_DENIED');
      if (isAuthFatal) {
        throw err;
      }
      if (code === 429 || msg.includes('RESOURCE_EXHAUSTED') || msg.includes('Rate limit exceeded')) {
        const isDailyLimit = /per day|free tier|daily/i.test(msg);
        modelCooldownUntil.set(
          attempt.model,
          Date.now() + (isDailyLimit ? 30 * 60 * 1000 : 2 * 60 * 1000)
        );
      }
      if (i < attempts.length - 1) {
        await new Promise((resolve) => setTimeout(resolve, 350));
      }
    }
  }

  throw lastErr;
}

function buildAuditResult(
  parsed: RawScanResponse,
  options: {
    sourceType: 'image' | 'url';
    scannedUrl?: string;
    screenshotDataUrl?: string;
    fallbackPageType: string;
    fallbackSummary: string;
  }
) {
  // Never treat any uploaded image as an invalid error state
  const isValidInterface =
    options.sourceType === 'image' ? true : parsed.isValidInterface !== false;

  const rawDesignPrinciples = Array.isArray(parsed.designPrinciples)
    ? (parsed.designPrinciples as RawDesignPrinciple[])
    : [];

  const designPrinciples = rawDesignPrinciples
    .map((entry) => {
      const name = sanitizeText(entry?.name, 80);
      const howItApplies = sanitizeText(entry?.howItApplies, 420);
      if (!name || !howItApplies) return null;
      return {
        name,
        category: sanitizeText(entry?.category, 60) || 'Design Principle',
        howItApplies,
        takeaway:
          sanitizeText(entry?.takeaway, 320) ||
          `${name} helps guide visual focus and create balanced, harmonious compositions.`,
      };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null)
    .slice(0, 5);

  const rawPrinciples = Array.isArray(parsed.principles)
    ? (parsed.principles as RawPrincipleResult[])
    : [];

  const analysisMode: 'ux-audit' | 'design-principles' =
    options.sourceType === 'image' &&
    (parsed.analysisMode === 'design-principles' ||
      parsed.isValidInterface === false ||
      (designPrinciples.length > 0 && rawPrinciples.length < 10))
      ? 'design-principles'
      : 'ux-audit';

  const pageType =
    sanitizeText(parsed.pageType, 80) || options.fallbackPageType;
  const summary =
    sanitizeText(parsed.summary, 600) || options.fallbackSummary;

  const byId = new Map<string, RawPrincipleResult>();
  for (const entry of rawPrinciples) {
    if (typeof entry?.id === 'string' && CATALOG_MAP.has(entry.id)) {
      byId.set(entry.id, entry);
    }
  }

  const principles = AUDIT_CATALOG.map((def) => {
    const match = byId.get(def.id);
    const status = normalizeStatus(match?.status);
    const observation =
      sanitizeText(match?.observation, 520) ||
      (status === 'followed'
        ? `${def.name} appears consistently applied on this page.`
        : `${def.name} could be strengthened across the page.`);
    const recommendation =
      status === 'followed' ? '' : sanitizeText(match?.recommendation, 420);

    return {
      id: def.id,
      kind: def.kind,
      name: def.name,
      categoryLabel: def.categoryLabel,
      status,
      observation,
      recommendation,
    };
  });

  const followedCount = principles.filter((p) => p.status === 'followed').length;
  const partialCount = principles.filter((p) => p.status === 'partial').length;
  const missedCount = principles.filter((p) => p.status === 'missed').length;
  const totalCount = principles.length;

  const overallScore =
    isValidInterface && analysisMode === 'ux-audit'
      ? Math.round(((followedCount + partialCount * 0.5) / totalCount) * 100)
      : 0;

  const topFixes =
    analysisMode === 'ux-audit' && Array.isArray(parsed.topFixes)
      ? parsed.topFixes
          .map((item) => sanitizeText(item, 360))
          .filter(Boolean)
          .slice(0, 3)
      : [];

  const detectedDetails = Array.isArray(parsed.detectedDetails)
    ? parsed.detectedDetails
        .map((item) => sanitizeText(item, 240))
        .filter(Boolean)
        .slice(0, 5)
    : [];

  // Fallback design principle if Gemini ever returned design-principles mode with empty array
  const finalDesignPrinciples =
    analysisMode === 'design-principles' && designPrinciples.length === 0
      ? [
          {
            name: 'Figure–Ground',
            category: 'Gestalt Psychology',
            howItApplies:
              'Your eye separates the main focal subject from the surrounding background through contrast, depth, and spacing.',
            takeaway:
              'Designers use Figure–Ground in both photography and UI/UX to keep primary subjects and actions unmistakable.',
          },
          {
            name: 'Visual Balance',
            category: 'Composition',
            howItApplies:
              'The visual weight of elements, tones, and open space creates an intentional sense of stability and framing.',
            takeaway:
              'Balanced proportions make interfaces, graphics, and photos feel calm and effortless to scan.',
          },
        ]
      : designPrinciples;

  const nonUiNotice =
    isValidInterface || options.sourceType === 'image'
      ? ''
      : sanitizeText(parsed.nonUiNotice, 320) ||
        'This URL could not be fully accessed right now. Please try another public website link or upload a screenshot of the page instead.';

  return {
    isValidInterface,
    analysisMode,
    pageType,
    summary,
    overallScore,
    followedCount,
    partialCount,
    missedCount,
    totalCount,
    principles,
    topFixes,
    detectedDetails,
    designPrinciples: finalDesignPrinciples,
    nonUiNotice,
    sourceType: options.sourceType,
    scannedUrl: options.scannedUrl,
    ...(options.screenshotDataUrl
      ? { screenshotDataUrl: options.screenshotDataUrl }
      : {}),
  };
}

function extractErrorDetails(err: unknown): { status: number; message: string } {
  const errObj = err as { status?: number; code?: number; message?: string };
  const rawMessage = typeof errObj?.message === 'string' ? errObj.message : '';
  const code = errObj?.status ?? errObj?.code ?? 500;

  if (
    code === 401 ||
    code === 403 ||
    rawMessage.includes('API_KEY_INVALID') ||
    rawMessage.includes('PERMISSION_DENIED')
  ) {
    return {
      status: 403,
      message:
        'Please verify your Gemini API key in Settings > Secrets and try scanning again.',
    };
  }
  if (code === 429 || rawMessage.includes('RESOURCE_EXHAUSTED')) {
    return {
      status: 429,
      message:
        'Scan rate limit reached. Please wait a moment and try again, or check your API quota in Settings > Secrets.',
    };
  }
  if (code === 404 || rawMessage.includes('NOT_FOUND')) {
    return {
      status: 502,
      message: 'The vision analysis model could not be reached. Please try again.',
    };
  }
  return {
    status: 502,
    message: 'Unable to analyze this screenshot right now. Please try again.',
  };
}

async function startServer() {
  const app = express();

  app.disable('x-powered-by');
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.use(express.json({ limit: '15mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/scan-ux', async (req, res) => {
    const ai = createGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'Scanning requires a Gemini API key. Add GEMINI_API_KEY in Settings > Secrets to enable live screenshot audits.',
      });
      return;
    }

    const body = req.body as {
      imageBase64?: unknown;
      mimeType?: unknown;
      context?: unknown;
    } | null;

    const rawBase64 =
      typeof body?.imageBase64 === 'string' ? body.imageBase64.trim() : '';

    const strippedBase64 = rawBase64
      .replace(/^data:image\/[a-zA-Z0-9.+_-]+;base64,/, '')
      .replace(/\s+/g, '');
    if (
      !strippedBase64 ||
      strippedBase64.length < 32 ||
      !/^[A-Za-z0-9+/=]+$/.test(strippedBase64)
    ) {
      res.status(400).json({
        error: 'The uploaded image data is invalid. Please choose another image.',
      });
      return;
    }

    const imageBuffer = Buffer.from(strippedBase64, 'base64');
    if (imageBuffer.length === 0 || imageBuffer.length > MAX_IMAGE_BYTES) {
      res.status(400).json({
        error: 'Please upload an image smaller than 8 MB.',
      });
      return;
    }

    // Auto-detect real image MIME from file header so renamed/mismatched files always scan cleanly
    const detectedMime = detectMimeFromMagicBytes(imageBuffer);
    if (!detectedMime || !ALLOWED_MIME_TYPES.has(detectedMime)) {
      res.status(400).json({
        error: 'Please upload a PNG, JPEG, WebP, or GIF image.',
      });
      return;
    }

    const userContext = sanitizeText(body?.context, 240);

    const catalogLines = AUDIT_CATALOG.map(
      (p) => `- ${p.id} (${p.name}): ${p.criteria}`
    ).join('\n');

    const promptText = [
      'Analyze this uploaded image carefully. NEVER reject any image or report an error—every image demonstrates real UX or visual design principles.',
      userContext ? `User note about the image: "${userContext}"` : '',
      '',
      'CASE 1 — If the image IS a website, web app, mobile UI, dashboard, or wireframe screenshot:',
      '- Set isValidInterface to true, analysisMode to "ux-audit", nonUiNotice to "", designPrinciples to [].',
      '- Fill detectedDetails with 3 to 5 concise facts about what the screen shows.',
      '- Return an entry for EVERY single ID in this list (all 18 IDs, no omissions, no invented IDs):',
      catalogLines,
      '',
      'Be honest, grounded strictly in what is visibly shown:',
      '- "followed": clearly and consistently applied on this screen.',
      '- "partial": somewhat applied or inconsistent across sections.',
      '- "missed": clearly violated or absent where needed.',
      'Reference specific visible elements (buttons, navbar, headline, card spacing, contrast, alignment) in every observation.',
      '',
      'CASE 2 — If the image is ANY other image (portrait, person, object, nature, animal, food, product photo, architecture, logo, artwork, or everyday photo):',
      '- Set isValidInterface to true, analysisMode to "design-principles", nonUiNotice to "", topFixes to [].',
      '- Set pageType to an engaging, accurate label (e.g., "Portrait Photography", "Nature & Composition", "Product Photography", "Logo & Brand Graphic", "Everyday Scene").',
      '- Write 2 clear, insightful sentences in summary describing what the image shows and highlighting the standout design/composition principle visible in it.',
      '- Populate designPrinciples with 3 to 5 genuinely relevant design, composition, photography, Gestalt, or visual principles spotted directly in the image (for example: Golden Ratio, Rule of Thirds, Figure–Ground, Leading Lines, Symmetry & Balance, Negative Space, Color Harmony, Focal Point / Von Restorff Effect, Contrast, Visual Rhythm, Law of Proximity, Scale & Proportion).',
      '- For each principle in designPrinciples: write a crisp howItApplies tied specifically to what is visible in the photo (e.g., where the subject sits along the Golden Ratio spiral or thirds grid, how foreground separates from background), plus a 1-sentence takeaway explaining how designers commonly use that principle in photography, branding, or UI/UX.',
      '- Populate detectedDetails with 3 to 4 brief factual visual observations (subject, framing, lighting, color palette).',
      '- Leave principles as [] in CASE 2.',
    ]
      .filter(Boolean)
      .join('\n');

    try {
      const parsed = await runGeminiAuditWithFallback(ai, {
        systemInstruction:
          'You are an insightful principal product designer and visual design educator. You NEVER reject or show errors for any uploaded image. For UI/UX screenshots, deliver an objective 18-principle UX heuristic audit. For any general photo, person, object, landscape, artwork, or logo, warmly and accurately spot the real UX, design, composition, photography, and Gestalt principles visible inside it (such as Golden Ratio, Rule of Thirds, Figure–Ground, Leading Lines, Contrast, Visual Hierarchy, Balance, Law of Proximity, or Color Harmony) and explain clearly how each applies.',
        input: [
          {
            type: 'image',
            mime_type: detectedMime,
            data: strippedBase64,
          },
          {
            type: 'text',
            text: promptText,
          },
        ],
      });

      res.json(
        buildAuditResult(parsed, {
          sourceType: 'image',
          fallbackPageType: 'Visual Composition',
          fallbackSummary:
            'Image analyzed for the UX, composition, and visual design principles visible within it.',
        })
      );
    } catch (err) {
      const { status, message } = extractErrorDetails(err);
      res.status(status).json({ error: message });
    }
  });

  // Fast home screen screenshot capture for live website URLs (SSRF-guarded)
  app.post('/api/capture-url', async (req, res) => {
    const body = req.body as { url?: unknown } | null;
    const validation = await validatePublicWebsiteUrl(body?.url);
    if (!validation.ok) {
      res.status(400).json({ error: validation.error });
      return;
    }

    const captured = await captureWebpageScreenshot(validation.normalizedUrl);
    if (!captured) {
      res.json({
        captured: false,
        scannedUrl: validation.normalizedUrl,
      });
      return;
    }

    res.json({
      captured: true,
      scannedUrl: captured.finalUrl,
      pageTitle: captured.pageTitle,
      mimeType: captured.mimeType,
      imageBase64: captured.base64,
      screenshotDataUrl: captured.dataUrl,
    });
  });

  app.post('/api/scan-url', async (req, res) => {
    const ai = createGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'Scanning requires a Gemini API key. Add GEMINI_API_KEY in Settings > Secrets to enable live website audits.',
      });
      return;
    }

    const body = req.body as { url?: unknown } | null;
    const validation = await validatePublicWebsiteUrl(body?.url);
    if (!validation.ok) {
      res.status(400).json({ error: validation.error });
      return;
    }

    const { normalizedUrl, hostname } = validation;

    const catalogLines = AUDIT_CATALOG.map(
      (p) => `- ${p.id} (${p.name}): ${p.criteria}`
    ).join('\n');

    // Step 1: Capture a real screenshot of the webpage's home screen
    const captured = await captureWebpageScreenshot(normalizedUrl);
    const effectiveUrl = captured?.finalUrl || normalizedUrl;

    if (captured) {
      const screenshotPromptText = [
        `This is a freshly captured home screen screenshot of the live website ${effectiveUrl}${captured.pageTitle ? ` (page title: "${captured.pageTitle}")` : ''}.`,
        'Inspect the actual visual screenshot carefully and explain clearly which UI/UX and design principles are used, partially applied, or missed on this page.',
        '',
        '- Set isValidInterface to true, analysisMode to "ux-audit", nonUiNotice to "", designPrinciples to [].',
        '- Set pageType to an accurate short label for the website (e.g., "SaaS Homepage", "E-commerce Storefront", "Portfolio Website", "Developer Docs Homepage").',
        '- Write 2 clear, plain-English sentences in summary describing the page and its biggest UX strengths and opportunities.',
        '- Fill detectedDetails with 3 to 5 concise visual facts about what appears on the home screen.',
        '- Return an entry for EVERY single ID in this list (all 18 IDs, no omissions, no invented IDs):',
        catalogLines,
        '',
        'Be honest and grounded strictly in what is visibly shown in the screenshot:',
        '- "followed": clearly and consistently applied on this screen.',
        '- "partial": somewhat applied or inconsistent across sections.',
        '- "missed": clearly violated or absent where needed.',
        'Reference specific visible elements (navbar links, hero headline, CTA button labels, typography, colors, spacing, cards, contrast, imagery) in every observation, and provide a concise actionable tip in recommendation whenever status is partial or missed.',
      ].join('\n');

      try {
        const parsed = await runGeminiAuditWithFallback(ai, {
          systemInstruction:
            'You are a principal product designer reviewing a live screenshot of a website home screen. Ground every observation strictly in what is visibly shown in the screenshot, evaluate all 18 UX principles accurately, and explain each principle clearly in plain language. Never fabricate unseen elements.',
          input: [
            {
              type: 'image',
              mime_type: captured.mimeType,
              data: captured.base64,
            },
            {
              type: 'text',
              text: screenshotPromptText,
            },
          ],
        });

        res.json(
          buildAuditResult(parsed, {
            sourceType: 'url',
            scannedUrl: effectiveUrl,
            screenshotDataUrl: captured.dataUrl,
            fallbackPageType: 'Website Home Screen',
            fallbackSummary: `Screenshot audit of ${hostname} explaining the UI/UX principles applied on its home screen.`,
          })
        );
        return;
      } catch (err) {
        const { status, message } = extractErrorDetails(err);
        res.status(status).json({ error: message });
        return;
      }
    }

    // Step 2: Fast SSRF-safe HTML snapshot (works reliably in cloud environments without headless Chromium)
    const snapshot = await fetchPageHtmlSnapshot(normalizedUrl);
    if (snapshot) {
      const snapshotPromptText = [
        `Evaluate the live website ${snapshot.finalUrl} using this real extracted page snapshot:`,
        snapshot.title ? `Title: ${snapshot.title}` : '',
        snapshot.description ? `Meta description: ${snapshot.description}` : '',
        `Responsive viewport meta tag present: ${snapshot.hasViewportMeta ? 'Yes' : 'No'}`,
        snapshot.headings.length ? `Main headings: ${snapshot.headings.join(' | ')}` : '',
        snapshot.navLabels.length ? `Navigation items: ${snapshot.navLabels.join(', ')}` : '',
        snapshot.ctaLabels.length ? `Buttons / CTAs: ${snapshot.ctaLabels.join(', ')}` : '',
        `Forms detected: ${snapshot.formCount}`,
        `Images detected: ${snapshot.imageCount} (${snapshot.imagesWithAlt} with alt text)`,
        snapshot.excerpt ? `Visible text excerpt: ${snapshot.excerpt}` : '',
        '',
        'Audit this webpage honestly against ALL 18 UX & design principles below:',
        '- Set isValidInterface to true, analysisMode to "ux-audit", nonUiNotice to "", designPrinciples to [].',
        '- Fill detectedDetails with 3 to 5 concise facts about what the website offers and how it is structured.',
        '- Return an entry for EVERY single ID in this list (all 18 IDs, no omissions, no invented IDs):',
        catalogLines,
        'Reference the actual title, headings, navigation items, buttons, forms, viewport tag, and alt-text coverage in your observations. For purely visual properties not present in HTML (like exact pixel spacing or color contrast), note that clearly.',
      ]
        .filter(Boolean)
        .join('\n');

      try {
        const parsed = await runGeminiAuditWithFallback(ai, {
          systemInstruction:
            'You are a helpful principal product designer auditing a live webpage from its extracted HTML content and structure. Evaluate all 18 UX principles honestly and explain each clearly in plain language. Never fabricate unseen elements.',
          input: snapshotPromptText,
        });

        res.json(
          buildAuditResult(parsed, {
            sourceType: 'url',
            scannedUrl: snapshot.finalUrl,
            fallbackPageType: 'Website Home Page',
            fallbackSummary: `Live audit of ${hostname} explaining the UI/UX principles applied across its headings, navigation, copy, and structure.`,
          })
        );
        return;
      } catch (err) {
        const { status, message } = extractErrorDetails(err);
        res.status(status).json({ error: message });
        return;
      }
    }

    // Step 3: Final fallback using Gemini url_context
    const promptText = [
      `Inspect the live website at ${normalizedUrl} using the URL context tool, analyze its design and user experience, and identify exactly how many UX and design principles are applied on it.`,
      '',
      'Whenever the website can be retrieved (even simple sites, blogs, portfolios, docs, e-commerce, SaaS, or news sites):',
      '- Set isValidInterface to true, analysisMode to "ux-audit", nonUiNotice to "", designPrinciples to [].',
      '- Fill detectedDetails with 3 to 5 concise facts about what the website does and contains.',
      '- Return an entry for EVERY single ID in this list (all 18 IDs, no omissions, no invented IDs):',
      catalogLines,
      '',
      'Be honest and grounded strictly in the actual page content, navigation, structure, headings, CTAs, forms, labels, copy, and user flows retrieved from the URL:',
      '- "followed": clearly and consistently applied on the page.',
      '- "partial": somewhat applied or inconsistent across sections.',
      '- "missed": clearly violated or absent where needed.',
      'Reference specific real elements from the page (exact nav items, headline wording, CTA labels, sections, forms, footer links) in every observation.',
      'For visual-only aspects you cannot verify from markup/content alone (like exact pixel contrast or spacing), note that plainly and evaluate based on observable structural clarity, semantic markup, and content hierarchy.',
      '',
      'Only if the URL completely cannot be accessed, returns an error/block page, or requires login/paywall:',
      '- Set isValidInterface to false, analysisMode to "ux-audit", topFixes to [], designPrinciples to [].',
      '- Set pageType to a descriptive label (e.g., "Login-Protected Website", "Blocked / Restricted Page", "Unreachable URL").',
      '- Write 2 helpful, factual sentences in summary explaining what this site is and why it could not be inspected live.',
      '- Populate detectedDetails with 3 to 5 factual observations about the URL/site.',
      '- Set nonUiNotice to a polite 1-sentence note suggesting trying another public website link or uploading a screenshot instead.',
    ].join('\n');

    try {
      const parsed = await runGeminiAuditWithFallback(ai, {
        systemInstruction:
          'You are a helpful principal product designer. For every accessible website URL, audit its real UX and design principles thoroughly against all 18 principles and clearly identify how many are followed, partial, or missed. Only mark isValidInterface false if the page cannot be accessed at all, and still share helpful factual context about the website. Never fabricate page details.',
        input: promptText,
        tools: [{ type: 'url_context' }],
      });

      res.json(
        buildAuditResult(parsed, {
          sourceType: 'url',
          scannedUrl: normalizedUrl,
          fallbackPageType: 'Website Page',
          fallbackSummary: `Live audit of ${hostname} across core foundational UX pillars and psychology-backed UX laws.`,
        })
      );
    } catch (err) {
      const { status, message } = extractErrorDetails(err);
      res.status(status).json({ error: message });
    }
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(rootDir, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('/{*splat}', (_req, res) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`UX Principle server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
