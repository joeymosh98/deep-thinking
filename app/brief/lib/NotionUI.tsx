"use client";

import React from "react";
import { C } from "./colors";
import { PushState } from "./types";

/* ─── Push Button ─── */

/**
 * Universal "Push to Notion" button with three states:
 * - Default: purple button
 * - Pushing: gray "Pushing…" label
 * - Done: teal "Pushed to Notion ✓" label
 * - Error: purple "Retry push to Notion" button
 */
export function PushToNotionButton({
  status,
  onPush,
  label = "Push to Notion",
}: {
  status: PushState | undefined;
  onPush: () => void;
  label?: string;
}) {
  if (status === "done") {
    return (
      <span style={{ fontSize: 10, fontWeight: 500, color: C.teal, padding: "4px 10px", borderRadius: 5, background: C.tealBg }}>
        Pushed to Notion ✓
      </span>
    );
  }
  if (status === "pushing") {
    return (
      <span style={{ fontSize: 10, fontWeight: 500, color: C.gray, padding: "4px 10px", borderRadius: 5, background: C.grayRow }}>
        Pushing…
      </span>
    );
  }
  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        onPush();
      }}
      style={{
        fontSize: 10,
        fontWeight: 500,
        color: "white",
        background: C.purple500,
        padding: "4px 10px",
        borderRadius: 5,
        border: "none",
        cursor: "pointer",
        fontFamily: "inherit",
        transition: "all 0.15s",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.background = C.purple400;
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.background = C.purple500;
      }}
    >
      {status === "error" ? `Retry ${label.toLowerCase()}` : label}
    </button>
  );
}

/* ─── Notion Filter Pills ─── */

/**
 * Universal filter row: All / Pushed / Not pushed
 * Drop this into any section that has Notion push.
 */
export function NotionFilterPills({
  value,
  onChange,
  Pill,
}: {
  value: string;
  onChange: (v: "All" | "Pushed" | "Not pushed") => void;
  /** Pass the Pill component from the parent so styling stays consistent */
  Pill: React.ComponentType<{ children: React.ReactNode; active: boolean; onClick: () => void; small?: boolean }>;
}) {
  return (
    <div style={{ display: "flex", gap: 3, alignItems: "center", flexWrap: "wrap" }}>
      <span style={{ fontSize: 10, fontWeight: 500, color: C.purple500, marginRight: 2 }}>Notion</span>
      {(["All", "Pushed", "Not pushed"] as const).map((n) => (
        <Pill key={n} small active={value === n} onClick={() => onChange(n)}>
          {n}
        </Pill>
      ))}
    </div>
  );
}

/* ─── Pushed Item Style ─── */

/**
 * Returns inline style overrides for a list item that has been pushed to Notion.
 * Apply to the item's container div.
 */
export function pushedItemStyle(isPushed: boolean): React.CSSProperties {
  if (!isPushed) return {};
  return {
    background: "#f0faf7",
    borderLeft: `3px solid ${C.teal}`,
  };
}

/* ─── Notion Badge (compact, for list rows) ─── */

export function NotionBadge() {
  return (
    <span style={{ fontSize: 9, fontWeight: 500, padding: "1px 6px", borderRadius: 3, background: C.tealBg, color: C.teal }}>
      ✓ Notion
    </span>
  );
}
