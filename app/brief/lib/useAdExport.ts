"use client";

import { useExport } from "./useExport";
import type { Ad } from "./types";

// Re-export shared types so existing imports keep working
export type { ExportFormat, ExportSpec } from "./useExport";
export { EXPORT_SPECS } from "./useExport";

function adFilename(ad: Ad, spec: string, format: string): string {
  const kebab = ad.name.toLowerCase().replace(/\s+/g, "-");
  return `tutero-ad-${ad.number}-${kebab}-${spec}.${format}`;
}

function adBgColor(ad: Ad): string {
  return ad.bg === "dark" ? "#1a0a2e" : "#FDFBF7";
}

export function useAdExport(
  adRefs: React.RefObject<Record<string, HTMLDivElement | null>>,
  ads: Ad[],
) {
  return useExport({
    refs: adRefs,
    items: ads,
    getId: (ad) => ad.number,
    getFilename: adFilename,
    getBgColor: adBgColor,
  });
}
