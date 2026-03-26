"use client";

import React, { useState, useCallback } from "react";
import { C } from "./lib/colors";
import { useNotionPush } from "./lib/useNotionPush";
import { useConceptAgent } from "./lib/useConceptAgent";
import type { SectionId, WrittenArticle } from "./lib/types";
import { Pill } from "./components/ui/Pill";

/* ─── Data imports (for hook initialisation) ─── */
import { videos } from "./data/videos";
import { ads } from "./data/ads";

/* ─── Section components ─── */
import { OverviewSection } from "./components/sections/OverviewSection";
import { MetricsSection } from "./components/sections/MetricsSection";
import { BrandSection } from "./components/sections/BrandSection";
import { SocialSection } from "./components/sections/SocialSection";
import { RedditSection } from "./components/sections/RedditSection";
import { AdsSection } from "./components/sections/AdsSection";
import { LandingSection } from "./components/sections/LandingSection";
import { SeoSection } from "./components/sections/SeoSection";
import { BlogSection } from "./components/sections/BlogSection";
import { AutomationsSection } from "./components/sections/AutomationsSection";
import { WorkflowsSection } from "./components/sections/WorkflowsSection";
import { EmployeesSection } from "./components/sections/EmployeesSection";

/* ─── Section navigation ─── */
const sectionLabels: Record<SectionId, string> = {
  overview: "Overview",
  metrics: "Intelligence",
  brand: "Brand System",
  social: "Organic Social",
  reddit: "Reddit",
  ads: "Ad Creative",
  landing: "Landing Pages",
  seo: "SEO",
  blog: "Blog Content",
  automations: "Automations",
  workflows: "Workflows",
  employees: "Employees",
};

const navGroups: { label: string; sections: SectionId[] }[] = [
  { label: "Core", sections: ["overview", "metrics", "brand"] },
  { label: "Execution", sections: ["social", "reddit", "ads", "landing", "seo", "blog"] },
  { label: "Systems", sections: ["automations", "workflows"] },
  { label: "Team", sections: ["employees"] },
];

/* ─── Error boundary (catches render errors per-section, prevents full-page crash) ─── */
class SectionErrorBoundary extends React.Component<
  { children: React.ReactNode; name: string },
  { error: Error | null }
> {
  constructor(props: { children: React.ReactNode; name: string }) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error: Error) { return { error }; }
  render() {
    if (this.state.error) {
      return (
        <div style={{ padding: 20, borderRadius: 8, background: "#FEF2F2", border: "1px solid #FECACA" }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: "#DC2626", marginBottom: 6 }}>{this.props.name} failed to render</div>
          <div style={{ fontSize: 11, color: "#7F1D1D", marginBottom: 10 }}>{this.state.error.message}</div>
          <button onClick={() => this.setState({ error: null })} style={{ fontSize: 11, fontWeight: 500, padding: "4px 12px", borderRadius: 5, background: C.purple500, color: "white", border: "none", cursor: "pointer", fontFamily: "inherit" }}>Retry</button>
        </div>
      );
    }
    return this.props.children;
  }
}

/* ─── Stable extraPayload references (hoisted to avoid re-creating on every render) ─── */
const AD_EXTRA_PAYLOAD = { contentType: "ad" } as const;
const BLOG_EXTRA_PAYLOAD = { contentType: "blog" } as const;
const REDDIT_EXTRA_PAYLOAD = { contentType: "reddit" } as const;

/* ─── MAIN COMPONENT ─── */
export default function ProjectBrief() {
  const [activeSection, setActiveSection] = useState<SectionId>("overview");

  /* Cross-section shared state: seoArticleStatuses is written by blogNotion.onPushSuccess and read by workflows */
  const [seoArticleStatuses, setSeoArticleStatuses] = useState<Record<string, string>>({});

  /* ─── Blog article writer state (stays in parent so it survives tab switches) ─── */
  const [writtenArticles, setWrittenArticles] = useState<Record<string, WrittenArticle>>({});
  const [writingArticle, setWritingArticle] = useState<string | null>(null);
  const [writeError, setWriteError] = useState<string | null>(null);

  const writeArticle = useCallback(async (article: { title: string; keyword: string; cluster: string; funnel: string; brief: string; outline: string[]; internalLinks: string[]; cta: string; wordCount: string }) => {
    setWritingArticle(article.title);
    setWriteError(null);
    try {
      const res = await fetch("/api/blog-writer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "write",
          title: article.title,
          keyword: article.keyword,
          cluster: article.cluster,
          funnel: article.funnel,
          brief: article.brief,
          outline: article.outline,
          internalLinks: article.internalLinks,
          cta: article.cta,
          wordCount: article.wordCount,
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error((data as { error?: string }).error || "Failed to write article");
      }
      const data = await res.json();
      setWrittenArticles((prev) => ({
        ...prev,
        [article.title]: {
          markdown: data.result.markdown,
          writtenAt: new Date().toISOString(),
        },
      }));
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to write article";
      console.error("Article writing failed:", err);
      setWriteError(msg);
    } finally {
      setWritingArticle(null);
    }
  }, []);

  /* ─── Notion push hooks (stay in parent so localStorage persistence survives tab switches) ─── */
  const getVideoPayload = useCallback((video: typeof videos[0]) => ({ video }), []);
  const getVideoId = useCallback((video: typeof videos[0]) => video.n, []);
  const socialNotion = useNotionPush({
    storageKey: "pushedToNotion",
    apiRoute: "/api/notion",
    getId: getVideoId,
    getPayload: getVideoPayload,
  });

  const getAdPayload = useCallback((ad: typeof ads[0]) => ({ ad }), []);
  const getAdId = useCallback((ad: typeof ads[0]) => ad.number, []);
  const adNotion = useNotionPush({
    storageKey: "pushedAdsToNotion",
    apiRoute: "/api/notion-ad",
    getId: getAdId,
    getPayload: getAdPayload,
  });

  const getRedditPayload = useCallback((strategy: { id: number; title: string; subreddit: string; approach: string; risk: string; status: string; owner: string }) => ({ strategy }), []);
  const getRedditId = useCallback((strategy: { id: number }) => strategy.id, []);
  const redditNotion = useNotionPush({
    storageKey: "pushedRedditToNotion",
    apiRoute: "/api/notion-reddit",
    getId: getRedditId,
    getPayload: getRedditPayload,
  });

  const getArticlePayload = useCallback((article: { title: string; keyword: string; cluster: string; funnel: string; owner: string; brief: string; outline: string[]; internalLinks: string[]; cta: string; wordCount: string }) => ({ article }), []);
  const getArticleId = useCallback((article: { title: string }) => article.title, []);
  const blogNotion = useNotionPush({
    storageKey: "pushedBlogToNotion",
    apiRoute: "/api/notion-blog",
    getId: getArticleId,
    getPayload: getArticlePayload,
    onPushSuccess: (id) => setSeoArticleStatuses(prev => ({ ...prev, [String(id)]: "Drafting" })),
  });

  /* ─── Concept agent hooks (stay in parent so override state survives tab switches) ─── */
  const getVideoN = useCallback((v: typeof videos[0]) => v.n, []);
  const getAgentFields = useCallback((result: Record<string, unknown>) => ({
    title: result.title as string,
    hook: result.hook as string,
    desc: result.desc as string,
    goal: result.goal as string,
  }), []);
  const conceptAgent = useConceptAgent({
    apiRoute: "/api/concept-agent",
    getId: getVideoN,
    getFields: getAgentFields,
  });

  const getAdNumber = useCallback((ad: Record<string, unknown>) => ad.number as string, []);
  const getAdAgentFields = useCallback((result: Record<string, unknown>) => ({
    headline: result.headline as string,
    sub: result.sub as string,
    concept: result.concept as string,
    visual: result.visual as string,
    cta: result.cta as string,
  }), []);
  const adConceptAgent = useConceptAgent<Record<string, unknown>, string>({
    apiRoute: "/api/content-agent",
    getId: getAdNumber,
    getFields: getAdAgentFields,
    payloadKey: "ad",
    responseKey: "result",
    extraPayload: AD_EXTRA_PAYLOAD,
  });

  const getBlogId = useCallback((a: Record<string, unknown>) => a.title as string, []);
  const getBlogAgentFields = useCallback((result: Record<string, unknown>) => ({
    title: result.title as string,
    brief: result.brief as string,
    outline: result.outline as string[],
    cta: result.cta as string,
  }), []);
  const blogConceptAgent = useConceptAgent<Record<string, unknown>, string>({
    apiRoute: "/api/content-agent",
    getId: getBlogId,
    getFields: getBlogAgentFields,
    payloadKey: "blog",
    responseKey: "result",
    extraPayload: BLOG_EXTRA_PAYLOAD,
  });

  const getRedditAgentId = useCallback((s: Record<string, unknown>) => s.id as number, []);
  const getRedditAgentFields = useCallback((result: Record<string, unknown>) => ({
    title: result.title as string,
    approach: result.approach as string,
  }), []);
  const redditConceptAgent = useConceptAgent<Record<string, unknown>, number>({
    apiRoute: "/api/content-agent",
    getId: getRedditAgentId,
    getFields: getRedditAgentFields,
    payloadKey: "reddit",
    responseKey: "result",
    extraPayload: REDDIT_EXTRA_PAYLOAD,
  });

  /* ─── Render ─── */
  return (
    <div style={{ background: C.purple50, minHeight: "100vh" }}>
      <div style={{ height: 3, width: "100%", background: `linear-gradient(90deg, ${C.purple900}, ${C.purple500}, ${C.purple400})` }} />
      <div style={{ fontFamily: "'Satoshi','Inter',system-ui,sans-serif", maxWidth: 720, margin: "0 auto", padding: "28px 16px 24px" }}>

        {/* Header */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <img src="/tutero-logo.svg" alt="tutero" style={{ width: 30, height: 30 }} />
              <div>
                <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
                  <span style={{ fontSize: 15, fontWeight: 600, color: C.purple500, letterSpacing: "-0.02em" }}>tutero.ai</span>
                  <span style={{ fontSize: 13, color: C.grayBorder }}>/</span>
                  <span style={{ fontSize: 13, fontWeight: 500, color: C.dark, letterSpacing: "-0.01em" }}>Mission Control</span>
                </div>
                <div style={{ fontSize: 11, color: C.gray, marginTop: 1 }}>Building the #1 AI platform for teachers <span style={{ color: C.purple400, fontWeight: 500 }}>(in history)</span></div>
              </div>
            </div>
            <div style={{ fontSize: 10, fontWeight: 500, color: C.purple500, letterSpacing: "0.03em", padding: "4px 10px", borderRadius: 6, background: C.purple50, border: `1px solid ${C.purple100}` }}>
              Pre-launch
            </div>
          </div>
          <div style={{ height: 2, borderRadius: 1, background: `linear-gradient(90deg, ${C.purple500}, ${C.purple400}, transparent)`, marginBottom: 4 }} />
        </div>

        {/* Nav */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 16, padding: "10px 0" }}>
          {navGroups.map(group => (
            <div key={group.label} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span style={{
                fontSize: 9,
                fontWeight: 500,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: C.grayLight,
                paddingLeft: 2,
              }}>
                {group.label}
              </span>
              <div style={{ display: "flex", gap: 4 }}>
                {group.sections.map(s => (
                  <Pill key={s} active={activeSection === s} onClick={() => setActiveSection(s)}>
                    {sectionLabels[s]}
                  </Pill>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Sections — rendered with display toggling to preserve state across tab switches */}
        <div style={{ display: activeSection === "overview" ? "block" : "none" }}><SectionErrorBoundary name="Overview"><OverviewSection /></SectionErrorBoundary></div>
        <div style={{ display: activeSection === "metrics" ? "block" : "none" }}><SectionErrorBoundary name="Intelligence"><MetricsSection /></SectionErrorBoundary></div>
        <div style={{ display: activeSection === "brand" ? "block" : "none" }}><SectionErrorBoundary name="Brand System"><BrandSection /></SectionErrorBoundary></div>
        <div style={{ display: activeSection === "social" ? "block" : "none" }}><SectionErrorBoundary name="Organic Social"><SocialSection socialNotion={socialNotion} conceptAgent={conceptAgent} /></SectionErrorBoundary></div>
        <div style={{ display: activeSection === "reddit" ? "block" : "none" }}><SectionErrorBoundary name="Reddit"><RedditSection redditNotion={redditNotion} redditConceptAgent={redditConceptAgent} /></SectionErrorBoundary></div>
        <div style={{ display: activeSection === "ads" ? "block" : "none" }}><SectionErrorBoundary name="Ad Creative"><AdsSection adNotion={adNotion} adConceptAgent={adConceptAgent} /></SectionErrorBoundary></div>
        <div style={{ display: activeSection === "landing" ? "block" : "none" }}><SectionErrorBoundary name="Landing Pages"><LandingSection /></SectionErrorBoundary></div>
        <div style={{ display: activeSection === "seo" ? "block" : "none" }}><SectionErrorBoundary name="SEO"><SeoSection /></SectionErrorBoundary></div>
        <div style={{ display: activeSection === "blog" ? "block" : "none" }}><SectionErrorBoundary name="Blog Content"><BlogSection blogNotion={blogNotion} blogConceptAgent={blogConceptAgent} seoArticleStatuses={seoArticleStatuses} setSeoArticleStatuses={setSeoArticleStatuses} writtenArticles={writtenArticles} writingArticle={writingArticle} writeError={writeError} onWriteArticle={writeArticle} /></SectionErrorBoundary></div>
        <div style={{ display: activeSection === "automations" ? "block" : "none" }}><SectionErrorBoundary name="Automations"><AutomationsSection /></SectionErrorBoundary></div>
        <div style={{ display: activeSection === "workflows" ? "block" : "none" }}><SectionErrorBoundary name="Workflows"><WorkflowsSection seoArticleStatuses={seoArticleStatuses} setSeoArticleStatuses={setSeoArticleStatuses} /></SectionErrorBoundary></div>
        <div style={{ display: activeSection === "employees" ? "block" : "none" }}><SectionErrorBoundary name="Employees"><EmployeesSection /></SectionErrorBoundary></div>

        {/* Footer */}
        <div style={{ marginTop: 40, paddingTop: 16, borderTop: `0.5px solid ${C.grayBorder}` }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <img src="/tutero-logo.svg" alt="tutero" style={{ width: 18, height: 18 }} />
              <span style={{ fontSize: 11, color: C.grayLight }}>tutero.ai Mission Control</span>
            </div>
            <span style={{ fontSize: 10, color: C.grayLight }}>March 2026</span>
          </div>
        </div>
      </div>
    </div>
  );
}
