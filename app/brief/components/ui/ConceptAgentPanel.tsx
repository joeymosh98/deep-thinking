"use client";

import React from "react";
import { C } from "../../lib/colors";

/**
 * Reusable Concept Agent panel — replaces the 4 identical copies
 * that were in the social, ads, reddit, and blog sections.
 */
export function ConceptAgentPanel<ID extends string | number>({
  itemId,
  agent,
  item,
  placeholder = "e.g. Make it more provocative, focus on the time-saving angle...",
}: {
  itemId: ID;
  agent: {
    open: ID | null;
    setOpen: (id: ID | null) => void;
    loading: ID | null;
    feedback: string;
    setFeedback: (v: string) => void;
    overrides: Record<string | number, Record<string, string | string[]>>;
    run: (item: Record<string, unknown>, mode: string, feedback?: string) => void;
  };
  item: Record<string, unknown>;
  placeholder?: string;
}) {
  return (
    <div style={{ marginTop: 12, paddingTop: 10, borderTop: `0.5px solid ${C.grayBorder}` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: agent.open === itemId ? 10 : 0 }}>
        <div style={{ fontSize: 10, fontWeight: 500, color: C.purple500, letterSpacing: "0.04em" }}>Concept Agent</div>
        {agent.overrides[itemId] && <span style={{ fontSize: 9, color: C.teal, fontWeight: 500, padding: "1px 6px", borderRadius: 3, background: C.tealBg }}>Modified</span>}
        <div style={{ marginLeft: "auto", display: "flex", gap: 4 }}>
          <button
            onClick={(e) => { e.stopPropagation(); agent.run(item, "refresh"); }}
            disabled={agent.loading === itemId}
            style={{
              fontSize: 9, fontWeight: 500, padding: "3px 8px", borderRadius: 4,
              background: agent.loading === itemId ? C.grayRow : C.purple100, color: agent.loading === itemId ? C.grayLight : C.purple500,
              border: "none", cursor: agent.loading === itemId ? "wait" : "pointer", fontFamily: "inherit",
            }}
          >
            {agent.loading === itemId ? "Thinking\u2026" : "\u21BB Refresh"}
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); agent.run(item, "improve"); }}
            disabled={agent.loading === itemId}
            style={{
              fontSize: 9, fontWeight: 500, padding: "3px 8px", borderRadius: 4,
              background: agent.loading === itemId ? C.grayRow : C.tealBg, color: agent.loading === itemId ? C.grayLight : C.teal,
              border: "none", cursor: agent.loading === itemId ? "wait" : "pointer", fontFamily: "inherit",
            }}
          >
            ✦ Improve
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); agent.setOpen(agent.open === itemId ? null : itemId); agent.setFeedback(""); }}
            disabled={agent.loading === itemId}
            style={{
              fontSize: 9, fontWeight: 500, padding: "3px 8px", borderRadius: 4,
              background: agent.open === itemId ? C.amberBg : C.grayRow,
              color: agent.open === itemId ? C.amber : C.gray,
              border: "none", cursor: "pointer", fontFamily: "inherit",
            }}
          >
            ✎ Feedback
          </button>
        </div>
      </div>
      {agent.open === itemId && (
        <div style={{ display: "flex", gap: 6 }} onClick={(e) => e.stopPropagation()}>
          <input
            type="text"
            value={agent.feedback}
            onChange={(e) => agent.setFeedback(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter" && agent.feedback.trim()) agent.run(item, "feedback", agent.feedback); }}
            placeholder={placeholder}
            style={{
              flex: 1, fontSize: 11, padding: "6px 10px", borderRadius: 6,
              border: `1px solid ${C.grayBorder}`, outline: "none", fontFamily: "inherit",
              color: C.dark, background: C.white,
            }}
          />
          <button
            onClick={() => { if (agent.feedback.trim()) agent.run(item, "feedback", agent.feedback); }}
            disabled={!agent.feedback.trim() || agent.loading === itemId}
            style={{
              fontSize: 10, fontWeight: 500, padding: "6px 12px", borderRadius: 6,
              background: agent.feedback.trim() ? C.purple500 : C.grayRow,
              color: agent.feedback.trim() ? "white" : C.grayLight,
              border: "none", cursor: agent.feedback.trim() ? "pointer" : "default", fontFamily: "inherit",
            }}
          >
            {agent.loading === itemId ? "Thinking\u2026" : "Send"}
          </button>
        </div>
      )}
    </div>
  );
}
