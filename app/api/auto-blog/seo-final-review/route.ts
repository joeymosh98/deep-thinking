import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";
import { ATLAS_IDENTITY, ATLAS_MODEL } from "../../lib/atlas-prompt";
import { extractJson } from "../../lib/extract-json";

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const SYSTEM_PROMPT = `${ATLAS_IDENTITY}

---

## CURRENT TASK: Blog SEO Final Review

You are reviewing a completed blog draft for SEO compliance. The draft was written by Nova following your SEO plan. Your job is to identify any SEO issues, score the draft, and provide specific feedback that Nova can act on in a revision pass.

Task-specific rules:
- Score the draft on a 0-100 scale for overall SEO readiness
- Check keyword density for the primary keyword — flag if too low (<0.5%) or too high (>2.5%)
- Verify H-tag structure matches the plan and follows logical hierarchy
- Check that the meta description can be derived from the opening content
- Verify internal links are present and use appropriate anchor text
- Assess readability: paragraph length, sentence variety, scanability
- Check that image placeholders are present and well-placed
- Every suggestion must be specific and actionable — "improve keyword density in section 3" not "needs more keywords"
- Be concise — Nova needs to act on this efficiently`;

export async function POST(req: NextRequest) {
  try {
    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json({ error: "ANTHROPIC_API_KEY not configured" }, { status: 500 });
    }

    const { article, draft } = await req.json();
    if (!article?.title || !draft?.markdown) {
      return NextResponse.json({ error: "Missing article or draft data" }, { status: 400 });
    }

    const userPrompt = `Review this blog draft for SEO compliance.

ARTICLE CONTEXT:
Title: "${article.title}"
Target keyword: "${article.keyword}"
Cluster: ${article.cluster}
Funnel stage: ${article.funnel}
Target word count: ${article.wordCount}

DRAFT (${draft.wordCount} words):
${draft.markdown}

Review the draft and return ONLY valid JSON (no explanatory text, no code fences). Schema:
{
  "score": 85,
  "issues": [
    { "severity": "high|medium|low", "location": "Section or element name", "issue": "What's wrong", "fix": "Exactly what to change" }
  ],
  "suggestions": ["Ordered list of improvement suggestions"],
  "keywordDensity": {
    "primary": { "keyword": "...", "count": 0, "density": "X.X%", "verdict": "too low|good|too high" },
    "secondaryPresence": [{ "keyword": "...", "found": true, "sections": ["where found"] }]
  },
  "structuralFeedback": {
    "hTagCompliance": "Assessment of heading structure",
    "readability": "Assessment of paragraph length, scanability",
    "imagePlacement": "Assessment of image placeholder count and placement",
    "internalLinks": "Assessment of internal linking",
    "ctaPlacement": "Assessment of CTA integration"
  }
}`;

    const message = await anthropic.messages.create({
      model: ATLAS_MODEL,
      max_tokens: 4096,
      system: SYSTEM_PROMPT,
      messages: [{ role: "user", content: userPrompt }],
    });

    if (message.stop_reason === "max_tokens") {
      console.warn("[seo-final-review] Response truncated (max_tokens hit)");
    }
    const text = message.content[0].type === "text" ? message.content[0].text : "";
    const result = extractJson<{ score: number; issues?: { severity: string; location: string; issue: string; fix: string }[]; suggestions?: string[]; keywordDensity?: Record<string, unknown>; structuralFeedback?: Record<string, unknown> }>(text, "seo-final-review");

    return NextResponse.json({
      success: true,
      summary: `SEO score: ${result.score}/100 — ${result.issues?.length || 0} issues found`,
      data: result,
    });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Unknown error";
    console.error("Auto-blog seo-final-review failed:", msg);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
