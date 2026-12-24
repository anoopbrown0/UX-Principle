export const ACCEPTED_IMAGE_TYPES = [
  'image/png',
  'image/jpeg',
  'image/webp',
  'image/gif',
] as const;

const IMAGE_EXTENSION_RE = /\.(png|jpe?g|webp|gif|bmp|avif|svg|ico|tiff?|heic|heif)$/i;
const MAX_RAW_FILE_BYTES = 25 * 1024 * 1024; // 25 MB pre-compression cap
const MAX_DIMENSION_PX = 1280;
const MAX_DIRECT_SEND_BYTES = 1.5 * 1024 * 1024;

export interface PreparedImagePayload {
  previewDataUrl: string;
  imageBase64: string;
  mimeType: string;
  fileName: string;
}

function normalizeImageMime(rawType: string, fileName: string): string {
  const lower = rawType.trim().toLowerCase();
  if (lower === 'image/jpg' || lower === 'image/pjpeg') return 'image/jpeg';
  if (lower === 'image/x-png') return 'image/png';
  if (lower) return lower;

  const ext = fileName.toLowerCase().match(/\.([a-z0-9]+)$/)?.[1];
  switch (ext) {
    case 'jpg':
    case 'jpeg':
      return 'image/jpeg';
    case 'png':
      return 'image/png';
    case 'webp':
      return 'image/webp';
    case 'gif':
      return 'image/gif';
    case 'svg':
      return 'image/svg+xml';
    case 'bmp':
      return 'image/bmp';
    case 'avif':
      return 'image/avif';
    default:
      return '';
  }
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Could not read the selected image file.'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read the image file.'));
    reader.readAsDataURL(file);
  });
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('The selected file is not a valid image.'));
    img.src = src;
  });
}

export async function prepareScreenshotForScan(
  file: File
): Promise<PreparedImagePayload> {
  const fileName = file.name || 'image.png';
  const normalizedMime = normalizeImageMime(file.type, fileName);
  const looksLikeImage =
    normalizedMime.startsWith('image/') || IMAGE_EXTENSION_RE.test(fileName);

  if (!looksLikeImage) {
    throw new Error('Please choose an image file (PNG, JPEG, WebP, GIF, or photo).');
  }

  if (file.size === 0 || file.size > MAX_RAW_FILE_BYTES) {
    throw new Error('Please select an image smaller than 25 MB.');
  }

  const originalDataUrl = await readFileAsDataUrl(file);
  const isDirectSupported = ACCEPTED_IMAGE_TYPES.includes(
    normalizedMime as (typeof ACCEPTED_IMAGE_TYPES)[number]
  );

  // Keep animated/small GIFs untouched if already under 1.5 MB
  if (normalizedMime === 'image/gif' && file.size <= MAX_DIRECT_SEND_BYTES) {
    const base64 = originalDataUrl.split(',')[1] ?? '';
    return {
      previewDataUrl: originalDataUrl,
      imageBase64: base64,
      mimeType: 'image/gif',
      fileName: file.name || 'image.gif',
    };
  }

  const img = await loadImage(originalDataUrl);
  const naturalWidth = img.naturalWidth || img.width || 1200;
  const naturalHeight = img.naturalHeight || img.height || 1200;
  const largestSide = Math.max(naturalWidth, naturalHeight);
  const scale = largestSide > MAX_DIMENSION_PX ? MAX_DIMENSION_PX / largestSide : 1;

  // Keep small crisp PNG/JPEG/WebP untouched if under 1.5 MB
  if (
    isDirectSupported &&
    normalizedMime !== 'image/gif' &&
    scale === 1 &&
    file.size <= MAX_DIRECT_SEND_BYTES
  ) {
    const base64 = originalDataUrl.split(',')[1] ?? '';
    return {
      previewDataUrl: originalDataUrl,
      imageBase64: base64,
      mimeType: normalizedMime,
      fileName,
    };
  }

  const targetWidth = Math.max(1, Math.round(naturalWidth * scale));
  const targetHeight = Math.max(1, Math.round(naturalHeight * scale));

  const canvas = document.createElement('canvas');
  canvas.width = targetWidth;
  canvas.height = targetHeight;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    if (!isDirectSupported) {
      throw new Error('Could not convert this image format in your browser. Please try PNG or JPEG.');
    }
    const base64 = originalDataUrl.split(',')[1] ?? '';
    return {
      previewDataUrl: originalDataUrl,
      imageBase64: base64,
      mimeType: normalizedMime,
      fileName,
    };
  }

  // Paint a clean light backing when converting transparent PNG/SVG/WebP to JPEG
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, targetWidth, targetHeight);
  ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

  const outputMime = 'image/jpeg';
  let quality = 0.82;
  let compressedDataUrl = canvas.toDataURL(outputMime, quality);

  // Step down quality slightly if the encoded image would still be large
  while (compressedDataUrl.length > 4.5 * 1024 * 1024 && quality > 0.5) {
    quality -= 0.1;
    compressedDataUrl = canvas.toDataURL(outputMime, quality);
  }

  const base64 = compressedDataUrl.split(',')[1] ?? '';

  return {
    previewDataUrl: compressedDataUrl,
    imageBase64: base64,
    mimeType: outputMime,
    fileName: file.name || 'image.jpg',
  };
}
