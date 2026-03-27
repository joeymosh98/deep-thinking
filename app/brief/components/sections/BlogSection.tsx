"use client";

import { useState, useEffect, useRef } from "react";
import { C } from "../../lib/colors";
import { cycleStatus, getStatusColor, colorMap } from "../../lib/statusUtils";
import { S } from "../../lib/styles";
import { SectionDivider } from "../ui/SectionDivider";
import { SectionBanner } from "../ui/SectionBanner";
import { FilterPillGroup } from "../ui/FilterPillGroup";
import { StatusBadge } from "../ui/StatusBadge";
import { InfoRow } from "../ui/InfoRow";
import { Pill } from "../ui/Pill";
import { PushToNotionButton, NotionFilterPills, pushedItemStyle, NotionBadge } from "../../lib/NotionUI";
import { ConceptAgentPanel } from "../ui/ConceptAgentPanel";
import { MarkdownArticle } from "../ui/MarkdownArticle";
import { blogArticles } from "../../data/blog-articles";
import type { WrittenArticle, BlogArticle } from "../../lib/types";
import type { NotionPushReturn } from "../../lib/useNotionPush";
import type { ConceptAgentProp } from "../../lib/useConceptAgent";

interface BlogSectionProps {
  blogNotion: NotionPushReturn<BlogArticle>;
  blogConceptAgent: ConceptAgentProp<string>;
  seoArticleStatuses: Record<string, string>;
  setSeoArticleStatuses: React.Dispatch<React.SetStateAction<Record<string, string>>>;
  writtenArticles: Record<string, WrittenArticle>;
  writingArticle: string | null;
  writeError: string | null;
  onWriteArticle: (article: BlogArticle) => void;
}

const articleStatuses = ["Idea", "Drafting", "Review", "Published"];

const funnelColor = colorMap({
  TOFU: { color: C.blue, bg: C.blueBg },
  MOFU: { color: C.amber, bg: C.amberBg },
  BOFU: { color: C.teal, bg: C.tealBg },
});

const clusterColor = colorMap({
  "Pain Points": { color: C.coral, bg: C.coralBg },
  Comparison: { color: C.blue, bg: C.blueBg },
  "Subject-Specific": { color: C.teal, bg: C.tealBg },
  "Resource Creation": { color: C.purple500, bg: C.purple100 },
});

/* ─── Component ─── */

export function BlogSection({
  blogNotion,
  blogConceptAgent,
  seoArticleStatuses,
  setSeoArticleStatuses,
  writtenArticles,
  writingArticle,
  writeError,
  onWriteArticle,
}: BlogSectionProps) {
  const [expandedBlog, setExpandedBlog] = useState<string | null>(null);
  const [blogFunnelF, setBlogFunnelF] = useState("All");
  const [blogClusterF, setBlogClusterF] = useState("All");
  const [activeTab, setActiveTab] = useState<Record<string, "brief" | "article">>({});

  /* Auto-switch to article tab when writing completes */
  const prevWritingRef = useRef<string | null>(null);
  useEffect(() => {
    if (prevWritingRef.current && !writingArticle && writtenArticles[prevWritingRef.current]) {
      setActiveTab((prev) => ({ ...prev, [prevWritingRef.current!]: "article" }));
    }
    prevWritingRef.current = writingArticle;
  }, [writingArticle, writtenArticles]);

  const articles = blogArticles;

  const filteredArticles = blogNotion.applyFilter(
    articles.filter((a) => {
      const funnelMatch = blogFunnelF === "All" || a.funnel === blogFunnelF;
      const clusterMatch = blogClusterF === "All" || a.cluster === blogClusterF;
      return funnelMatch && clusterMatch;
    }),
    (a: BlogArticle) => a.title,
  );

  return (
    <div>
      {/* Blog strategy banner */}
      <SectionBanner
        label="Blog strategy"
        title="Teachers Google their problems. We answer them."
        description="Every article is a door to the product. Rank for the searches teachers already make, deliver genuine value, and let the product sell itself through the free tier."
        stats={[
          { label: "Article pipeline", value: String(articles.length) },
          { label: "TOFU", value: String(articles.filter((a) => a.funnel === "TOFU").length) },
          { label: "MOFU", value: String(articles.filter((a) => a.funnel === "MOFU").length) },
          { label: "BOFU", value: String(articles.filter((a) => a.funnel === "BOFU").length) },
        ]}
      />

      {/* Filters */}
      <SectionDivider label="Content pipeline" />
      <div style={{ display: "flex", gap: 12, marginBottom: 16, flexWrap: "wrap" }}>
        <FilterPillGroup label="Funnel" options={["All", "TOFU", "MOFU", "BOFU"]} value={blogFunnelF} onChange={setBlogFunnelF} />
        <FilterPillGroup label="Cluster" options={["All", "Pain Points", "Comparison", "Subject-Specific", "Resource Creation"]} value={blogClusterF} onChange={setBlogClusterF} />
        <NotionFilterPills value={blogNotion.filter} onChange={blogNotion.setFilter} Pill={Pill} />
      </div>

      <div style={{ fontSize: 12, color: C.gray, lineHeight: 1.6, marginBottom: 12 }}>
        Each article targets a keyword from the shared SEO keyword clusters. TOFU = awareness, MOFU = consideration, BOFU = conversion.
      </div>

      {/* Article cards */}
      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        {filteredArticles.map((rawA: BlogArticle, idx: number) => {
          const a = blogConceptAgent.apply(rawA);
          const st = seoArticleStatuses[rawA.title] || "Idea";
          const sc = getStatusColor(st);
          const fc = funnelColor(a.funnel);
          const cc = clusterColor(a.cluster);
          const isExpanded = expandedBlog === rawA.title;
          const hasArticle = !!writtenArticles[rawA.title];
          const isWriting = writingArticle === rawA.title;
          const currentTab = activeTab[rawA.title] || "brief";
          return (
            <div key={rawA.title} onClick={() => setExpandedBlog(isExpanded ? null : rawA.title)} style={{ background: C.white, borderRadius: 10, border: `0.5px solid ${C.grayBorder}`, overflow: "hidden", cursor: "pointer", transition: "all 0.15s", ...pushedItemStyle(blogNotion.isPushed(rawA.title)) }}>
              {/* Compact row */}
              <div style={{ padding: "10px 14px", display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 28, height: 28, borderRadius: 6, background: fc.bg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <span style={{ fontSize: 12, fontWeight: 500, color: fc.color }}>{String(idx + 1).padStart(2, "0")}</span>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 500, color: C.dark, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{a.title}</div>
                  <div style={{ display: "flex", gap: 4, marginTop: 3, flexWrap: "wrap" }}>
                    <span style={{ fontSize: 9, fontWeight: 500, padding: "1px 6px", borderRadius: 3, background: cc.bg, color: cc.color }}>{a.cluster}</span>
                    <span style={{ fontSize: 9, fontWeight: 500, padding: "1px 6px", borderRadius: 3, background: fc.bg, color: fc.color }}>{a.funnel}</span>
                    {blogNotion.isPushed(rawA.title) && <NotionBadge />}
                    {hasArticle && <span style={{ fontSize: 9, fontWeight: 500, padding: "1px 6px", borderRadius: 3, background: C.greenBg, color: C.green }}>Article written</span>}
                  </div>
                </div>
                <StatusBadge status={st} colors={sc} onClick={() => cycleStatus(rawA.title, st, articleStatuses, setSeoArticleStatuses)} />
                <div style={{ fontSize: 10, color: C.gray, flexShrink: 0 }}>{a.owner}</div>
                <div style={{ fontSize: 14, color: C.grayLight, flexShrink: 0, transition: "transform 0.15s", transform: isExpanded ? "rotate(180deg)" : "rotate(0)" }}>&#9662;</div>
              </div>
              {/* Expanded detail */}
              {isExpanded && (
                <div style={{ padding: "0 14px 14px", borderTop: `0.5px solid ${C.grayBorder}` }}>

                  {/* Brief / Article tabs */}
                  {hasArticle && (
                    <div style={{ display: "flex", gap: 0, marginTop: 10, marginBottom: 2 }}>
                      <button
                        onClick={(e) => { e.stopPropagation(); setActiveTab((prev) => ({ ...prev, [rawA.title]: "brief" })); }}
                        style={{
                          fontSize: 11, fontWeight: 500, padding: "6px 16px",
                          borderRadius: "6px 0 0 6px",
                          border: `1px solid ${C.grayBorder}`,
                          background: currentTab === "brief" ? C.purple500 : C.white,
                          color: currentTab === "brief" ? "white" : C.gray,
                          cursor: "pointer", fontFamily: "inherit",
                        }}
                      >
                        Brief
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); setActiveTab((prev) => ({ ...prev, [rawA.title]: "article" })); }}
                        style={{
                          fontSize: 11, fontWeight: 500, padding: "6px 16px",
                          borderRadius: "0 6px 6px 0",
                          border: `1px solid ${C.grayBorder}`, borderLeft: "none",
                          background: currentTab === "article" ? C.green : C.white,
                          color: currentTab === "article" ? "white" : C.gray,
                          cursor: "pointer", fontFamily: "inherit",
                        }}
                      >
                        Article
                      </button>
                    </div>
                  )}

                  {/* ─── BRIEF TAB ─── */}
                  {(!hasArticle || currentTab === "brief") && (
                    <>
                      <div style={{ marginTop: 10 }}>
                        <div style={S.detailLabel}>Writing brief</div>
                        <div style={{ fontSize: 12, color: C.dark, lineHeight: 1.7 }}>{a.brief}</div>
                      </div>
                      <div style={{ marginTop: 10 }}>
                        <div style={S.detailLabel}>Article outline</div>
                        <ol style={{ margin: 0, paddingLeft: 18, fontSize: 12, color: C.gray, lineHeight: 1.8 }}>
                          {a.outline.map((h: string, hi: number) => <li key={hi} style={{ marginBottom: 2 }}>{h}</li>)}
                        </ol>
                      </div>
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 10 }}>
                        <div>
                          <div style={S.detailLabel}>Target keyword</div>
                          <div style={{ fontSize: 12, color: C.gray, lineHeight: 1.5, fontStyle: "italic" }}>{a.keyword}</div>
                        </div>
                        <div>
                          <div style={S.detailLabel}>Word count</div>
                          <div style={{ fontSize: 12, color: C.gray, lineHeight: 1.5 }}>{a.wordCount}</div>
                        </div>
                      </div>
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 10 }}>
                        <div>
                          <div style={S.detailLabel}>Internal links</div>
                          <div style={{ fontSize: 12, color: C.gray, lineHeight: 1.6 }}>
                            {a.internalLinks.map((link: string, li: number) => <div key={li} style={{ marginBottom: 2 }}>{link}</div>)}
                          </div>
                        </div>
                        <div>
                          <div style={S.detailLabel}>CTA</div>
                          <div style={{ fontSize: 12, color: C.dark, lineHeight: 1.5, fontWeight: 500 }}>{a.cta}</div>
                        </div>
                      </div>
                      <div style={{ display: "flex", gap: 8, marginTop: 10, flexWrap: "wrap", alignItems: "center" }}>
                        <span style={{ fontSize: 10, color: C.gray }}>Cluster: <span style={{ fontWeight: 500, color: C.dark }}>{a.cluster}</span></span>
                        <span style={{ fontSize: 10, color: C.gray }}>Funnel: <span style={{ fontWeight: 500, color: C.dark }}>{a.funnel}</span></span>
                        <span style={{ fontSize: 10, color: C.gray }}>Owner: <span style={{ fontWeight: 500, color: C.dark }}>{a.owner}</span></span>
                        <div style={{ marginLeft: "auto", display: "flex", gap: 6, alignItems: "center" }}>
                          <button
                            onClick={(e) => { e.stopPropagation(); onWriteArticle(a); }}
                            disabled={isWriting}
                            style={{
                              fontSize: 10, fontWeight: 500, color: "white",
                              background: isWriting ? C.grayLight : C.purple500,
                              padding: "4px 10px", borderRadius: 5, border: "none",
                              cursor: isWriting ? "wait" : "pointer", fontFamily: "inherit",
                              transition: "all 0.15s",
                            }}
                          >
                            {isWriting ? "Nova is writing\u2026" : hasArticle ? "Rewrite article" : "Write article"}
                          </button>
                          <PushToNotionButton status={blogNotion.status(rawA.title)} onPush={() => blogNotion.push(a)} />
                        </div>
                      </div>

                      {/* Error message */}
                      {writeError && !isWriting && expandedBlog === rawA.title && (
                        <div style={{ marginTop: 8, padding: "8px 12px", background: "#FEF2F2", borderRadius: 6, border: "1px solid #FECACA", fontSize: 11, color: "#DC2626" }}>
                          Failed: {writeError}
                        </div>
                      )}

                      {/* Loading indicator while Nova writes */}
                      {isWriting && (
                        <div style={{
                          marginTop: 10, padding: 16, background: C.purple50,
                          borderRadius: 8, border: `1px solid ${C.purple100}`, textAlign: "center",
                        }}>
                          <div style={{ fontSize: 12, fontWeight: 500, color: C.purple500, marginBottom: 4 }}>
                            Nova is writing the full article...
                          </div>
                          <div style={{ fontSize: 11, color: C.gray }}>
                            This may take 30{"\u2013"}60 seconds depending on the word count target.
                          </div>
                        </div>
                      )}

                      <ConceptAgentPanel itemId={rawA.title} agent={blogConceptAgent} item={rawA as Record<string, unknown>} placeholder="e.g. Make the title more SEO-friendly, add a section about differentiation..." />
                    </>
                  )}

                  {/* ─── ARTICLE TAB ─── */}
                  {hasArticle && currentTab === "article" && (
                    <div style={{ marginTop: 10 }} onClick={(e) => e.stopPropagation()}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                        <span style={{ fontSize: 10, fontWeight: 500, color: C.green, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                          Written article
                        </span>
                        <span style={{ fontSize: 10, color: C.grayLight }}>
                          {new Date(writtenArticles[rawA.title].writtenAt).toLocaleString()}
                        </span>
                        <button
                          onClick={(e) => { e.stopPropagation(); onWriteArticle(a); }}
                          disabled={isWriting}
                          style={{
                            marginLeft: "auto", fontSize: 9, fontWeight: 500,
                            padding: "3px 8px", borderRadius: 4,
                            background: isWriting ? C.grayRow : C.purple100,
                            color: isWriting ? C.grayLight : C.purple500,
                            border: "none", cursor: isWriting ? "wait" : "pointer",
                            fontFamily: "inherit",
                          }}
                        >
                          {isWriting ? "Rewriting\u2026" : "\u21BB Rewrite"}
                        </button>
                      </div>
                      <MarkdownArticle markdown={writtenArticles[rawA.title].markdown} />
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Editorial guidelines */}
      <SectionDivider label="Editorial guidelines" />
      <InfoRow label="Voice">Confident, teacher-first, practical. Write like a smart colleague, not a brand.</InfoRow>
      <InfoRow label="Length">1,200{"\u2013"}2,000 words for TOFU/MOFU. 800{"\u2013"}1,200 for BOFU (let the product do the talking).</InfoRow>
      <InfoRow label="Structure">H2s every 200{"\u2013"}300 words. Bullet points for scanners. One clear CTA per article.</InfoRow>
      <InfoRow label="SEO link">Every article maps to a keyword cluster in the SEO tab {"\u2014"} check target keywords before writing.</InfoRow>
    </div>
  );
}
