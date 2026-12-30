// In-browser image helpers for the photo tools. Nothing is uploaded.
export function drawFrame(canvas, image, { zoom, x, y }, fit, transparent = false) {
  const { width, height } = canvas;
  const pick = fit === 'contain' ? Math.min : Math.max;
  const scale = pick(width / image.width, height / image.height) * zoom;
  const w = image.width * scale;
  const h = image.height * scale;
  const context = canvas.getContext('2d');
  context.clearRect(0, 0, width, height);
  if (!transparent) {
    context.fillStyle = '#fff';
    context.fillRect(0, 0, width, height);
  }
  context.imageSmoothingQuality = 'high';
  context.drawImage(image, (width - w) / 2 + x * width, (height - h) / 2 + y * height, w, h);
}

const toBlob = (canvas, quality, type = 'image/jpeg') => new Promise((resolve) => canvas.toBlob(resolve, type, quality));

// Writes the print resolution into the JPEG header, so the photo prints at its real size.
async function setDPI(blob, dpi) {
  const bytes = new Uint8Array(await blob.arrayBuffer());
  if (bytes[3] !== 0xe0) return blob; // no JFIF header
  bytes.set([1, dpi >> 8, dpi & 255, dpi >> 8, dpi & 255], 13);
  return new Blob([bytes], { type: 'image/jpeg' });
}

// Returns an image file. A JPEG or WebP loses quality until it fits under maxKB (if given).
export async function exportFrame(image, { width, height, view, fit, maxKB, dpi, type = 'image/jpeg', quality = 0.92, transparent }) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  drawFrame(canvas, image, view, fit, transparent && type !== 'image/jpeg');
  let q = quality;
  let blob = await toBlob(canvas, q, type);
  while (maxKB && type !== 'image/png' && blob.size > maxKB * 1024 && q > 0.3) {
    q -= 0.07;
    blob = await toBlob(canvas, q, type);
  }
  return dpi ? setDPI(blob, dpi) : blob;
}

// A copy of the image, at most `max` px on a side, turned, mirrored and adjusted.
// brightness and contrast run from -100 to 100. Pixels lighter than `clean` become see-through.
export function adjustImage(image, { turns = 0, flip = false, brightness = 0, contrast = 0, clean = 0 }, max = 2400) {
  const scale = Math.min(1, max / Math.max(image.width, image.height));
  const w = Math.max(1, Math.round(image.width * scale));
  const h = Math.max(1, Math.round(image.height * scale));
  const canvas = document.createElement('canvas');
  canvas.width = turns % 2 ? h : w;
  canvas.height = turns % 2 ? w : h;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  context.translate(canvas.width / 2, canvas.height / 2);
  if (flip) context.scale(-1, 1);
  context.rotate((turns * Math.PI) / 2);
  context.drawImage(image, -w / 2, -h / 2, w, h);
  if (brightness || contrast || clean) {
    const pixels = context.getImageData(0, 0, canvas.width, canvas.height);
    const d = pixels.data;
    const c = contrast * 2.55;
    const factor = (259 * (c + 255)) / (255 * (259 - c));
    const table = new Uint8ClampedArray(256);
    for (let v = 0; v < 256; v += 1) table[v] = factor * (v - 128) + 128 + brightness * 1.28;
    for (let i = 0; i < d.length; i += 4) {
      d[i] = table[d[i]];
      d[i + 1] = table[d[i + 1]];
      d[i + 2] = table[d[i + 2]];
      if (clean && 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2] > clean) d[i + 3] = 0;
    }
    context.putImageData(pixels, 0, 0);
  }
  return canvas;
}

export function saveBlob(blob, name) {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}
