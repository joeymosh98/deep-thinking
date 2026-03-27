import { callEmployeeJson } from "../../lib/call-employee";
import { createRouteHandler } from "../../lib/route-handler";

const TASK = `Blog SEO Final Review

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

export const POST = createRouteHandler({
  name: "seo-final-review",
  handler: async (body) => {
    const { article, draft } = body;
    if (!(article as Record<string, unknown>)?.title || !(draft as Record<string, unknown>)?.markdown) {
      throw new Error("Missing article or draft data");
    }
    const a = article as Record<string, string>;
    const d = draft as Record<string, string | number>;

    const userPrompt = `Review this blog draft for SEO compliance.

ARTICLE CONTEXT:
Title: "${a.title}"
Target keyword: "${a.keyword}"
Cluster: ${a.cluster}
Funnel stage: ${a.funnel}
Target word count: ${a.wordCount}

DRAFT (${d.wordCount} words):
${d.markdown}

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

    const { data: result } = await callEmployeeJson<{ score: number; issues?: { severity: string; location: string; issue: string; fix: string }[]; suggestions?: string[]; keywordDensity?: Record<string, unknown>; structuralFeedback?: Record<string, unknown> }>({
      employee: "atlas",
      task: TASK,
      userPrompt,
      maxTokens: 4096,
      context: "seo-final-review",
    });

    return {
      summary: `SEO score: ${result.score}/100 — ${result.issues?.length || 0} issues found`,
      data: result,
    };
  },
});
