import { describe, expect, it } from "vitest";
import {
  readLimitedFormData,
  RequestBodyTooLargeError,
} from "@/lib/neon/http";

describe("readLimitedFormData", () => {
  it("parses multipart form data within the configured request limit", async () => {
    const formData = new FormData();
    formData.set("name", "Synthetic Guest");
    const request = new Request("https://example.test/api", {
      method: "POST",
      body: formData,
    });

    const parsed = await readLimitedFormData(request, 1024);

    expect(parsed.get("name")).toBe("Synthetic Guest");
  });

  it("rejects oversized request bodies even when content length is absent", async () => {
    const formData = new FormData();
    formData.set("name", "A request larger than the limit");
    const request = new Request("https://example.test/api", {
      method: "POST",
      body: formData,
    });

    await expect(readLimitedFormData(request, 1)).rejects.toBeInstanceOf(
      RequestBodyTooLargeError
    );
  });
});
