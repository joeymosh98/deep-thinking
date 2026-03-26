"use client";

import { useState } from "react";
import { C } from "../../lib/colors";
import { cycleStatus, getStatusColor } from "../../lib/statusUtils";
import { SectionDivider } from "../ui/SectionDivider";

const chStatusCycle = ["Active", "Paused", "Testing"];

const channels = [
  { key: "organic", name: "Organic Search" },
  { key: "paid_meta", name: "Paid Social (Meta)" },
  { key: "direct", name: "Direct" },
  { key: "referral", name: "Referral" },
  { key: "email", name: "Email" },
  { key: "content", name: "Content / Blog" },
];

export function MetricsSection() {
  const [channelStatuses, setChannelStatuses] = useState<Record<string, string>>({});

  return (
    <div>
      {/* -- A. NORTH STAR METRICS -- */}
      <SectionDivider label="North star metrics" />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 10, marginBottom: 20 }}>
        {[
          { label: "Weekly Active Teachers", target: "5,000", accent: C.purple500, bg: C.purple100 },
          { label: "Lesson Generation Rate", target: "50k / wk", accent: C.teal, bg: C.tealBg },
          { label: "Teacher Retention (30d)", target: "60%", accent: C.amber, bg: C.amberBg },
          { label: "NPS Score", target: "50+", accent: C.green, bg: C.greenBg },
        ].map((m, i) => (
          <div key={i} style={{ background: C.ivory, borderRadius: 10, padding: "16px 18px", border: `0.5px solid ${C.grayBorder}`, position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: 0, left: 0, width: 3, height: "100%", background: m.accent, borderRadius: "10px 0 0 10px" }} />
            <div style={{ fontSize: 10, fontWeight: 500, color: C.gray, letterSpacing: "0.04em", textTransform: "uppercase", marginBottom: 10, paddingLeft: 4 }}>{m.label}</div>
            <div style={{ fontSize: 30, fontWeight: 500, color: m.accent, letterSpacing: "-0.03em", lineHeight: 1, marginBottom: 8, paddingLeft: 4 }}>—</div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingLeft: 4 }}>
              <div style={{ fontSize: 10, color: C.grayLight }}>Target: <span style={{ fontWeight: 500, color: C.dark }}>{m.target}</span></div>
              <div style={{ fontSize: 10, color: C.grayLight, display: "flex", alignItems: "center", gap: 3 }}>
                <span style={{ display: "inline-block", width: 14, height: 14, borderRadius: 4, background: m.bg, textAlign: "center", lineHeight: "14px", fontSize: 9, color: m.accent }}>↗</span>
                <span>—%</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* -- B. FUNNEL VISUALIZATION -- */}
      <SectionDivider label="Conversion funnel" />
      <div style={{ background: C.ivory, borderRadius: 10, border: `0.5px solid ${C.grayBorder}`, padding: "20px 24px", marginBottom: 20 }}>
        {[
          { stage: "Visitors", width: "100%", shade: "rgba(131,46,197,0.10)" },
          { stage: "Sign-ups", width: "68%", shade: "rgba(131,46,197,0.18)" },
          { stage: "Onboarding Complete", width: "46%", shade: "rgba(131,46,197,0.26)" },
          { stage: "First Lesson", width: "30%", shade: "rgba(131,46,197,0.36)" },
          { stage: "Weekly Active", width: "18%", shade: "rgba(131,46,197,0.50)" },
          { stage: "Paid Conversion", width: "8%", shade: "rgba(131,46,197,0.72)" },
        ].map((f, i, arr) => (
          <div key={i}>
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: i < arr.length - 1 ? 2 : 0 }}>
              <div style={{ width: 130, minWidth: 130, fontSize: 11, fontWeight: 500, color: C.dark, textAlign: "right" }}>{f.stage}</div>
              <div style={{ flex: 1 }}>
                <div style={{ width: f.width, height: 30, background: f.shade, borderRadius: 5, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 10px", boxSizing: "border-box" }}>
                  <span style={{ fontSize: 12, fontWeight: 500, color: C.purple900, opacity: 0.75 }}>—</span>
                  <span style={{ fontSize: 10, color: C.purple900, opacity: 0.5 }}>—</span>
                </div>
              </div>
            </div>
            {i < arr.length - 1 && (
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 2 }}>
                <div style={{ width: 130, minWidth: 130 }} />
                <div style={{ fontSize: 9, color: C.grayLight, paddingLeft: 6, letterSpacing: "0.02em" }}>↓ —% conv.</div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* -- C. CHANNEL PERFORMANCE TABLE -- */}
      <SectionDivider label="Channel performance" />
      <div style={{ background: C.ivory, borderRadius: 10, border: `0.5px solid ${C.grayBorder}`, overflow: "hidden", marginBottom: 20 }}>
        {/* Header */}
        <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr 1fr 0.8fr 1fr 0.9fr", padding: "8px 14px", background: C.grayRow, borderBottom: `0.5px solid ${C.grayBorder}` }}>
          {["Channel", "Visitors", "Sign-ups", "Conv. Rate", "CAC", "Status"].map(h => (
            <div key={h} style={{ fontSize: 9, fontWeight: 500, color: C.purple500, textTransform: "uppercase", letterSpacing: "0.08em" }}>{h}</div>
          ))}
        </div>
        {/* Rows */}
        {channels.map((ch, i) => {
          const status = channelStatuses[ch.key] || "Active";
          const sc = getStatusColor(status);
          return (
            <div key={ch.key} style={{
              display: "grid",
              gridTemplateColumns: "1.6fr 1fr 1fr 0.8fr 1fr 0.9fr",
              padding: "9px 14px",
              alignItems: "center",
              borderBottom: i < channels.length - 1 ? `0.5px solid ${C.grayBorder}` : "none",
              background: i % 2 === 1 ? "#f7f6fc" : "transparent",
            }}>
              <div style={{ fontSize: 12, fontWeight: 500, color: C.dark }}>{ch.name}</div>
              <div style={{ fontSize: 12, color: C.grayLight }}>—</div>
              <div style={{ fontSize: 12, color: C.grayLight }}>—</div>
              <div style={{ fontSize: 12, color: C.grayLight }}>—%</div>
              <div style={{ fontSize: 12, color: C.grayLight }}>—</div>
              <div>
                <button
                  onClick={() => cycleStatus(ch.key, channelStatuses[ch.key] || "Active", chStatusCycle, setChannelStatuses)}
                  style={{
                    fontSize: 10, fontWeight: 500, padding: "3px 8px", borderRadius: 4,
                    background: sc.bg, color: sc.color, border: "none", cursor: "pointer",
                    transition: "all 0.15s", fontFamily: "inherit",
                  }}
                >
                  {status}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
