import { NextRequest, NextResponse } from "next/server";

const CHANNEL_ID = process.env.SLACK_CHANNEL_ID || "C0ANJ7GM6HK";

function parseSlackUserMap(): Record<string, string> {
  if (!process.env.SLACK_USER_MAP) return { Joey: "U01J8G686HZ", Sugam: "U09TZ7Y88V7" };
  try {
    return JSON.parse(process.env.SLACK_USER_MAP);
  } catch {
    console.error("[slack-notify] Invalid SLACK_USER_MAP env var — using defaults");
    return { Joey: "U01J8G686HZ", Sugam: "U09TZ7Y88V7" };
  }
}
const SLACK_USER_MAP: Record<string, string> = parseSlackUserMap();

export async function POST(req: NextRequest) {
  try {
    const { assignee, blogs, deadlineDays = 4 } = await req.json();

    if (!assignee || !blogs || !blogs.length) {
      return NextResponse.json({ error: "Missing assignee or blogs" }, { status: 400 });
    }

    const token = process.env.SLACK_BOT_TOKEN;
    if (!token) {
      return NextResponse.json({ error: "SLACK_BOT_TOKEN not configured. Add it to .env.local" }, { status: 500 });
    }

    const deadline = new Date();
    deadline.setDate(deadline.getDate() + deadlineDays);
    const deadlineStr = deadline.toLocaleDateString("en-AU", {
      weekday: "long",
      day: "numeric",
      month: "long",
    });

    const slackId = SLACK_USER_MAP[assignee];
    const mention = slackId ? `<@${slackId}>` : assignee;

    const blogLines = blogs
      .map(
        (b: { title: string; brief: string; keyword: string; notionPageId?: string }) => {
          const notionLink = b.notionPageId
            ? ` <https://www.notion.so/${b.notionPageId.replace(/-/g, "")}|View in Notion>`
            : "";
          return `• *${b.title}*${notionLink}\n   _Keyword: ${b.keyword}_\n   ${(b.brief || "").slice(0, 160)}…`;
        }
      )
      .join("\n\n");

    const text = `Hey ${mention}! 👋 You've been assigned ${blogs.length} blog article${blogs.length > 1 ? "s" : ""} to write.\n\n${blogLines}\n\n:calendar: *Deadline: ${deadlineStr}*\n\nFull writing briefs, outlines, and SEO notes are in each Notion page. Let us know if you have any questions!`;

    const res = await fetch("https://slack.com/api/chat.postMessage", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        channel: CHANNEL_ID,
        text,
        unfurl_links: false,
      }),
    });

    const data = await res.json();
    if (!data.ok) {
      return NextResponse.json({ error: data.error }, { status: 500 });
    }

    return NextResponse.json({ success: true, ts: data.ts });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("Slack notify failed:", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
