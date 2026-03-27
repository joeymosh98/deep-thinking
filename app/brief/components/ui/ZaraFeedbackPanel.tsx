"use client";

import React from "react";
import { C } from "../../lib/colors";
import type { SocialStatic } from "../../lib/types";
import type { ZaraFeedbackReturn } from "../../lib/useZaraFeedback";

/**
 * Feedback-only panel for Zara (social media expert).
 *
 * Replaces ConceptAgentPanel in the statics section.
 * No Refresh or Improve buttons — just a direct feedback input
 * that speaks to Zara with her full identity loaded.
 */
export function ZaraFeedbackPanel({
  itemId,
  item,
  zara,
  placeholder = "e.g. Make it feel more native to Instagram, less like an ad...",
}: {
  itemId: string;
  item: SocialStatic;
  zara: ZaraFeedbackReturn;
  placeholder?: string;
}) {
  const isOpen = zara.open === itemId;
  const isLoading = zara.loading === itemId;
  const hasOverrides = !!zara.overrides[itemId];

  return (
    <div style={{ marginTop: 12, paddingTop: 10, borderTop: `0.5px solid ${C.grayBorder}` }}>
      {/* Header */}
      <div
        style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8, cursor: "pointer" }}
        onClick={(e) => { e.stopPropagation(); zara.setOpen(isOpen ? null : itemId); zara.setFeedback(""); }}
      >
        <img
          src="/employees/zara.png"
          alt="Zara"
          style={{ width: 20, height: 20, borderRadius: "50%", objectFit: "cover" }}
        />
        <div style={{ fontSize: 10, fontWeight: 500, color: C.purple500, letterSpacing: "0.04em" }}>
          Give feedback to Zara
        </div>
        {hasOverrides && (
          <span style={{ fontSize: 9, color: C.teal, fontWeight: 500, padding: "1px 6px", borderRadius: 3, background: C.tealBg }}>
            Modified
          </span>
        )}
      </div>

      {/* Feedback input */}
      {isOpen && (
        <div onClick={(e) => e.stopPropagation()}>
          <div style={{ display: "flex", gap: 6 }}>
            <input
              type="text"
              value={zara.feedback}
              onChange={(e) => zara.setFeedback(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter" && zara.feedback.trim()) zara.send(item, zara.feedback); }}
              placeholder={placeholder}
              disabled={isLoading}
              style={{
                flex: 1, fontSize: 11, padding: "6px 10px", borderRadius: 6,
                border: `1px solid ${C.grayBorder}`, outline: "none", fontFamily: "inherit",
                color: C.dark, background: C.white,
              }}
            />
            <button
              onClick={() => { if (zara.feedback.trim()) zara.send(item, zara.feedback); }}
              disabled={!zara.feedback.trim() || isLoading}
              style={{
                fontSize: 10, fontWeight: 500, padding: "6px 12px", borderRadius: 6,
                background: isLoading ? C.grayRow : zara.feedback.trim() ? C.purple500 : C.grayRow,
                color: isLoading ? C.grayLight : zara.feedback.trim() ? "white" : C.grayLight,
                border: "none", cursor: zara.feedback.trim() && !isLoading ? "pointer" : "default", fontFamily: "inherit",
              }}
            >
              {isLoading ? "Zara is thinking\u2026" : "Send"}
            </button>
          </div>

          {/* Error */}
          {zara.error && (
            <div style={{ fontSize: 10, color: C.coral, marginTop: 6, lineHeight: 1.4 }}>
              {zara.error}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
