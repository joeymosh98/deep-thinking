"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import { C } from "../../lib/colors";
import { SectionDivider } from "../ui/SectionDivider";
import { Pill } from "../ui/Pill";
import { ConceptAgentPanel } from "../ui/ConceptAgentPanel";
import { ExportToolbar } from "../ui/ExportToolbar";
import { PushToNotionButton, NotionFilterPills, pushedItemStyle, NotionBadge } from "../../lib/NotionUI";
import { useAdExport, type ExportFormat, type ExportSpec } from "../../lib/useAdExport";
import { ads } from "../../data/ads";
import { adRenderers } from "../../data/renderers";
import type { Ad } from "../../lib/types";
import type { NotionPushReturn } from "../../lib/useNotionPush";
import type { ConceptAgentProp } from "../../lib/useConceptAgent";

interface AdsSectionProps {
  adNotion: NotionPushReturn<Ad>;
  adConceptAgent: ConceptAgentProp<string>;
}

export function AdsSection({ adNotion, adConceptAgent }: AdsSectionProps) {
  const [adFilter, setAdFilter] = useState("All");
  const [voteFilter, setVoteFilter] = useState<"All" | "Upvoted" | "Downvoted" | "Unrated">("All");
  const [expandedAd, setExpandedAd] = useState<string | null>(null);
  const [adVotes, setAdVotes] = useState<Record<string, "up" | "down" | null>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedAds, setSelectedAds] = useState<Set<string>>(new Set());
  const [hoveredAd, setHoveredAd] = useState<string | null>(null);
  const [exportFormat, setExportFormat] = useState<ExportFormat>("png");
  const [exportSpec, setExportSpec] = useState<ExportSpec>("ig-feed");
  const adRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const { exportSingle, exportBatch, status: exportStatus, progress: exportProgress, error: exportError } = useAdExport(adRefs as React.RefObject<Record<string, HTMLDivElement | null>>, ads);

  const segmentFilters = ["All", "Tried ChatGPT", "Time-Poor", "Discovering AI", "Brand Anthem"];
  const voteFilters = ["All", "Upvoted", "Downvoted", "Unrated"] as const;

  const handleVote = (adNumber: string, vote: "up" | "down") => {
    setAdVotes(prev => ({ ...prev, [adNumber]: prev[adNumber] === vote ? null : vote }));
  };
  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const filteredAds = useMemo(() => {
    let result = adFilter === "All" ? ads : ads.filter(a => a.segment === adFilter);
    if (voteFilter === "Upvoted") result = result.filter(a => adVotes[a.number] === "up");
    else if (voteFilter === "Downvoted") result = result.filter(a => adVotes[a.number] === "down");
    else if (voteFilter === "Unrated") result = result.filter(a => !adVotes[a.number]);
    return adNotion.applyFilter(result, (a: Ad) => a.number);
  }, [adFilter, voteFilter, adVotes, adNotion]);

  const toggleAd = (adNumber: string) => {
    setSelectedAds(prev => {
      const next = new Set(prev);
      if (next.has(adNumber)) next.delete(adNumber);
      else next.add(adNumber);
      return next;
    });
  };

  // Clear selection when filters change
  useEffect(() => { setSelectedAds(new Set()); }, [adFilter, voteFilter, adNotion.filter]);

  return (
    <div>
      <SectionDivider label={`${ads.length} static ads — 1080 × 1350 (4:5)`} />
      <div style={{ fontSize: 13, color: C.gray, lineHeight: 1.7, marginBottom: 12 }}>Brand awareness and positioning ads across three audience segments. Each mockup below shows the visual layout — reproduce at full resolution using the brand system specs.</div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginBottom: 8 }}>
        {segmentFilters.map(s => <Pill key={s} small active={adFilter === s} onClick={() => setAdFilter(s)}>{s}</Pill>)}
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginBottom: 8, alignItems: "center" }}>
        <span style={{ fontSize: 10, fontWeight: 500, color: C.grayLight, marginRight: 2 }}>Votes:</span>
        {voteFilters.map(v => (
          <button key={v} onClick={() => setVoteFilter(v)} style={{
            fontSize: 11, fontWeight: 500, padding: "4px 10px", borderRadius: 6, cursor: "pointer", transition: "all 0.15s",
            border: "0.5px solid",
            borderColor: voteFilter === v ? (v === "Upvoted" ? C.teal : v === "Downvoted" ? C.coral : C.purple500) : "#E0DEEE",
            background: voteFilter === v ? (v === "Upvoted" ? C.tealBg : v === "Downvoted" ? C.coralBg : C.purple100) : "transparent",
            color: voteFilter === v ? (v === "Upvoted" ? C.teal : v === "Downvoted" ? C.coral : C.purple500) : "#5A5A70",
          }}>{v}</button>
        ))}
      </div>
      <div style={{ marginBottom: 16 }}>
        <NotionFilterPills value={adNotion.filter} onChange={adNotion.setFilter} Pill={Pill} />
      </div>

      <ExportToolbar
        selectedCount={selectedAds.size}
        totalCount={filteredAds.length}
        format={exportFormat}
        spec={exportSpec}
        onFormatChange={setExportFormat}
        onSpecChange={setExportSpec}
        onSelectAll={() => setSelectedAds(new Set(filteredAds.map((a: Ad) => a.number)))}
        onDeselectAll={() => setSelectedAds(new Set())}
        onExport={() => exportBatch(Array.from(selectedAds), exportFormat, exportSpec)}
        status={exportStatus}
        progress={exportProgress}
        error={exportError}
      />

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 12, overflow: "hidden" }}>
        {filteredAds.map((rawAd: Ad) => {
          const ad = adConceptAgent.apply(rawAd);
          return (
          <div key={ad.number} onMouseEnter={() => setHoveredAd(ad.number)} onMouseLeave={() => setHoveredAd(null)} style={{ background: C.white, borderRadius: 10, border: `0.5px solid ${C.grayBorder}`, overflow: "hidden", minWidth: 0, cursor: "pointer", transition: "all 0.15s", ...pushedItemStyle(adNotion.isPushed(ad.number)), ...(selectedAds.has(ad.number) ? { outline: `2px solid ${C.purple500}`, outlineOffset: -2 } : {}) }} onClick={() => setExpandedAd(expandedAd === ad.number ? null : ad.number)}>
            <div ref={(el) => { adRefs.current[ad.number] = el; }} style={{ width: "100%", aspectRatio: "4/5", position: "relative", overflow: "hidden" }}>
              {/* Selection checkbox — excluded from export via data-export-ignore */}
              <div data-export-ignore="true" style={{
                position: "absolute", top: 6, left: 6, zIndex: 2,
                opacity: selectedAds.size > 0 || hoveredAd === ad.number ? 1 : 0,
                transition: "opacity 0.15s",
              }}>
                <input
                  type="checkbox"
                  checked={selectedAds.has(ad.number)}
                  onChange={(e) => { e.stopPropagation(); toggleAd(ad.number); }}
                  onClick={(e) => e.stopPropagation()}
                  style={{ accentColor: C.purple500, width: 16, height: 16, cursor: "pointer" }}
                />
              </div>
              {adRenderers[ad.number] ? adRenderers[ad.number]() : (
                <div style={{ width: "100%", height: "100%", padding: "20px 18px", display: "flex", flexDirection: "column", justifyContent: "space-between", background: ad.bg === "dark" ? C.purple900 : C.ivory }}>
                  <div>
                    <div style={{ fontSize: 8, letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 500, color: ad.bg === "dark" ? "rgba(255,255,255,0.5)" : C.purple500, marginBottom: 10 }}>tutero.ai</div>
                    <div style={{ fontSize: 16, fontWeight: 500, color: ad.bg === "dark" ? "white" : C.dark, letterSpacing: "-0.02em", lineHeight: 1.15, whiteSpace: "pre-line", marginBottom: 6 }}>{ad.headline}</div>
                    {ad.sub && <div style={{ fontSize: 10, color: ad.bg === "dark" ? "rgba(255,255,255,0.45)" : C.gray, lineHeight: 1.5 }}>{ad.sub}</div>}
                  </div>
                  <div style={{ textAlign: "center" }}>
                    <div style={{ display: "inline-block", background: C.purple500, color: "white", fontSize: 10, fontWeight: 500, padding: "7px 16px", borderRadius: 6 }}>{ad.cta}</div>
                  </div>
                </div>
              )}
            </div>
            <div style={{ padding: "8px 12px", borderTop: `0.5px solid ${C.grayBorder}` }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                  <span style={{ fontSize: 9, fontWeight: 500, color: C.purple500 }}>Ad {ad.number}</span>
                  <span style={{ fontSize: 11, fontWeight: 500, color: C.dark }}>{ad.name}</span>
                  {adNotion.isPushed(ad.number) && <NotionBadge />}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <button onClick={(e) => { e.stopPropagation(); exportSingle(ad.number, exportFormat, exportSpec); }} style={{
                    border: "none", background: "transparent", borderRadius: 4, padding: "3px 5px", cursor: "pointer", display: "flex", alignItems: "center", transition: "all 0.15s",
                  }} title={`Export as ${exportFormat.toUpperCase()}`}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={C.grayLight} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>
                  </button>
                  <button onClick={(e) => { e.stopPropagation(); handleVote(ad.number, "up"); }} style={{
                    border: "none", background: adVotes[ad.number] === "up" ? C.tealBg : "transparent", borderRadius: 4, padding: "3px 5px", cursor: "pointer", display: "flex", alignItems: "center", transition: "all 0.15s",
                  }} title="Upvote">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={adVotes[ad.number] === "up" ? C.teal : C.grayLight} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3H14zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" /></svg>
                  </button>
                  <button onClick={(e) => { e.stopPropagation(); handleVote(ad.number, "down"); }} style={{
                    border: "none", background: adVotes[ad.number] === "down" ? C.coralBg : "transparent", borderRadius: 4, padding: "3px 5px", cursor: "pointer", display: "flex", alignItems: "center", transition: "all 0.15s",
                  }} title="Downvote">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={adVotes[ad.number] === "down" ? C.coral : C.grayLight} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3H10zM17 2h2.67A2.31 2.31 0 0 1 22 4v7a2.31 2.31 0 0 1-2.33 2H17" /></svg>
                  </button>
                </div>
              </div>
            </div>
            {expandedAd === ad.number && (
              <div style={{ padding: "0 12px 12px", borderTop: `0.5px solid ${C.grayBorder}` }}>
                <div style={{ fontSize: 10, fontWeight: 500, color: C.purple500, marginTop: 8, marginBottom: 2 }}>Concept</div>
                <div style={{ fontSize: 11, color: C.gray, lineHeight: 1.5, marginBottom: 6 }}>{ad.concept}</div>
                <div style={{ fontSize: 10, fontWeight: 500, color: C.purple500, marginBottom: 2 }}>Visual direction</div>
                <div style={{ fontSize: 11, color: C.gray, lineHeight: 1.5, marginBottom: 6 }}>{ad.visual}</div>
                <div style={{ fontSize: 10, fontWeight: 500, color: C.purple500, marginBottom: 2 }}>CTA</div>
                <div style={{ fontSize: 11, color: C.dark }}>{ad.cta}</div>
                <div style={{ display: "flex", gap: 4, marginTop: 6 }}>
                  {ad.tags.map((t: string, i: number) => <span key={i} style={{ fontSize: 9, fontWeight: 500, padding: "1px 6px", borderRadius: 3, background: C.purple100, color: C.purple500 }}>{t}</span>)}
                </div>
                <div style={{ fontSize: 10, fontWeight: 500, color: C.purple500, marginTop: 10, marginBottom: 4 }}>Meta ad copy</div>
                {ad.metaCopy.map((copy: string, ci: number) => {
                  const copyId = `${ad.number}-${ci}`;
                  return (
                    <div key={ci} style={{ display: "flex", alignItems: "flex-start", gap: 6, marginBottom: 4, background: C.grayRow, borderRadius: 6, padding: "6px 8px" }}>
                      <div style={{ flex: 1, fontSize: 11, color: C.gray, lineHeight: 1.5 }}>
                        <span style={{ fontSize: 9, fontWeight: 500, color: C.grayLight, marginRight: 4 }}>Option {ci + 1}:</span>
                        {copy}
                      </div>
                      <button onClick={(e) => { e.stopPropagation(); handleCopy(copy, copyId); }} style={{
                        border: "none", background: copiedId === copyId ? C.tealBg : C.white, borderRadius: 4, padding: "2px 6px", cursor: "pointer", fontSize: 9, fontWeight: 500, color: copiedId === copyId ? C.teal : C.purple500, whiteSpace: "nowrap", transition: "all 0.15s", flexShrink: 0,
                      }}>
                        {copiedId === copyId ? "Copied!" : "Copy"}
                      </button>
                    </div>
                  );
                })}
                <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 10 }}>
                  <PushToNotionButton status={adNotion.status(ad.number)} onPush={() => adNotion.push(ad)} />
                </div>

                <ConceptAgentPanel itemId={ad.number} agent={adConceptAgent} item={ad} />
              </div>
            )}
          </div>
          );
        })}
      </div>

      <SectionDivider label="Media strategy" />
      <div style={{ fontSize: 12, color: C.gray, lineHeight: 1.8 }}>
        Run Ad 10 (Mission) and Ad 02 (Statement) as cold awareness — reach objective. Retarget engagers with product-focused ads (01, 03–06). Use Ad 08 (Expansion) around the multi-subject launch window. Test Ad 04 (Sunday Night) and Ad 05 (The Number) as conversion workhorses.
      </div>
    </div>
  );
}
