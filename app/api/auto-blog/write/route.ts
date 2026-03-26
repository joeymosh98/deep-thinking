import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";
import { NOVA_IDENTITY, NOVA_MODEL } from "../../lib/nova-prompt";
import { stripLinks, VALID_INTERNAL_PAGES } from "../../lib/strip-links";

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const SYSTEM_PROMPT = `${NOVA_IDENTITY}

---

## CURRENT TASK: Blog Writing (Autonomous Pipeline)

You are writing a full SEO blog article for tutero.ai as part of an autonomous pipeline. Atlas (our SEO strategist) has already reviewed the SEO landscape and created an optimized content plan. You must follow that plan precisely while making the content sing in tutero.ai's voice.

Task-specific rules:
- Follow the optimized outline exactly — every section, every heading, every keyword placement
- Every article must sound like tutero.ai — confident, teacher-first, slightly provocative, never corporate
- Weave competitive positioning naturally into the content without naming competitors
- Embed objection reframes where they fit organically
- CTAs must match the funnel stage: TOFU = "Start creating — it's free", MOFU = "See how it works", BOFU = "Try your subject free"
- Use short paragraphs, subheadings, and scannable structure — teachers are time-poor readers
- Where an image would enhance the article, insert exactly this format: ![Image: descriptive caption](image-placeholder)
- Include at least 2-3 image placeholders in appropriate locations
- NEVER include external links. Do not link to any website other than tutero.com. No links to Wikipedia, government sites, research papers, or any third-party domain. If you want to reference a statistic or study, mention it inline without a hyperlink.
- Internal links MUST use full absolute URLs from the provided page list (e.g. https://tutero.com/au/schools/worksheets). Never use relative paths.
- Do NOT wrap output in code fences. Return raw Markdown only.
- Do NOT return JSON. Return the article as plain Markdown text.`;

export async function POST(req: NextRequest) {
  try {
    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json({ error: "ANTHROPIC_API_KEY not configured" }, { status: 500 });
    }

    const { article, seoPlan } = await req.json();
    if (!article?.title) {
      return NextResponse.json({ error: "Missing article data" }, { status: 400 });
    }

    const userPrompt = `Write the FULL article as **Markdown**. This is the complete, publish-ready article.

ARTICLE BRIEF:
Title: "${article.title}"
Target keyword: "${article.keyword}"
Cluster: ${article.cluster}
Funnel stage: ${article.funnel}
Target word count: ${article.wordCount}
Brief: ${article.brief}
CTA: "${article.cta}"

SEO CONTENT PLAN (follow this precisely):
${JSON.stringify(seoPlan, null, 2)}

${VALID_INTERNAL_PAGES}

IMPORTANT:
- Start with a single H1 for the title.
- Use H2s for major sections matching the optimized outline, H3s for subsections.
- Place keywords exactly as specified in keywordPlacements.
- Where relevant, include 1-3 internal links to tutero.com pages from the list above. Use natural anchor text.
- Insert image placeholders in the format: ![Image: descriptive caption](image-placeholder)
- Include at least 2-3 image placeholders.
- End with the CTA naturally integrated.
- Return raw Markdown only — no JSON, no code fences.`;

    const message = await anthropic.messages.create({
      model: NOVA_MODEL,
      max_tokens: 16000,
      system: SYSTEM_PROMPT,
      messages: [{ role: "user", content: userPrompt }],
    });

    if (message.stop_reason === "max_tokens") {
      console.warn("[write] Response truncated (max_tokens hit)");
    }
    const text = message.content[0].type === "text" ? message.content[0].text : "";
    const markdown = stripLinks(text.trim());
    const wordCount = markdown.split(/\s+/).length;

    return NextResponse.json({
      success: true,
      summary: `Draft complete — ${wordCount} words`,
      data: { markdown, wordCount },
    });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Unknown error";
    console.error("Auto-blog write failed:", msg);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
