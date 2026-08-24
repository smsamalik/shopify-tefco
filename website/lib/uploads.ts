import { randomUUID } from "crypto";
import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { ALLOWED_UPLOAD_MIME, MAX_UPLOAD_BYTES } from "@/lib/validation";

function uploadRoot() {
  const dir = process.env.UPLOAD_DIR || "./data/uploads";
  // turbopackIgnore: this path is env-configurable by design (see
  // .env.example UPLOAD_DIR) — it intentionally can't be statically known
  // at build time. Deploy to a persistent-disk Node server, not a
  // serverless/edge runtime with an ephemeral filesystem (see README).
  return path.isAbsolute(dir) ? dir : path.join(/* turbopackIgnore: true */ process.cwd(), dir);
}

export type StoredFile = {
  originalName: string;
  storedName: string;
  mimeType: string;
  size: number;
};

/**
 * Validates and persists an uploaded File to disk OUTSIDE the public/
 * directory, under a random UUID filename (never trusting the original
 * filename for the on-disk path). Documents are only ever served back
 * through the authenticated admin download route — never via a static URL.
 */
export async function storeUploadedFile(file: File, subfolder: string): Promise<StoredFile> {
  if (!ALLOWED_UPLOAD_MIME.has(file.type)) {
    throw new Error(`Unsupported file type: ${file.type || "unknown"}`);
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    throw new Error(`File exceeds the ${MAX_UPLOAD_BYTES / (1024 * 1024)}MB limit`);
  }

  const ext = extensionFor(file.type);
  const storedName = `${randomUUID()}${ext}`;
  const dir = path.join(uploadRoot(), subfolder);
  await mkdir(dir, { recursive: true });

  const buffer = Buffer.from(await file.arrayBuffer());
  // Path is dynamic (env-configurable UPLOAD_DIR), which is fine for this
  // app's intended deployment target: a persistent-disk Node server. It is
  // NOT compatible with ephemeral serverless filesystems (see README).
  await writeFile(path.join(/* turbopackIgnore: true */ dir, storedName), buffer);

  return {
    originalName: file.name.slice(0, 255),
    storedName,
    mimeType: file.type,
    size: file.size,
  };
}

export function resolveStoredFilePath(subfolder: string, storedName: string) {
  // storedName is always a UUID we generated — safe to join directly.
  return path.join(uploadRoot(), subfolder, storedName);
}

function extensionFor(mime: string) {
  switch (mime) {
    case "image/jpeg":
      return ".jpg";
    case "image/png":
      return ".png";
    case "image/webp":
      return ".webp";
    case "application/pdf":
      return ".pdf";
    default:
      return "";
  }
}
