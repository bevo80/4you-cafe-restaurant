import { randomUUID } from "node:crypto";
import {
  jsonError,
  readLimitedFormData,
  RequestBodyTooLargeError,
} from "@/lib/neon/http";
import { requireOwner, requireSameOrigin } from "@/lib/neon/owner";
import { publicSiteMediaUrl, siteMediaBucket, uploadObject } from "@/lib/neon/storage";

const MAX_MEDIA_BYTES = 4 * 1024 * 1024;
const MAX_REQUEST_BYTES = MAX_MEDIA_BYTES + 128 * 1024;

function isWebp(buffer: Buffer): boolean {
  return (
    buffer.length >= 12 &&
    buffer.toString("ascii", 0, 4) === "RIFF" &&
    buffer.toString("ascii", 8, 12) === "WEBP"
  );
}

export async function POST(request: Request) {
  const originError = requireSameOrigin(request);
  if (originError) return originError;

  const owner = await requireOwner(request);
  if (owner.response) return owner.response;

  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > MAX_REQUEST_BYTES) {
    return Response.json({ error: "Image exceeds the 4 MB limit." }, { status: 413 });
  }

  try {
    const formData = await readLimitedFormData(request, MAX_REQUEST_BYTES);
    const file = formData.get("file");
    if (!(file instanceof File)) {
      return Response.json({ error: "Choose an image to upload." }, { status: 400 });
    }
    if (file.type !== "image/webp" || file.size === 0 || file.size > MAX_MEDIA_BYTES) {
      return Response.json(
        { error: "Upload an optimized WebP image smaller than 4 MB." },
        { status: 400 }
      );
    }

    const body = Buffer.from(await file.arrayBuffer());
    if (!isWebp(body)) {
      return Response.json({ error: "The uploaded file is not a valid WebP image." }, { status: 400 });
    }

    const key = `${new Date().toISOString().slice(0, 10)}/${randomUUID()}.webp`;
    await uploadObject({
      bucket: siteMediaBucket(),
      key,
      body,
      contentType: "image/webp",
      cacheControl: "public, max-age=31536000, immutable",
    });

    return Response.json({ url: publicSiteMediaUrl(key) });
  } catch (error) {
    if (error instanceof RequestBodyTooLargeError) {
      return Response.json({ error: "Image exceeds the 4 MB limit." }, { status: 413 });
    }
    if (error instanceof TypeError || error instanceof SyntaxError) {
      return Response.json({ error: "Image upload form could not be read." }, { status: 400 });
    }
    return jsonError(error, "Could not upload the site image.");
  }
}
