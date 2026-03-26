"use client";

import { useState } from "react";
import { C } from "../../lib/colors";
import { SectionDivider } from "../ui/SectionDivider";

export function OverviewSection() {
  const [checklistItems, setChecklistItems] = useState<{ text: string; done: boolean }[]>([
    { text: "Finalise hero variant for deployment", done: false },
    { text: "Brief design team on ad creatives", done: false },
    { text: "Review social content calendar with Tara", done: false },
    { text: "Set up analytics for A/B testing", done: false },
  ]);
  const [newChecklistItem, setNewChecklistItem] = useState("");

  const launchDate = new Date(2026, 3, 14);
  const todayDate = new Date(2026, 2, 24);
  const daysToLaunch = Math.ceil((launchDate.getTime() - todayDate.getTime()) / (1000 * 60 * 60 * 24));
  const totalDays = 90;
  const elapsed = totalDays - daysToLaunch;
  const progressPct = Math.min(100, Math.round((elapsed / totalDays) * 100));

  return (
    <div>
      {/* ── STATUS BANNER ── */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: C.purple900, borderRadius: 10, padding: "12px 18px", marginTop: 8, marginBottom: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 9, fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", color: C.purple400 }}>Current phase</span>
          <span style={{ fontSize: 13, fontWeight: 500, color: C.white, letterSpacing: "-0.01em" }}>Pre-launch</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ fontSize: 11, color: C.purple400 }}>Beta in</span>
            <span style={{ fontSize: 18, fontWeight: 500, color: C.white, letterSpacing: "-0.02em" }}>{daysToLaunch}</span>
            <span style={{ fontSize: 11, color: C.purple400 }}>days</span>
          </div>
          <div style={{ width: 100, height: 5, background: "rgba(255,255,255,0.12)", borderRadius: 3, overflow: "hidden" }}>
            <div style={{ width: `${progressPct}%`, height: "100%", background: `linear-gradient(90deg, ${C.purple400}, ${C.purple500})`, borderRadius: 3, transition: "width 0.4s" }} />
          </div>
          <span style={{ fontSize: 10, color: C.purple400 }}>{progressPct}%</span>
        </div>
      </div>

      {/* ── QUICK STATS ── */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 10, marginBottom: 20 }}>
        {[
          { label: "Landing variants", value: "4 live", accent: C.purple500, bg: C.purple100 },
          { label: "Ad creatives", value: "20 designed", accent: C.coral, bg: C.coralBg },
          { label: "Social content", value: "50 videos planned", accent: C.teal, bg: C.tealBg },
          { label: "Days to launch", value: String(daysToLaunch), accent: C.amber, bg: C.amberBg },
        ].map((s, i) => (
          <div key={i} style={{ background: C.white, borderRadius: 10, padding: "14px 16px", border: `0.5px solid ${C.grayBorder}`, position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: 0, left: 0, width: 3, height: "100%", background: s.accent, borderRadius: "10px 0 0 10px" }} />
            <div style={{ fontSize: 10, fontWeight: 500, color: C.gray, letterSpacing: "0.04em", textTransform: "uppercase", marginBottom: 6 }}>{s.label}</div>
            <div style={{ fontSize: 18, fontWeight: 500, color: s.accent, letterSpacing: "-0.02em" }}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* ── LAUNCH TIMELINE ── */}
      <SectionDivider label="Launch timeline" />
      {(() => {
        const milestones = [
          { label: "Beta launch", date: "Apr 14", target: new Date(2026, 3, 14), color: C.purple500, bg: C.purple100 },
          { label: "Assets ready", date: "Jun 1", target: new Date(2026, 5, 1), color: C.teal, bg: C.tealBg },
          { label: "Marketing launch", date: "Jun 15", target: new Date(2026, 5, 15), color: C.coral, bg: C.coralBg },
        ];
        const timelineStart = new Date(2026, 2, 1);
        const timelineEnd = new Date(2026, 6, 1);
        const totalMs = timelineEnd.getTime() - timelineStart.getTime();
        const nowPct = Math.min(100, Math.max(0, ((todayDate.getTime() - timelineStart.getTime()) / totalMs) * 100));

        return (
          <div style={{ background: C.white, borderRadius: 10, border: `0.5px solid ${C.grayBorder}`, padding: "20px 24px 24px", marginBottom: 20 }}>
            {/* Month labels */}
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10, paddingLeft: 2, paddingRight: 2 }}>
              {["Mar", "Apr", "May", "Jun", "Jul"].map(m => (
                <span key={m} style={{ fontSize: 10, fontWeight: 500, color: C.grayLight, letterSpacing: "0.06em", textTransform: "uppercase" }}>{m}</span>
              ))}
            </div>
            {/* Track */}
            <div style={{ position: "relative", height: 6, background: C.grayRow, borderRadius: 3, marginBottom: 28 }}>
              {/* Filled portion */}
              <div style={{ position: "absolute", top: 0, left: 0, height: "100%", width: `${nowPct}%`, background: `linear-gradient(90deg, ${C.purple100}, ${C.purple400})`, borderRadius: 3 }} />
              {/* "You are here" marker */}
              <div style={{ position: "absolute", top: -5, left: `${nowPct}%`, transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center" }}>
                <div style={{ width: 16, height: 16, borderRadius: 8, background: C.purple500, border: `3px solid ${C.white}`, boxShadow: `0 0 0 2px ${C.purple400}, 0 2px 8px rgba(131,46,197,0.3)` }} />
                <div style={{ marginTop: 4, fontSize: 9, fontWeight: 500, color: C.purple500, whiteSpace: "nowrap", background: C.purple100, padding: "2px 8px", borderRadius: 4, letterSpacing: "0.02em" }}>Today</div>
              </div>
              {/* Milestone markers */}
              {milestones.map((m, i) => {
                const pct = ((m.target.getTime() - timelineStart.getTime()) / totalMs) * 100;
                return (
                  <div key={i} style={{ position: "absolute", top: -4, left: `${pct}%`, transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center" }}>
                    <div style={{ width: 14, height: 14, borderRadius: 7, background: m.bg, border: `2px solid ${m.color}`, boxShadow: `0 1px 4px rgba(0,0,0,0.08)` }} />
                    <div style={{ marginTop: 4, textAlign: "center", whiteSpace: "nowrap" }}>
                      <div style={{ fontSize: 10, fontWeight: 500, color: m.color }}>{m.label}</div>
                      <div style={{ fontSize: 9, color: C.grayLight }}>{m.date}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })()}

      {/* ── WORKSTREAMS ── */}
      <SectionDivider label="Workstreams" />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 20 }}>
        {[
          { name: "Landing Page", desc: "4 hero variants live for A/B testing", status: "green" as const, statusLabel: "On track", progress: "4/4 variants built" },
          { name: "Ad Creative", desc: "20 Facebook ads across audience segments", status: "green" as const, statusLabel: "On track", progress: "20/20 ads designed" },
          { name: "Organic Social", desc: "Short-form video content for TikTok, Reels, Shorts", status: "gray" as const, statusLabel: "Not started", progress: "0/50 videos produced" },
          { name: "Brand System", desc: "Typography, colour, layout principles defined", status: "yellow" as const, statusLabel: "In progress", progress: "Brand system defined" },
        ].map((w, i) => {
          const dotColor = w.status === "green" ? C.teal : w.status === "yellow" ? C.amber : C.grayLight;
          const dotBg = w.status === "green" ? C.tealBg : w.status === "yellow" ? C.amberBg : C.grayRow;
          return (
            <div key={i} style={{ background: C.white, borderRadius: 10, padding: 16, border: `0.5px solid ${C.grayBorder}`, display: "flex", flexDirection: "column", gap: 8 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ fontSize: 14, fontWeight: 500, color: C.dark, letterSpacing: "-0.01em" }}>{w.name}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 5, background: dotBg, padding: "3px 10px", borderRadius: 5 }}>
                  <div style={{ width: 7, height: 7, borderRadius: "50%", background: dotColor }} />
                  <span style={{ fontSize: 10, fontWeight: 500, color: dotColor }}>{w.statusLabel}</span>
                </div>
              </div>
              <div style={{ fontSize: 12, color: C.gray, lineHeight: 1.5 }}>{w.desc}</div>
              <div style={{ fontSize: 11, fontWeight: 500, color: C.purple500, background: C.purple50, padding: "5px 10px", borderRadius: 5, alignSelf: "flex-start" }}>{w.progress}</div>
            </div>
          );
        })}
      </div>

      {/* ── POSITIONING — SOURCE OF TRUTH ── */}
      <SectionDivider label="Positioning — source of truth" />
      <div style={{ background: C.ivory, borderRadius: 10, border: `0.5px solid ${C.grayBorder}`, padding: "16px 20px", marginBottom: 20 }}>
        <div style={{ fontSize: 15, fontWeight: 500, color: C.dark, letterSpacing: "-0.02em", marginBottom: 10, lineHeight: 1.4 }}>
          tutero.ai is the AI teaching platform. Create curriculum-aligned resources for any subject, any year level, any student — in minutes.
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
          <div>
            <div style={{ fontSize: 9, fontWeight: 500, color: C.purple500, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 4 }}>Voice</div>
            <div style={{ fontSize: 12, color: C.gray, lineHeight: 1.5 }}>Confident, direct, slightly provocative. Founder who&apos;s also a teacher.</div>
          </div>
          <div>
            <div style={{ fontSize: 9, fontWeight: 500, color: C.purple500, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 4 }}>North star</div>
            <div style={{ fontSize: 12, color: C.gray, lineHeight: 1.5 }}>The Canva for teaching. We don&apos;t say this externally yet.</div>
          </div>
          <div>
            <div style={{ fontSize: 9, fontWeight: 500, color: C.purple500, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 4 }}>Key line</div>
            <div style={{ fontSize: 12, color: C.gray, lineHeight: 1.5 }}>&quot;We started with maths because we wanted to get it right. Now it works for every subject.&quot;</div>
          </div>
        </div>
      </div>

      {/* ── THIS WEEK / NEXT ACTIONS ── */}
      <SectionDivider label="This week" />
      <div style={{ background: C.white, borderRadius: 10, border: `0.5px solid ${C.grayBorder}`, padding: "16px 20px", marginBottom: 8 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {checklistItems.map((item, i) => (
            <div
              key={i}
              style={{
                display: "flex", alignItems: "center", gap: 10, padding: "8px 4px",
                borderBottom: i < checklistItems.length - 1 ? `0.5px solid ${C.grayRow}` : "none",
                cursor: "pointer", transition: "background 0.1s", borderRadius: 4,
              }}
              onClick={() => {
                setChecklistItems(prev => prev.map((it, idx) => idx === i ? { ...it, done: !it.done } : it));
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.background = C.grayRow; }}
              onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.background = "transparent"; }}
            >
              <div style={{
                width: 18, height: 18, borderRadius: 5, border: `1.5px solid ${item.done ? C.teal : C.grayBorder}`,
                background: item.done ? C.tealBg : "transparent",
                display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                transition: "all 0.15s",
              }}>
                {item.done && <span style={{ fontSize: 11, color: C.teal, fontWeight: 700, lineHeight: 1 }}>&#10003;</span>}
              </div>
              <span style={{
                fontSize: 13, color: item.done ? C.grayLight : C.dark, fontWeight: 400, letterSpacing: "-0.01em",
                textDecoration: item.done ? "line-through" : "none", transition: "all 0.15s",
              }}>{item.text}</span>
              <div
                style={{ marginLeft: "auto", fontSize: 14, color: C.grayLight, cursor: "pointer", padding: "0 4px", opacity: 0.5, transition: "opacity 0.15s" }}
                onClick={(e) => { e.stopPropagation(); setChecklistItems(prev => prev.filter((_, idx) => idx !== i)); }}
                onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.opacity = "1"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.opacity = "0.5"; }}
              >&#215;</div>
            </div>
          ))}
        </div>
        {/* Add new item */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 10 }}>
          <input
            type="text"
            value={newChecklistItem}
            onChange={e => setNewChecklistItem(e.target.value)}
            onKeyDown={e => {
              if (e.key === "Enter" && newChecklistItem.trim()) {
                setChecklistItems(prev => [...prev, { text: newChecklistItem.trim(), done: false }]);
                setNewChecklistItem("");
              }
            }}
            placeholder="Add an action item..."
            style={{
              flex: 1, fontSize: 13, padding: "8px 12px", borderRadius: 6,
              border: `0.5px solid ${C.grayBorder}`, background: C.ivory, color: C.dark,
              outline: "none", fontFamily: "inherit", letterSpacing: "-0.01em",
            }}
          />
          <button
            onClick={() => {
              if (newChecklistItem.trim()) {
                setChecklistItems(prev => [...prev, { text: newChecklistItem.trim(), done: false }]);
                setNewChecklistItem("");
              }
            }}
            style={{
              fontSize: 12, fontWeight: 500, padding: "8px 16px", borderRadius: 6,
              border: "none", background: C.purple500, color: C.white, cursor: "pointer",
              transition: "all 0.15s", fontFamily: "inherit",
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = C.purple400; }}
            onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = C.purple500; }}
          >Add</button>
        </div>
      </div>
    </div>
  );
}
