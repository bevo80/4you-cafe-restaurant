export class RequestBodyTooLargeError extends Error {
  constructor() {
    super("Request body exceeds the allowed size.");
    this.name = "RequestBodyTooLargeError";
  }
}

export async function readLimitedFormData(
  request: Request,
  maximumBytes: number
): Promise<FormData> {
  const contentLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > maximumBytes) {
    throw new RequestBodyTooLargeError();
  }

  if (!request.body) {
    throw new TypeError("Form request body is missing.");
  }
  const contentType = request.headers.get("content-type");
  if (!contentType) {
    throw new TypeError("Form request content type is missing.");
  }

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let totalBytes = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      totalBytes += value.byteLength;
      if (totalBytes > maximumBytes) {
        throw new RequestBodyTooLargeError();
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  const body = Buffer.concat(chunks.map((chunk) => Buffer.from(chunk)));
  const formRequest = new Request(request.url, {
    method: request.method,
    headers: { "content-type": contentType },
    body,
  });
  return formRequest.formData();
}

export function jsonError(error: unknown, message = "Request failed."): Response {
  console.error(message, error);
  return Response.json({ error: message }, { status: 500 });
}

export function serviceUnavailable(message: string): Response {
  return Response.json({ error: message }, { status: 503 });
}
