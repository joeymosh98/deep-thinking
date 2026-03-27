"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import { C } from "../../lib/colors";
import { S } from "../../lib/styles";
import { getStatusColor } from "../../lib/statusUtils";
import { SectionDivider } from "../ui/SectionDivider";
import { Pill } from "../ui/Pill";
import { ZaraFeedbackPanel } from "../ui/ZaraFeedbackPanel";
import { ExportToolbar } from "../ui/ExportToolbar";
import { PushToNotionButton, NotionFilterPills, pushedItemStyle, NotionBadge } from "../../lib/NotionUI";
import { useExport, type ExportFormat, type ExportSpec } from "../../lib/useExport";
import { socialStatics, platformColors, formatColors, STATIC_STATUS_OPTIONS } from "../../data/social-statics";
import { producedStatics } from "../../data/produced-statics";
import { staticRenderers, carouselRenderers } from "../../data/renderers";
import { TemplateRenderer } from "../../data/renderers/TemplateRenderer";
import type { SocialStatic } from "../../lib/types";
import type { ProducedStatic } from "../../lib/render-spec-types";
import type { NotionPushReturn } from "../../lib/useNotionPush";
import type { ZaraFeedbackReturn } from "../../lib/useZaraFeedback";

interface StaticsSectionProps {
  staticsNotion: NotionPushReturn<SocialStatic>;
  zaraFeedback: ZaraFeedbackReturn;
}

function staticFilename(s: SocialStatic, spec: string, format: string): string {
  const kebab = s.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-+$/, "");
  return `tutero-static-${s.id.toLowerCase()}-${kebab}-${spec}.${format}`;
}

function staticBgColor(s: SocialStatic): string {
  return s.bg === "dark" ? "#1a0a2e" : "#FDFBF7";
}

function isCarousel(s: SocialStatic): boolean {
  return s.format === "Carousel" && !!s.pages?.length;
}

function getPageRefKeys(s: SocialStatic): string[] {
  if (isCarousel(s)) {
    return s.pages!.map((_, i) => `${s.id}-p${i + 1}`);
  }
  return [s.id];
}

/* ─── Arrow button for carousel navigation ─── */
const navBtnStyle = (side: "left" | "right"): React.CSSProperties => ({
  position: "absolute", top: "50%", transform: "translateY(-50%)",
  [side]: 4, zIndex: 3,
  width: 22, height: 22, borderRadius: "50%",
  background: "rgba(0,0,0,0.45)", border: "none", cursor: "pointer",
  display: "flex", alignItems: "center", justifyContent: "center",
  color: "white", fontSize: 11, fontWeight: 700, lineHeight: 1,
  backdropFilter: "blur(4px)",
});

/* ─── Persistence key for localStorage ─── */
const LS_KEY = "tutero-produced-statics";

function loadPersistedStatics(): ProducedStatic[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch { return []; }
}

function persistStatics(items: ProducedStatic[]) {
  try { localStorage.setItem(LS_KEY, JSON.stringify(items)); } catch { /* quota */ }
}

/** Derive next ID from the highest existing numeric ID (e.g. S29 → 30) */
function deriveNextId(statics: { id: string }[]): number {
  let max = 0;
  for (const s of statics) {
    const num = parseInt(s.id.replace(/^S/, ""), 10);
    if (!isNaN(num) && num > max) max = num;
  }
  return max + 1;
}

export function StaticsSection({ staticsNotion, zaraFeedback }: StaticsSectionProps) {
  /* ─── Data state — merge hand-crafted + file-produced + localStorage statics ─── */
  const allStatics = useMemo(() => {
    const fileProduced = producedStatics;
    const lsProduced = loadPersistedStatics();
    const allProduced = [...fileProduced, ...lsProduced];
    const producedIds = new Set(allProduced.map(s => s.id));
    const base = (socialStatics as ProducedStatic[]).filter(s => !producedIds.has(s.id));
    // Dedup by ID (file takes precedence over localStorage)
    const seen = new Set<string>();
    const deduped: ProducedStatic[] = [];
    for (const s of [...base, ...allProduced]) {
      if (!seen.has(s.id)) { seen.add(s.id); deduped.push(s); }
    }
    return deduped;
  }, []);
  const [statics, setStatics] = useState<ProducedStatic[]>(allStatics);
  const [nextId, setNextId] = useState(() => deriveNextId(allStatics));

  /* ─── Zara production state ─── */
  const [produceOpen, setProduceOpen] = useState(false);
  const [producePrompt, setProducePrompt] = useState("");
  const [produceCount, setProduceCount] = useState(3);
  const [producing, setProducing] = useState(false);
  const [produceError, setProduceError] = useState<string | null>(null);
  const [produceSummary, setProduceSummary] = useState<string | null>(null);

  /* ─── Filter state ─── */
  const [platformF, setPlatformF] = useState("All");
  const [formatF, setFormatF] = useState("All");
  const [statusF, setStatusF] = useState("All");

  /* ─── UI state ─── */
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedStatics, setSelectedStatics] = useState<Set<string>>(new Set());
  const [exportFormat, setExportFormat] = useState<ExportFormat>("png");
  const [exportSpec, setExportSpec] = useState<ExportSpec>("ig-feed");
  const [activePages, setActivePages] = useState<Record<string, number>>({});
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [batchDeleteConfirm, setBatchDeleteConfirm] = useState(false);
  const staticRefs = useRef<Record<string, HTMLDivElement | null>>({});

  /* ─── Export hook ─── */
  const { exportSingle: exportOneSt, exportCarousel: exportCarouselSt, exportBatch: exportManySt, status: exportStatus, progress: exportProgress, error: exportError } = useExport({
    refs: staticRefs,
    items: statics as unknown as SocialStatic[],
    getId: (s) => s.id,
    getFilename: staticFilename,
    getBgColor: staticBgColor,
    getPageRefKeys,
  });

  /* ─── Add form state ─── */
  const [addOpen, setAddOpen] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newCopy, setNewCopy] = useState("");
  const [newVisual, setNewVisual] = useState("");
  const [newPlatforms, setNewPlatforms] = useState<string[]>(["Instagram"]);
  const [newFormat, setNewFormat] = useState<SocialStatic["format"]>("Static");
  const [newDimensions, setNewDimensions] = useState("1080×1350");
  const [newPairedVideo, setNewPairedVideo] = useState("");
  const [newTags, setNewTags] = useState("");
  const [newBg, setNewBg] = useState<"light" | "dark">("dark");

  /* ─── Derived ─── */
  const platformOptions = ["All", "Instagram", "TikTok", "LinkedIn"];
  const formatOptions = ["All", "Static", "Carousel", "Thumbnail"];
  const statusOptions = ["All", ...STATIC_STATUS_OPTIONS];

  const filteredStatics = useMemo(() => staticsNotion.applyFilter(
    (statics as unknown as SocialStatic[]).filter((s) => {
      const platformMatch = platformF === "All" || s.platforms.includes(platformF as SocialStatic["platforms"][number]);
      const formatMatch = formatF === "All" || s.format === formatF;
      const statusMatch = statusF === "All" || s.status === statusF;
      return platformMatch && formatMatch && statusMatch;
    }),
    (s) => s.id,
  ), [statics, platformF, formatF, statusF, staticsNotion]);

  // Clear selection when filters change
  useEffect(() => { setSelectedStatics(new Set()); setBatchDeleteConfirm(false); }, [platformF, formatF, statusF, staticsNotion.filter]);

  const toggleStatic = (id: string) => {
    setSelectedStatics(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const resetAddForm = () => {
    setAddOpen(false);
    setNewTitle(""); setNewCopy(""); setNewVisual(""); setNewPlatforms(["Instagram"]);
    setNewFormat("Static"); setNewDimensions("1080×1350"); setNewPairedVideo("");
    setNewTags(""); setNewBg("dark");
  };

  const handleExportItem = (s: SocialStatic) => {
    if (isCarousel(s)) {
      exportCarouselSt(s.id, exportFormat, exportSpec);
    } else {
      exportOneSt(s.id, exportFormat, exportSpec);
    }
  };

  const handleDelete = (id: string) => {
    setStatics(prev => {
      const next = prev.filter(s => s.id !== id);
      const lsCurrent = loadPersistedStatics().filter(s => s.id !== id);
      persistStatics(lsCurrent);
      return next;
    });
    setSelectedStatics(prev => { const next = new Set(prev); next.delete(id); return next; });
    if (expandedId === id) setExpandedId(null);
    setDeleteConfirmId(null);
  };

  const handleBatchDelete = () => {
    const ids = selectedStatics;
    setStatics(prev => {
      const next = prev.filter(s => !ids.has(s.id));
      const lsCurrent = loadPersistedStatics().filter(s => !ids.has(s.id));
      persistStatics(lsCurrent);
      return next;
    });
    if (expandedId && ids.has(expandedId)) setExpandedId(null);
    setSelectedStatics(new Set());
    setBatchDeleteConfirm(false);
  };

  const inputStyle = { width: "100%", fontSize: 12, padding: "7px 10px", borderRadius: 6, border: `0.5px solid ${C.grayBorder}`, outline: "none", fontFamily: "inherit", color: C.dark, background: C.white, boxSizing: "border-box" as const };

  /* ─── JSX ─── */
  return (
    <div>
      <SectionDivider label={`${statics.length} social statics — Instagram, TikTok, LinkedIn`} />
      <div style={{ fontSize: 13, color: C.gray, lineHeight: 1.7, marginBottom: 12 }}>
        Static images designed to pair with video content. Zara creates platform-native social content — candid, scroll-stopping, and designed to feel like it belongs in the feed. Each mockup below shows the visual layout.
      </div>

      {/* Filters */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginBottom: 8 }}>
        <span style={{ fontSize: 10, fontWeight: 500, color: C.grayLight, marginRight: 2, alignSelf: "center" }}>Platform:</span>
        {platformOptions.map(p => <Pill key={p} small active={platformF === p} onClick={() => setPlatformF(p)}>{p}</Pill>)}
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginBottom: 8 }}>
        <span style={{ fontSize: 10, fontWeight: 500, color: C.grayLight, marginRight: 2, alignSelf: "center" }}>Format:</span>
        {formatOptions.map(f => <Pill key={f} small active={formatF === f} onClick={() => setFormatF(f)}>{f}</Pill>)}
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginBottom: 8, alignItems: "center" }}>
        <span style={{ fontSize: 10, fontWeight: 500, color: C.grayLight, marginRight: 2 }}>Status:</span>
        {statusOptions.map(s => <Pill key={s} small active={statusF === s} onClick={() => setStatusF(s)}>{s}</Pill>)}
      </div>
      <div style={{ marginBottom: 16 }}>
        <NotionFilterPills value={staticsNotion.filter} onChange={staticsNotion.setFilter} Pill={Pill} />
      </div>

      {/* Export toolbar */}
      <ExportToolbar
        selectedCount={selectedStatics.size}
        totalCount={filteredStatics.length}
        format={exportFormat}
        spec={exportSpec}
        onFormatChange={setExportFormat}
        onSpecChange={setExportSpec}
        onSelectAll={() => setSelectedStatics(new Set(filteredStatics.map((s: SocialStatic) => s.id)))}
        onDeselectAll={() => setSelectedStatics(new Set())}
        onExport={() => exportManySt(Array.from(selectedStatics), exportFormat, exportSpec)}
        status={exportStatus}
        progress={exportProgress}
        error={exportError}
      />
      {selectedStatics.size > 0 && (
        <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 8 }}>
          {batchDeleteConfirm ? (
            <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
              <button
                onClick={() => setBatchDeleteConfirm(false)}
                style={{ fontSize: 11, fontWeight: 500, padding: "5px 10px", borderRadius: 6, border: `0.5px solid ${C.grayBorder}`, background: C.white, color: C.gray, cursor: "pointer" }}
              >
                Cancel
              </button>
              <button
                onClick={handleBatchDelete}
                style={{ fontSize: 11, fontWeight: 600, padding: "5px 10px", borderRadius: 6, border: `0.5px solid ${C.coral}`, background: C.coralBg, color: C.coral, cursor: "pointer" }}
              >
                Confirm delete {selectedStatics.size}?
              </button>
            </div>
          ) : (
            <button
              onClick={() => setBatchDeleteConfirm(true)}
              style={{ fontSize: 11, fontWeight: 500, padding: "5px 10px", borderRadius: 6, border: `0.5px solid ${C.coral}`, background: "transparent", color: C.coral, cursor: "pointer" }}
            >
              Delete {selectedStatics.size} selected
            </button>
          )}
        </div>
      )}

      {/* Visual grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 12, overflow: "hidden" }}>
        {filteredStatics.map((rawS: SocialStatic) => {
          const s: SocialStatic = zaraFeedback.apply(rawS);
          const sc = getStatusColor(s.status);
          const fc = formatColors[s.format] || { bg: C.grayRow, color: C.gray };
          const isExpanded = expandedId === s.id;
          const statusOpts = [...STATIC_STATUS_OPTIONS];
          const handleCycleStatus = () => {
            const idx = statusOpts.indexOf(s.status as typeof statusOpts[number]);
            const next = statusOpts[(idx + 1) % statusOpts.length];
            setStatics(prev => prev.map(item => item.id === s.id ? { ...item, status: next } : item));
          };

          const carousel = isCarousel(s);
          const pageCount = carousel ? s.pages!.length : 1;
          const activePage = activePages[s.id] ?? 1;
          const rendererPages = carousel && carouselRenderers[s.id] ? carouselRenderers[s.id]() : null;

          return (
            <div key={s.id} onMouseEnter={() => setHoveredId(s.id)} onMouseLeave={() => setHoveredId(null)} style={{ background: C.white, borderRadius: 10, border: `0.5px solid ${C.grayBorder}`, overflow: "hidden", minWidth: 0, cursor: "pointer", transition: "all 0.15s", ...pushedItemStyle(staticsNotion.isPushed(s.id)), ...(selectedStatics.has(s.id) ? { outline: `2px solid ${C.purple500}`, outlineOffset: -2 } : {}) }} onClick={() => setExpandedId(isExpanded ? null : s.id)}>
              {/* Visual preview */}
              <div style={{ width: "100%", aspectRatio: "4/5", position: "relative", overflow: "hidden" }}>
                {/* Selection checkbox */}
                <div data-export-ignore="true" style={{
                  position: "absolute", top: 6, left: 6, zIndex: 4,
                  opacity: selectedStatics.size > 0 || hoveredId === s.id ? 1 : 0,
                  transition: "opacity 0.15s",
                }}>
                  <input
                    type="checkbox"
                    checked={selectedStatics.has(s.id)}
                    onChange={(e) => { e.stopPropagation(); toggleStatic(s.id); }}
                    onClick={(e) => e.stopPropagation()}
                    style={{ accentColor: C.purple500, width: 16, height: 16, cursor: "pointer" }}
                  />
                </div>
                {/* Status badge overlay */}
                <div data-export-ignore="true" style={{ position: "absolute", top: 6, right: 6, zIndex: 4 }}>
                  <button
                    onClick={(e) => { e.stopPropagation(); handleCycleStatus(); }}
                    style={{ fontSize: 9, fontWeight: 600, padding: "2px 7px", borderRadius: 10, background: sc.bg, color: sc.color, border: "none", cursor: "pointer", opacity: 0.9 }}
                  >
                    {s.status}
                  </button>
                </div>

                {carousel && rendererPages ? (
                  <>
                    {/* Render ALL pages in DOM for export capture */}
                    {rendererPages.map((page, i) => (
                      <div
                        key={`${s.id}-p${i + 1}`}
                        ref={(el) => { staticRefs.current[`${s.id}-p${i + 1}`] = el; }}
                        style={{
                          width: "100%", height: "100%",
                          position: "absolute", top: 0, left: 0,
                          visibility: activePage === i + 1 ? "visible" : "hidden",
                        }}
                      >
                        {page}
                      </div>
                    ))}
                    {/* Dot indicators */}
                    <div data-export-ignore="true" style={{
                      position: "absolute", bottom: 8, left: "50%", transform: "translateX(-50%)",
                      zIndex: 3, display: "flex", gap: 5,
                    }}>
                      {rendererPages.map((_, i) => (
                        <div key={i} style={{
                          width: 6, height: 6, borderRadius: "50%",
                          background: activePage === i + 1 ? "white" : "rgba(255,255,255,0.35)",
                          boxShadow: "0 0 3px rgba(0,0,0,0.3)",
                          transition: "background 0.2s",
                        }} />
                      ))}
                    </div>
                    {/* Navigation arrows */}
                    {pageCount > 1 && hoveredId === s.id && (
                      <>
                        {activePage > 1 && (
                          <button data-export-ignore="true" onClick={(e) => { e.stopPropagation(); setActivePages(prev => ({ ...prev, [s.id]: activePage - 1 })); }} style={navBtnStyle("left")}>
                            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
                          </button>
                        )}
                        {activePage < pageCount && (
                          <button data-export-ignore="true" onClick={(e) => { e.stopPropagation(); setActivePages(prev => ({ ...prev, [s.id]: activePage + 1 })); }} style={navBtnStyle("right")}>
                            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
                          </button>
                        )}
                      </>
                    )}
                  </>
                ) : carousel && !rendererPages ? (
                  /* Carousel without custom renderer — default template for each page */
                  <>
                    {s.pages!.map((page, i) => {
                      const pSpec = (page as { renderSpec?: import("../../lib/render-spec-types").RenderSpec }).renderSpec;
                      return (
                        <div
                          key={`${s.id}-p${i + 1}`}
                          ref={(el) => { staticRefs.current[`${s.id}-p${i + 1}`] = el; }}
                          style={{
                            width: "100%", height: "100%",
                            position: "absolute", top: 0, left: 0,
                            visibility: activePage === i + 1 ? "visible" : "hidden",
                          }}
                        >
                          {pSpec ? <TemplateRenderer spec={pSpec} /> : (
                            <div style={{ width: "100%", height: "100%", padding: "20px 18px", display: "flex", flexDirection: "column", justifyContent: "space-between", background: s.bg === "dark" ? C.purple900 : C.ivory }}>
                              <div>
                                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                                  <div style={{ fontSize: 8, letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 500, color: s.bg === "dark" ? "rgba(255,255,255,0.5)" : C.purple500 }}>tutero.ai</div>
                                  <div style={{ fontSize: 7, fontWeight: 500, color: s.bg === "dark" ? "rgba(255,255,255,0.3)" : C.grayLight }}>{i + 1}/{pageCount}</div>
                                </div>
                                <div style={{ fontSize: 16, fontWeight: 500, color: s.bg === "dark" ? "white" : C.dark, letterSpacing: "-0.02em", lineHeight: 1.15, whiteSpace: "pre-line", marginBottom: 6 }}>{page.copy}</div>
                              </div>
                              <div>
                                {page.cta && (
                                  <div style={{ textAlign: "center" }}>
                                    <div style={{ display: "inline-block", background: C.purple500, color: "white", fontSize: 10, fontWeight: 500, padding: "7px 16px", borderRadius: 6 }}>{page.cta}</div>
                                  </div>
                                )}
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                    {/* Dot indicators */}
                    <div data-export-ignore="true" style={{
                      position: "absolute", bottom: 8, left: "50%", transform: "translateX(-50%)",
                      zIndex: 3, display: "flex", gap: 5,
                    }}>
                      {s.pages!.map((_, i) => (
                        <div key={i} style={{
                          width: 6, height: 6, borderRadius: "50%",
                          background: activePage === i + 1 ? (s.bg === "dark" ? "white" : C.purple500) : (s.bg === "dark" ? "rgba(255,255,255,0.35)" : "rgba(131,46,197,0.25)"),
                          transition: "background 0.2s",
                        }} />
                      ))}
                    </div>
                    {/* Navigation arrows */}
                    {pageCount > 1 && hoveredId === s.id && (
                      <>
                        {activePage > 1 && (
                          <button data-export-ignore="true" onClick={(e) => { e.stopPropagation(); setActivePages(prev => ({ ...prev, [s.id]: activePage - 1 })); }} style={navBtnStyle("left")}>
                            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
                          </button>
                        )}
                        {activePage < pageCount && (
                          <button data-export-ignore="true" onClick={(e) => { e.stopPropagation(); setActivePages(prev => ({ ...prev, [s.id]: activePage + 1 })); }} style={navBtnStyle("right")}>
                            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
                          </button>
                        )}
                      </>
                    )}
                  </>
                ) : (
                  /* Single-page static */
                  <div ref={(el) => { staticRefs.current[s.id] = el; }} style={{ width: "100%", height: "100%", position: "absolute", top: 0, left: 0 }}>
                    {staticRenderers[s.id] ? staticRenderers[s.id]() : (
                      (s as ProducedStatic).renderSpec ? <TemplateRenderer spec={(s as ProducedStatic).renderSpec!} /> : (
                        <div style={{ width: "100%", height: "100%", padding: "20px 18px", display: "flex", flexDirection: "column", justifyContent: "space-between", background: s.bg === "dark" ? C.purple900 : C.ivory }}>
                          <div>
                            <div style={{ fontSize: 8, letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 500, color: s.bg === "dark" ? "rgba(255,255,255,0.5)" : C.purple500, marginBottom: 10 }}>tutero.ai</div>
                            <div style={{ fontSize: 16, fontWeight: 500, color: s.bg === "dark" ? "white" : C.dark, letterSpacing: "-0.02em", lineHeight: 1.15, whiteSpace: "pre-line", marginBottom: 6 }}>{s.copy}</div>
                          </div>
                          <div>
                            {s.cta && (
                              <div style={{ textAlign: "center" }}>
                                <div style={{ display: "inline-block", background: C.purple500, color: "white", fontSize: 10, fontWeight: 500, padding: "7px 16px", borderRadius: 6 }}>{s.cta}</div>
                              </div>
                            )}
                          </div>
                        </div>
                      )
                    )}
                  </div>
                )}
              </div>

              {/* Card footer */}
              <div style={{ padding: "8px 12px", borderTop: `0.5px solid ${C.grayBorder}` }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 4, minWidth: 0 }}>
                    <span style={{ fontSize: 9, fontWeight: 500, color: C.purple500 }}>{s.id}</span>
                    <span style={{ fontSize: 11, fontWeight: 500, color: C.dark, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{s.title}</span>
                    {staticsNotion.isPushed(s.id) && <NotionBadge />}
                    {carousel && <span style={{ fontSize: 8, fontWeight: 600, color: C.amber, background: C.amberBg, padding: "1px 5px", borderRadius: 4 }}>{pageCount}p</span>}
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <button onClick={(e) => { e.stopPropagation(); handleExportItem(s); }} style={{
                      border: "none", background: "transparent", borderRadius: 4, padding: "3px 5px", cursor: "pointer", display: "flex", alignItems: "center", transition: "all 0.15s",
                    }} title={carousel ? `Export carousel as ZIP (${pageCount} pages)` : `Export as ${exportFormat.toUpperCase()}`}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={C.grayLight} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>
                    </button>
                    {deleteConfirmId === s.id ? (
                      <button
                        onClick={(e) => { e.stopPropagation(); handleDelete(s.id); }}
                        style={{ fontSize: 10, fontWeight: 600, color: C.coral, background: C.coralBg, border: `0.5px solid ${C.coral}`, borderRadius: 5, padding: "3px 8px", cursor: "pointer", whiteSpace: "nowrap" }}
                      >
                        Confirm?
                      </button>
                    ) : (
                      <button
                        onClick={(e) => { e.stopPropagation(); setDeleteConfirmId(s.id); }}
                        style={{ border: "none", background: "transparent", borderRadius: 4, padding: "3px 5px", cursor: "pointer", display: "flex", alignItems: "center", transition: "all 0.15s" }}
                        title="Delete static"
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={C.grayLight} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /></svg>
                      </button>
                    )}
                    {s.pairedVideo && (
                      <span style={{ fontSize: 9, fontWeight: 500, color: C.purple400, whiteSpace: "nowrap" }}>V#{s.pairedVideo}</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Expanded details */}
              {isExpanded && (
                <div style={{ padding: "0 12px 12px", borderTop: `0.5px solid ${C.grayBorder}` }} onClick={(e) => e.stopPropagation()}>
                  {carousel && s.pages ? (
                    /* Per-page details for carousels */
                    <>
                      <div style={{ fontSize: 10, fontWeight: 500, color: C.purple500, marginTop: 8, marginBottom: 2 }}>Overview</div>
                      <div style={{ fontSize: 11, color: C.dark, lineHeight: 1.5, marginBottom: 6 }}>{s.copy}</div>
                      <div style={{ fontSize: 11, color: C.gray, lineHeight: 1.5, marginBottom: 8 }}>{s.visualDirection}</div>

                      {s.pages.map((page, i) => (
                        <div key={i} style={{ marginBottom: 8, paddingLeft: 8, borderLeft: `2px solid ${C.purple100}` }}>
                          <div style={{ fontSize: 10, fontWeight: 600, color: C.purple400, marginBottom: 3 }}>Page {page.pageNumber}</div>
                          <div style={{ fontSize: 10, fontWeight: 500, color: C.purple500, marginBottom: 1 }}>Copy</div>
                          <div style={{ fontSize: 11, color: C.dark, lineHeight: 1.5, marginBottom: 3, whiteSpace: "pre-line" }}>{page.copy}</div>
                          <div style={{ fontSize: 10, fontWeight: 500, color: C.purple500, marginBottom: 1 }}>Visual direction</div>
                          <div style={{ fontSize: 11, color: C.gray, lineHeight: 1.5, marginBottom: 3 }}>{page.visualDirection}</div>
                          {page.cta && (
                            <>
                              <div style={{ fontSize: 10, fontWeight: 500, color: C.purple500, marginBottom: 1 }}>CTA</div>
                              <div style={{ fontSize: 11, color: C.dark, marginBottom: 3 }}>{page.cta}</div>
                            </>
                          )}
                        </div>
                      ))}
                    </>
                  ) : (
                    /* Single static details */
                    <>
                      <div style={{ fontSize: 10, fontWeight: 500, color: C.purple500, marginTop: 8, marginBottom: 2 }}>Copy</div>
                      <div style={{ fontSize: 11, color: C.dark, lineHeight: 1.5, marginBottom: 6 }}>{s.copy}</div>

                      <div style={{ fontSize: 10, fontWeight: 500, color: C.purple500, marginBottom: 2 }}>Visual direction</div>
                      <div style={{ fontSize: 11, color: C.gray, lineHeight: 1.5, marginBottom: 6 }}>{s.visualDirection}</div>

                      {s.cta && <>
                        <div style={{ fontSize: 10, fontWeight: 500, color: C.purple500, marginBottom: 2 }}>CTA</div>
                        <div style={{ fontSize: 11, color: C.dark, marginBottom: 6 }}>{s.cta}</div>
                      </>}
                    </>
                  )}

                  <div style={{ display: "flex", gap: 4, marginBottom: 6, flexWrap: "wrap" }}>
                    {s.platforms.map(p => {
                      const pc = platformColors[p] || { bg: C.grayRow, color: C.gray };
                      return <span key={p} style={{ ...S.smallBadge, background: pc.bg, color: pc.color }}>{p}</span>;
                    })}
                    <span style={{ ...S.smallBadge, background: fc.bg, color: fc.color }}>{s.format}</span>
                    <span style={{ ...S.smallBadge, background: C.grayRow, color: C.gray }}>{s.dimensions}</span>
                    {carousel && <span style={{ ...S.smallBadge, background: C.amberBg, color: C.amber }}>{pageCount} pages</span>}
                    {s.tags.map(tag => <span key={tag} style={{ ...S.smallBadge, background: C.purple100, color: C.purple500 }}>{tag}</span>)}
                  </div>

                  {s.caption && s.caption !== "[Caption to be written]" && (
                    <div style={{ background: C.grayRow, borderRadius: 6, padding: "6px 8px", marginBottom: 6 }}>
                      <div style={{ fontSize: 9, fontWeight: 500, color: C.grayLight, marginBottom: 2 }}>Caption</div>
                      <div style={{ fontSize: 11, color: C.gray, lineHeight: 1.5 }}>{s.caption}</div>
                    </div>
                  )}

                  <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 6, gap: 8 }}>
                    <PushToNotionButton status={staticsNotion.status(s.id)} onPush={() => staticsNotion.push(s)} />
                  </div>

                  <ZaraFeedbackPanel itemId={s.id} item={s} zara={zaraFeedback} placeholder="e.g. Make it feel more native to Instagram, less like an ad..." />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Produce with Zara */}
      <div style={{ marginTop: 16, marginBottom: 8 }}>
        {!produceOpen ? (
          <button
            onClick={() => { setProduceOpen(true); setProduceSummary(null); setProduceError(null); }}
            style={{ fontSize: 12, fontWeight: 600, color: "white", background: C.purple500, border: "none", borderRadius: 8, padding: "10px 16px", cursor: "pointer", width: "100%", textAlign: "left" }}
          >
            Produce with Zara — end-to-end creatives
          </button>
        ) : (
          <div style={{ background: C.purple50, borderRadius: 10, border: `0.5px solid ${C.purple100}`, padding: "16px 16px" }}>
            <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: C.purple500, marginBottom: 12 }}>Produce with Zara</div>
            <div style={{ fontSize: 11, color: C.gray, lineHeight: 1.5, marginBottom: 10 }}>
              Give Zara a creative brief and she&apos;ll produce finished social media creatives — concepts, render specs, and Nano Banana images — all in one go.
            </div>
            <div style={{ marginBottom: 10 }}>
              <div style={{ fontSize: 11, fontWeight: 500, color: C.gray, marginBottom: 4 }}>Creative brief</div>
              <textarea
                value={producePrompt}
                onChange={(e) => setProducePrompt(e.target.value)}
                placeholder="e.g. Create 3 organic social assets for our differentiation feature launch — mix of statics and carousels, some with Nano Banana photos..."
                rows={3}
                style={{ width: "100%", fontSize: 12, padding: "7px 10px", borderRadius: 6, border: `0.5px solid ${C.grayBorder}`, outline: "none", fontFamily: "inherit", color: C.dark, background: C.white, boxSizing: "border-box", resize: "vertical" }}
              />
            </div>
            <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 10 }}>
              <div style={{ fontSize: 11, fontWeight: 500, color: C.gray }}>How many?</div>
              <div style={{ display: "flex", gap: 4 }}>
                {[3, 4, 6].map(n => (
                  <button
                    key={n}
                    onClick={() => setProduceCount(n)}
                    style={{
                      fontSize: 11, fontWeight: 500, padding: "4px 10px", borderRadius: 6, cursor: "pointer",
                      border: `0.5px solid ${C.grayBorder}`,
                      background: produceCount === n ? C.purple500 : C.white,
                      color: produceCount === n ? "white" : C.gray,
                    }}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>
            {produceError && (
              <div style={{ fontSize: 11, color: C.coral, background: C.coralBg, padding: "8px 10px", borderRadius: 6, marginBottom: 8 }}>{produceError}</div>
            )}
            {produceSummary && (
              <div style={{ fontSize: 11, color: C.teal, background: C.tealBg, padding: "8px 10px", borderRadius: 6, marginBottom: 8 }}>{produceSummary}</div>
            )}
            <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
              <button onClick={() => { setProduceOpen(false); setProducePrompt(""); }} style={{ fontSize: 12, fontWeight: 500, padding: "7px 14px", borderRadius: 6, border: `0.5px solid ${C.grayBorder}`, background: C.white, color: C.gray, cursor: "pointer" }}>
                Cancel
              </button>
              <button
                disabled={producing || !producePrompt.trim()}
                onClick={async () => {
                  setProducing(true);
                  setProduceError(null);
                  setProduceSummary(null);
                  try {
                    const res = await fetch("/api/social-statics/produce", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({ prompt: producePrompt.trim(), count: produceCount, startId: nextId }),
                    });
                    const json = await res.json();
                    if (!res.ok) throw new Error(json.error || "Production failed");
                    const assets: ProducedStatic[] = json.data?.assets ?? [];
                    if (assets.length === 0) throw new Error("Zara produced 0 valid assets — all were rejected or malformed");
                    // Persist to localStorage before updating React state (avoid side effects in setState)
                    const lsCurrent = loadPersistedStatics();
                    persistStatics([...lsCurrent, ...assets]);
                    setStatics(prev => [...prev, ...assets]);
                    setNextId(n => Math.max(n, deriveNextId(assets)));
                    setProduceSummary(json.summary || `${assets.length} creatives produced`);
                    setProducePrompt("");
                  } catch (err) {
                    setProduceError(err instanceof Error ? err.message : "Failed");
                  } finally {
                    setProducing(false);
                  }
                }}
                style={{
                  fontSize: 12, fontWeight: 600, padding: "7px 14px", borderRadius: 6, border: "none",
                  background: producing ? C.purple400 : C.purple500, color: "white",
                  cursor: producing || !producePrompt.trim() ? "not-allowed" : "pointer",
                  opacity: producing || !producePrompt.trim() ? 0.6 : 1,
                }}
              >
                {producing ? "Zara is producing..." : `Produce ${produceCount} creatives`}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Add static form */}
      <div style={{ marginTop: 8 }}>
        {!addOpen ? (
          <button
            onClick={() => setAddOpen(true)}
            style={{ fontSize: 12, fontWeight: 500, color: C.purple500, background: C.purple50, border: `0.5px solid ${C.purple100}`, borderRadius: 8, padding: "10px 16px", cursor: "pointer", width: "100%", textAlign: "left" }}
          >
            + Add static
          </button>
        ) : (
          <div style={{ background: C.grayRow, borderRadius: 10, border: `0.5px solid ${C.grayBorder}`, padding: "16px 16px" }}>
            <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: C.purple500, marginBottom: 12 }}>New Static</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <div>
                <div style={{ fontSize: 11, fontWeight: 500, color: C.gray, marginBottom: 4 }}>Title</div>
                <input value={newTitle} onChange={(e) => setNewTitle(e.target.value)} placeholder="e.g. Launch announcement — multi-subject" style={inputStyle} />
              </div>
              <div>
                <div style={{ fontSize: 11, fontWeight: 500, color: C.gray, marginBottom: 4 }}>Copy</div>
                <textarea value={newCopy} onChange={(e) => setNewCopy(e.target.value)} placeholder="Main text on the static..." rows={2} style={{ ...inputStyle, resize: "vertical" }} />
              </div>
              <div>
                <div style={{ fontSize: 11, fontWeight: 500, color: C.gray, marginBottom: 4 }}>Visual Direction</div>
                <textarea value={newVisual} onChange={(e) => setNewVisual(e.target.value)} placeholder="Describe the visual concept for Mika..." rows={2} style={{ ...inputStyle, resize: "vertical" }} />
              </div>
              <div style={{ display: "flex", gap: 10 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 11, fontWeight: 500, color: C.gray, marginBottom: 4 }}>Platforms</div>
                  <div style={{ display: "flex", gap: 6 }}>
                    {["Instagram", "TikTok", "LinkedIn"].map(p => (
                      <button
                        key={p}
                        onClick={() => setNewPlatforms(prev => prev.includes(p) ? prev.filter(x => x !== p) : [...prev, p])}
                        style={{
                          fontSize: 11, fontWeight: 500, padding: "5px 10px", borderRadius: 6, cursor: "pointer", border: `0.5px solid ${C.grayBorder}`,
                          background: newPlatforms.includes(p) ? C.purple100 : C.white,
                          color: newPlatforms.includes(p) ? C.purple500 : C.gray,
                        }}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 11, fontWeight: 500, color: C.gray, marginBottom: 4 }}>Background</div>
                  <div style={{ display: "flex", gap: 6 }}>
                    {(["dark", "light"] as const).map(b => (
                      <button
                        key={b}
                        onClick={() => setNewBg(b)}
                        style={{
                          fontSize: 11, fontWeight: 500, padding: "5px 10px", borderRadius: 6, cursor: "pointer", border: `0.5px solid ${C.grayBorder}`,
                          background: newBg === b ? (b === "dark" ? C.purple900 : C.ivory) : C.white,
                          color: newBg === b ? (b === "dark" ? "white" : C.dark) : C.gray,
                        }}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div style={{ display: "flex", gap: 10 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 11, fontWeight: 500, color: C.gray, marginBottom: 4 }}>Format</div>
                  <select value={newFormat} onChange={(e) => setNewFormat(e.target.value as SocialStatic["format"])} style={inputStyle}>
                    <option value="Static">Static</option>
                    <option value="Carousel">Carousel</option>
                    <option value="Thumbnail">Thumbnail</option>
                  </select>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 11, fontWeight: 500, color: C.gray, marginBottom: 4 }}>Dimensions</div>
                  <select value={newDimensions} onChange={(e) => setNewDimensions(e.target.value)} style={inputStyle}>
                    <option value="1080×1080">1080×1080 (Square)</option>
                    <option value="1080×1350">1080×1350 (Portrait)</option>
                    <option value="1080×1920">1080×1920 (Story/Reel)</option>
                  </select>
                </div>
              </div>
              {newFormat === "Carousel" && (
                <div style={{ fontSize: 11, color: C.amber, background: C.amberBg, padding: "8px 10px", borderRadius: 6 }}>
                  Carousel pages are configured in code after creation. Use this form to set the carousel metadata, then add pages in social-statics.ts.
                </div>
              )}
              <div style={{ display: "flex", gap: 10 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 11, fontWeight: 500, color: C.gray, marginBottom: 4 }}>Paired Video #</div>
                  <input value={newPairedVideo} onChange={(e) => setNewPairedVideo(e.target.value)} placeholder="e.g. 21" style={inputStyle} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 11, fontWeight: 500, color: C.gray, marginBottom: 4 }}>Tags (comma-separated)</div>
                  <input value={newTags} onChange={(e) => setNewTags(e.target.value)} placeholder="e.g. Launch, Announcement" style={inputStyle} />
                </div>
              </div>
              <div style={{ display: "flex", gap: 8, justifyContent: "flex-end", marginTop: 4 }}>
                <button onClick={resetAddForm} style={{ fontSize: 12, fontWeight: 500, padding: "7px 14px", borderRadius: 6, border: `0.5px solid ${C.grayBorder}`, background: C.white, color: C.gray, cursor: "pointer" }}>
                  Cancel
                </button>
                <button
                  onClick={() => {
                    if (!newTitle.trim()) return;
                    const id = `S${String(nextId).padStart(2, "0")}`;
                    const pairedNum = newPairedVideo.trim() ? parseInt(newPairedVideo.trim(), 10) : null;
                    const tags = newTags.split(",").map(t => t.trim()).filter(Boolean);
                    setStatics(prev => [...prev, {
                      id,
                      title: newTitle.trim(),
                      copy: newCopy.trim() || "[Copy to be written]",
                      visualDirection: newVisual.trim() || "[Visual direction to be briefed]",
                      platforms: (newPlatforms.length > 0 ? newPlatforms : ["Instagram"]) as SocialStatic["platforms"],
                      format: newFormat,
                      dimensions: newDimensions,
                      pairedVideo: pairedNum && !isNaN(pairedNum) ? pairedNum : null,
                      status: "Idea",
                      owner: "Zara",
                      tags,
                      bg: newBg,
                      cta: "",
                      caption: "[Caption to be written]",
                    }]);
                    setNextId(n => n + 1);
                    resetAddForm();
                  }}
                  style={{ fontSize: 12, fontWeight: 600, padding: "7px 14px", borderRadius: 6, border: "none", background: C.purple500, color: "white", cursor: "pointer" }}
                >
                  Add static
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
