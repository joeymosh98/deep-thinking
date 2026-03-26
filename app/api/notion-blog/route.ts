import { NextRequest, NextResponse } from "next/server";
import { heading, paragraph } from "../lib/notion-helpers";
import { createNotionPage } from "../lib/create-notion-page";

export async function POST(req: NextRequest) {
  try {
    const { article } = await req.json();
    if (!article || !article.title) {
      return NextResponse.json({ error: "Missing article data" }, { status: 400 });
    }

    const wordCount = article.wordCount || (article.funnel === "BOFU" ? "800–1,200 words" : "1,200–2,000 words");
    const children = [];

    if (article.brief) { children.push(heading("Writing Brief")); children.push(paragraph(article.brief)); }

    if (article.outline?.length > 0) {
      children.push(heading("Article Outline"));
      article.outline.forEach((item: string, i: number) => {
        children.push(paragraph(`${i + 1}. ${item}`));
      });
    }

    if (article.keyword) { children.push(heading("Target Keyword")); children.push(paragraph(article.keyword)); }
    if (article.cluster) { children.push(heading("Keyword Cluster")); children.push(paragraph(article.cluster)); }

    children.push(heading("Funnel Stage"));
    children.push(paragraph(`${article.funnel || "TOFU"} — ${wordCount}`));

    children.push(heading("Word Count Target"));
    children.push(paragraph(wordCount));

    children.push(heading("Article Brief / Outline"));
    const briefText = article.brief
      ? `${article.brief}\n\nTarget keyword: "${article.keyword}". Cluster: ${article.cluster}. Funnel: ${article.funnel}.`
      : `Write a ${wordCount} article targeting "${article.keyword}" in the ${article.cluster} cluster. Funnel stage: ${article.funnel}.`;
    children.push(paragraph(briefText));

    children.push(heading("SEO Notes"));
    const seoNotes = [
      `Primary keyword: "${article.keyword}"`,
      `Keyword cluster: ${article.cluster}`,
      article.internalLinks?.length > 0
        ? `Internal linking suggestions: ${article.internalLinks.join("; ")}`
        : "Internal linking: add relevant links to other articles in the pipeline",
      `Include the primary keyword in H1, first paragraph, and at least 2 H2s`,
      `Meta description should be under 155 characters and include the target keyword`,
    ].join("\n");
    children.push(paragraph(seoNotes));

    if (article.cta) { children.push(heading("CTA")); children.push(paragraph(article.cta)); }
    if (article.internalLinks?.length > 0) {
      children.push(heading("Internal Links"));
      article.internalLinks.forEach((link: string) => { children.push(paragraph(link)); });
    }
    if (article.owner) { children.push(heading("Owner")); children.push(paragraph(article.owner)); }

    const response = await createNotionPage({
      title: article.title,
      format: "Blog",
      children,
    });

    return NextResponse.json({ success: true, pageId: response.id });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("Notion blog push failed:", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
