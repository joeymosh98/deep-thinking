"use client";

import React from "react";
import { C } from "../../lib/colors";

export function ColorSwatch({ hex, name, usage }: { hex: string; name: string; usage: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
      <div style={{ width: 36, height: 36, borderRadius: 8, background: hex, border: "0.5px solid rgba(0,0,0,0.06)", flexShrink: 0 }}></div>
      <div>
        <div style={{ fontSize: 12, fontWeight: 500, color: C.dark }}>{name} <span style={{ color: C.grayLight, fontWeight: 400, fontFamily: "monospace", fontSize: 11 }}>{hex}</span></div>
        <div style={{ fontSize: 11, color: C.gray }}>{usage}</div>
      </div>
    </div>
  );
}
