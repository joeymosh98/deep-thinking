"use client";

import React from "react";
import { C } from "../../lib/colors";

export function SectionDivider({ label }: { label: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "32px 0 20px" }}>
      <div style={{ fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 500, color: C.purple500, whiteSpace: "nowrap" }}>{label}</div>
      <div style={{ flex: 1, height: 0.5, background: C.grayBorder }}></div>
    </div>
  );
}
