import { employees } from "../data/employees";
import { VALID_INTERNAL_PAGES } from "../../api/lib/strip-links";

/* ── Types ── */

export type StepResponse = {
  success: boolean;
  summary?: string;
  data?: Record<string, unknown>;
};

export type WorkflowContext = {
  /** The selected topic/item from the data source */
  topic: Record<string, unknown>;
  /** Accumulated results from previous steps, keyed by step key */
  results: Record<string, Record<string, unknown>>;
};

export type WorkflowStep = {
  key: string;
  label: string;
  /** Employee name from employees.ts, or "human" for review, or "system" for infrastructure */
  employeeKey: string;
  icon: string;
  /** API route to call. Empty string for human/system steps that don't call APIs. */
  apiRoute: string;
  /** Build the POST body from accumulated context */
  buildPayload: (ctx: WorkflowContext) => Record<string, unknown>;
  /** Extract relevant data from the API response and merge into context.results[step.key] */
  extractResult: (response: StepResponse) => Record<string, unknown>;
  /** Message shown while this step is running. Use {employee} as placeholder. */
  runningMessage: string;
  /** If true, the pipeline pauses after this step for human review */
  pauseAfter?: boolean;
};

export type TopicSource = {
  /** Display field used as the topic title */
  labelField: string;
  /** Secondary display field (e.g. keyword) */
  subtitleField: string;
  /** Field used for funnel badge (optional) */
  funnelField?: string;
};

export type WorkflowDef = {
  key: string;
  name: string;
  description: string;
  category: "autonomous" | "human-in-loop";
  icon: string;
  steps: WorkflowStep[];
  topicSource: TopicSource;
  /** Employee names involved — used for badge display on workflow cards */
  employeeNames: string[];
};

/* ── Helpers ── */

/** Resolve an employee display name from employees.ts by role substring */
function employeeName(roleFragment: string, fallback: string): string {
  return employees.find(e => e.role.includes(roleFragment))?.name ?? fallback;
}

const NOVA = employeeName("Content Editor", "Nova");
const ATLAS = employeeName("SEO", "Atlas");
const IRIS = employeeName("Image Prompt", "Iris");

/* ── Auto-Blog Workflow ── */

export const autoBlogWorkflow: WorkflowDef = {
  key: "auto-blog",
  name: "Blog Creation Pipeline",
  description: `Topic → ${ATLAS} reviews → ${NOVA} writes → ${ATLAS} reviews → finalize → images → Notion`,
  category: "autonomous",
  icon: "🤖",
  topicSource: {
    labelField: "title",
    subtitleField: "keyword",
    funnelField: "funnel",
  },
  employeeNames: [ATLAS, NOVA, IRIS],
  steps: [
    {
      key: "topic",
      label: "Topic Selected",
      employeeKey: "human",
      icon: "🎯",
      apiRoute: "",
      buildPayload: () => ({}),
      extractResult: () => ({}),
      runningMessage: "Topic selected",
    },
    {
      key: "seo-review",
      label: "SEO Review",
      employeeKey: ATLAS,
      icon: "🔍",
      apiRoute: "/api/auto-blog/seo-review",
      buildPayload: (ctx) => ({ article: ctx.topic }),
      extractResult: (res) => res.data ?? {},
      runningMessage: `${ATLAS} is analyzing SEO landscape…`,
    },
    {
      key: "seo-plan",
      label: "SEO Plan Updated",
      employeeKey: ATLAS,
      icon: "📋",
      apiRoute: "/api/auto-blog/seo-plan",
      buildPayload: (ctx) => ({
        article: ctx.topic,
        seoReview: ctx.results["seo-review"],
      }),
      extractResult: (res) => res.data ?? {},
      runningMessage: `${ATLAS} is building the optimized content plan…`,
    },
    {
      key: "writing",
      label: "Blog Written",
      employeeKey: NOVA,
      icon: "✍️",
      apiRoute: "/api/auto-blog/write",
      buildPayload: (ctx) => ({
        article: ctx.topic,
        seoPlan: ctx.results["seo-plan"],
      }),
      extractResult: (res) => res.data ?? {},
      runningMessage: `${NOVA} is writing the full article — this takes a minute…`,
    },
    {
      key: "seo-final",
      label: "SEO Final Review",
      employeeKey: ATLAS,
      icon: "🔎",
      apiRoute: "/api/auto-blog/seo-final-review",
      buildPayload: (ctx) => ({
        article: ctx.topic,
        draft: ctx.results["writing"],
      }),
      extractResult: (res) => res.data ?? {},
      runningMessage: `${ATLAS} is reviewing the draft for SEO compliance…`,
    },
    {
      key: "finalize",
      label: "Blog Finalized",
      employeeKey: NOVA,
      icon: "✅",
      apiRoute: "/api/auto-blog/finalize",
      buildPayload: (ctx) => ({
        article: ctx.topic,
        draft: ctx.results["writing"],
        seoFeedback: ctx.results["seo-final"],
      }),
      extractResult: (res) => res.data ?? {},
      runningMessage: `${NOVA} is revising based on SEO feedback…`,
    },
    {
      key: "images",
      label: "Images Generated",
      employeeKey: IRIS,
      icon: "🖼️",
      apiRoute: "/api/auto-blog/images",
      buildPayload: (ctx) => ({
        article: ctx.topic,
        markdown: ctx.results["finalize"],
      }),
      extractResult: (res) => res.data ?? {},
      runningMessage: `${IRIS} is generating images — this may take a minute…`,
    },
    {
      key: "review",
      label: "Human Review",
      employeeKey: "human",
      icon: "👀",
      apiRoute: "",
      buildPayload: () => ({}),
      extractResult: () => ({}),
      runningMessage: "Awaiting your review…",
      pauseAfter: true,
    },
    {
      key: "notion",
      label: "Pushed to Notion",
      employeeKey: "system",
      icon: "📤",
      apiRoute: "/api/auto-blog/push-notion",
      buildPayload: (ctx) => ({
        article: ctx.topic,
        markdown: ctx.results["images"]?.markdown ?? ctx.results["finalize"]?.markdown ?? "",
      }),
      extractResult: (res) => res.data ?? {},
      runningMessage: "Pushing to Notion…",
    },
  ],
};

/* ── All Workflows ── */

export const workflows: WorkflowDef[] = [autoBlogWorkflow];

/** Look up a workflow by key */
export function getWorkflow(key: string): WorkflowDef | undefined {
  return workflows.find(w => w.key === key);
}

// Re-export employee name constants for use in UI
export { NOVA, ATLAS, IRIS, VALID_INTERNAL_PAGES };
