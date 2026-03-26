"use client";

import { useState, useCallback } from "react";

/**
 * Universal hook for AI concept improvement agent.
 *
 * Handles:
 * - Agent panel open/close state
 * - Loading state
 * - Feedback text input
 * - Overrides (the AI-generated replacements)
 * - API call to the agent route
 *
 * Usage:
 *   const agent = useConceptAgent({ apiRoute: "/api/concept-agent", payloadKey: "video", responseKey: "video" });
 *   // then: agent.run(item, mode, feedback?), agent.open, agent.setOpen, agent.overrides[id]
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
  const [overrides, setOverrides] = useState<Record<string | number, Record<string, string | string[]>>>({});

  const run = useCallback(
    async (item: T, mode: string, feedbackText?: string) => {
      const id = getId(item);
      const merged = overrides[id] ? { ...item, ...overrides[id] } : item;
      setLoading(id);
      try {
        const res = await fetch(apiRoute, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ [payloadKey]: merged, mode, feedback: feedbackText, ...extraPayload }),
        });
        if (!res.ok) {
          const data = await res.json();
          throw new Error(data.error || "Agent failed");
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
        console.error(err);
      } finally {
        setLoading(null);
      }
    },
    [apiRoute, getId, getFields, overrides, payloadKey, effectiveResponseKey, extraPayload],
  );

  /** Apply overrides to an item (returns merged item) */
  const apply = useCallback(
    (item: T): T => {
      const o = overrides[getId(item)];
      return o ? { ...item, ...o } : item;
    },
    [overrides, getId],
  );

  return { open, setOpen, loading, feedback, setFeedback, overrides, run, apply };
}
