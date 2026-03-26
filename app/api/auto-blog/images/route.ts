import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";
import { IRIS_IDENTITY, IRIS_MODEL } from "../../lib/iris-prompt";
import { extractJson } from "../../lib/extract-json";
import { generateWithNanaBanana } from "../../lib/nano-banana";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const SYSTEM_PROMPT = `${IRIS_IDENTITY}

---

## CURRENT TASK: Blog Image Prompts (Batch)

You are generating Nano Banana 2 prompts for all image placeholders in a finalized blog article. Each placeholder follows the format: ![Image: description](image-placeholder).

Task-specific rules:
- Generate one prompt per placeholder found in the markdown
- Each prompt must follow your 5-part framework: camera anchor → subject/action → setting → lighting → technical modifiers
- The images are for a blog article on tutero.ai — landscape orientation (16:9 or 3:2), editorial feel
- The domain is tutero.ai, audience is teachers, market is AU
- Every image must look like a real photograph, not AI-generated content
- Match the image to the surrounding article context — read the section the placeholder appears in
- No text, logos, or UI elements in the image`;

/** Create a filename-safe slug from a caption */
function captionToFilename(caption: string, index: number): string {
  const slug = caption
    .toLowerCase()
    .replace(/['']/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .substring(0, 60);
  return `blog-${index + 1}-${slug}`;
}

export async function POST(req: NextRequest) {
  try {
    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json({ error: "ANTHROPIC_API_KEY not configured" }, { status: 500 });
    }
    if (!process.env.OPENROUTER_API_KEY) {
      return NextResponse.json({ error: "OPENROUTER_API_KEY not configured" }, { status: 500 });
    }

    const { article, markdown: markdownInput } = await req.json();
    if (!article?.title) {
      return NextResponse.json({ error: "Missing article data" }, { status: 400 });
    }

    // markdownInput could be string or { markdown, wordCount, changesApplied }
    const markdownText = typeof markdownInput === "string" ? markdownInput : markdownInput?.markdown;
    if (!markdownText) {
      return NextResponse.json({ error: "Missing markdown content" }, { status: 400 });
    }

    // Extract image placeholders
    const placeholderRegex = /!\[Image:\s*(.*?)\]\(image-placeholder\)/g;
    const placeholders: { caption: string }[] = [];
    let match;
    while ((match = placeholderRegex.exec(markdownText)) !== null) {
      placeholders.push({ caption: match[1] });
    }

    if (placeholders.length === 0) {
      return NextResponse.json({
        success: true,
        summary: "No image placeholders found",
        data: { markdown: markdownText, imagePrompts: [], generatedImages: [] },
      });
    }

    // Step 1: Iris generates optimized prompts for each placeholder
    const placeholderList = placeholders
      .map((p, i) => `  ${i + 1}. "${p.caption}"`)
      .join("\n");

    const userPrompt = `Generate Nano Banana 2 image prompts for each image placeholder in this blog article.

Article: "${article.title}"
Topic: ${article.keyword}
Audience: teachers (tutero.ai)
Market: AU

Image placeholders found (${placeholders.length}):
${placeholderList}

Full article for context:
${markdownText}

For each placeholder, generate a prompt. Return ONLY valid JSON (no explanatory text, no code fences). Schema:
{
  "imagePrompts": [
    {
      "caption": "The original placeholder caption",
      "prompt": "The complete Nano Banana 2 prompt following the 5-part framework",
      "placement": "Where in the article this appears"
    }
  ]
}`;

    const message = await anthropic.messages.create({
      model: IRIS_MODEL,
      max_tokens: 4096,
      system: SYSTEM_PROMPT,
      messages: [{ role: "user", content: userPrompt }],
    });

    if (message.stop_reason === "max_tokens") {
      console.warn("[images] Response truncated (max_tokens hit)");
    }
    const text = message.content[0].type === "text" ? message.content[0].text : "";
    const result = extractJson<{ imagePrompts: Array<{ caption: string; prompt: string; placement: string }> }>(text, "images");

    // Step 2: Generate actual images with Nano Banana 2 and save to /public/blog-images/
    const blogImagesDir = path.join(process.cwd(), "public", "blog-images");
    await mkdir(blogImagesDir, { recursive: true });

    let updatedMarkdown = markdownText;
    const generatedImages: Array<{
      caption: string;
      prompt: string;
      placement: string;
      imagePath: string;
      filename: string;
    }> = [];

    for (let i = 0; i < result.imagePrompts.length; i++) {
      const img = result.imagePrompts[i];
      try {
        console.log(`[images] Generating image ${i + 1}/${result.imagePrompts.length}: "${img.caption}"`);

        const { imageBase64, mimeType } = await generateWithNanaBanana(img.prompt);

        const ext = mimeType.replace("image/", "").replace("jpeg", "jpg");
        const filename = `${captionToFilename(img.caption, i)}.${ext}`;
        const filePath = path.join(blogImagesDir, filename);

        await writeFile(filePath, Buffer.from(imageBase64, "base64"));

        const imagePath = `/blog-images/${filename}`;

        // Replace placeholder in markdown with real image path
        const escapedCaption = img.caption.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        const placeholderPattern = new RegExp(
          `!\\[Image:\\s*${escapedCaption}\\]\\(image-placeholder\\)`
        );
        updatedMarkdown = updatedMarkdown.replace(
          placeholderPattern,
          `![${img.caption}](${imagePath})`
        );

        generatedImages.push({
          caption: img.caption,
          prompt: img.prompt,
          placement: img.placement,
          imagePath,
          filename,
        });

        console.log(`[images] Saved ${filename}`);
      } catch (imgError) {
        console.error(`[images] Failed to generate image for "${img.caption}":`, imgError);
        // Keep the placeholder if generation fails — don't break the pipeline
        generatedImages.push({
          caption: img.caption,
          prompt: img.prompt,
          placement: img.placement,
          imagePath: "",
          filename: "",
        });
      }
    }

    const successCount = generatedImages.filter((g) => g.imagePath).length;
    const failCount = generatedImages.length - successCount;

    return NextResponse.json({
      success: true,
      summary: `${successCount} image${successCount !== 1 ? "s" : ""} generated${failCount > 0 ? `, ${failCount} failed` : ""}`,
      data: {
        markdown: updatedMarkdown,
        imagePrompts: result.imagePrompts,
        generatedImages,
      },
    });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Unknown error";
    console.error("Auto-blog images failed:", msg);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
