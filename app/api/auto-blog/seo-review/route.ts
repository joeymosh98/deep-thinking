import { callEmployeeJson } from "../../lib/call-employee";
import { createRouteHandler } from "../../lib/route-handler";

const TASK = `Blog SEO Review

You are reviewing a blog article brief for SEO potential before it goes into production. Your job is to assess the brief's SEO viability and provide actionable intelligence that will guide the content plan.

Task-specific rules:
- Assess keyword viability: Is this keyword worth pursuing? What's the realistic ranking potential?
- Analyze search intent: What is the searcher actually trying to accomplish when they type this keyword?
- Identify competitive landscape: What currently ranks for this keyword? Where are the content gaps?
- Evaluate the brief's alignment with search intent — does the proposed angle match what searchers want?
- Flag any SEO risks or missed opportunities in the current brief
- This analysis feeds directly into the SEO Plan step — be specific enough that the planner can act on every point
- Domain is tutero.ai, market is AU (unless the article brief indicates otherwise)`;

export const POST = createRouteHandler({
  name: "seo-review",
  handler: async (body) => {
    const { article } = body;
    if (!(article as Record<string, unknown>)?.title) {
      throw new Error("Missing article data");
    }
    const a = article as Record<string, string | string[]>;

    const userPrompt = `Review this blog article brief for SEO potential.

Title: "${a.title}"
Target keyword: "${a.keyword}"
Keyword cluster: ${a.cluster}
Funnel stage: ${a.funnel}
Target word count: ${a.wordCount}

Writing brief:
${a.brief}

Proposed outline:
${((a.outline ?? []) as string[]).map((h: string, i: number) => `  ${i + 1}. ${h}`).join("\n")}

Internal links planned:
${((a.internalLinks ?? []) as string[]).map((l: string) => `  - ${l}`).join("\n")}

CTA: "${a.cta}"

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

    const { data: result } = await callEmployeeJson<{ seoAnalysis?: { keywordViability?: string } }>({
      employee: "atlas",
      task: TASK,
      userPrompt,
      maxTokens: 4096,
      context: "seo-review",
    });

    return {
      summary: result.seoAnalysis?.keywordViability?.substring(0, 120) || "SEO review complete",
      data: result,
    };
  },
});
