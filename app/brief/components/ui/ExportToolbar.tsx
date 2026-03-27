"use client";

import { C } from "../../lib/colors";
import { EXPORT_SPECS, type ExportFormat, type ExportSpec } from "../../lib/useAdExport";

interface ExportToolbarProps {
  selectedCount: number;
  totalCount: number;
  format: ExportFormat;
  spec: ExportSpec;
  onFormatChange: (f: ExportFormat) => void;
  onSpecChange: (s: ExportSpec) => void;
  onSelectAll: () => void;
  onDeselectAll: () => void;
  onExport: () => void;
  status: "idle" | "exporting" | "done" | "error";
  progress: { current: number; total: number };
  error: string | null;
}

const specKeys = Object.keys(EXPORT_SPECS) as ExportSpec[];

export function ExportToolbar({
  selectedCount, totalCount, format, spec, onFormatChange, onSpecChange,
  onSelectAll, onDeselectAll, onExport,
  status, progress, error,
}: ExportToolbarProps) {
  const allSelected = selectedCount === totalCount && totalCount > 0;
  const isExporting = status === "exporting";

  return (
    <div style={{
      position: "sticky", top: 0, zIndex: 10,
      background: C.white, borderRadius: 8,
      border: `0.5px solid ${C.grayBorder}`,
      padding: "8px 12px", marginBottom: 12,
      display: "flex", alignItems: "center", flexWrap: "wrap", gap: 10,
    }}>
      {/* Select all */}
      <label style={{ display: "flex", alignItems: "center", gap: 6, cursor: "pointer", fontSize: 12, color: C.dark, fontWeight: 500 }}>
        <input
          type="checkbox"
          checked={allSelected}
          onChange={() => allSelected ? onDeselectAll() : onSelectAll()}
          style={{ accentColor: C.purple500, width: 14, height: 14, cursor: "pointer" }}
        />
        Select all ({totalCount})
      </label>

      {/* Divider */}
      <div style={{ width: 1, height: 18, background: C.grayBorder }} />

      {/* Count */}
      <span style={{ fontSize: 12, fontWeight: 500, color: selectedCount > 0 ? C.purple500 : C.grayLight }}>
        {selectedCount} selected
      </span>

      {/* Divider */}
      <div style={{ width: 1, height: 18, background: C.grayBorder }} />

      {/* Spec selector */}
      <div style={{ display: "flex", gap: 2 }}>
        {specKeys.map(s => {
          const { label, width, height } = EXPORT_SPECS[s];
          return (
            <button key={s} onClick={() => onSpecChange(s)} title={`${width}×${height}`} style={{
              fontSize: 11, fontWeight: 600, padding: "4px 10px", borderRadius: 6, cursor: "pointer",
              letterSpacing: "0.01em", transition: "all 0.15s",
              border: `0.5px solid ${spec === s ? C.purple500 : C.grayBorder}`,
              background: spec === s ? C.purple100 : "transparent",
              color: spec === s ? C.purple500 : C.gray,
            }}>{label}</button>
          );
        })}
      </div>

      {/* Divider */}
      <div style={{ width: 1, height: 18, background: C.grayBorder }} />

      {/* Format toggle */}
      <div style={{ display: "flex", gap: 2 }}>
        {(["png", "svg"] as const).map(f => (
          <button key={f} onClick={() => onFormatChange(f)} style={{
            fontSize: 11, fontWeight: 600, padding: "4px 10px", borderRadius: 6, cursor: "pointer",
            textTransform: "uppercase", letterSpacing: "0.03em", transition: "all 0.15s",
            border: `0.5px solid ${format === f ? C.purple500 : C.grayBorder}`,
            background: format === f ? C.purple100 : "transparent",
            color: format === f ? C.purple500 : C.gray,
          }}>{f}</button>
        ))}
      </div>

      {/* Export button */}
      <button
        onClick={onExport}
        disabled={selectedCount === 0 || isExporting}
        style={{
          marginLeft: "auto",
          fontSize: 12, fontWeight: 600, padding: "6px 16px", borderRadius: 6,
          border: "none", cursor: selectedCount === 0 || isExporting ? "not-allowed" : "pointer",
          background: selectedCount === 0 || isExporting ? C.grayBorder : C.purple500,
          color: selectedCount === 0 || isExporting ? C.grayLight : C.white,
          transition: "all 0.15s",
          display: "flex", alignItems: "center", gap: 6,
        }}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" y1="15" x2="12" y2="3" />
        </svg>
        {isExporting ? `Exporting ${progress.current}/${progress.total}…` : "Export Selected"}
      </button>

      {/* Progress bar */}
      {isExporting && (
        <div style={{ width: "100%", height: 3, background: C.grayRow, borderRadius: 2, overflow: "hidden" }}>
          <div style={{
            height: "100%", background: C.purple500, borderRadius: 2,
            width: `${progress.total > 0 ? (progress.current / progress.total) * 100 : 0}%`,
            transition: "width 0.3s ease",
          }} />
        </div>
      )}

      {/* Status messages */}
      {status === "done" && (
        <span style={{ fontSize: 11, fontWeight: 500, color: C.teal }}>
          Exported {progress.total} ad{progress.total !== 1 ? "s" : ""}
        </span>
      )}
      {status === "error" && error && (
        <span style={{ fontSize: 11, fontWeight: 500, color: C.coral }}>{error}</span>
      )}
    </div>
  );
}
