import { callEmployeeJson } from "../../lib/call-employee";
import { createRouteHandler } from "../../lib/route-handler";
import { VALID_INTERNAL_PAGES } from "../../lib/strip-links";

const TASK = `Blog SEO Content Plan

You are creating an optimized content plan for a blog article. You've already reviewed the SEO landscape (the review data is provided). Now produce a concrete, executable plan that the content writer can follow to write an SEO-optimized article.

Task-specific rules:
- The optimized outline must be specific enough that a writer can execute without asking follow-up questions
- Every section should have SEO notes: which keywords to target, what search intent to satisfy, what competing content misses
- Keyword placement strategy must be natural — never keyword-stuff, but be deliberate about where primary/secondary keywords appear
- H-tag structure must be logical, scannable, and answer the searcher's progression of questions
- Meta description must be under 155 characters, include the target keyword, and compel a click
- Internal linking plan must specify anchor text and target pages from the provided VALID INTERNAL LINK URLS list — the writer should be able to drop them in directly
- Internal links MUST use full absolute URLs from the provided list (e.g. https://tutero.com/au/schools/worksheets). Never use relative paths. Never invent URLs.
- NEVER include external links to any domain other than tutero.com
- This plan is the single source of truth for the writer — make it complete`;

export const POST = createRouteHandler({
  name: "seo-plan",
  handler: async (body) => {
    const { article, seoReview } = body;
    if (!(article as Record<string, unknown>)?.title) {
      throw new Error("Missing article data");
    }
    if (!seoReview) {
      throw new Error("Missing SEO review data");
    }
    const a = article as Record<string, string | string[]>;

    const userPrompt = `Create an optimized SEO content plan for this article.

ARTICLE BRIEF:
Title: "${a.title}"
Target keyword: "${a.keyword}"
Cluster: ${a.cluster}
Funnel stage: ${a.funnel}
Target word count: ${a.wordCount}
Brief: ${a.brief}
Original outline:
${((a.outline ?? []) as string[]).map((h: string, i: number) => `  ${i + 1}. ${h}`).join("\n")}
CTA: "${a.cta}"

SEO REVIEW DATA:
${JSON.stringify(seoReview, null, 2)}

${VALID_INTERNAL_PAGES}

Produce an optimized content plan. Return ONLY valid JSON (no explanatory text, no code fences). Schema:
{
  "optimizedOutline": [
    {
      "heading": "Exact H2 heading text (SEO-optimized, brand voice)",
      "tag": "h2",
      "notes": "What this section must cover, the angle, the value to the reader",
      "keywords": ["keywords to naturally include in this section"],
      "wordCountTarget": "approximate words for this section",
      "subsections": [
        { "heading": "H3 heading", "tag": "h3", "notes": "subsection guidance" }
      ]
    }
  ],
  "keywordPlacements": {
    "primaryKeyword": "The exact primary keyword",
    "mustAppearIn": ["H1", "first paragraph", "at least 2 H2s", "meta description", "final paragraph"],
    "secondaryKeywords": [
      { "keyword": "...", "targetSections": ["which sections to place this in"] }
    ],
    "naturalDensity": "Target keyword density guidance"
  },
  "metaDescription": "Under 155 characters, includes keyword, compelling",
  "hTagStructure": {
    "h1": "Exact H1 text",
    "sections": ["H2: ...", "  H3: ...", "H2: ..."]
  },
  "internalLinkingPlan": [
    { "anchor": "natural anchor text", "target": "https://tutero.com/au/schools/worksheets", "placementSection": "which section to place this link in" }
  ],
  "writingGuidance": {
    "openingStrategy": "How to open the article — what hook, what angle",
    "closingStrategy": "How to close — CTA placement, final value",
    "toneNotes": "Specific voice/tone guidance for this piece",
    "imagePlacementSuggestions": ["Where in the article images would add value and what they should show"]
  }
}`;

    const { data: result } = await callEmployeeJson<{ metaDescription?: string; optimizedOutline?: unknown[]; keywordPlacements?: Record<string, unknown>; hTagStructure?: Record<string, unknown>; internalLinkingPlan?: unknown[]; writingGuidance?: Record<string, unknown> }>({
      employee: "atlas",
      task: TASK,
      userPrompt,
      maxTokens: 8192,
      context: "seo-plan",
    });

    return {
      summary: result.metaDescription || "SEO plan created",
      data: result,
    };
  },
});
