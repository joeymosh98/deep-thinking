/**
 * Strip invalid hyperlinks from Markdown, keeping anchor text.
 * Preserves:
 *  - Image syntax (![...](...))
 *  - Internal links to tutero.com (https://tutero.com/...)
 * Strips everything else (external links, hallucinated URLs, relative paths).
 */
export function stripLinks(md: string): string {
  return md.replace(
    /\[([^\]]+)\]\(([^)]+)\)/g,
    (match, text, url) => {
      const trimmedUrl = url.trim();
      // Keep image placeholders and generated images
      if (trimmedUrl === "image-placeholder") return match;
      if (trimmedUrl.startsWith("/blog-images/")) return match;
      // Keep tutero.com and tutero.ai internal links
      if (trimmedUrl.startsWith("https://tutero.com/")) return match;
      if (trimmedUrl.startsWith("https://tutero.ai/")) return match;
      // Strip all other links — keep the anchor text only
      return text;
    }
  );
}

/**
 * Live pages on tutero.com that the LLM can link to.
 * Formatted for injection into prompts.
 */
export const VALID_INTERNAL_PAGES = `
VALID INTERNAL LINK URLS (only use these — do not invent URLs):
- https://tutero.com/au — Homepage (AU)
- https://tutero.com/au/schools — Schools landing page
- https://tutero.com/au/schools/tutero-pro — Tutero Pro for schools
- https://tutero.com/au/schools/worksheets — AI Worksheets
- https://tutero.com/au/schools/lesson-plans — AI Lesson Plans
- https://tutero.com/au/schools/assessments — AI Assessments
- https://tutero.com/au/schools/documents — AI Documents
- https://tutero.com/au/schools/edit-with-ai — Edit with AI
- https://tutero.com/au/schools/pricing — Schools Pricing
- https://tutero.com/au/schools/case-studies — Schools Case Studies
- https://tutero.com/au/online-tutoring — Tutoring landing page
- https://tutero.com/au/online-tutoring/pricing — Tutoring Pricing
- https://tutero.com/au/online-tutoring/our-tutors — Our Tutors
- https://tutero.com/au/online-tutoring/success-stories — Success Stories
- https://tutero.com/au/online-tutoring/subjects/maths — Maths Tutoring
- https://tutero.com/au/online-tutoring/subjects/english — English Tutoring
- https://tutero.com/au/online-tutoring/subjects/chemistry — Chemistry Tutoring
- https://tutero.com/au/online-tutoring/subjects/physics — Physics Tutoring
- https://tutero.com/au/online-tutoring/subjects/biology — Biology Tutoring
- https://tutero.com/au/online-tutoring/subjects/economics — Economics Tutoring
- https://tutero.com/au/online-tutoring/subject-selection — All Subjects
- https://tutero.com/au/info/contact — Contact Us
- https://tutero.com/au/blog — Blog
- https://tutero.com/au/info/schools-reviews — Schools Reviews
- https://tutero.com/au/info/reviews — Tutoring Reviews
`.trim();
