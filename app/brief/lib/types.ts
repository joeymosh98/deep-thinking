export type PushState = "pushing" | "done" | "error";

export type SectionId = "overview" | "metrics" | "brand" | "social" | "reddit" | "ads" | "landing" | "seo" | "blog" | "automations" | "workflows" | "employees";

export type Ad = {
  number: string;
  name: string;
  segment: string;
  tags: string[];
  headline: string;
  sub: string;
  concept: string;
  visual: string;
  cta: string;
  bg: "light" | "dark";
  metaCopy: string[];
};

export type Video = {
  n: number;
  week: string;
  pillar: string;
  format: string;
  title: string;
  hook: string;
  desc: string;
  duration: string;
  platform: string;
  goal: string;
};

export type BlogArticle = {
  title: string;
  keyword: string;
  cluster: string;
  funnel: string;
  owner: string;
  brief: string;
  outline: string[];
  internalLinks: string[];
  cta: string;
  wordCount: string;
};

export type WrittenArticle = {
  markdown: string;
  writtenAt: string;
};

export type RedditStrategy = {
  id: number;
  title: string;
  subreddit: string;
  approach: string;
  risk: string;
  status: string;
  owner: string;
};

export type Variant = {
  id: string;
  route: string;
  name: string;
  desc: string;
  status: string;
};

export type LandingSection = {
  n: string;
  t: string;
};

export type TeamMember = {
  name: string;
  slackId: string | null;
};

export type SeoKeyword = {
  kw: string;
  vol: string;
  intent: string;
  diff: string;
  cluster: string;
  target: string;
};

export type SeoLandingPage = {
  subject: string;
  path: string;
  keywords: string;
};

export type SeoTemplate = {
  name: string;
  subject: string;
  type: string;
  search: string;
};

export type CapabilityMode = {
  name: string;
  description: string;
};

export type Capability = {
  name: string;
  description: string;
  status: "live" | "coming-soon";
  modes: CapabilityMode[];
  apiRoutes: { route: string; description: string }[];
};

export type Employee = {
  name: string;
  role: string;
  type: "human" | "digital";
  avatar?: string;
  ownership: string[];
  bio?: string;
  // Digital employee details
  model?: string;
  capabilities?: Capability[];
  systemPrompt?: string;
};

export type ColorPair = {
  bg: string;
  color: string;
};
