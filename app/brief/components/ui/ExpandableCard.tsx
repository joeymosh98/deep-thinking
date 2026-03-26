"use client";

import React from "react";
import { C } from "../../lib/colors";

interface ExpandableCardProps {
  expanded: boolean;
  onToggle: () => void;
  compactContent: React.ReactNode;
  expandedContent: React.ReactNode;
  style?: React.CSSProperties;
}

export function ExpandableCard({ expanded, onToggle, compactContent, expandedContent, style }: ExpandableCardProps) {
  return (
    <div
      onClick={onToggle}
      style={{
        background: C.white,
        borderRadius: 10,
        border: `0.5px solid ${C.grayBorder}`,
        overflow: "hidden",
        cursor: "pointer",
        transition: "all 0.15s",
        ...style,
      }}
    >
      <div style={{ padding: "10px 14px", display: "flex", alignItems: "center", gap: 10 }}>
        {compactContent}
        <div style={{ fontSize: 14, color: C.grayLight, flexShrink: 0, transition: "transform 0.15s", transform: expanded ? "rotate(180deg)" : "rotate(0)" }}>&#9662;</div>
      </div>
      {expanded && (
        <div style={{ padding: "0 14px 14px", borderTop: `0.5px solid ${C.grayBorder}` }}>
          {expandedContent}
        </div>
      )}
    </div>
  );
}
