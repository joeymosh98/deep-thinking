"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import type { SocialStatic, CarouselPage } from "./types";

/**
 * Focused feedback hook for Zara (social media expert).
 *
 * Unlike the generic useConceptAgent, this:
 * - Only supports feedback (no refresh/improve modes)
 * - Uses Partial<SocialStatic> overrides to support nested carousel pages
 * - Routes through /api/zara-feedback which calls Zara's full identity
 */
export function useZaraFeedback() {
  const [open, setOpen] = useState<string | null>(null);
  const [loading, setLoading] = useState<string | null>(null);
  const [feedback, setFeedback] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [overrides, setOverrides] = useState<Record<string, Partial<SocialStatic>>>({});

  const overridesRef = useRef(overrides);
  useEffect(() => {
    overridesRef.current = overrides;
  });

  // Clear stale error when switching between items
  useEffect(() => {
    setError(null);
  }, [open]);

  const send = useCallback(async (item: SocialStatic, feedbackText: string) => {
    const id = item.id;
    const current = overridesRef.current[id];
    const merged = current ? { ...item, ...current } : item;

    setLoading(id);
    setError(null);
    try {
      const res = await fetch("/api/zara-feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ static: merged, feedback: feedbackText }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error((data as { error?: string }).error || `Zara failed (${res.status})`);
      }
      const data = await res.json();
      const result = data.result as Record<string, unknown>;

      // Only apply non-empty string fields — prevents null/undefined from blanking out cards
      const fields: Partial<SocialStatic> = {};
      if (typeof result.title === "string" && result.title.trim()) fields.title = result.title as string;
      if (typeof result.copy === "string" && result.copy.trim()) fields.copy = result.copy as string;
      if (typeof result.visualDirection === "string" && result.visualDirection.trim()) fields.visualDirection = result.visualDirection as string;
      if (typeof result.cta === "string") fields.cta = result.cta as string; // CTA can be empty
      if (typeof result.caption === "string" && result.caption.trim()) fields.caption = result.caption as string;

      if (Array.isArray(result.pages) && result.pages.length > 0) {
        fields.pages = result.pages as CarouselPage[];
      }

      setOverrides((prev) => ({ ...prev, [id]: fields }));
      setOpen(null);
      setFeedback("");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Zara failed";
      console.error(err);
      setError(msg);
    } finally {
      setLoading(null);
    }
  }, []);

  const apply = useCallback(
    (item: SocialStatic): SocialStatic => {
      const o = overrides[item.id];
      return o ? { ...item, ...o } : item;
    },
    [overrides],
  );

  return { open, setOpen, loading, feedback, setFeedback, error, overrides, send, apply };
}

export type ZaraFeedbackReturn = ReturnType<typeof useZaraFeedback>;
