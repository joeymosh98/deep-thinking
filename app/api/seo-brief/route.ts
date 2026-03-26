import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";
import { ATLAS_IDENTITY, ATLAS_MODEL } from "../lib/atlas-prompt";

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const SYSTEM_PROMPT = `${ATLAS_IDENTITY}

---

## CURRENT TASK: SEO Content Briefs

You are creating SEO content briefs for Tutero pages. Every brief must specify the domain (tutero.ai or tutero.com) and market (AU/US/UK).

Task-specific rules:
- Title tags must follow brand voice: sentence case, declarative, no exclamation marks, no "AI-powered"
- Meta descriptions should be compelling and within 155 characters
- H1 must match the primary keyword intent while sounding like Tutero
- Header structures should be logical, scannable, and answer the searcher's question
- Schema markup must be valid JSON-LD appropriate for the page type
- Internal links should reinforce topic authority and guide toward activation
- CTAs must match the domain: "Start creating — it's free" for tutero.ai, consultation/trial CTAs for tutero.com
- For tutero.com pages: voice is warm, reassuring, parent-empathetic
- For tutero.ai pages: voice is confident, direct, teacher-credible
- Always include competitive pages to beat (described by type, not by name)`;

function buildUserPrompt(mode: string, payload: Record<string, unknown>): string {
  const domain = payload.domain || "tutero.ai";
  const market = payload.market || "AU";

  if (mode === "landing-page") {
    return `Create an SEO spec for a new landing page.

Domain: ${domain}
Market: ${market}
Page topic: "${payload.topic}"
Primary keyword: "${payload.keyword || "to be determined"}"
Page purpose: "${payload.purpose || "organic acquisition"}"

Produce a complete SEO specification that a developer or content agent can execute without follow-up questions.

Return JSON:
{
  "domain": "${domain}",
  "market": "${market}",
  "url": "Recommended URL path",
  "titleTag": "SEO title tag (under 60 chars)",
  "metaDescription": "Meta description (under 155 chars)",
  "h1": "Page H1",
  "headerStructure": [
    { "tag": "h2", "text": "..." },
    { "tag": "h3", "text": "..." }
  ],
  "primaryKeyword": "...",
  "secondaryKeywords": ["...", "..."],
  "searchIntent": "informational|transactional|navigational",
  "schema": {
    "type": "Schema type (e.g., LearningResource, Service)",
    "markup": "JSON-LD schema markup as a string"
  },
  "internalLinks": [
    { "anchor": "anchor text", "target": "target page description" }
  ],
  "competitivePages": "Description of what currently ranks and how to beat them",
  "cta": "Primary CTA for this page",
  "contentNotes": "Additional guidance for the content creator",
  "priority": "critical|high|medium|low"
}`;
  }

  if (mode === "blog-seo") {
    return `Create an SEO brief for a blog article.

Domain: ${domain}
Market: ${market}
Topic: "${payload.topic}"
Target keyword: "${payload.keyword || "to be determined"}"
Funnel stage: ${payload.funnel || "TOFU"}

Produce an SEO brief that a content writer (human or Nova) can use to write the article with perfect SEO alignment.

Return JSON:
{
  "domain": "${domain}",
  "market": "${market}",
  "targetKeyword": "...",
  "secondaryKeywords": ["...", "..."],
  "searchIntent": "What the searcher is actually trying to accomplish",
  "suggestedTitle": "SEO-friendly title in brand voice",
  "titleTag": "Title tag (under 60 chars)",
  "metaDescription": "Meta description (under 155 chars)",
  "h1": "Article H1",
  "outline": [
    { "heading": "H2 section heading", "notes": "What this section should cover", "keywords": ["keywords to target in this section"] }
  ],
  "wordCountRange": "e.g., 1200-1800",
  "internalLinks": [
    { "anchor": "suggested anchor text", "target": "target page description" }
  ],
  "competitivePages": "Description of what currently ranks and how this article beats them",
  "cta": "Recommended CTA for the funnel stage",
  "voiceReminders": ["Specific brand voice reminders for this piece"],
  "priority": "critical|high|medium|low"
}`;
  }

  if (mode === "programmatic") {
    return `Create an SEO template for programmatic pages.

Domain: ${domain}
Market: ${market}
Page pattern: "${payload.pattern || "subject × year level × resource type"}"
Example subject: "${payload.subject || "Mathematics"}"
Example year level: "${payload.yearLevel || "Year 7"}"

Design a reusable SEO template that can be applied across all combinations of the page pattern. Include market-specific variations.

Return JSON:
{
  "domain": "${domain}",
  "market": "${market}",
  "urlPattern": "URL template with {placeholders}",
  "titleTagTemplate": "Title tag template with {placeholders}",
  "metaDescriptionTemplate": "Meta description template with {placeholders}",
  "h1Template": "H1 template with {placeholders}",
  "headerStructureTemplate": [
    { "tag": "h2", "template": "..." },
    { "tag": "h3", "template": "..." }
  ],
  "schemaTemplate": {
    "type": "Schema type",
    "markupTemplate": "JSON-LD template with {placeholders}"
  },
  "internalLinkingRules": ["Rule 1", "Rule 2"],
  "ctaTemplate": "CTA template",
  "marketVariations": {
    "AU": { "yearLevelFormat": "Year X", "curriculumRef": "ACARA", "spelling": "maths" },
    "US": { "yearLevelFormat": "Xth grade", "curriculumRef": "Common Core", "spelling": "math" },
    "UK": { "yearLevelFormat": "Year X / Key Stage X", "curriculumRef": "National Curriculum", "spelling": "maths" }
  },
  "example": "A fully rendered example for the given subject and year level",
  "priority": "critical|high|medium|low"
}`;
  }

  throw new Error(`Unknown mode: ${mode}`);
}

export async function POST(req: NextRequest) {
  try {
    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json({ error: "ANTHROPIC_API_KEY not configured. Add it to .env.local" }, { status: 500 });
    }

    const body = await req.json();
    const { mode } = body;

    if (!mode) {
      return NextResponse.json({ error: "Missing mode" }, { status: 400 });
    }

    if (!["landing-page", "blog-seo", "programmatic"].includes(mode)) {
      return NextResponse.json({ error: "Invalid mode. Use: landing-page, blog-seo, or programmatic" }, { status: 400 });
    }

    const userPrompt = buildUserPrompt(mode, body);

    const message = await anthropic.messages.create({
      model: ATLAS_MODEL,
      max_tokens: 4096,
      system: SYSTEM_PROMPT,
      messages: [{ role: "user", content: userPrompt }],
    });

    const text = message.content[0].type === "text" ? message.content[0].text : "";

    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      return NextResponse.json({ error: "Failed to parse agent response" }, { status: 500 });
    }

    const result = JSON.parse(jsonMatch[0]);

    return NextResponse.json({
      success: true,
      result,
    });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Unknown error";
    console.error("SEO brief agent failed:", msg);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
