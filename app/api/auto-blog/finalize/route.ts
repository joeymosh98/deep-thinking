import { callEmployee } from "../../lib/call-employee";
import { createRouteHandler } from "../../lib/route-handler";
import { stripLinks, VALID_INTERNAL_PAGES } from "../../lib/strip-links";

const TASK = `Blog Finalization (Incorporating SEO Feedback)

You are revising a blog draft based on SEO review feedback from Atlas. Your job is to incorporate every actionable piece of feedback while maintaining tutero.ai's brand voice. Do not degrade the writing quality to satisfy keyword targets.

Task-specific rules:
- Address every issue flagged by Atlas, especially high-severity ones
- If keyword density is too low, weave keywords in naturally — never stuff
- If keyword density is too high, reduce gracefully
- Maintain or improve readability while fixing SEO issues
- Keep all image placeholders in the format: ![Image: description](image-placeholder)
- NEVER include external links to any domain other than tutero.com. If you see any external links in the draft, remove them (keep the anchor text).
- Internal links must use full absolute URLs (https://tutero.com/...) from the provided list only. Never use relative paths.
- Do NOT wrap output in code fences. Return raw Markdown only.
- After the full revised article, add a separator line "---CHANGES---" followed by a bullet list of what you changed`;

export const POST = createRouteHandler({
  name: "finalize",
  handler: async (body) => {
    const { article, draft, seoFeedback } = body;
    if (!(article as Record<string, unknown>)?.title || !(draft as Record<string, unknown>)?.markdown) {
      throw new Error("Missing article or draft data");
    }
    if (!seoFeedback) {
      throw new Error("Missing SEO feedback data");
    }
    const a = article as Record<string, string>;
    const d = draft as Record<string, string>;

    const userPrompt = `Revise this blog draft incorporating SEO feedback. Return the FULL revised article as Markdown.

ARTICLE CONTEXT:
Title: "${a.title}"
Target keyword: "${a.keyword}"
Funnel stage: ${a.funnel}

CURRENT DRAFT:
${d.markdown}

SEO REVIEW FEEDBACK (address all issues):
${JSON.stringify(seoFeedback, null, 2)}

${VALID_INTERNAL_PAGES}

INSTRUCTIONS:
1. Revise the article to address all SEO issues while maintaining brand voice.
2. Only link to tutero.com pages from the list above. Remove any external links (keep anchor text).
3. Return the FULL revised article as raw Markdown.
4. After the article, add a separator "---CHANGES---" followed by a bullet list of what you changed.
5. Do NOT use code fences. Return raw Markdown only.`;

    const { text } = await callEmployee({
      employee: "nova",
      task: TASK,
      userPrompt,
      maxTokens: 8192,
      context: "finalize",
    });

    // Match separator with flexible dashes/whitespace
    const separatorMatch = text.match(/\n-{3,}CHANGES-{3,}\n?|\n-{3,}\s*CHANGES\s*-{3,}\n?/i);
    let markdown: string;
    let changesApplied: string[];
    if (separatorMatch && separatorMatch.index !== undefined) {
      markdown = stripLinks(text.substring(0, separatorMatch.index).trim());
      const changesText = text.substring(separatorMatch.index + separatorMatch[0].length).trim();
      changesApplied = changesText
        .split("\n")
        .map(line => line.replace(/^[-*]\s*/, "").trim())
        .filter(Boolean);
    } else {
      // No separator found — treat entire response as the article
      markdown = stripLinks(text.trim());
      changesApplied = [];
      console.warn("[finalize] No ---CHANGES--- separator found; using full response as article");
    }
    const wordCount = markdown.split(/\s+/).length;

    return {
      summary: `Finalized — ${wordCount} words, ${changesApplied.length} changes applied`,
      data: { markdown, wordCount, changesApplied },
    };
  },
});
