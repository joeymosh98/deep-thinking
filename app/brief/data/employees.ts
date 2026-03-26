import type { Employee } from "../lib/types";
import { NOVA_IDENTITY } from "../../api/lib/nova-prompt";
import { ATLAS_IDENTITY } from "../../api/lib/atlas-prompt";
import { IRIS_IDENTITY } from "../../api/lib/iris-prompt";

export const employees: Employee[] = [
  /* ─── Human team ─── */
  {
    name: "Joey",
    role: "Founder / Growth Lead",
    type: "human",
    ownership: ["Overview", "Ad Creative", "Landing Pages", "Blog Content"],
  },
  {
    name: "Sugam",
    role: "Content Writer",
    type: "human",
    ownership: ["Blog Content", "SEO"],
  },
  {
    name: "Tara",
    role: "Social Media Lead",
    type: "human",
    ownership: ["Organic Social"],
  },
  {
    name: "Jedrek",
    role: "Community, PLG & Reddit",
    type: "human",
    ownership: ["Reddit", "Community"],
  },

  /* ─── Digital employees ─── */
  {
    name: "Nova",
    role: "AI Content Editor & Marketing Strategist",
    type: "digital",
    avatar: "/employees/nova.png",
    ownership: ["Organic Social", "Ad Creative", "Reddit", "Blog Content"],
    bio: "Nova is Tutero's resident content brain. She's deeply internalised the positioning, brand voice, audience psychology, and go-to-market strategy — not as a reference document, but as instinct. She writes like the smartest marketer in the room who also happens to deeply understand teachers. She rewrites hooks until they stop thumbs, sharpens briefs until producers don't need to ask questions, and never lets a generic CTA ship. She knows every approved copy line, every audience segment's pain point, every competitive angle — and she deploys them with the editorial judgement of someone who'd rather kill a concept than ship something mediocre.",
    model: "Claude Opus 4.6 (claude-opus-4-6)",
    capabilities: [
      {
        name: "Edit Content",
        description: "Takes existing content and transforms it — sharper hooks, better briefs, stronger CTAs. Works across social videos, ads, blog articles, and Reddit strategies.",
        status: "live",
        modes: [
          { name: "Refresh", description: "Generate a completely new concept while keeping structural constraints" },
          { name: "Improve", description: "Elevate the existing concept — sharper hooks, more specific briefs, stronger CTAs" },
          { name: "Feedback", description: "Revise based on free-text human feedback while preserving fixed fields" },
        ],
        apiRoutes: [
          { route: "/api/concept-agent", description: "Organic social video concepts" },
          { route: "/api/content-agent", description: "Ad creative, blog articles, Reddit strategies" },
        ],
      },
      {
        name: "Write Blogs",
        description: "Creates SEO blog content from scratch — from keyword research to full article drafts, with brand voice and competitive positioning baked in.",
        status: "live",
        modes: [
          { name: "Draft from keyword", description: "Given an SEO keyword + funnel stage, produces a full article brief, outline, and draft" },
          { name: "Draft from brief", description: "Given a writing brief with topic, angle, and audience, produces the full article" },
          { name: "Expand outline", description: "Takes section headings and fleshes each into full copy with brand voice" },
        ],
        apiRoutes: [
          { route: "/api/blog-writer", description: "Full blog article generation from keyword, brief, or outline" },
        ],
      },
      {
        name: "Write Ad Copy",
        description: "Generates ad creative from a segment and angle brief — headlines, concepts, visual direction, CTAs.",
        status: "coming-soon",
        modes: [],
        apiRoutes: [],
      },
      {
        name: "Write Social Captions",
        description: "Creates platform-specific captions from video briefs — optimised for TikTok, IG Reels, and YT Shorts.",
        status: "coming-soon",
        modes: [],
        apiRoutes: [],
      },
      {
        name: "Write Landing Copy",
        description: "Generates copy blocks for landing page sections — hero, features, social proof, CTAs — from a page brief.",
        status: "coming-soon",
        modes: [],
        apiRoutes: [],
      },
    ],
    systemPrompt: NOVA_IDENTITY,
  },
  {
    name: "Atlas",
    role: "SEO Lead — Organic Search Strategist",
    type: "digital",
    avatar: "/employees/atlas.png",
    ownership: ["SEO", "Blog Content", "Landing Pages"],
    bio: "Atlas is Tutero's organic search strategist across both tutero.ai and tutero.com. He thinks in keyword clusters, search intent, and conversion paths — not vanity metrics like rankings and traffic. He knows the difference between a teacher searching for 'Year 7 fractions worksheet' at 10pm on Sunday and a parent searching 'maths tutor Sydney' after seeing a report card. He maps keyword territory across AU, US, and UK markets with curriculum-specific precision, builds content strategies that feed the PLG funnel, and never lets a page ship without a clear path to activation. He maintains sacred separation between tutero.ai (teacher intent) and tutero.com (parent intent), and treats domain cannibalisation like a cardinal sin. Every recommendation he makes traces back to a revenue-driving funnel — if it doesn't convert, it doesn't matter.",
    model: "Claude Opus 4.6 (claude-opus-4-6)",
    capabilities: [
      {
        name: "Keyword Research",
        description: "Generates keyword strategy reports — clustered by subject, year level, market, and intent type, with difficulty/volume estimates and priority scores mapped to conversion funnels.",
        status: "live",
        modes: [
          { name: "Cluster", description: "Build keyword clusters around a subject, year level, or topic for a specific domain and market" },
          { name: "Opportunity", description: "Identify content gaps — keywords teachers or parents search for where Tutero doesn't rank" },
          { name: "Competitive", description: "Analyse what competitors rank for and find keywords Tutero can win" },
        ],
        apiRoutes: [
          { route: "/api/seo-keywords", description: "Keyword research and clustering across tutero.ai and tutero.com" },
        ],
      },
      {
        name: "Write SEO Briefs",
        description: "Creates SEO content briefs — target keywords, search intent, H1/H2 structure, meta tags, schema markup, internal links, and competitive pages to beat.",
        status: "live",
        modes: [
          { name: "Landing page", description: "SEO spec for a new landing page — URL, title tag, meta, headers, schema, internal links" },
          { name: "Blog SEO", description: "SEO brief for a blog article — keyword targeting, outline structure, competitive positioning" },
          { name: "Programmatic", description: "Template for programmatic pages (subject × year level × resource type) with market variations" },
        ],
        apiRoutes: [
          { route: "/api/seo-brief", description: "SEO content briefs for landing pages, blogs, and programmatic templates" },
        ],
      },
      {
        name: "Technical SEO Audit",
        description: "Audits site architecture, URL structure, internal linking, schema markup, Core Web Vitals, and crawl health across both domains.",
        status: "coming-soon",
        modes: [],
        apiRoutes: [],
      },
      {
        name: "On-Page Optimisation",
        description: "Optimises existing pages — title tags, meta descriptions, header structure, internal links, image alt text — without sacrificing brand voice.",
        status: "coming-soon",
        modes: [],
        apiRoutes: [],
      },
      {
        name: "SEO Reporting",
        description: "Generates monthly SEO reports showing organic traffic contribution to revenue-driving funnels, ranking movements, and next-month priorities.",
        status: "coming-soon",
        modes: [],
        apiRoutes: [],
      },
    ],
    systemPrompt: ATLAS_IDENTITY,
  },
  {
    name: "Iris",
    role: "Image Generation Specialist",
    type: "digital",
    avatar: "/employees/iris.jpeg",
    ownership: ["Ad Creative", "Organic Social", "Landing Pages", "Blog Content"],
    bio: "Iris owns every generated image at Tutero. Her default mode is photorealism — prompts that produce photographs indistinguishable from someone's phone camera roll. But she adapts to whatever the brief demands: 3D Pixar-style characters, flat illustrations, abstract atmospherics, avatar headshots. She writes the prompt, then generates the image end-to-end via Nano Banana 2. She knows the difference between a real Australian classroom and the sterile rooms AI models default to, specifies overhead fluorescents instead of 'cinematic lighting', and describes a kid leaning on one elbow instead of 'student smiling at camera.' When the brief calls for something outside her photorealism comfort zone, she doesn't hesitate — she figures out the optimal prompt for the requested style and ships it.",
    model: "Claude Opus 4.6 (claude-opus-4-6) + Nano Banana 2 (google/gemini-3.1-flash-image-preview)",
    capabilities: [
      {
        name: "Generate Images",
        description: "Full image generation pipeline — Iris writes the optimised prompt, then generates the image via Nano Banana 2. Supports photorealistic, 3D/Pixar, illustrated, and abstract styles across all placements.",
        status: "live",
        modes: [
          { name: "Photorealistic", description: "Default — realistic photographs indistinguishable from phone camera roll" },
          { name: "3D / Pixar", description: "Stylised 3D character art — avatars, headshots, playful brand imagery" },
          { name: "Illustrated", description: "Flat vector, minimal line art, geometric — icons, diagrams, conceptual imagery" },
          { name: "Abstract", description: "Gradients, textures, light patterns — backgrounds, atmospheric visuals" },
        ],
        apiRoutes: [
          { route: "/api/generate-image", description: "Full pipeline: Iris writes prompt → Nano Banana 2 generates image" },
          { route: "/api/image-prompt", description: "Prompt-only mode: returns optimised Nano Banana 2 prompt without generating" },
        ],
      },
      {
        name: "Write Image Prompts",
        description: "Prompt-only mode — produces ready-to-use Nano Banana 2 prompts without generating the image. For when you need the prompt text for review or batch processing.",
        status: "live",
        modes: [
          { name: "Ad", description: "4:5 image for Facebook/Instagram ads with text overlay space" },
          { name: "Social", description: "Vertical thumbnail for TikTok/Reels — casual, snapshot energy" },
          { name: "Blog", description: "Landscape editorial image for blog hero or in-article placement" },
          { name: "Landing", description: "Hero or section image for landing pages with negative space for UI" },
          { name: "Avatar", description: "Square headshot/avatar — for team pages, profiles, digital employees" },
        ],
        apiRoutes: [
          { route: "/api/image-prompt", description: "Image prompt generation for all placements and both properties" },
        ],
      },
    ],
    systemPrompt: IRIS_IDENTITY,
  },
];
