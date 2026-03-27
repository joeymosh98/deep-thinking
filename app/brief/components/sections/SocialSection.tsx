"use client";

import { useState } from "react";
import { C } from "../../lib/colors";
import { S } from "../../lib/styles";
import { SectionDivider } from "../ui/SectionDivider";
import { InfoRow } from "../ui/InfoRow";
import { Pill } from "../ui/Pill";
import { FilterPillGroup } from "../ui/FilterPillGroup";

import { PushToNotionButton, NotionFilterPills, pushedItemStyle, NotionBadge } from "../../lib/NotionUI";
import { ConceptAgentPanel } from "../ui/ConceptAgentPanel";
import { videos, pillarColors, formatColors } from "../../data/videos";
import type { Video } from "../../lib/types";
import type { NotionPushReturn } from "../../lib/useNotionPush";
import type { ConceptAgentProp } from "../../lib/useConceptAgent";

interface SocialSectionProps {
  socialNotion: NotionPushReturn<Video>;
  conceptAgent: ConceptAgentProp;
}

export function SocialSection({ socialNotion, conceptAgent }: SocialSectionProps) {
  const [weekF, setWeekF] = useState("All");
  const [pillarF, setPillarF] = useState("All");
  const [expandedVideo, setExpandedVideo] = useState<number | null>(null);

  const weekFilter = ["All", "Week 1", "Week 2", "Week 3", "Week 4", "Week 5", "Week 6", "Week 7", "Week 8", "Week 9", "Week 10"];
  const pillarFilter = ["All", "Watch This", "Why Does This Exist", "Teacher Reality", "Behind the Scenes", "Creator Collab"];
  const filteredVideos = socialNotion.applyFilter(
    videos.filter(v => {
      const weekMatch = weekF === "All" || v.week === weekF;
      const pillarMatch = pillarF === "All" || v.pillar === pillarF;
      return weekMatch && pillarMatch;
    }),
    (v: Video) => v.number,
  );

  return (
    <div>
      <SectionDivider label="Channels & accounts" />
      <InfoRow label="Account">Tutero-Teachers (schools-focused)</InfoRow>
      <InfoRow label="Platforms">TikTok, Instagram Reels, YouTube Shorts</InfoRow>
      <InfoRow label="Cadence">5 videos per week (Mon–Fri)</InfoRow>
      <InfoRow label="Lead">Tara (Social Media Lead) with Joey directing strategy</InfoRow>
      <InfoRow label="Phase">Pre-launch — building anticipation before multi-subject goes live</InfoRow>

      <SectionDivider label="Content pillars" />
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 16 }}>
        {Object.entries(pillarColors).map(([name, { bg, color }]) => (
          <div key={name} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, fontWeight: 500, color, background: bg, padding: "4px 10px", borderRadius: 6 }}>
            <div style={{ width: 8, height: 8, borderRadius: 2, background: color, opacity: 0.6 }}></div>
            {name}
          </div>
        ))}
      </div>

      <SectionDivider label="50-video content roadmap — 10 weeks" />
      <div style={{ fontSize: 13, color: C.gray, lineHeight: 1.7, marginBottom: 8 }}>
        Weeks 1–4 (pre-launch): build the brand voice, tease multi-subject, create anticipation. Weeks 5–10 (post-launch): announce, prove breadth across subjects, deepen feature awareness, build to launch event.
      </div>
      {/* Filters */}
      <div style={{ display: "flex", gap: 12, marginBottom: 16, flexWrap: "wrap" }}>
        <FilterPillGroup
          label="Week"
          options={weekFilter}
          value={weekF}
          onChange={setWeekF}
          displayText={w => w === "All" ? "All" : w.replace("Week ", "W")}
        />
        <FilterPillGroup
          label="Pillar"
          options={pillarFilter}
          value={pillarF}
          onChange={p => { setPillarF(p); setWeekF("All"); }}
          displayText={p => p === "All" ? "All" : p.length > 14 ? p.split(" ").slice(0, 2).join(" ") : p}
        />
        <NotionFilterPills value={socialNotion.filter} onChange={socialNotion.setFilter} Pill={Pill} />
      </div>

      {/* Video cards */}
      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        {filteredVideos.map((rawV: Video, idx: number) => {
          const v = conceptAgent.apply(rawV);
          const pc = pillarColors[v.pillar] || { bg: C.grayRow, color: C.gray };
          const fc = formatColors[v.format] || { bg: C.grayRow, color: C.gray };
          const isExpanded = expandedVideo === v.number;
          const prevVideo = idx > 0 ? filteredVideos[idx - 1] : null;
          const showWeekLabel = weekF === "All" && (!prevVideo || prevVideo.week !== v.week);
          return (
            <div key={v.number}>
              {showWeekLabel && (
                <div style={{ fontSize: 10, fontWeight: 500, color: C.grayLight, marginTop: 8, marginBottom: 4 }}>{v.week}</div>
              )}
              <div onClick={() => setExpandedVideo(isExpanded ? null : v.number)} style={{ background: C.white, borderRadius: 10, border: `0.5px solid ${C.grayBorder}`, borderLeft: `0.5px solid ${C.grayBorder}`, overflow: "hidden", cursor: "pointer", transition: "all 0.15s", ...pushedItemStyle(socialNotion.isPushed(v.number)) }}>
                {/* Compact row */}
                <div style={{ padding: "10px 14px", display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 28, height: 28, borderRadius: 6, background: pc.bg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <span style={{ fontSize: 12, fontWeight: 500, color: pc.color }}>{v.number}</span>
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 500, color: C.dark, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{v.title}</div>
                    <div style={{ display: "flex", gap: 4, marginTop: 3, flexWrap: "wrap" }}>
                      <span style={{ ...S.smallBadge, background: pc.bg, color: pc.color }}>{v.pillar}</span>
                      <span style={{ ...S.smallBadge, background: fc.bg, color: fc.color }}>{v.format}</span>
                      <span style={{ ...S.smallBadge, background: C.grayRow, color: C.gray }}>{v.duration}</span>
                      {socialNotion.isPushed(v.number) && <NotionBadge />}
                    </div>
                  </div>
                  <div style={{ fontSize: 10, fontWeight: 500, color: C.grayLight, flexShrink: 0 }}>{v.week}</div>
                  <div style={{ fontSize: 14, color: C.grayLight, flexShrink: 0, transition: "transform 0.15s", transform: isExpanded ? "rotate(180deg)" : "rotate(0)" }}>&#9662;</div>
                </div>
                {/* Expanded detail */}
                {isExpanded && (
                  <div style={{ padding: "0 14px 14px", borderTop: `0.5px solid ${C.grayBorder}` }}>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 10 }}>
                      <div>
                        <div style={S.detailLabel}>Hook (first 2 seconds)</div>
                        <div style={{ fontSize: 12, color: C.dark, lineHeight: 1.5, fontStyle: "italic" }}>{v.hook}</div>
                      </div>
                      <div>
                        <div style={S.detailLabel}>Goal</div>
                        <div style={{ fontSize: 12, color: C.gray, lineHeight: 1.5 }}>{v.goal}</div>
                      </div>
                    </div>
                    <div style={{ marginTop: 10 }}>
                      <div style={S.detailLabel}>Full brief</div>
                      <div style={{ fontSize: 12, color: C.gray, lineHeight: 1.7 }}>{v.desc}</div>
                    </div>
                    <div style={{ display: "flex", gap: 8, marginTop: 8, flexWrap: "wrap", alignItems: "center" }}>
                      <span style={{ fontSize: 10, color: C.gray }}>Platform: <span style={{ fontWeight: 500, color: C.dark }}>{v.platform}</span></span>
                      <span style={{ fontSize: 10, color: C.gray }}>Duration: <span style={{ fontWeight: 500, color: C.dark }}>{v.duration}</span></span>
                      <div style={{ marginLeft: "auto" }}>
                        <PushToNotionButton status={socialNotion.status(v.number)} onPush={() => socialNotion.push(v)} />
                      </div>
                    </div>

                    <ConceptAgentPanel itemId={v.number} agent={conceptAgent} item={v} />
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <SectionDivider label="Platform distribution" />
      <InfoRow label="TikTok">Pillar 2 provocative takes + Pillar 3 relatable content. Personality and opinion first.</InfoRow>
      <InfoRow label="IG Reels">Pillar 1 product demos + polished Pillar 3. Visual quality matters most here.</InfoRow>
      <InfoRow label="YT Shorts">Pillar 1 with slightly longer demos. YouTube tolerates more explanation and detail.</InfoRow>
      <InfoRow label="Cross-posting">All Watch This videos go to all 3 platforms. Takes/reality content go TikTok first, then adapt. Creator collabs go everywhere.</InfoRow>

      <SectionDivider label="Production notes" />
      <div style={{ fontSize: 12, color: C.gray, lineHeight: 1.8 }}>
        Screen recordings: use clean desktop, large cursor, product in focus. No browser chrome. Timer overlay for speed demos. Hold on finished resource for 3–5 seconds at end. Tara on camera: natural lighting, clean background, conversational energy — not presenter energy. Joey on camera: raw, authentic, slightly informal. Creator collabs: send brief but let them react naturally — authenticity is everything.
      </div>
    </div>
  );
}
