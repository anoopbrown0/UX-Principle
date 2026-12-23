import 'dotenv/config';
import dns from 'dns/promises';
import express from 'express';
import fs from 'fs';
import net from 'net';
import path from 'path';
import { fileURLToPath } from 'url';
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

const MAX_IMAGE_BYTES = 6 * 1024 * 1024; // 6 MB decoded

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

function hasMatchingImageMagicBytes(buf: Buffer, mimeType: string): boolean {
  if (buf.length < 12) return false;
  switch (mimeType) {
    case 'image/png':
      return (
        buf[0] === 0x89 &&
        buf[1] === 0x50 &&
        buf[2] === 0x4e &&
        buf[3] === 0x47
      );
    case 'image/jpeg':
      return buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
    case 'image/gif':
      return (
        buf[0] === 0x47 &&
        buf[1] === 0x49 &&
        buf[2] === 0x46 &&
        buf[3] === 0x38
      );
    case 'image/webp':
      return (
        buf.toString('ascii', 0, 4) === 'RIFF' &&
        buf.toString('ascii', 8, 12) === 'WEBP'
      );
    default:
      return false;
  }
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
        'True if the image shows a website, web app, mobile UI, wireframe, or product interface screenshot; false if it is unrelated (e.g., landscape photo or blank image).',
    },
    pageType: {
      type: 'string',
      description:
        'Short label for the interface type detected (e.g., SaaS Landing Page, E-commerce Store, Dashboard, Mobile App Screen, Portfolio).',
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
    nonUiNotice: {
      type: 'string',
      description:
        'When isValidInterface is false, a polite 1-sentence note telling the user this appears to be a generic image or non-UI/UX website and asking them to upload a relevant website, app screen, or UI/UX link instead. Empty string when isValidInterface is true.',
    },
  },
  required: [
    'isValidInterface',
    'pageType',
    'summary',
    'principles',
    'topFixes',
    'detectedDetails',
    'nonUiNotice',
  ],
};

interface RawPrincipleResult {
  id?: unknown;
  status?: unknown;
  observation?: unknown;
  recommendation?: unknown;
}

interface RawScanResponse {
  isValidInterface?: unknown;
  pageType?: unknown;
  summary?: unknown;
  principles?: unknown;
  topFixes?: unknown;
  detectedDetails?: unknown;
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
  const trimmed = rawInput.trim();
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
  if (labels.length < 2 || !/^[a-z]{2,}$/.test(tld)) {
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
    // Allow Gemini url_context to handle transient local DNS limits only if hostname syntax is clearly public
  }

  return {
    ok: true,
    normalizedUrl: parsed.toString(),
    hostname,
  };
}

function buildAuditResult(
  parsed: RawScanResponse,
  options: {
    sourceType: 'image' | 'url';
    scannedUrl?: string;
    fallbackPageType: string;
    fallbackSummary: string;
  }
) {
  const isValidInterface = parsed.isValidInterface !== false;
  const pageType =
    sanitizeText(parsed.pageType, 80) || options.fallbackPageType;
  const summary =
    sanitizeText(parsed.summary, 600) || options.fallbackSummary;

  const rawPrinciples = Array.isArray(parsed.principles)
    ? (parsed.principles as RawPrincipleResult[])
    : [];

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

  const overallScore = isValidInterface
    ? Math.round(((followedCount + partialCount * 0.5) / totalCount) * 100)
    : 0;

  const topFixes = Array.isArray(parsed.topFixes)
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

  const defaultNonUiNotice =
    options.sourceType === 'url'
      ? 'This looks like a non-UI/UX website or a page without an inspectable interface. Please try a relevant UI/UX website link or upload a screenshot of a web or app screen instead.'
      : 'This looks like a generic image rather than a website or app interface. Please upload a relevant UI/UX screenshot, wireframe, or product screen instead.';

  const nonUiNotice = isValidInterface
    ? ''
    : sanitizeText(parsed.nonUiNotice, 320) || defaultNonUiNotice;

  return {
    isValidInterface,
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
    nonUiNotice,
    sourceType: options.sourceType,
    scannedUrl: options.scannedUrl,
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

  app.use(express.json({ limit: '10mb' }));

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

    const rawMime = typeof body?.mimeType === 'string' ? body.mimeType.trim() : '';
    const rawBase64 =
      typeof body?.imageBase64 === 'string' ? body.imageBase64.trim() : '';

    if (!ALLOWED_MIME_TYPES.has(rawMime)) {
      res.status(400).json({
        error: 'Please upload a PNG, JPEG, WebP, or GIF image screenshot.',
      });
      return;
    }

    const strippedBase64 = rawBase64.replace(/^data:image\/[a-zA-Z+]+;base64,/, '');
    if (
      !strippedBase64 ||
      strippedBase64.length < 32 ||
      !/^[A-Za-z0-9+/=]+$/.test(strippedBase64)
    ) {
      res.status(400).json({
        error: 'The uploaded image data is invalid. Please choose another screenshot.',
      });
      return;
    }

    const imageBuffer = Buffer.from(strippedBase64, 'base64');
    if (imageBuffer.length === 0 || imageBuffer.length > MAX_IMAGE_BYTES) {
      res.status(400).json({
        error: 'Please upload a screenshot smaller than 6 MB.',
      });
      return;
    }

    if (!hasMatchingImageMagicBytes(imageBuffer, rawMime)) {
      res.status(400).json({
        error:
          'The file contents do not match the selected image format. Please upload a valid screenshot.',
      });
      return;
    }

    const userContext = sanitizeText(body?.context, 240);

    const catalogLines = AUDIT_CATALOG.map(
      (p) => `- ${p.id} (${p.name}): ${p.criteria}`
    ).join('\n');

    const promptText = [
      'Audit this screenshot rigorously against every UX principle listed below.',
      userContext ? `User note about the page: "${userContext}"` : '',
      '',
      'If the image IS a website, app screen, dashboard, or UI wireframe:',
      '- Set isValidInterface to true, nonUiNotice to "", and fill detectedDetails with 3 to 5 concise facts about what the screen shows.',
      '- Return an entry for EVERY single ID in this list (all 18 IDs, no omissions, no invented IDs):',
      catalogLines,
      '',
      'Be honest, grounded strictly in what is visibly shown in the image:',
      '- "followed": clearly and consistently applied on this screen.',
      '- "partial": somewhat applied or inconsistent across sections.',
      '- "missed": clearly violated or absent where needed.',
      'Reference specific visible elements (buttons, navbar, headline, card spacing, contrast, alignment) in every observation.',
      '',
      'If the image is NOT a UI/UX interface (e.g., generic photo, portrait, pet, nature, food, meme, product photo, document, or illustration):',
      '- NEVER simply say "UI is not found." Always provide helpful information about what the image actually contains.',
      '- Set isValidInterface to false.',
      '- Set pageType to a clear friendly label (e.g., "Generic Photo · Nature", "Portrait Photo", "Product Photo", "Document Scan", "Illustration").',
      '- Write 2 genuinely informative sentences in summary describing the subject, setting, visual composition, colors, and notable details.',
      '- Populate detectedDetails with 3 to 5 factual observations about the image.',
      '- Set nonUiNotice to a polite 1-sentence note explaining it is a generic/non-UI image and asking the user to upload a relevant website or app UI screenshot instead.',
      '- Leave topFixes empty ([]).',
    ]
      .filter(Boolean)
      .join('\n');

    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        system_instruction:
          'You are a helpful principal product designer. When given a UI/UX screenshot, perform an objective, evidence-based UX heuristic audit. When given a generic or non-UI image, describe what the image shows clearly and accurately (never just say "UI not found"), politely note that it is a generic image, and ask the user to upload a relevant UI/UX screenshot instead.',
        input: [
          {
            type: 'image',
            mime_type: rawMime,
            data: strippedBase64,
          },
          {
            type: 'text',
            text: promptText,
          },
        ],
        generation_config: {
          thinking_level: 'medium',
        },
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: AUDIT_RESPONSE_SCHEMA,
        },
        store: false,
      });

      const rawOutput = interaction.output_text?.trim();
      if (!rawOutput) {
        res.status(502).json({
          error: 'No audit result was returned for this image. Please try again.',
        });
        return;
      }

      let parsed: RawScanResponse;
      try {
        parsed = JSON.parse(extractJsonObject(rawOutput)) as RawScanResponse;
      } catch {
        res.status(502).json({
          error: 'The scan response could not be parsed. Please try again.',
        });
        return;
      }

      res.json(
        buildAuditResult(parsed, {
          sourceType: 'image',
          fallbackPageType: 'Web Interface Screenshot',
          fallbackSummary:
            'Screenshot analyzed across core foundational UX pillars and psychology-backed UX laws.',
        })
      );
    } catch (err) {
      const { status, message } = extractErrorDetails(err);
      res.status(status).json({ error: message });
    }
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

    const promptText = [
      `Inspect the live website at ${normalizedUrl} using the URL context tool, and audit its UX rigorously against every principle listed below.`,
      '',
      'If the URL resolves to a scannable website or web app interface:',
      '- Set isValidInterface to true, nonUiNotice to "", and fill detectedDetails with 3 to 5 concise facts about what the website does and shows.',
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
      'If the URL is NOT a UI/UX-based website interface (e.g., raw API/JSON endpoint, plain text file, parked domain, empty/placeholder page, pure document feed, login/paywall wall, or unreachable page):',
      '- NEVER simply say "UI is not found." Always provide helpful information about what the link or site actually is and what you could observe about it.',
      '- Set isValidInterface to false.',
      '- Set pageType to a descriptive label (e.g., "Non-UI/UX Website · Parked Domain", "Raw Data / API Endpoint", "Plain Text Page", "Login-Protected Website", "Placeholder Website").',
      '- Write 2 genuinely informative sentences in summary explaining what this URL/page is about and why a full UX audit could not be performed.',
      '- Populate detectedDetails with 3 to 5 factual observations about the URL, domain, content, or access status.',
      '- Set nonUiNotice to a polite 1-sentence note letting the user know it appears to be a non-UI/UX website (or lacks an inspectable interface) and asking them to share a relevant UI/UX website link or upload a screenshot instead.',
      '- Leave topFixes empty ([]).',
    ].join('\n');

    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        system_instruction:
          'You are a helpful principal product designer. When given a live UI/UX website URL, conduct an objective, evidence-based UX audit grounded in retrieved page content. When given a non-UI/UX website, generic resource, parked domain, or restricted page, always share clear, factual information about what it is (never just say "UI not found"), politely note it is not a UI/UX-based website, and ask the user to submit a relevant one or upload a screenshot instead. Never fabricate page details.',
        input: promptText,
        tools: [{ type: 'url_context' }],
        generation_config: {
          thinking_level: 'medium',
        },
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: AUDIT_RESPONSE_SCHEMA,
        },
        store: false,
      });

      const rawOutput = interaction.output_text?.trim();
      if (!rawOutput) {
        res.status(502).json({
          error: `Could not retrieve or analyze ${hostname}. You can upload a screenshot of the page instead.`,
        });
        return;
      }

      let parsed: RawScanResponse;
      try {
        parsed = JSON.parse(extractJsonObject(rawOutput)) as RawScanResponse;
      } catch {
        res.status(502).json({
          error:
            'The website analysis response could not be parsed. Please try again or upload a screenshot.',
        });
        return;
      }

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
