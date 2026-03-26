import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";
import { ATLAS_IDENTITY, ATLAS_MODEL } from "../lib/atlas-prompt";

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const SYSTEM_PROMPT = `${ATLAS_IDENTITY}

---

## CURRENT TASK: Keyword Research

You are conducting keyword research for Tutero. Every keyword report must specify the domain (tutero.ai or tutero.com) and market (AU/US/UK).

Task-specific rules:
- Always cluster keywords by subject, year level, and intent type (informational vs transactional)
- Include volume estimates, difficulty estimates, and priority scores for each keyword
- Map every keyword to the relevant conversion funnel stage
- For tutero.ai: keywords should map to the PLG funnel (sign-up → activation → school cluster)
- For tutero.com: keywords should map to the parent journey (problem-aware → solution-aware → provider-aware)
- Never suggest keywords that would cause domain cannibalisation between tutero.ai and tutero.com
- Use market-appropriate terminology (AU: "Year 5", "maths", "ACARA"; US: "5th grade", "math", "Common Core"; UK: "Year 5", "maths", "National Curriculum")
- Prioritise curriculum-specific, long-tail keywords over generic education terms
- Include recommended page type for each keyword cluster (landing page, blog post, resource page, comparison page)`;

function buildUserPrompt(mode: string, payload: Record<string, unknown>): string {
  const domain = payload.domain || "tutero.ai";
  const market = payload.market || "AU";

  if (mode === "cluster") {
    return `Build a keyword cluster report.

Domain: ${domain}
Market: ${market}
Subject: "${payload.subject || "general"}"
Year level: "${payload.yearLevel || "all"}"
Topic focus: "${payload.topic || "broad"}"

Generate a comprehensive keyword cluster with primary and secondary keywords, grouped by intent type. For each keyword include: estimated monthly search volume, difficulty (low/medium/high), intent type (informational/transactional/navigational), funnel stage, and recommended page type.

Return JSON:
{
  "domain": "${domain}",
  "market": "${market}",
  "subject": "...",
  "clusters": [
    {
      "name": "Cluster name",
      "primaryKeyword": "...",
      "secondaryKeywords": ["...", "..."],
      "volume": "...",
      "difficulty": "low|medium|high",
      "intent": "informational|transactional|navigational",
      "funnelStage": "...",
      "pageType": "landing|blog|resource|comparison",
      "priority": "critical|high|medium|low",
      "notes": "..."
    }
  ],
  "summary": "Brief strategic summary of the keyword landscape"
}`;
  }

  if (mode === "opportunity") {
    return `Identify content gap opportunities.

Domain: ${domain}
Market: ${market}
Focus area: "${payload.focus || "general"}"
Current pages: ${payload.currentPages ? JSON.stringify(payload.currentPages) : "not provided"}

Analyse what ${domain === "tutero.ai" ? "teachers" : "parents"} are likely searching for in this area and identify keywords where Tutero likely doesn't rank or has thin content. Prioritise high-intent, low-competition opportunities.

Return JSON:
{
  "domain": "${domain}",
  "market": "${market}",
  "opportunities": [
    {
      "keyword": "...",
      "volume": "...",
      "difficulty": "low|medium|high",
      "intent": "informational|transactional",
      "gap": "Description of why this is an opportunity",
      "recommendedAction": "What to build to capture this keyword",
      "pageType": "landing|blog|resource|comparison",
      "priority": "critical|high|medium|low"
    }
  ],
  "summary": "Strategic summary of the opportunity landscape"
}`;
  }

  if (mode === "competitive") {
    return `Analyse competitive keyword opportunities.

Domain: ${domain}
Market: ${market}
Focus area: "${payload.focus || "general"}"
Competitor context: "${payload.competitorContext || "general EdTech and education resource sites"}"

Identify keywords that competing sites likely rank for where Tutero could win. Focus on keywords where Tutero's unique positioning (curriculum-aligned, multi-subject, AI-native, free for teachers) gives a natural advantage. Never name specific competitors in the output — frame as "category competitors" or "alternative approaches."

Return JSON:
{
  "domain": "${domain}",
  "market": "${market}",
  "competitiveKeywords": [
    {
      "keyword": "...",
      "volume": "...",
      "difficulty": "low|medium|high",
      "currentLandscape": "Description of what currently ranks (without naming competitors)",
      "tuteroAngle": "How Tutero can win this keyword with its positioning",
      "recommendedContent": "What to build",
      "priority": "critical|high|medium|low"
    }
  ],
  "summary": "Strategic summary of competitive opportunities"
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

    if (!["cluster", "opportunity", "competitive"].includes(mode)) {
      return NextResponse.json({ error: "Invalid mode. Use: cluster, opportunity, or competitive" }, { status: 400 });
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
    console.error("SEO keywords agent failed:", msg);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
