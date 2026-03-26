"use client";

import React from "react";
import { C } from "../../lib/colors";

export function InfoRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", gap: 12, marginBottom: 10, fontSize: 13, lineHeight: 1.6 }}>
      <div style={{ width: 120, minWidth: 120, fontWeight: 500, color: C.purple500, fontSize: 11, paddingTop: 2 }}>{label}</div>
      <div style={{ color: C.dark }}>{children}</div>
    </div>
  );
}
