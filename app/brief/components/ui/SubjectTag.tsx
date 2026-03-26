"use client";

import React from "react";

export function SubjectTag({ name, color, bg }: { name: string; color: string; bg: string }) {
  return (
    <span style={{ display: "inline-block", fontSize: 11, fontWeight: 500, padding: "3px 10px", borderRadius: 5, background: bg, color: color, margin: 2 }}>{name}</span>
  );
}
