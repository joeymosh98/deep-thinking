"use client";

import React from "react";
import type { ColorPair } from "../../lib/types";

interface StatusBadgeProps {
  status: string;
  colors: ColorPair;
  onClick?: (e: React.MouseEvent) => void;
}

export function StatusBadge({ status, colors, onClick }: StatusBadgeProps) {
  return (
    <button
      onClick={(e) => { e.stopPropagation(); onClick?.(e); }}
      style={{
        fontSize: 10,
        fontWeight: 500,
        padding: "2px 7px",
        borderRadius: 4,
        background: colors.bg,
        color: colors.color,
        border: "none",
        cursor: onClick ? "pointer" : "default",
        fontFamily: "inherit",
        flexShrink: 0,
      }}
    >
      {status}
    </button>
  );
}
