"use client";

import React from "react";
import { C } from "../../lib/colors";

export function Pill({ children, active, onClick, small }: { children: React.ReactNode; active: boolean; onClick: () => void; small?: boolean }) {
  return (
    <button onClick={onClick} style={{ fontSize: small ? 11 : 12, fontWeight: 500, padding: small ? "4px 10px" : "6px 14px", borderRadius: 6, border: "0.5px solid", borderColor: active ? C.purple500 : "#E0DEEE", background: active ? C.purple100 : "transparent", color: active ? C.purple500 : "#5A5A70", cursor: "pointer", transition: "all 0.15s" }}>
      {children}
    </button>
  );
}
