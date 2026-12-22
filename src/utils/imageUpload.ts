export const ACCEPTED_IMAGE_TYPES = [
  'image/png',
  'image/jpeg',
  'image/webp',
  'image/gif',
] as const;

const MAX_RAW_FILE_BYTES = 12 * 1024 * 1024; // 12 MB pre-compression cap
const MAX_DIMENSION_PX = 1600;

export interface PreparedImagePayload {
  previewDataUrl: string;
  imageBase64: string;
  mimeType: string;
  fileName: string;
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
  if (!ACCEPTED_IMAGE_TYPES.includes(file.type as (typeof ACCEPTED_IMAGE_TYPES)[number])) {
    throw new Error('Please upload a PNG, JPEG, WebP, or GIF screenshot.');
  }

  if (file.size === 0 || file.size > MAX_RAW_FILE_BYTES) {
    throw new Error('Please select an image smaller than 12 MB.');
  }

  const originalDataUrl = await readFileAsDataUrl(file);

  // Keep animated/small GIFs untouched if already under 3 MB
  if (file.type === 'image/gif' && file.size <= 3 * 1024 * 1024) {
    const base64 = originalDataUrl.split(',')[1] ?? '';
    return {
      previewDataUrl: originalDataUrl,
      imageBase64: base64,
      mimeType: 'image/gif',
      fileName: file.name || 'screenshot.gif',
    };
  }

  const img = await loadImage(originalDataUrl);
  const largestSide = Math.max(img.naturalWidth, img.naturalHeight);
  const scale = largestSide > MAX_DIMENSION_PX ? MAX_DIMENSION_PX / largestSide : 1;

  // Keep small crisp PNG/JPEG/WebP untouched if under 3.5 MB
  if (scale === 1 && file.size <= 3.5 * 1024 * 1024) {
    const base64 = originalDataUrl.split(',')[1] ?? '';
    return {
      previewDataUrl: originalDataUrl,
      imageBase64: base64,
      mimeType: file.type,
      fileName: file.name || 'screenshot.png',
    };
  }

  const targetWidth = Math.max(1, Math.round(img.naturalWidth * scale));
  const targetHeight = Math.max(1, Math.round(img.naturalHeight * scale));

  const canvas = document.createElement('canvas');
  canvas.width = targetWidth;
  canvas.height = targetHeight;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    const base64 = originalDataUrl.split(',')[1] ?? '';
    return {
      previewDataUrl: originalDataUrl,
      imageBase64: base64,
      mimeType: file.type,
      fileName: file.name || 'screenshot.png',
    };
  }

  // Paint a clean light backing when converting large PNGs with transparency to JPEG
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, targetWidth, targetHeight);
  ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

  const outputMime = 'image/jpeg';
  const compressedDataUrl = canvas.toDataURL(outputMime, 0.88);
  const base64 = compressedDataUrl.split(',')[1] ?? '';

  return {
    previewDataUrl: compressedDataUrl,
    imageBase64: base64,
    mimeType: outputMime,
    fileName: file.name || 'screenshot.jpg',
  };
}
