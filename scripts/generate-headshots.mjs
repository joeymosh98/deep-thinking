import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const OUTPUT_DIR = path.join(ROOT, "public", "employees");

const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;
const MODEL = "google/gemini-3.1-flash-image-preview";

const prompts = {
  nova: `Generate an image: A 3D rendered Pixar-style character portrait headshot of a confident young woman with sharp, intelligent eyes and a knowing half-smile. She has a sleek bob haircut in dark auburn. She's wearing a fitted black turtleneck. The lighting is warm studio lighting with a soft lavender-to-deep-purple gradient background. Her expression says "I already rewrote your headline in my head." Stylised, animated, friendly but razor-sharp. Square crop, shoulders up.`,

  atlas: `Generate an image: A 3D rendered Pixar-style character portrait headshot of a focused young man with an analytical gaze and calm, assured expression. He has short textured dark hair and wears round wire-frame glasses. He's dressed in a navy crew-neck sweater. The lighting is cool and precise with a soft teal-to-deep-blue gradient background. His expression is quietly strategic — someone who sees patterns others miss. Stylised, animated, thoughtful and composed. Square crop, shoulders up.`,

  iris: `Generate an image: A 3D rendered Pixar-style character portrait headshot of a creative young woman with bright, observant eyes that seem to notice every detail. She has loose wavy hair in a warm honey blonde with subtle highlights. She's wearing a rust-coloured linen shirt, slightly relaxed. The lighting is golden hour warmth with a soft amber-to-warm-coral gradient background. Her expression is curious and alive — an artist who sees the world differently. Stylised, animated, warm and perceptive. Square crop, shoulders up.`,
};

async function generateImage(name, prompt) {
  console.log(`Generating ${name}...`);

  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${OPENROUTER_API_KEY}`,
      "Content-Type": "application/json",
      "HTTP-Referer": "https://tutero.ai",
    },
    body: JSON.stringify({
      model: MODEL,
      messages: [{ role: "user", content: prompt }],
    }),
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`${name} failed (${response.status}): ${err}`);
  }

  const data = await response.json();
  const msg = data.choices?.[0]?.message;
  const images = msg?.images;

  if (!images || images.length === 0) {
    console.error(`${name}: No images in response. Content:`, msg?.content?.substring?.(0, 200));
    return;
  }

  const imageUrl = images[0]?.image_url?.url;
  if (!imageUrl) {
    console.error(`${name}: Unexpected image format:`, JSON.stringify(images[0]).substring(0, 200));
    return;
  }

  // Extract base64 data from data URL
  const match = imageUrl.match(/^data:image\/(png|jpeg|webp);base64,(.+)$/);
  if (!match) {
    console.error(`${name}: Could not parse data URL`);
    return;
  }

  const ext = match[1];
  const outputPath = path.join(OUTPUT_DIR, `${name}.${ext}`);
  fs.writeFileSync(outputPath, Buffer.from(match[2], "base64"));
  console.log(`✓ Saved ${name} → public/employees/${name}.${ext}`);
}

async function main() {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  // Generate all 3 in parallel
  await Promise.all(
    Object.entries(prompts).map(([name, prompt]) => generateImage(name, prompt))
  );

  console.log("\nDone! All headshots saved to public/employees/");
}

main().catch((err) => {
  console.error("Fatal:", err.message);
  process.exit(1);
});
