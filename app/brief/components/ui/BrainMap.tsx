"use client";

import { useState } from "react";
import { C } from "../../lib/colors";
import type { SkillFileInfo } from "../../lib/types";

type BrainMapProps = {
  employeeName: string;
  avatar?: string;
  files: SkillFileInfo[];
  activeFiles?: string[];
};

/* ─── Layout math ─── */

const W = 520;
const H = 340;
const CX = W / 2;
const CY = H / 2;
const INNER_R = 110;
const OUTER_R = 150;

function polarToXY(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes}B`;
  return `${(bytes / 1024).toFixed(1)}KB`;
}

/* ─── Node component ─── */

function FileNode({
  x,
  y,
  file,
  isActive,
  onHover,
  isHovered,
}: {
  x: number;
  y: number;
  file: SkillFileInfo;
  isActive: boolean;
  onHover: (file: SkillFileInfo | null) => void;
  isHovered: boolean;
}) {
  const r = file.isShared ? 18 : 22;
  const fill = isActive ? C.tealBg : file.isShared ? C.grayRow : C.purple50;
  const stroke = isActive ? C.teal : file.isShared ? C.grayBorder : C.purple500;
  const strokeDash = file.isShared ? "4 3" : "none";

  return (
    <g
      onMouseEnter={() => onHover(file)}
      onMouseLeave={() => onHover(null)}
      style={{ cursor: "pointer" }}
    >
      {/* Glow for active nodes */}
      {isActive && (
        <circle cx={x} cy={y} r={r + 6} fill={C.teal} opacity={0.15}>
          <animate
            attributeName="opacity"
            values="0.15;0.3;0.15"
            dur="2s"
            repeatCount="indefinite"
          />
        </circle>
      )}

      <circle
        cx={x}
        cy={y}
        r={r}
        fill={fill}
        stroke={stroke}
        strokeWidth={isHovered ? 2.5 : 1.5}
        strokeDasharray={strokeDash}
      />

      {/* File icon */}
      <text
        x={x}
        y={y - 2}
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize={11}
        fill={isActive ? C.teal : file.isShared ? C.gray : C.purple500}
        fontWeight={500}
        fontFamily="Satoshi, Arial, sans-serif"
      >
        {file.isShared ? "ref" : "md"}
      </text>

      {/* Label below node */}
      <text
        x={x}
        y={y + r + 12}
        textAnchor="middle"
        fontSize={9}
        fill={C.dark}
        fontWeight={500}
        fontFamily="Satoshi, Arial, sans-serif"
      >
        {file.displayName.length > 18
          ? file.displayName.slice(0, 16) + "..."
          : file.displayName}
      </text>

      {/* Size label */}
      <text
        x={x}
        y={y + r + 23}
        textAnchor="middle"
        fontSize={8}
        fill={C.grayLight}
        fontFamily="Satoshi, Arial, sans-serif"
      >
        {formatSize(file.sizeBytes)}
      </text>

      {/* Shared badge */}
      {file.isShared && (
        <>
          <rect
            x={x - 14}
            y={y - r - 14}
            width={28}
            height={12}
            rx={3}
            fill={C.amberBg}
            stroke={C.amberBg}
          />
          <text
            x={x}
            y={y - r - 6}
            textAnchor="middle"
            fontSize={7}
            fill={C.amber}
            fontWeight={600}
            fontFamily="Satoshi, Arial, sans-serif"
          >
            shared
          </text>
        </>
      )}
    </g>
  );
}

/* ─── Tooltip ─── */

function SectionTooltip({ file, x, y }: { file: SkillFileInfo; x: number; y: number }) {
  const tooltipW = 200;
  const lineH = 14;
  const padding = 10;
  const sections = file.sections.slice(0, 8);
  const tooltipH = padding * 2 + 18 + sections.length * lineH + (file.sections.length > 8 ? lineH : 0);

  // Keep tooltip within bounds
  const tx = Math.min(Math.max(x - tooltipW / 2, 4), W - tooltipW - 4);
  const ty = y > H / 2 ? y - tooltipH - 30 : y + 40;

  return (
    <g>
      <rect
        x={tx}
        y={ty}
        width={tooltipW}
        height={tooltipH}
        rx={6}
        fill={C.dark}
        opacity={0.95}
      />
      <text
        x={tx + padding}
        y={ty + padding + 10}
        fontSize={10}
        fontWeight={600}
        fill="white"
        fontFamily="Satoshi, Arial, sans-serif"
      >
        {file.displayName} — {file.sections.length} sections
      </text>
      {sections.map((section, i) => (
        <text
          key={i}
          x={tx + padding}
          y={ty + padding + 28 + i * lineH}
          fontSize={9}
          fill="rgba(255,255,255,0.7)"
          fontFamily="Satoshi, Arial, sans-serif"
        >
          {section.length > 30 ? section.slice(0, 28) + "..." : section}
        </text>
      ))}
      {file.sections.length > 8 && (
        <text
          x={tx + padding}
          y={ty + padding + 28 + sections.length * lineH}
          fontSize={9}
          fill="rgba(255,255,255,0.4)"
          fontFamily="Satoshi, Arial, sans-serif"
        >
          +{file.sections.length - 8} more...
        </text>
      )}
    </g>
  );
}

/* ─── Main component ─── */

export function BrainMap({ employeeName, avatar, files, activeFiles = [] }: BrainMapProps) {
  const [hoveredFile, setHoveredFile] = useState<SkillFileInfo | null>(null);

  const skillFiles = files.filter((f) => !f.isShared);
  const sharedFiles = files.filter((f) => f.isShared);

  // Calculate positions for skill files (upper arc, spread from -60 to +60 around top)
  const skillPositions = skillFiles.map((f, i) => {
    const total = skillFiles.length;
    const spreadAngle = Math.min(total * 40, 160);
    const startAngle = 270 - spreadAngle / 2;
    const angle = total === 1 ? 270 : startAngle + (i * spreadAngle) / (total - 1);
    const pos = polarToXY(CX, CY, INNER_R, angle);
    return { file: f, ...pos };
  });

  // Calculate positions for shared files (lower arc)
  const sharedPositions = sharedFiles.map((f, i) => {
    const total = sharedFiles.length;
    const spreadAngle = Math.min(total * 50, 120);
    const startAngle = 90 - spreadAngle / 2;
    const angle = total === 1 ? 90 : startAngle + (i * spreadAngle) / (total - 1);
    const pos = polarToXY(CX, CY, OUTER_R, angle);
    return { file: f, ...pos };
  });

  const allPositions = [...skillPositions, ...sharedPositions];

  // Find hovered node position for tooltip
  const hoveredPos = hoveredFile
    ? allPositions.find((p) => p.file.relativePath === hoveredFile.relativePath)
    : null;

  const activeSet = new Set(activeFiles);

  return (
    <div style={{ width: "100%", position: "relative" }}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        style={{ width: "100%", height: "auto" }}
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Background */}
        <rect width={W} height={H} fill={C.grayRow} rx={8} />

        {/* Connection lines */}
        {allPositions.map(({ file, x, y }) => {
          const isActive = activeSet.has(file.relativePath);
          return (
            <line
              key={`line-${file.relativePath}`}
              x1={CX}
              y1={CY}
              x2={x}
              y2={y}
              stroke={isActive ? C.teal : C.grayBorder}
              strokeWidth={isActive ? 1.5 : 1}
              strokeDasharray={file.isShared ? "4 3" : "none"}
              opacity={isActive ? 0.8 : 0.5}
            />
          );
        })}

        {/* Center node — employee */}
        <circle
          cx={CX}
          cy={CY}
          r={32}
          fill={`url(#centerGrad)`}
          stroke={C.purple900}
          strokeWidth={2}
        />
        <defs>
          <linearGradient id="centerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={C.purple500} />
            <stop offset="100%" stopColor={C.purple400} />
          </linearGradient>
          <clipPath id="avatarClip">
            <circle cx={CX} cy={CY} r={30} />
          </clipPath>
        </defs>
        {avatar ? (
          <image
            href={avatar}
            x={CX - 30}
            y={CY - 30}
            width={60}
            height={60}
            clipPath="url(#avatarClip)"
          />
        ) : (
          <text
            x={CX}
            y={CY + 1}
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize={18}
            fontWeight={700}
            fill="white"
            fontFamily="Satoshi, Arial, sans-serif"
          >
            {employeeName.charAt(0)}
          </text>
        )}
        <text
          x={CX}
          y={CY + 44}
          textAnchor="middle"
          fontSize={11}
          fontWeight={600}
          fill={C.dark}
          fontFamily="Satoshi, Arial, sans-serif"
        >
          {employeeName}
        </text>

        {/* File count badge */}
        <rect
          x={CX - 24}
          y={CY + 50}
          width={48}
          height={14}
          rx={4}
          fill={C.purple100}
        />
        <text
          x={CX}
          y={CY + 59}
          textAnchor="middle"
          fontSize={8}
          fontWeight={500}
          fill={C.purple500}
          fontFamily="Satoshi, Arial, sans-serif"
        >
          {files.length} skill files
        </text>

        {/* File nodes */}
        {allPositions.map(({ file, x, y }) => (
          <FileNode
            key={file.relativePath}
            x={x}
            y={y}
            file={file}
            isActive={activeSet.has(file.relativePath)}
            onHover={setHoveredFile}
            isHovered={hoveredFile?.relativePath === file.relativePath}
          />
        ))}

        {/* Tooltip */}
        {hoveredFile && hoveredFile.sections.length > 0 && hoveredPos && (
          <SectionTooltip file={hoveredFile} x={hoveredPos.x} y={hoveredPos.y} />
        )}
      </svg>

      {/* Legend */}
      <div
        style={{
          display: "flex",
          gap: 16,
          justifyContent: "center",
          marginTop: 8,
          flexWrap: "wrap",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: C.purple50,
              border: `1.5px solid ${C.purple500}`,
            }}
          />
          <span style={{ fontSize: 9, color: C.gray }}>Skill file</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: C.grayRow,
              border: `1.5px dashed ${C.grayBorder}`,
            }}
          />
          <span style={{ fontSize: 9, color: C.gray }}>Shared reference</span>
        </div>
        {activeFiles.length > 0 && (
          <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                background: C.tealBg,
                border: `1.5px solid ${C.teal}`,
              }}
            />
            <span style={{ fontSize: 9, color: C.gray }}>Active (last execution)</span>
          </div>
        )}
      </div>
    </div>
  );
}
