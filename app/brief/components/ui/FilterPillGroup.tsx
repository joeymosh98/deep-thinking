"use client";

import React from "react";
import { C } from "../../lib/colors";
import { Pill } from "./Pill";

interface FilterPillGroupProps {
  label: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
  displayText?: (option: string) => string;
}

export function FilterPillGroup({ label, options, value, onChange, displayText }: FilterPillGroupProps) {
  return (
    <div style={{ display: "flex", gap: 3, alignItems: "center", flexWrap: "wrap" }}>
      <span style={{ fontSize: 10, fontWeight: 500, color: C.purple500, marginRight: 2 }}>{label}</span>
      {options.map(opt => (
        <Pill key={opt} small active={value === opt} onClick={() => onChange(opt)}>
          {displayText ? displayText(opt) : opt}
        </Pill>
      ))}
    </div>
  );
}
