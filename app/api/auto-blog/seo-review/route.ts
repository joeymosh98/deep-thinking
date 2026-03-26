import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";
import { ATLAS_IDENTITY, ATLAS_MODEL } from "../../lib/atlas-prompt";
import { extractJson } from "../../lib/extract-json";

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const SYSTEM_PROMPT = `${ATLAS_IDENTITY}

---

## CURRENT TASK: Blog SEO Review

You are reviewing a blog article brief for SEO potential before it goes into production. Your job is to assess the brief's SEO viability and provide actionable intelligence that will guide the content plan.

Task-specific rules:
- Assess keyword viability: Is this keyword worth pursuing? What's the realistic ranking potential?
- Analyze search intent: What is the searcher actually trying to accomplish when they type this keyword?
- Identify competitive landscape: What currently ranks for this keyword? Where are the content gaps?
- Evaluate the brief's alignment with search intent — does the proposed angle match what searchers want?
- Flag any SEO risks or missed opportunities in the current brief
- This analysis feeds directly into the SEO Plan step — be specific enough that the planner can act on every point
- Domain is tutero.ai, market is AU (unless the article brief indicates otherwise)`;

export async function POST(req: NextRequest) {
  try {
    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json({ error: "ANTHROPIC_API_KEY not configured" }, { status: 500 });
    }

    const { article } = await req.json();
    if (!article?.title) {
      return NextResponse.json({ error: "Missing article data" }, { status: 400 });
    }

    const userPrompt = `Review this blog article brief for SEO potential.

Title: "${article.title}"
Target keyword: "${article.keyword}"
Keyword cluster: ${article.cluster}
Funnel stage: ${article.funnel}
Target word count: ${article.wordCount}

Writing brief:
${article.brief}

Proposed outline:
${((article.outline ?? []) as string[]).map((h: string, i: number) => `  ${i + 1}. ${h}`).join("\n")}

Internal links planned:
${((article.internalLinks ?? []) as string[]).map((l: string) => `  - ${l}`).join("\n")}

CTA: "${article.cta}"

Analyze this brief and return ONLY valid JSON (no explanatory text, no code fences). Schema:
{
  "seoAnalysis": {
    "keywordViability": "Assessment of the keyword's ranking potential — volume estimate, difficulty, opportunity",
    "searchIntentMatch": "How well the proposed angle matches what people actually search for",
    "competitiveLandscape": "What currently ranks and where the gaps are",
    "briefAlignment": "How well the brief serves the search intent"
  },
  "keywordStrategy": {
    "primaryKeyword": "Confirmed or adjusted primary keyword",
    "secondaryKeywords": ["3-5 secondary/LSI keywords to target"],
    "longTailOpportunities": ["2-3 long-tail variations worth targeting"]
  },
  "contentGaps": ["Specific content gaps this article can fill that competitors miss"],
  "recommendations": ["Ordered list of specific, actionable recommendations for the content plan"]
}`;

    const message = await anthropic.messages.create({
      model: ATLAS_MODEL,
      max_tokens: 4096,
      system: SYSTEM_PROMPT,
      messages: [{ role: "user", content: userPrompt }],
    });

    if (message.stop_reason === "max_tokens") {
      console.warn("[seo-review] Response truncated (max_tokens hit)");
    }
    const text = message.content[0].type === "text" ? message.content[0].text : "";
    const result = extractJson<{ seoAnalysis?: { keywordViability?: string }; keywordStrategy?: Record<string, unknown>; contentGaps?: string[]; recommendations?: string[] }>(text, "seo-review");

    return NextResponse.json({
      success: true,
      summary: result.seoAnalysis?.keywordViability?.substring(0, 120) || "SEO review complete",
      data: result,
    });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Unknown error";
    console.error("Auto-blog seo-review failed:", msg);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
