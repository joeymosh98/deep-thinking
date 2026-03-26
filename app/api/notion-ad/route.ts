import { NextRequest, NextResponse } from "next/server";
import { heading, paragraph } from "../lib/notion-helpers";
import { createNotionPage } from "../lib/create-notion-page";

export async function POST(req: NextRequest) {
  try {
    const { ad } = await req.json();
    if (!ad || !ad.number || !ad.name) {
      return NextResponse.json({ error: "Missing ad data" }, { status: 400 });
    }

    const children = [];
    if (ad.headline) { children.push(heading("Headline")); children.push(paragraph(ad.headline)); }
    if (ad.sub) { children.push(heading("Subtitle")); children.push(paragraph(ad.sub)); }
    if (ad.concept) { children.push(heading("Concept")); children.push(paragraph(ad.concept)); }
    if (ad.visual) { children.push(heading("Visual Direction")); children.push(paragraph(ad.visual)); }
    if (ad.cta) { children.push(heading("CTA")); children.push(paragraph(ad.cta)); }
    if (ad.tags?.length > 0) { children.push(heading("Tags")); children.push(paragraph(ad.tags.join(", "))); }
    if (ad.metaCopy?.[0]) { children.push(heading("Meta Ad Copy — Option 1")); children.push(paragraph(ad.metaCopy[0])); }
    if (ad.metaCopy?.[1]) { children.push(heading("Meta Ad Copy — Option 2")); children.push(paragraph(ad.metaCopy[1])); }

    const response = await createNotionPage({
      title: `Ad ${ad.number} — ${ad.name}`,
      format: "Static Ad",
      children,
    });

    return NextResponse.json({ success: true, pageId: response.id });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("Notion ad push failed:", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
