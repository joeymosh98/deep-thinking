/**
 * Shared Nano Banana 2 image generation client.
 * Calls google/gemini-3.1-flash-image-preview via OpenRouter.
 */
import { IRIS_IMAGE_MODEL } from "./iris-prompt";

interface NanaBananaImage {
  type: string;
  image_url: { url: string };
}

export async function generateWithNanaBanana(
  prompt: string
): Promise<{ imageBase64: string; mimeType: string }> {
  if (!process.env.OPENROUTER_API_KEY) {
    throw new Error("OPENROUTER_API_KEY not configured");
  }

  const response = await fetch(
    "https://openrouter.ai/api/v1/chat/completions",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "https://tutero.ai",
      },
      body: JSON.stringify({
        model: IRIS_IMAGE_MODEL,
        messages: [
          { role: "user", content: `Generate an image: ${prompt}` },
        ],
      }),
    }
  );

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`Nano Banana 2 failed (${response.status}): ${err}`);
  }

  const data = await response.json();
  const images: NanaBananaImage[] =
    data.choices?.[0]?.message?.images || [];

  if (images.length === 0) {
    throw new Error(
      "Nano Banana 2 returned no images. Response content: " +
        (data.choices?.[0]?.message?.content || "empty")?.substring(0, 200)
    );
  }

  const dataUrl = images[0]?.image_url?.url;
  if (!dataUrl) {
    throw new Error("Unexpected image format from Nano Banana 2");
  }

  const match = dataUrl.match(/^data:image\/(png|jpeg|webp);base64,(.+)$/);
  if (!match) {
    throw new Error("Could not parse Nano Banana 2 data URL");
  }

  return { imageBase64: match[2], mimeType: `image/${match[1]}` };
}
