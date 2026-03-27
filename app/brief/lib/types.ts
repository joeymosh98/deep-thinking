export type PushState = "pushing" | "done" | "error";

export type SectionId = "overview" | "metrics" | "brand" | "social" | "statics" | "reddit" | "ads" | "landing" | "seo" | "blog" | "automations" | "workflows" | "employees";

/* ─── Status unions ─── */
export type StaticStatus = "Idea" | "Drafting" | "Review" | "Approved" | "Published";
export type RedditRisk = "Low" | "Medium" | "High";
export type VariantStatus = "draft" | "live" | "paused";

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
  number: number;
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

export type CarouselPage = {
  pageNumber: number;
  copy: string;
  visualDirection: string;
  cta: string;
};

export type SocialStatic = {
  id: string;
  title: string;
  copy: string;
  visualDirection: string;
  platforms: ("Instagram" | "TikTok" | "LinkedIn")[];
  format: "Static" | "Carousel" | "Thumbnail";
  dimensions: string;
  pairedVideo: number | null;
  status: StaticStatus;
  owner: string;
  tags: string[];
  bg: "light" | "dark";
  cta: string;
  caption: string;
  pages?: CarouselPage[];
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
  source?: "simple" | "pipeline";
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
  status: VariantStatus;
};

export type LandingSection = {
  number: string;
  title: string;
};

export type TeamMember = {
  name: string;
  slackId: string | null;
};

export type SeoKeyword = {
  keyword: string;
  volume: string;
  intent: string;
  difficulty: string;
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

export type SkillFileInfo = {
  relativePath: string;
  displayName: string;
  sizeBytes: number;
  sections: string[];
  isShared: boolean;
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
  skillKey?: string;
};

export type ColorPair = {
  bg: string;
  color: string;
};
