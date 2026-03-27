import { NextRequest, NextResponse } from "next/server";
import { requireApiKey } from "../../lib/call-employee";
import { loadSkill } from "../../lib/skill-loader";
import { extractJson } from "../../lib/extract-json";
import Anthropic from "@anthropic-ai/sdk";
import { generateWithNanaBanana } from "../../lib/nano-banana";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import type { ProducedStatic, PhotoOverlaySpec, RenderableCarouselPage } from "../../../brief/lib/render-spec-types";

/* ─── Task prompt injected into Zara's system prompt ─── */

const TASK = `Social Static Production — Full End-to-End Pipeline

You are producing FINISHED social media creatives. For each asset you must output:
1. Complete social static metadata (title, copy, platforms, tags, caption with hashtags)
2. A structured renderSpec that a template renderer will consume directly

You have 6 templates. Pick the best one for each creative:

PHOTO-OVERLAY — Full-bleed AI photo + text overlay. For candid, emotional, relatable content.
  renderSpec.template: "photo-overlay"
  renderSpec.imagePrompt: Complete Nano Banana 2 prompt (5-part: subject → setting → lighting → mood → composition). CRITICAL: no text/logos/brand in the image.
  renderSpec.imageSrc: "" (populated after generation)
  renderSpec.objectPosition: CSS objectPosition, default "center 40%"
  renderSpec.vignette: "none" | "subtle" | "medium" | "strong"
  renderSpec.textPosition: "top-left" | "top-center" | "bottom-left" | "bottom-center"
  renderSpec.textBg: "dark-pill" | "light-pill" | "none"
  renderSpec.textLines: [{ text, fontSize (10-16), fontWeight (700), color ("white" or token), lineHeight? }]
  renderSpec.logoLight: true (for dark images) or false (for light)

TYPOGRAPHY-STAT — Big number/stat centered. For data-driven, confidence posts.
  renderSpec.template: "typography-stat"
  renderSpec.bg: color token or hex (e.g. "purple900" or "#38085E")
  renderSpec.ambient?: { position: "30% 20%", color: "rgba(131,46,197,0.15)", spread: "70%" }
  renderSpec.stat: { text: "47", fontSize: 80-120, fontWeight: 900, color: "ivory", letterSpacing?: "-0.04em", lineHeight?: 0.85 }
  renderSpec.unit: { text: "seconds", fontSize: 16-20, fontWeight: 500, color: "purple500", marginTop?: 4 }
  renderSpec.divider?: { width: 40, height: 1, color: "rgba(131,46,197,0.4)", marginY: 12 }
  renderSpec.subtext?: { text: "...", fontSize: 8-10, fontWeight: 400, color: "rgba(255,255,255,0.45)", maxWidth?: 160 }

TYPOGRAPHY-STACKED — Multiple text blocks stacked vertically. For multi-line messaging, subject showcases.
  renderSpec.template: "typography-stacked"
  renderSpec.bg, ambient (same as stat)
  renderSpec.blocks: [{ text, fontSize, fontWeight, color, marginTop?, marginBottom? }]
  renderSpec.divider?: same as stat
  renderSpec.belowDivider?: same as blocks
  renderSpec.pills?: [{ label: "Maths", bgColor: "#F3D5FC", textColor: "#832EC5" }] for subject grids

TYPOGRAPHY-QUOTE — Big quote with attribution. For testimonials, provocative statements.
  renderSpec.template: "typography-quote"
  renderSpec.bg, ambient (same)
  renderSpec.quoteSegments: [{ text: "\u201c", color: "purple500", fontSize?: 24 }, { text: "The quote", color: "dark" }]
  renderSpec.attribution?: { text: "\u2014 every student", fontSize: 9, fontWeight: 400, color: "gray", marginTop: 14 }

TYPOGRAPHY-CONTRAST — Before/after two-block. For pricing, old-vs-new, reveals.
  renderSpec.template: "typography-contrast"
  renderSpec.bg, ambient (same)
  renderSpec.topSection: { label?: TextElement, lines: TextElement[] }
  renderSpec.divider?: same
  renderSpec.bottomSection: { label?: TextElement, lines: TextElement[] }

TYPOGRAPHY-LIST — Numbered steps or feature cards. Primarily for carousel pages.
  renderSpec.template: "typography-list"
  renderSpec.bg, ambient (same)
  renderSpec.title?: TextElement
  renderSpec.items: [{ number?: "1", numberColor?: "purple500", label: "Step text", labelColor?: "ivory", sublabel?: "...", sublabelColor?: "rgba(255,255,255,0.45)", bgColor?: "rgba(131,46,197,0.1)" }]
  renderSpec.layout: "numbered-steps" | "horizontal-cards"

COLOR TOKENS: purple900, purple500, purple400, purple100, purple50, ivory, white, dark, gray, grayLight, grayBorder, grayRow, teal, tealBg, coral, coralBg, blue, blueBg, green, greenBg, pink, pinkBg, amber, amberBg, gold
Or use raw hex/rgba strings.

CAROUSEL RULES:
- format: "Carousel", no top-level renderSpec
- pages: [{ pageNumber, copy, cta, renderSpec: { template: "..." } }]
- Each page gets its own renderSpec (can mix templates across pages)
- Maintain arc: hook → content → CTA
- Keep bg consistent across pages

HARDEST OF HARD RULES:
- If it looks like an ad, redesign it
- No gradient overlays on photos
- No CTA buttons rendered on the image
- No "AI-powered" language
- Sentence case always (no Title Case, no ALL CAPS except "AI")
- Never put text/logos in Nano Banana image prompts
- 50/50 ratio: half photo-overlay, half typography-only across a batch
- Nano Banana prompts must include: documentary photography style, candid, natural grain, available light
- Nano Banana negative: stock photo aesthetic, plastic skin, perfect symmetry, studio lighting, posed, sterile

Return ONLY valid JSON. No commentary. No code fences.`;

/* ─── Helpers ─── */

function slugify(title: string, index: number): string {
  const slug = title
    .toLowerCase()
    .replace(/['']/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .substring(0, 50);
  const ts = Date.now().toString(36).slice(-5);
  return `social-${index + 1}-${slug}-${ts}`;
}

/* ─── Route handler ─── */

export async function POST(req: NextRequest) {
  try {
    requireApiKey();

    const body = await req.json();
    const { prompt, count, startId } = body as {
      prompt: string;
      count?: number;
      startId?: number;
    };

    if (!prompt?.trim()) {
      return NextResponse.json({ error: "Missing prompt" }, { status: 400 });
    }

    const assetCount = Math.min(count ?? 3, 10);
    const idStart = startId ?? 24;

    // ── Step 1: Zara produces structured assets with render specs ──

    const userPrompt = `Creative brief: "${prompt}"

Produce exactly ${assetCount} social media creatives. Assign IDs from S${String(idStart).padStart(2, "0")} onwards.

Return ONLY valid JSON (no text before/after, no code fences):
{
  "assets": [
    {
      "id": "S${String(idStart).padStart(2, "0")}",
      "title": "short title",
      "copy": "the hook/headline text",
      "visualDirection": "human-readable description",
      "platforms": ["Instagram"],
      "format": "Static",
      "dimensions": "1080x1350",
      "pairedVideo": null,
      "status": "Review",
      "owner": "Zara",
      "tags": ["tag1"],
      "bg": "dark",
      "cta": "",
      "caption": "full caption with hashtags",
      "renderSpec": { "template": "...", ... }
    }
  ]
}

For carousels use format "Carousel" with pages array (each page has renderSpec) instead of top-level renderSpec.

CRITICAL: Output the JSON object directly. No thinking, no planning, no commentary. Start with { and end with }. Just the JSON.`;

    console.log(`[produce] Calling Zara for ${assetCount} creatives...`);

    // Use streaming to avoid timeout on large responses
    const zara = loadSkill("zara");
    const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
    const systemPrompt = `${zara.identity}\n\n---\n\n## CURRENT TASK: ${TASK}`;

    const stream = client.messages.stream({
      model: zara.model,
      max_tokens: 16384,
      system: systemPrompt,
      messages: [{ role: "user", content: userPrompt }],
    });

    const message = await stream.finalMessage();
    const text = message.content
      .filter((b): b is Anthropic.TextBlock => b.type === "text")
      .map(b => b.text)
      .join("");
    const truncated = message.stop_reason === "max_tokens";

    console.log(`[produce] Response: ${text.length} chars, truncated: ${truncated}`);
    if (truncated) {
      console.warn(`[produce] Response was truncated — attempting repair`);
    }

    const data = extractJson<{ assets: ProducedStatic[] }>(text, "social-statics-produce");

    if (!data.assets || !Array.isArray(data.assets)) {
      return NextResponse.json({ error: "Zara returned invalid JSON structure — expected { assets: [...] }" }, { status: 422 });
    }

    console.log(`[produce] Parsed ${data.assets.length} assets`);

    // ── Validate & sanitize Zara's output ──
    const VALID_PLATFORMS = new Set(["Instagram", "TikTok", "LinkedIn"]);
    const VALID_TEMPLATES = new Set(["photo-overlay", "typography-stat", "typography-stacked", "typography-quote", "typography-contrast", "typography-list"]);
    const rejected: string[] = [];

    data.assets = data.assets.filter(asset => {
      // Every non-carousel static MUST have a renderSpec with a known template
      if (asset.format !== "Carousel") {
        if (!asset.renderSpec) {
          rejected.push(`${asset.id}: missing renderSpec`);
          return false;
        }
        if (!VALID_TEMPLATES.has(asset.renderSpec.template)) {
          rejected.push(`${asset.id}: unknown template "${asset.renderSpec.template}"`);
          return false;
        }
      }
      // Every carousel MUST have pages with renderSpecs
      if (asset.format === "Carousel") {
        const pages = asset.pages as RenderableCarouselPage[] | undefined;
        if (!pages || pages.length === 0) {
          rejected.push(`${asset.id}: carousel has no pages`);
          return false;
        }
        for (const page of pages) {
          if (!page.renderSpec || !VALID_TEMPLATES.has(page.renderSpec.template)) {
            rejected.push(`${asset.id} page ${page.pageNumber}: missing or invalid renderSpec`);
            return false;
          }
        }
      }
      return true;
    });

    if (rejected.length > 0) {
      console.warn(`[produce] Rejected ${rejected.length} assets: ${rejected.join("; ")}`);
    }

    for (const asset of data.assets) {
      // Fix platforms — Zara sometimes outputs "Facebook"
      asset.platforms = (asset.platforms || []).filter(p => VALID_PLATFORMS.has(p)) as ProducedStatic["platforms"];
      if (asset.platforms.length === 0) asset.platforms = ["Instagram"];
      // Fix bg — must be "light" or "dark"
      if (asset.bg !== "light" && asset.bg !== "dark") {
        asset.bg = "dark";
      }
    }

    // ── Step 2: Generate Nano Banana images for photo-overlay assets ──

    const hasOpenRouter = !!process.env.OPENROUTER_API_KEY;
    const socialDir = path.join(process.cwd(), "public", "social");
    await mkdir(socialDir, { recursive: true });

    let imagesGenerated = 0;
    let imagesFailed = 0;
    const errors: { assetId: string; page?: number; error: string }[] = [];

    for (let i = 0; i < data.assets.length; i++) {
      const asset = data.assets[i];

      // Single static with photo-overlay
      if (asset.renderSpec?.template === "photo-overlay") {
        const spec = asset.renderSpec as PhotoOverlaySpec;
        if (hasOpenRouter && spec.imagePrompt) {
          try {
            console.log(`[produce] Generating image for ${asset.id}: "${asset.title}"`);
            const { imageBase64, mimeType } = await generateWithNanaBanana(spec.imagePrompt);
            const ext = mimeType.replace("image/", "").replace("jpeg", "jpg");
            const filename = `${slugify(asset.title, i)}.${ext}`;
            const filePath = path.join(socialDir, filename);

            await writeFile(filePath, Buffer.from(imageBase64, "base64"));
            spec.imageSrc = `/social/${filename}`;
            spec.imageStatus = "ready";
            asset.imagesReady = true;
            imagesGenerated++;
            console.log(`[produce] Saved ${filename}`);
          } catch (err) {
            const msg = err instanceof Error ? err.message : String(err);
            console.error(`[produce] Image failed for ${asset.id}:`, msg);
            errors.push({ assetId: asset.id, error: msg });
            spec.imageStatus = "failed";
            asset.imagesReady = false;
            imagesFailed++;
          }
        } else {
          // No OPENROUTER_API_KEY or no imagePrompt — mark as pending
          spec.imageStatus = hasOpenRouter ? "failed" : "pending";
          asset.imagesReady = false;
        }
      }

      // Carousel pages with photo-overlay
      const rPages = asset.pages as RenderableCarouselPage[] | undefined;
      if (rPages) {
        for (let j = 0; j < rPages.length; j++) {
          const page = rPages[j];
          if (page.renderSpec?.template === "photo-overlay") {
            const spec = page.renderSpec as PhotoOverlaySpec;
            if (hasOpenRouter && spec.imagePrompt) {
              try {
                console.log(`[produce] Generating image for ${asset.id} page ${j + 1}`);
                const { imageBase64, mimeType } = await generateWithNanaBanana(spec.imagePrompt);
                const ext = mimeType.replace("image/", "").replace("jpeg", "jpg");
                const filename = `${slugify(asset.title, i)}-p${j + 1}.${ext}`;
                const filePath = path.join(socialDir, filename);

                await writeFile(filePath, Buffer.from(imageBase64, "base64"));
                spec.imageSrc = `/social/${filename}`;
                spec.imageStatus = "ready";
                imagesGenerated++;
              } catch (err) {
                const msg = err instanceof Error ? err.message : String(err);
                console.error(`[produce] Image failed for ${asset.id} p${j + 1}:`, msg);
                errors.push({ assetId: asset.id, page: j + 1, error: msg });
                spec.imageStatus = "failed";
                imagesFailed++;
              }
            } else {
              spec.imageStatus = hasOpenRouter ? "failed" : "pending";
            }
          }
        }
        // Mark carousel ready only if ALL photo pages have images
        const photoPages = rPages.filter(p => p.renderSpec?.template === "photo-overlay");
        asset.imagesReady = photoPages.length === 0 ||
          photoPages.every(p => !!(p.renderSpec as PhotoOverlaySpec).imageSrc);
      }

      // Typography-only assets are always ready
      if (asset.renderSpec && asset.renderSpec.template !== "photo-overlay") {
        asset.imagesReady = true;
      }
    }

    const photoAssetCount = data.assets.filter(a =>
      a.renderSpec?.template === "photo-overlay" ||
      (a.pages as RenderableCarouselPage[] | undefined)?.some(p => p.renderSpec?.template === "photo-overlay")
    ).length;

    const parts = [`${data.assets.length} creatives produced`];
    if (imagesGenerated > 0) parts.push(`${imagesGenerated} images generated`);
    if (imagesFailed > 0) parts.push(`${imagesFailed} images failed`);
    if (rejected.length > 0) parts.push(`${rejected.length} rejected (no renderSpec)`);
    if (!hasOpenRouter && photoAssetCount > 0) parts.push(`${photoAssetCount} photo assets need images (OPENROUTER_API_KEY not set)`);
    const summary = parts.join(", ");

    console.log(`[produce] Done: ${summary}`);

    return NextResponse.json({
      success: true,
      summary,
      data: { assets: data.assets },
      ...(errors.length > 0 && { errors }),
    });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Unknown error";
    console.error("[produce] Failed:", msg);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
