/**
 * Shared Nano Banana 2 image generation client.
 * Calls google/gemini-3.1-flash-image-preview via OpenRouter.
 *
 * Handles all 5 known response formats from OpenRouter/Gemini,
 * retries on transient failures, and escalates prompt on text-only responses.
 */

const NANO_BANANA_MODEL = "google/gemini-3.1-flash-image-preview";
const OPENROUTER_ENDPOINT = "https://openrouter.ai/api/v1/chat/completions";
const MAX_RETRIES_DEFAULT = 3;
const FETCH_TIMEOUT_MS = 120_000;

function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/* ─── Multi-format image extractor ─── */

interface ExtractedImage {
  imageBase64: string;
  mimeType: string;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function extractImageFromContent(content: any): ExtractedImage | null {
  let imageBase64: string | null = null;
  let mimeType = "image/png";

  // FORMAT 1: Array of parts with type === "image_url"
  if (Array.isArray(content)) {
    for (const part of content) {
      if (part?.type === "image_url" && part.image_url?.url) {
        let imgData: string = part.image_url.url;
        if (imgData.startsWith("data:")) {
          const mimeMatch = imgData.match(/^data:image\/(png|jpeg|webp);base64,/);
          if (mimeMatch) mimeType = `image/${mimeMatch[1]}`;
          imgData = imgData.split(",", 2)[1];
        }
        imageBase64 = imgData;
        break;
      }
    }
  }

  // FORMAT 2: Array of parts with inline_data (Gemini native)
  if (!imageBase64 && Array.isArray(content)) {
    for (const part of content) {
      if (part?.inline_data?.data) {
        imageBase64 = part.inline_data.data;
        if (part.inline_data.mime_type) mimeType = part.inline_data.mime_type;
        break;
      }
    }
  }

  // FORMAT 3: Array of parts with type === "image" and source.data
  if (!imageBase64 && Array.isArray(content)) {
    for (const part of content) {
      if (part?.type === "image" && part.source?.data) {
        imageBase64 = part.source.data;
        if (part.source.media_type) mimeType = part.source.media_type;
        break;
      }
    }
  }

  // FORMAT 4: Raw base64 string (long string, no spaces near start)
  if (!imageBase64 && typeof content === "string") {
    const clean = content.trim();
    if (clean.length > 1000 && !clean.substring(0, 100).includes(" ")) {
      try {
        Buffer.from(clean.substring(0, 100), "base64"); // quick validity check
        imageBase64 = clean;
      } catch {
        // Not valid base64
      }
    }
  }

  // FORMAT 5: String content containing a data URI
  if (!imageBase64 && typeof content === "string" && content.includes("data:image")) {
    const mimeMatch = content.match(/data:image\/(png|jpeg|webp);base64,/);
    if (mimeMatch) {
      mimeType = `image/${mimeMatch[1]}`;
      const b64Part = content.split("base64,", 2)[1]?.split(/["'\s]/)[0];
      if (b64Part && b64Part.length > 1000) {
        imageBase64 = b64Part;
      }
    }
  }

  if (!imageBase64) return null;

  // Validate base64 is non-trivial (> 1KB decoded)
  try {
    const buf = Buffer.from(imageBase64, "base64");
    if (buf.length < 1000) return null;
  } catch {
    return null;
  }

  return { imageBase64, mimeType };
}

/* ─── Main export ─── */

export async function generateWithNanaBanana(
  prompt: string,
  maxRetries = MAX_RETRIES_DEFAULT,
): Promise<{ imageBase64: string; mimeType: string }> {
  if (!process.env.OPENROUTER_API_KEY) {
    throw new Error("OPENROUTER_API_KEY not configured");
  }

  // Prefix to force image generation — without this, the model often
  // returns a text description instead of an actual image.
  let fullPrompt = prompt.toLowerCase().startsWith("generate")
    ? prompt
    : `Generate a photograph: ${prompt}`;

  let lastError = "";

  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      const response = await fetch(OPENROUTER_ENDPOINT, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
          "HTTP-Referer": "https://tutero.ai",
        },
        body: JSON.stringify({
          model: NANO_BANANA_MODEL,
          modalities: ["text", "image"],
          messages: [{ role: "user", content: fullPrompt }],
        }),
        signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      });

      // Rate limiting — exponential backoff
      if (response.status === 429) {
        const wait = Math.min(2 ** attempt * 5, 30) * 1000;
        console.warn(`[nano-banana] Rate limited. Waiting ${wait / 1000}s (attempt ${attempt + 1}/${maxRetries})...`);
        await sleep(wait);
        continue;
      }

      // Server errors — backoff and retry
      if (response.status >= 500) {
        const wait = Math.min(2 ** attempt * 3, 20) * 1000;
        console.warn(`[nano-banana] Server error ${response.status}. Waiting ${wait / 1000}s...`);
        await sleep(wait);
        continue;
      }

      if (!response.ok) {
        const err = await response.text();
        throw new Error(`Nano Banana 2 failed (${response.status}): ${err.substring(0, 500)}`);
      }

      const data = await response.json();
      const message = data.choices?.[0]?.message;
      const content = message?.content;

      // FORMAT 6: OpenRouter returns images in a separate `images` array
      // (newer Gemini response format, content is null, images has the data)
      const images = message?.images;
      if (!content && Array.isArray(images) && images.length > 0) {
        const extracted = extractImageFromContent(images);
        if (extracted) {
          console.log(`[nano-banana] Success on attempt ${attempt + 1} (images field)`);
          return extracted;
        }
      }

      const extracted = extractImageFromContent(content);

      if (extracted) {
        console.log(`[nano-banana] Success on attempt ${attempt + 1}`);
        return extracted;
      }

      // Text-only response — strengthen prompt and retry
      const preview = typeof content === "string"
        ? content.substring(0, 200)
        : JSON.stringify(content)?.substring(0, 200) ?? "empty";
      console.warn(`[nano-banana] Text-only response (attempt ${attempt + 1}/${maxRetries}): ${preview}`);
      lastError = `Text-only response: ${preview}`;

      if (attempt < maxRetries - 1) {
        fullPrompt = `Generate a high-quality photograph. Output ONLY the image, no text. ${prompt}`;
        await sleep(2000);
        continue;
      }
    } catch (err) {
      if (err instanceof Error && err.name === "TimeoutError") {
        console.warn(`[nano-banana] Timed out (attempt ${attempt + 1}/${maxRetries}). Retrying...`);
        lastError = "Request timed out after 120s";
        await sleep(3000);
        continue;
      }
      // Non-retryable errors (e.g., bad status codes) — rethrow immediately
      throw err;
    }
  }

  throw new Error(
    `Nano Banana 2 failed after ${maxRetries} attempts. Last error: ${lastError}`
  );
}
