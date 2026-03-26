import { NextRequest, NextResponse } from "next/server";
import { heading, paragraph } from "../lib/notion-helpers";
import { createNotionPage } from "../lib/create-notion-page";

function getPostingDate(videoNumber: number): string {
  const startDate = new Date(2026, 3, 1); // Apr 1 2026
  const dayOffset = videoNumber - 1;
  let weekdaysAdded = 0;
  const date = new Date(startDate);
  while (weekdaysAdded < dayOffset) {
    date.setDate(date.getDate() + 1);
    const dow = date.getDay();
    if (dow !== 0 && dow !== 6) weekdaysAdded++;
  }
  return date.toISOString().split("T")[0];
}

export async function POST(req: NextRequest) {
  try {
    const { video } = await req.json();
    if (!video || !video.title) {
      return NextResponse.json({ error: "Missing video data" }, { status: 400 });
    }

    const postingDate = getPostingDate(video.n);

    const children = [];
    if (video.hook) { children.push(heading("Hook (first 2 seconds)")); children.push(paragraph(video.hook)); }
    if (video.desc) { children.push(heading("Full Brief")); children.push(paragraph(video.desc)); }
    if (video.goal) { children.push(heading("Goal")); children.push(paragraph(video.goal)); }
    children.push(heading("Details"));
    children.push(paragraph(`Pillar: ${video.pillar}\nFormat: ${video.format}\nDuration: ${video.duration}\nPlatform: ${video.platform}\nWeek: ${video.week}`));

    const response = await createNotionPage({
      title: video.title,
      format: "Short-Form Video",
      children,
      extraProperties: { "Posting Date": { date: { start: postingDate } } },
    });

    return NextResponse.json({ success: true, pageId: response.id });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("Notion push failed:", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
