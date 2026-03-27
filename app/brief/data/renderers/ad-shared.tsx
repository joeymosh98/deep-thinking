"use client";
import React from "react";
import { C } from "../../lib/colors";

/* ─── RENDER FUNCTIONS FOR AD MOCKUPS ─── */
export const MockResource = ({ title, subject, subjectColor, subjectBg, showDiff = true, showLines = true, extra = null }: { title: string; subject?: string; subjectColor?: string; subjectBg?: string; showDiff?: boolean; showLines?: boolean; extra?: React.ReactNode }) => (
  <div style={{ background: "white", borderRadius: 8, padding: 12, border: `0.5px solid rgba(131,46,197,0.12)` }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
      <div style={{ fontSize: 10, fontWeight: 500, color: C.purple500 }}>{title}</div>
      {subject && <span style={{ fontSize: 7, fontWeight: 500, padding: "1px 5px", borderRadius: 3, background: subjectBg, color: subjectColor }}>{subject}</span>}
    </div>
    {showDiff && <div style={{ display: "flex", gap: 4, marginBottom: 6 }}>
      <div style={{ flex: 1, background: C.grayRow, borderRadius: 4, padding: "4px 3px", textAlign: "center", fontSize: 7, fontWeight: 500, color: C.gray }}>Mild</div>
      <div style={{ flex: 1, background: C.grayRow, borderRadius: 4, padding: "4px 3px", textAlign: "center", fontSize: 7, fontWeight: 500, color: C.gray }}>Medium</div>
      <div style={{ flex: 1, background: C.purple100, borderRadius: 4, padding: "4px 3px", textAlign: "center", fontSize: 7, fontWeight: 500, color: C.purple500 }}>Spicy</div>
    </div>}
    {showLines && <>
      <div style={{ height: 1.5, background: C.grayBorder, borderRadius: 1, marginBottom: 2 }}></div>
      <div style={{ height: 1.5, background: C.grayBorder, borderRadius: 1, width: "70%", marginBottom: 2 }}></div>
      <div style={{ height: 1.5, background: C.grayBorder, borderRadius: 1, width: "85%" }}></div>
    </>}
    {extra}
  </div>
);

export const MockChatGPT = ({ lines }: { lines: React.ReactNode }) => (
  <div style={{ background: "#2D2D2D", borderRadius: 8, padding: 10 }}>
    <div style={{ fontSize: 8, color: "#888", fontWeight: 500, marginBottom: 4 }}>ChatGPT</div>
    <div style={{ fontSize: 8, color: "#AAA", lineHeight: 1.6, fontFamily: "monospace" }}>{lines}</div>
  </div>
);

export const AdCTA = ({ text }: { text: string }) => (
  <div style={{ display: "inline-block", background: C.purple500, color: "white", fontSize: 10, fontWeight: 500, padding: "7px 16px", borderRadius: 6 }}>{text}</div>
);
