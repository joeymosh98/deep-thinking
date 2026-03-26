"use client";

import React from "react";
import { C } from "../../lib/colors";

interface SectionBannerProps {
  label: string;
  title: string;
  description: string;
  stats?: Array<{ label: string; value: string }>;
  children?: React.ReactNode;
}

export function SectionBanner({ label, title, description, stats, children }: SectionBannerProps) {
  return (
    <div style={{ background: C.purple900, borderRadius: 10, padding: "18px 22px", marginTop: 8, marginBottom: 20 }}>
      <div style={{ fontSize: 9, letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 500, color: C.purple400, marginBottom: 10 }}>{label}</div>
      <div style={{ fontSize: 16, fontWeight: 500, color: C.white, letterSpacing: "-0.02em", lineHeight: 1.3, marginBottom: 8 }}>{title}</div>
      <div style={{ fontSize: 12, color: "rgba(255,255,255,0.45)", lineHeight: 1.6 }}>{description}</div>
      {children}
      {stats && stats.length > 0 && (
        <div style={{ display: "flex", gap: 16, marginTop: 14 }}>
          {stats.map((s, i) => (
            <div key={i} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 18, fontWeight: 500, color: C.white }}>{s.value}</div>
              <div style={{ fontSize: 9, color: C.purple400 }}>{s.label}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
