import { NextRequest, NextResponse } from "next/server";
import { heading, paragraph, imageBlock } from "../../lib/notion-helpers";
import { createNotionPage } from "../../lib/create-notion-page";

function markdownToNotionBlocks(markdown: string) {
  const blocks: ReturnType<typeof heading | typeof paragraph | typeof imageBlock>[] = [];
  const lines = markdown.split("\n");
  let currentParagraph = "";

  function flushParagraph() {
    if (currentParagraph.trim()) {
      const text = currentParagraph.trim();
      // Notion paragraph blocks have a 2000 char limit — chunk if needed
      for (let i = 0; i < text.length; i += 1900) {
        blocks.push(paragraph(text.substring(i, i + 1900)));
      }
      currentParagraph = "";
    }
  }

  for (const line of lines) {
    // H1 — skip (title is handled by Notion page title)
    if (/^# (?!#)/.test(line)) {
      flushParagraph();
      continue;
    }
    // H2
    if (line.startsWith("## ")) {
      flushParagraph();
      blocks.push(heading(line.replace(/^##\s+/, "")));
      continue;
    }
    // H3 — bold paragraph (Notion heading_2 is used for H2s)
    if (line.startsWith("### ")) {
      flushParagraph();
      blocks.push(paragraph(`**${line.replace(/^###\s+/, "")}**`));
      continue;
    }
    // Real generated image — Notion image block
    const realImgMatch = line.match(/!\[([^\]]*)\]\((\/blog-images\/[^)]+)\)/);
    if (realImgMatch) {
      flushParagraph();
      const caption = realImgMatch[1];
      const imagePath = realImgMatch[2];
      blocks.push(imageBlock(`https://tutero.com${imagePath}`, caption));
      continue;
    }
    // Fallback: image placeholder not yet generated
    const imgMatch = line.match(/!\[Image:\s*(.*?)\]\(image-placeholder\)/);
    if (imgMatch) {
      flushParagraph();
      blocks.push(paragraph(`[IMAGE: ${imgMatch[1]}]`));
      continue;
    }
    // Horizontal rule — skip
    if (/^---+$/.test(line)) {
      flushParagraph();
      continue;
    }
    // Empty line — paragraph break
    if (line.trim() === "") {
      flushParagraph();
      continue;
    }
    // Everything else accumulates
    currentParagraph += (currentParagraph ? "\n" : "") + line;
  }
  flushParagraph();
  return blocks;
}

export async function POST(req: NextRequest) {
  try {
    const { article, markdown: markdownInput } = await req.json();
    if (!article?.title) {
      return NextResponse.json({ error: "Missing article data" }, { status: 400 });
    }

    const markdownText = typeof markdownInput === "string"
      ? markdownInput
      : markdownInput?.markdown;

    if (!markdownText) {
      return NextResponse.json({ error: "Missing markdown content" }, { status: 400 });
    }

    const contentBlocks = markdownToNotionBlocks(markdownText);

    const children = [
      heading("SEO Metadata"),
      paragraph(`Target keyword: "${article.keyword}"\nCluster: ${article.cluster}\nFunnel: ${article.funnel}\nWord count target: ${article.wordCount}`),
      heading("Article Content"),
      ...contentBlocks,
    ];

    const response = await createNotionPage({
      title: article.title,
      format: "Blog",
      children,
    });

    return NextResponse.json({
      success: true,
      summary: "Published to Notion",
      data: { pageId: response.id, notionUrl: `https://notion.so/${response.id.replace(/-/g, "")}` },
    });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Unknown error";
    console.error("Auto-blog push-notion failed:", msg);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
