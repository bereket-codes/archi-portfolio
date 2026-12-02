/**
 * Client-side image preparation for project uploads.
 *
 * Uploads are resized to a maximum edge and re-encoded as JPEG so a 6 MB phone
 * photograph becomes roughly 150–300 KB before it is sent to Supabase Storage.
 */

import { CONFIG_ERROR, isSupabaseConfigured, supabase } from "./supabase";

const MAX_EDGE = 1800;
const FALLBACK_EDGE = 1280;
const TARGET_BYTES = 420_000;
const BUCKET = "project-images";

function render(image: HTMLImageElement, maxEdge: number, quality: number) {
  const scale = Math.min(1, maxEdge / Math.max(image.naturalWidth, image.naturalHeight));
  const width = Math.max(1, Math.round(image.naturalWidth * scale));
  const height = Math.max(1, Math.round(image.naturalHeight * scale));

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;

  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas is not available in this browser.");

  // Flatten transparency onto the paper colour so PNG drawings re-encode cleanly.
  context.fillStyle = "#F7F6F2";
  context.fillRect(0, 0, width, height);
  context.imageSmoothingQuality = "high";
  context.drawImage(image, 0, 0, width, height);

  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error("That image could not be compressed."))),
      "image/jpeg",
      quality,
    );
  });
}

export async function compressImage(file: File): Promise<Blob> {
  const objectUrl = URL.createObjectURL(file);

  try {
    const image = await new Promise<HTMLImageElement>((resolve, reject) => {
      const element = new Image();
      element.onload = () => resolve(element);
      element.onerror = () => reject(new Error("That file could not be decoded as an image."));
      element.src = objectUrl;
    });

    const full = await render(image, MAX_EDGE, 0.82);
    // Only pay for a second pass when the first result is still heavy.
    return full.size <= TARGET_BYTES ? full : render(image, FALLBACK_EDGE, 0.72);
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

/**
 * Compresses a file and uploads it to the public project-images bucket under
 * the owner's folder (the storage policy only accepts writes to `<user-id>/…`).
 * Returns the public URL that is stored on the project.
 */
export async function uploadProjectImage(file: File, userId: string): Promise<string> {
  if (!isSupabaseConfigured) throw new Error(CONFIG_ERROR);

  const blob = await compressImage(file);
  const path = `${userId}/${crypto.randomUUID()}.jpg`;

  const { error } = await supabase.storage
    .from(BUCKET)
    .upload(path, blob, { contentType: "image/jpeg", cacheControl: "31536000" });

  if (error) throw new Error(error.message);

  return supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
}
