/* PAGE — Preparing images a student attaches to a question. */



/* ── Chat UI (Claude / ChatGPT style): message column, rich composer, photo questions ── */
export const COACH_MAX_IMAGES = 4;

export const COACH_MAX_IMAGE_MB = 20;

const IMAGE_FILE = /\.(png|jpe?g|webp|heic|heif|gif|bmp)$/i;

export const isImageFile = (file) => file.type.startsWith("image/") || IMAGE_FILE.test(file.name);

const readAsDataURL = (blob) => new Promise((resolve, reject) => {
  const reader = new FileReader();
  reader.onload = () => resolve(reader.result);
  reader.onerror = () => reject(reader.error);
  reader.readAsDataURL(blob);
});

/* Draws the (already upright) bitmap on white, at most maxSide px on its longest side. */
function drawScaled(bitmap, maxSide, quality) {
  const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", quality);
}

/* Photos are shrunk in the browser (the server reads 2000 px at most), which keeps uploads small. */
export async function prepareImageAttachment(file) {
  if (file.size > COACH_MAX_IMAGE_MB * 1024 * 1024) throw new Error(`${file.name} is larger than ${COACH_MAX_IMAGE_MB} MB`);
  try {
    const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
    const data = drawScaled(bitmap, 2000, 0.9);
    const thumb = drawScaled(bitmap, 1200, 0.85);
    bitmap.close?.();
    return { data: data.slice(data.indexOf(",") + 1), mime_type: "image/jpeg", thumb };
  } catch {
    // Formats the browser cannot draw (e.g. HEIC outside Safari): let the server try.
    const url = await readAsDataURL(file);
    return { data: url.slice(url.indexOf(",") + 1), mime_type: null, thumb: null };
  }
}
