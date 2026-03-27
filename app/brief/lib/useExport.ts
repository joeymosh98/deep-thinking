"use client";

import { useState, useCallback } from "react";
import { toPng, toSvg } from "html-to-image";

export type ExportFormat = "png" | "svg";
export type ExportSpec = "ig-feed" | "ig-story-tiktok";
type ExportStatus = "idle" | "exporting" | "done" | "error";

export const EXPORT_SPECS: Record<ExportSpec, { label: string; width: number; height: number }> = {
  "ig-feed":          { label: "IG Feed",            width: 1080, height: 1350 },
  "ig-story-tiktok":  { label: "IG Story / TikTok",  width: 1080, height: 1920 },
};

interface Progress {
  current: number;
  total: number;
}

/* ─── Pure helpers ─── */

function downloadDataUrl(dataUrl: string, filename: string) {
  const link = document.createElement("a");
  link.download = filename;
  link.href = dataUrl;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.download = filename;
  link.href = url;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function exportFilter(node: HTMLElement): boolean {
  if (node.dataset?.exportIgnore) return false;
  return true;
}

async function captureNative(node: HTMLElement, format: ExportFormat): Promise<string> {
  const opts = {
    canvasWidth: 1080,
    canvasHeight: 1350,
    pixelRatio: 2,
    cacheBust: true,
    filter: exportFilter,
  };
  return format === "png" ? toPng(node, opts) : toSvg(node, opts);
}

function compositeToSpec(
  nativeDataUrl: string,
  spec: ExportSpec,
  bgColor: string,
): Promise<string> {
  const { width: tw, height: th } = EXPORT_SPECS[spec];
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = tw * 2;
      canvas.height = th * 2;
      const ctx = canvas.getContext("2d");
      if (!ctx) { reject(new Error("Canvas context unavailable")); return; }
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, tw * 2, th * 2);
      const scale = Math.min((tw * 2) / img.width, (th * 2) / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;
      ctx.drawImage(img, ((tw * 2) - dw) / 2, ((th * 2) - dh) / 2, dw, dh);
      resolve(canvas.toDataURL("image/png"));
    };
    img.onerror = () => reject(new Error("Failed to load captured image"));
    img.src = nativeDataUrl;
  });
}

async function captureItem(
  node: HTMLElement,
  spec: ExportSpec,
  format: ExportFormat,
  bgColor: string,
): Promise<string> {
  if (format === "svg" || spec === "ig-feed") {
    return captureNative(node, format);
  }
  const nativePng = await captureNative(node, "png");
  return compositeToSpec(nativePng, spec, bgColor);
}

/** Capture a page that may be visibility:hidden — temporarily reveals it for capture */
async function capturePage(
  node: HTMLElement,
  spec: ExportSpec,
  format: ExportFormat,
  bgColor: string,
): Promise<string> {
  const prevVisibility = node.style.visibility;
  node.style.visibility = "visible";
  await new Promise(r => requestAnimationFrame(r));
  const dataUrl = await captureItem(node, spec, format, bgColor);
  node.style.visibility = prevVisibility;
  return dataUrl;
}

/* ─── Generic export hook ─── */

export function useExport<T>(config: {
  refs: React.RefObject<Record<string, HTMLDivElement | null>>;
  items: T[];
  getId: (item: T) => string;
  getFilename: (item: T, spec: ExportSpec, format: ExportFormat) => string;
  getBgColor: (item: T) => string;
  getPageRefKeys?: (item: T) => string[];
}) {
  const { refs, items, getId, getFilename, getBgColor, getPageRefKeys } = config;
  const [status, setStatus] = useState<ExportStatus>("idle");
  const [progress, setProgress] = useState<Progress>({ current: 0, total: 0 });
  const [error, setError] = useState<string | null>(null);

  const exportSingle = useCallback(async (id: string, format: ExportFormat, spec: ExportSpec) => {
    const node = refs.current?.[id];
    const item = items.find(i => getId(i) === id);
    if (!node || !item) return;

    setStatus("exporting");
    setProgress({ current: 0, total: 1 });
    setError(null);

    try {
      const dataUrl = await captureItem(node, spec, format, getBgColor(item));
      downloadDataUrl(dataUrl, getFilename(item, spec, format));
      setProgress({ current: 1, total: 1 });
      setStatus("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Export failed");
      setStatus("error");
    }

    setTimeout(() => { setStatus("idle"); setError(null); }, 3000);
  }, [refs, items, getId, getFilename, getBgColor]);

  const exportCarousel = useCallback(async (id: string, format: ExportFormat, spec: ExportSpec) => {
    const item = items.find(i => getId(i) === id);
    if (!item) return;

    const pageKeys = getPageRefKeys ? getPageRefKeys(item) : [id];
    if (pageKeys.length <= 1) {
      return exportSingle(id, format, spec);
    }

    setStatus("exporting");
    setProgress({ current: 0, total: pageKeys.length });
    setError(null);

    try {
      const JSZip = (await import("jszip")).default;
      const zip = new JSZip();
      const baseName = getFilename(item, spec, format).replace(/\.\w+$/, "");

      for (let i = 0; i < pageKeys.length; i++) {
        const node = refs.current?.[pageKeys[i]];
        if (!node) throw new Error(`Page ref "${pageKeys[i]}" not found`);

        const dataUrl = await capturePage(node, spec, format, getBgColor(item));

        const base64 = dataUrl.split(",")[1];
        const pageFilename = `${baseName}-page-${i + 1}.${format}`;
        zip.file(pageFilename, base64, { base64: true });

        setProgress({ current: i + 1, total: pageKeys.length });
      }

      const blob = await zip.generateAsync({ type: "blob" });
      downloadBlob(blob, `${baseName}.zip`);
      setStatus("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Carousel export failed");
      setStatus("error");
    }

    setTimeout(() => { setStatus("idle"); setError(null); }, 3000);
  }, [refs, items, getId, getFilename, getBgColor, getPageRefKeys, exportSingle]);

  const exportBatch = useCallback(async (ids: string[], format: ExportFormat, spec: ExportSpec) => {
    setStatus("exporting");
    setError(null);
    const errors: string[] = [];

    // Calculate total work units (pages across all items)
    const workItems: { id: string; item: T; pageKeys: string[] }[] = [];
    let totalPages = 0;
    for (const id of ids) {
      const item = items.find(it => getId(it) === id);
      if (!item) { errors.push(`${id}: not found`); continue; }
      const pageKeys = getPageRefKeys ? getPageRefKeys(item) : [id];
      workItems.push({ id, item, pageKeys });
      totalPages += pageKeys.length;
    }

    setProgress({ current: 0, total: totalPages });
    let completed = 0;

    for (const { id, item, pageKeys } of workItems) {
      if (pageKeys.length > 1) {
        // Carousel — bundle into a ZIP
        try {
          const JSZip = (await import("jszip")).default;
          const zip = new JSZip();
          const baseName = getFilename(item, spec, format).replace(/\.\w+$/, "");

          for (let i = 0; i < pageKeys.length; i++) {
            const node = refs.current?.[pageKeys[i]];
            if (!node) throw new Error(`Page ref "${pageKeys[i]}" not found`);

            const dataUrl = await capturePage(node, spec, format, getBgColor(item));
            const base64 = dataUrl.split(",")[1];
            zip.file(`${baseName}-page-${i + 1}.${format}`, base64, { base64: true });

            completed++;
            setProgress({ current: completed, total: totalPages });
          }

          const blob = await zip.generateAsync({ type: "blob" });
          downloadBlob(blob, `${baseName}.zip`);
        } catch (err) {
          errors.push(`${id}: ${err instanceof Error ? err.message : "failed"}`);
          completed += pageKeys.length;
          setProgress({ current: completed, total: totalPages });
        }
      } else {
        // Single page — export as individual file
        const node = refs.current?.[pageKeys[0]];
        if (!node) { errors.push(`${id}: not found`); completed++; setProgress({ current: completed, total: totalPages }); continue; }
        try {
          const dataUrl = await captureItem(node, spec, format, getBgColor(item));
          downloadDataUrl(dataUrl, getFilename(item, spec, format));
        } catch (err) {
          errors.push(`${id}: ${err instanceof Error ? err.message : "failed"}`);
        }
        completed++;
        setProgress({ current: completed, total: totalPages });
      }

      await new Promise(r => setTimeout(r, 300));
    }

    if (errors.length > 0) {
      setError(errors.join("; "));
      setStatus("error");
    } else {
      setStatus("done");
    }

    setTimeout(() => { setStatus("idle"); setError(null); }, 3000);
  }, [refs, items, getId, getFilename, getBgColor, getPageRefKeys]);

  return { exportSingle, exportCarousel, exportBatch, status, progress, error };
}
