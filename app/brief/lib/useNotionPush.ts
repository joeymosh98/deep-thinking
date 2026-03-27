"use client";

import { useState, useEffect, useCallback } from "react";
import { PushState } from "./types";

/**
 * Universal hook for Notion push state.
 *
 * Handles:
 * - Push state per item (pushing / done / error)
 * - localStorage persistence (only "done" states survive refresh)
 * - Push function that calls the API route
 * - Filter state (All / Pushed / Not pushed)
 * - Helper to check if an item is pushed
 *
 * Usage:
 *   const notion = useNotionPush({ storageKey: "pushedToNotion", apiRoute: "/api/notion", getPayload: (item) => ({ video: item }) });
 *   // then: notion.push(item), notion.status(id), notion.filter, notion.setFilter, notion.isPushed(id)
 */
export function useNotionPush<T>({
  storageKey,
  apiRoute,
  getId,
  getPayload,
  onPushSuccess,
}: {
  /** localStorage key for persisting push state */
  storageKey: string;
  /** API route to POST to */
  apiRoute: string;
  /** Extract the unique ID from an item (used as state key) */
  getId: (item: T) => string | number;
  /** Build the request body from an item */
  getPayload: (item: T) => Record<string, unknown>;
  /** Called after a successful push with the item ID */
  onPushSuccess?: (id: string | number) => void;
}) {
  // Push state per item — initialize empty to avoid SSR hydration mismatch
  const [pushed, setPushed] = useState<Record<string, PushState>>({});

  // Hydrate from localStorage after mount (client-only)
  useEffect(() => {
    try {
      const stored = localStorage.getItem(storageKey);
      if (stored) setPushed(JSON.parse(stored));
    } catch {
      // ignore corrupt localStorage
    }
  }, [storageKey]);

  // Persist only "done" states to localStorage
  useEffect(() => {
    const toStore: Record<string, string> = {};
    for (const [k, v] of Object.entries(pushed)) {
      if (v === "done") toStore[k] = v;
    }
    localStorage.setItem(storageKey, JSON.stringify(toStore));
  }, [pushed, storageKey]);

  // Filter state
  const [filter, setFilter] = useState<"All" | "Pushed" | "Not pushed">("All");

  // Push an item to Notion
  const push = useCallback(
    async (item: T) => {
      const id = String(getId(item));
      // Guard against double-click / concurrent calls
      if (pushed[id] === "pushing" || pushed[id] === "done") return;
      setPushed((prev) => ({ ...prev, [id]: "pushing" }));
      try {
        const res = await fetch(apiRoute, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(getPayload(item)),
        });
        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          throw new Error((data as { error?: string }).error || `Push failed (${res.status})`);
        }
        setPushed((prev) => ({ ...prev, [id]: "done" }));
        onPushSuccess?.(id);
      } catch {
        setPushed((prev) => ({ ...prev, [id]: "error" }));
      }
    },
    [apiRoute, getId, getPayload, onPushSuccess, pushed],
  );

  // Status of a specific item
  const status = useCallback(
    (id: string | number): PushState | undefined => pushed[String(id)],
    [pushed],
  );

  // Whether an item has been pushed
  const isPushed = useCallback(
    (id: string | number): boolean => pushed[String(id)] === "done",
    [pushed],
  );

  // Filter helper — pass your full list and get back the filtered list
  const applyFilter = useCallback(
    <I extends T>(items: I[], getItemId: (item: I) => string | number): I[] => {
      if (filter === "All") return items;
      return items.filter((item) => {
        const done = pushed[String(getItemId(item))] === "done";
        return filter === "Pushed" ? done : !done;
      });
    },
    [filter, pushed],
  );

  return { pushed, push, status, isPushed, filter, setFilter, applyFilter };
}

export type NotionPushReturn<T> = ReturnType<typeof useNotionPush<T>>;
