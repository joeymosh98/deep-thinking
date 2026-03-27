"use client";

import { useState } from "react";
import { C } from "../../lib/colors";
import { getStatusColor } from "../../lib/statusUtils";
import { SectionDivider } from "../ui/SectionDivider";
import { InfoRow } from "../ui/InfoRow";
import { Pill } from "../ui/Pill";
import { FilterPillGroup } from "../ui/FilterPillGroup";
import { ConceptAgentPanel } from "../ui/ConceptAgentPanel";
import { PushToNotionButton, NotionFilterPills, pushedItemStyle, NotionBadge } from "../../lib/NotionUI";
import type { RedditStrategy } from "../../lib/types";
import type { NotionPushReturn } from "../../lib/useNotionPush";
import type { ConceptAgentProp } from "../../lib/useConceptAgent";

interface RedditSectionProps {
  redditNotion: NotionPushReturn<RedditStrategy>;
  redditConceptAgent: ConceptAgentProp<number>;
}

/* ─── Component ─── */

export function RedditSection({ redditNotion, redditConceptAgent }: RedditSectionProps) {
  /* ─── Local state ─── */
  const [redditStrategies, setRedditStrategies] = useState<RedditStrategy[]>([
    { id: 1, title: "Value-First Subreddit Engagement", subreddit: "r/Teachers", approach: "Answer genuine teacher questions with detailed, helpful responses. After establishing credibility (10+ valuable comments over 2 weeks), share a personal experience of discovering an AI tool that changed lesson planning. Never link directly \u2014 let curiosity drive organic discovery.", risk: "Low \u2014 pure value-add if executed authentically", status: "Idea", owner: "Jedrek" },
    { id: 2, title: "Resource Share Thread", subreddit: "r/TeachingResources", approach: "Create genuinely useful free resources (PDF worksheets, lesson plan templates) and share them as direct downloads. Include a small \u2018Made with tutero.ai\u2019 watermark. The resource quality does the marketing \u2014 no hard sell needed.", risk: "Medium \u2014 must be genuinely useful, not a thinly disguised ad", status: "Idea", owner: "Jedrek" },
    { id: 3, title: "AMA / Building-in-Public Post", subreddit: "r/edtech", approach: "Joey does a candid AMA about building an AI tool for teachers. Focus on the mission, the challenges, what teachers told them. Transparent, founder-led, community-first. Respond to every comment personally.", risk: "Low \u2014 authenticity is the strategy, but must commit to full engagement", status: "Idea", owner: "Jedrek" },
  ]);
  const [redditNextId, setRedditNextId] = useState(4);
  const [redditDeleteConfirm, setRedditDeleteConfirm] = useState<number | null>(null);
  const [redditAddOpen, setRedditAddOpen] = useState(false);
  const [redditNewTitle, setRedditNewTitle] = useState("");
  const [redditNewSubreddit, setRedditNewSubreddit] = useState("");
  const [redditNewApproach, setRedditNewApproach] = useState("");
  const [redditNewRisk, setRedditNewRisk] = useState("Low");
  const [redditNewOwner, setRedditNewOwner] = useState("");
  const [expandedReddit, setExpandedReddit] = useState<number | null>(null);
  const [redditStatusF, setRedditStatusF] = useState("All");

  /* ─── Derived ─── */
  const redditStatusOptions = ["All", "Idea", "Approved", "In Progress", "Complete"];
  const filteredReddit = redditNotion.applyFilter(
    redditStrategies.filter(s => redditStatusF === "All" || s.status === redditStatusF),
    (s: RedditStrategy) => s.id,
  );

  /* ─── JSX ─── */
  return (
    <div onClick={() => { if (redditDeleteConfirm !== null) setRedditDeleteConfirm(null); }}>
      {/* Banner */}
      <div style={{ background: "#2D1B4E", borderRadius: 10, padding: "20px 20px", marginBottom: 24 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
          <span style={{ fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 600, color: C.purple400 }}>Reddit Strategy</span>
          <span style={{ fontSize: 10, fontWeight: 500, color: "rgba(255,255,255,0.5)", background: "rgba(255,255,255,0.08)", padding: "2px 8px", borderRadius: 20 }}>{redditStrategies.length} considered plays. No spam. No shortcuts.</span>
        </div>
        <div style={{ fontSize: 13, color: "rgba(255,255,255,0.65)", lineHeight: 1.7 }}>
          Reddit can build or destroy a brand overnight. Every strategy here must be authentic, value-first, and manually approved before execution.
        </div>
      </div>

      {/* Filter pills */}
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 12, alignItems: "center" }}>
        <FilterPillGroup label="Status" options={redditStatusOptions} value={redditStatusF} onChange={setRedditStatusF} />
        <NotionFilterPills value={redditNotion.filter} onChange={redditNotion.setFilter} Pill={Pill} />
      </div>

      {/* Strategy cards */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {filteredReddit.map((rawS: RedditStrategy) => {
          const s = redditConceptAgent.apply(rawS);
          const riskColor = s.risk.startsWith("Low") ? { color: C.green, bg: C.greenBg } : s.risk.startsWith("Medium") ? { color: C.amber, bg: C.amberBg } : { color: C.coral, bg: C.coralBg };
          const statusOptions = ["Idea", "Approved", "In Progress", "Complete"];
          const sc = getStatusColor(s.status);
          const isExpanded = expandedReddit === s.id;
          const handleCycleStatus = () => {
            const idx = statusOptions.indexOf(s.status);
            const next = statusOptions[(idx + 1) % statusOptions.length];
            setRedditStrategies(prev => prev.map(r => r.id === s.id ? { ...r, status: next } : r));
          };
          return (
            <div key={s.id} onClick={() => setExpandedReddit(isExpanded ? null : s.id)} style={{ background: C.white, borderRadius: 10, border: `0.5px solid ${C.grayBorder}`, overflow: "hidden", cursor: "pointer", transition: "all 0.15s", ...pushedItemStyle(redditNotion.isPushed(s.id)) }}>
              {/* Compact row */}
              <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 14px" }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: C.dark, flex: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{s.title}</div>
                <span style={{ fontSize: 10, fontWeight: 600, padding: "2px 8px", borderRadius: 20, background: C.purple100, color: C.purple900, whiteSpace: "nowrap", flexShrink: 0 }}>{s.subreddit}</span>
                <button
                  onClick={(e) => { e.stopPropagation(); handleCycleStatus(); }}
                  style={{ fontSize: 10, fontWeight: 600, padding: "2px 8px", borderRadius: 20, background: sc.bg, color: sc.color, border: "none", cursor: "pointer", whiteSpace: "nowrap", flexShrink: 0 }}
                >
                  {s.status}
                </button>
                <span style={{ fontSize: 10, fontWeight: 500, color: C.gray, whiteSpace: "nowrap", flexShrink: 0 }}>{s.owner}</span>
                {redditNotion.isPushed(s.id) && <NotionBadge />}
              </div>

              {/* Expanded details */}
              {isExpanded && (
                <div style={{ padding: "0 14px 14px 14px", borderTop: `0.5px solid ${C.grayBorder}` }} onClick={(e) => e.stopPropagation()}>
                  {/* Approach */}
                  <div style={{ marginTop: 12, marginBottom: 10 }}>
                    <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: C.purple500, marginBottom: 4 }}>Approach</div>
                    <div style={{ fontSize: 12, color: C.dark, lineHeight: 1.7 }}>{s.approach}</div>
                  </div>

                  {/* Risk + Owner + actions row */}
                  <div style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "flex-end" }}>
                    <div>
                      <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: C.purple500, marginBottom: 4 }}>Risk Level</div>
                      <span style={{ fontSize: 11, fontWeight: 500, padding: "3px 9px", borderRadius: 5, background: riskColor.bg, color: riskColor.color }}>{s.risk}</span>
                    </div>
                    <div>
                      <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: C.purple500, marginBottom: 4 }}>Owner</div>
                      <div style={{ fontSize: 12, fontWeight: 500, color: C.dark }}>{s.owner}</div>
                    </div>
                    <div style={{ marginLeft: "auto", display: "flex", gap: 8, alignItems: "center" }}>
                      <PushToNotionButton status={redditNotion.status(s.id)} onPush={() => redditNotion.push(s)} />
                      {redditDeleteConfirm === s.id ? (
                        <button
                          onClick={() => {
                            setRedditStrategies(prev => prev.filter(r => r.id !== s.id));
                            setRedditDeleteConfirm(null);
                          }}
                          style={{ fontSize: 10, fontWeight: 600, color: C.coral, background: C.coralBg, border: `0.5px solid ${C.coral}`, borderRadius: 5, padding: "3px 8px", cursor: "pointer" }}
                        >
                          Confirm delete?
                        </button>
                      ) : (
                        <button
                          onClick={() => setRedditDeleteConfirm(s.id)}
                          style={{ fontSize: 15, fontWeight: 400, color: C.grayLight, background: "transparent", border: "none", cursor: "pointer", lineHeight: 1, padding: "0 4px" }}
                          title="Delete strategy"
                        >
                          {"\u00D7"}
                        </button>
                      )}
                    </div>
                  </div>

                  <ConceptAgentPanel itemId={s.id} agent={redditConceptAgent} item={s as Record<string, unknown>} placeholder="e.g. Make the approach more authentic, focus on building trust first..." />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Add strategy form */}
      <div style={{ marginTop: 16 }} onClick={(e) => e.stopPropagation()}>
        {!redditAddOpen ? (
          <button
            onClick={() => setRedditAddOpen(true)}
            style={{ fontSize: 12, fontWeight: 500, color: C.purple500, background: C.purple50, border: `0.5px solid ${C.purple100}`, borderRadius: 8, padding: "10px 16px", cursor: "pointer", width: "100%", textAlign: "left" }}
          >
            + Add strategy
          </button>
        ) : (
          <div style={{ background: C.grayRow, borderRadius: 10, border: `0.5px solid ${C.grayBorder}`, padding: "16px 16px" }}>
            <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: C.purple500, marginBottom: 12 }}>New Strategy</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <div>
                <div style={{ fontSize: 11, fontWeight: 500, color: C.gray, marginBottom: 4 }}>Title</div>
                <input
                  value={redditNewTitle}
                  onChange={(e) => setRedditNewTitle(e.target.value)}
                  placeholder="e.g. Value-first engagement in r/Teachers"
                  style={{ width: "100%", fontSize: 12, padding: "7px 10px", borderRadius: 6, border: `0.5px solid ${C.grayBorder}`, outline: "none", fontFamily: "inherit", color: C.dark, background: C.white, boxSizing: "border-box" }}
                />
              </div>
              <div>
                <div style={{ fontSize: 11, fontWeight: 500, color: C.gray, marginBottom: 4 }}>Subreddit</div>
                <input
                  value={redditNewSubreddit}
                  onChange={(e) => setRedditNewSubreddit(e.target.value)}
                  placeholder="e.g. r/Teachers"
                  style={{ width: "100%", fontSize: 12, padding: "7px 10px", borderRadius: 6, border: `0.5px solid ${C.grayBorder}`, outline: "none", fontFamily: "inherit", color: C.dark, background: C.white, boxSizing: "border-box" }}
                />
              </div>
              <div>
                <div style={{ fontSize: 11, fontWeight: 500, color: C.gray, marginBottom: 4 }}>Approach</div>
                <textarea
                  value={redditNewApproach}
                  onChange={(e) => setRedditNewApproach(e.target.value)}
                  placeholder="Describe the execution plan in detail..."
                  rows={3}
                  style={{ width: "100%", fontSize: 12, padding: "7px 10px", borderRadius: 6, border: `0.5px solid ${C.grayBorder}`, outline: "none", fontFamily: "inherit", color: C.dark, background: C.white, resize: "vertical", boxSizing: "border-box" }}
                />
              </div>
              <div style={{ display: "flex", gap: 10 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 11, fontWeight: 500, color: C.gray, marginBottom: 4 }}>Risk Level</div>
                  <select
                    value={redditNewRisk}
                    onChange={(e) => setRedditNewRisk(e.target.value)}
                    style={{ width: "100%", fontSize: 12, padding: "7px 10px", borderRadius: 6, border: `0.5px solid ${C.grayBorder}`, outline: "none", fontFamily: "inherit", color: C.dark, background: C.white, boxSizing: "border-box" }}
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 11, fontWeight: 500, color: C.gray, marginBottom: 4 }}>Owner</div>
                  <input
                    value={redditNewOwner}
                    onChange={(e) => setRedditNewOwner(e.target.value)}
                    placeholder="e.g. Joey"
                    style={{ width: "100%", fontSize: 12, padding: "7px 10px", borderRadius: 6, border: `0.5px solid ${C.grayBorder}`, outline: "none", fontFamily: "inherit", color: C.dark, background: C.white, boxSizing: "border-box" }}
                  />
                </div>
              </div>
              <div style={{ display: "flex", gap: 8, justifyContent: "flex-end", marginTop: 4 }}>
                <button
                  onClick={() => { setRedditAddOpen(false); setRedditNewTitle(""); setRedditNewSubreddit(""); setRedditNewApproach(""); setRedditNewRisk("Low"); setRedditNewOwner(""); }}
                  style={{ fontSize: 12, fontWeight: 500, padding: "7px 14px", borderRadius: 6, border: `0.5px solid ${C.grayBorder}`, background: C.white, color: C.gray, cursor: "pointer" }}
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    if (!redditNewTitle.trim() || !redditNewSubreddit.trim() || !redditNewApproach.trim()) return;
                    setRedditStrategies(prev => [...prev, { id: redditNextId, title: redditNewTitle.trim(), subreddit: redditNewSubreddit.trim(), approach: redditNewApproach.trim(), risk: redditNewRisk, status: "Idea", owner: redditNewOwner.trim() || "\u2014" }]);
                    setRedditNextId(n => n + 1);
                    setRedditAddOpen(false);
                    setRedditNewTitle(""); setRedditNewSubreddit(""); setRedditNewApproach(""); setRedditNewRisk("Low"); setRedditNewOwner("");
                  }}
                  style={{ fontSize: 12, fontWeight: 600, padding: "7px 14px", borderRadius: 6, border: "none", background: C.purple500, color: "white", cursor: "pointer" }}
                >
                  Add strategy
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Guidelines */}
      <SectionDivider label="Reddit rules \u2014 non-negotiable" />
      <InfoRow label="Rule #1">Never post a direct link to tutero.ai in the first interaction</InfoRow>
      <InfoRow label="Rule #2">Provide genuine value before any product mention</InfoRow>
      <InfoRow label="Rule #3">If a post feels like marketing, it IS marketing \u2014 rewrite it</InfoRow>
      <InfoRow label="Rule #4">One bad Reddit post can undo months of brand building</InfoRow>
      <InfoRow label="Rule #5">Every Reddit action must be manually approved by Joey</InfoRow>
    </div>
  );
}
