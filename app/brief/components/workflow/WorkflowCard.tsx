"use client";

import { C } from "../../lib/colors";
import type { WorkflowDef } from "../../lib/workflows";

/** Deterministic color assignment for employee badges (no mutable global state) */
const COLOR_PALETTE = [
  { bg: C.tealBg, color: C.teal },
  { bg: C.purple100, color: C.purple500 },
  { bg: C.blueBg, color: C.blue },
  { bg: C.amberBg, color: C.amber },
  { bg: C.pinkBg, color: C.pink },
];

function getEmployeeColor(name: string): { bg: string; color: string } {
  const hash = name.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0);
  return COLOR_PALETTE[hash % COLOR_PALETTE.length];
}

type WorkflowCardProps = {
  workflow: WorkflowDef;
  onClick: () => void;
  /** Extra info to show on the right side (e.g. article count) */
  badge?: string;
};

export function WorkflowCard({ workflow, onClick, badge }: WorkflowCardProps) {
  const categoryBg = workflow.category === "autonomous" ? C.tealBg : C.blueBg;

  return (
    <div
      onClick={onClick}
      style={{
        background: C.white,
        borderRadius: 10,
        border: `0.5px solid ${C.grayBorder}`,
        padding: "16px 20px",
        cursor: "pointer",
        transition: "all 0.15s",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{
          width: 36, height: 36, borderRadius: 8,
          background: categoryBg,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 18,
        }}>
          {workflow.icon}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: C.dark }}>{workflow.name}</div>
          <div style={{ fontSize: 11, color: C.gray, marginTop: 2 }}>{workflow.description}</div>
        </div>
        <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
          {workflow.employeeNames.map(name => {
            const ec = getEmployeeColor(name);
            return (
              <span key={name} style={{
                fontSize: 9, fontWeight: 500,
                padding: "2px 6px", borderRadius: 3,
                background: ec.bg, color: ec.color,
              }}>
                {name}
              </span>
            );
          })}
        </div>
        {badge && (
          <div style={{
            fontSize: 11, fontWeight: 500,
            color: C.purple500, background: C.purple100,
            padding: "3px 10px", borderRadius: 5,
          }}>
            {badge}
          </div>
        )}
        <div style={{ fontSize: 16, color: C.grayLight }}>→</div>
      </div>
    </div>
  );
}
