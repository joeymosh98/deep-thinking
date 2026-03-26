import React from "react";
import { C } from "./colors";
import type { ColorPair } from "./types";

/** Advance a keyed status to the next option in a cycle. */
export function cycleStatus(
  key: string,
  current: string,
  options: readonly string[],
  setter: React.Dispatch<React.SetStateAction<Record<string, string>>>,
): void {
  const idx = options.indexOf(current);
  const next = options[(idx + 1) % options.length];
  setter(prev => ({ ...prev, [key]: next }));
}

/** Pre-built status → color lookup. */
export const STATUS_COLORS: Record<string, ColorPair> = {
  Live: { color: C.teal, bg: C.tealBg },
  Active: { color: C.teal, bg: C.tealBg },
  Published: { color: C.teal, bg: C.tealBg },
  Complete: { color: C.teal, bg: C.tealBg },
  "In progress": { color: C.amber, bg: C.amberBg },
  "In Progress": { color: C.amber, bg: C.amberBg },
  Drafting: { color: C.amber, bg: C.amberBg },
  Review: { color: C.amber, bg: C.amberBg },
  Testing: { color: C.amber, bg: C.amberBg },
  Approved: { color: C.blue, bg: C.blueBg },
  Paused: { color: C.gray, bg: C.grayRow },
  "Not started": { color: C.gray, bg: C.grayRow },
  Idea: { color: C.gray, bg: C.grayRow },
};

/** Look up color pair for a status string. Falls back to gray. */
export function getStatusColor(status: string): ColorPair {
  return STATUS_COLORS[status] ?? { color: C.gray, bg: C.grayRow };
}

/** Build a custom color map function from a Record. */
export function colorMap(
  map: Record<string, ColorPair>,
  fallback?: ColorPair,
): (value: string) => ColorPair {
  const fb = fallback ?? { color: C.gray, bg: C.grayRow };
  return (value: string) => map[value] ?? fb;
}
