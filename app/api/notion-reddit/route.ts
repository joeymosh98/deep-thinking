import { NextRequest, NextResponse } from "next/server";
import { heading, paragraph } from "../lib/notion-helpers";
import { createNotionPage } from "../lib/create-notion-page";

export async function POST(req: NextRequest) {
  try {
    const { strategy } = await req.json();
    if (!strategy || !strategy.title) {
      return NextResponse.json({ error: "Missing strategy data" }, { status: 400 });
    }

    const children = [];
    if (strategy.subreddit) { children.push(heading("Subreddit")); children.push(paragraph(strategy.subreddit)); }
    if (strategy.approach) { children.push(heading("Approach")); children.push(paragraph(strategy.approach)); }
    if (strategy.risk) { children.push(heading("Risk Level")); children.push(paragraph(strategy.risk)); }
    if (strategy.owner) { children.push(heading("Owner")); children.push(paragraph(strategy.owner)); }

    const response = await createNotionPage({
      title: `Reddit — ${strategy.title}`,
      format: "Reddit Post",
      children,
    });

    return NextResponse.json({ success: true, pageId: response.id });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("Notion reddit push failed:", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
