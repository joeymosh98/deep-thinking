"use client";

import { useState, useCallback, useRef, useEffect } from "react";

/**
 * Universal hook for AI concept improvement agent.
 *
 * Handles:
 * - Agent panel open/close state
 * - Loading + error state
 * - Feedback text input
 * - Overrides (the AI-generated replacements)
 * - API call to the agent route
 *
 * Usage:
 *   const agent = useConceptAgent({ apiRoute: "/api/concept-agent", payloadKey: "video", responseKey: "video" });
 *   // then: agent.run(item, mode, feedback?), agent.open, agent.setOpen, agent.overrides[id], agent.error
 */
export function useConceptAgent<T extends Record<string, unknown>, ID extends string | number = number>({
  apiRoute,
  getId,
  getFields,
  payloadKey = "video",
  responseKey,
  extraPayload,
}: {
  /** API route to POST to */
  apiRoute: string;
  /** Extract the unique ID from an item */
  getId: (item: T) => ID;
  /** Extract the fields that get overridden (so we can merge them back) */
  getFields: (result: Record<string, unknown>) => Record<string, string | string[]>;
  /** Key used to wrap the item in the request body (default: "video") */
  payloadKey?: string;
  /** Key used to read the result from the response (default: same as payloadKey) */
  responseKey?: string;
  /** Extra fields to include in every request body (e.g. { contentType: "ad" }) */
  extraPayload?: Record<string, string>;
}) {
  const effectiveResponseKey = responseKey ?? payloadKey;
  const [open, setOpen] = useState<ID | null>(null);
  const [loading, setLoading] = useState<ID | null>(null);
  const [feedback, setFeedback] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [overrides, setOverrides] = useState<Record<string | number, Record<string, string | string[]>>>({});

  // Keep a ref to overrides so `run` doesn't need it in its dependency array
  const overridesRef = useRef(overrides);
  useEffect(() => {
    overridesRef.current = overrides;
  });

  const run = useCallback(
    async (item: T, mode: string, feedbackText?: string) => {
      const id = getId(item);
      const currentOverrides = overridesRef.current;
      const merged = currentOverrides[id] ? { ...item, ...currentOverrides[id] } : item;
      setLoading(id);
      setError(null);
      try {
        const res = await fetch(apiRoute, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ [payloadKey]: merged, mode, feedback: feedbackText, ...extraPayload }),
        });
        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          throw new Error((data as { error?: string }).error || `Agent failed (${res.status})`);
        }
        const data = await res.json();
        const resultData = effectiveResponseKey === "result" ? data.result : data[effectiveResponseKey];
        setOverrides((prev) => ({
          ...prev,
          [id]: getFields(resultData),
        }));
        setOpen(null);
        setFeedback("");
      } catch (err) {
        const msg = err instanceof Error ? err.message : "Agent failed";
        console.error(err);
        setError(msg);
      } finally {
        setLoading(null);
      }
    },
    [apiRoute, getId, getFields, payloadKey, effectiveResponseKey, extraPayload],
  );

  /** Apply overrides to an item (returns merged item) */
  const apply = useCallback(
    (item: T): T => {
      const o = overrides[getId(item)];
      return o ? { ...item, ...o } : item;
    },
    [overrides, getId],
  );

  return { open, setOpen, loading, feedback, setFeedback, overrides, run, apply, error };
}

export type ConceptAgentReturn<T extends Record<string, unknown>, ID extends string | number = number> = ReturnType<typeof useConceptAgent<T, ID>>;

/** Simplified shape for passing concept agents as props — avoids complex generic variance issues */
export interface ConceptAgentProp<ID extends string | number = number> {
  open: ID | null;
  setOpen: (id: ID | null) => void;
  loading: ID | null;
  feedback: string;
  setFeedback: (v: string) => void;
  overrides: Record<string | number, Record<string, string | string[]>>;
  run: (item: Record<string, unknown>, mode: string, feedbackText?: string) => Promise<void>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  apply: (item: any) => any;
  error: string | null;
}
