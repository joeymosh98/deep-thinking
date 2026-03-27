"use client";

import { useState, useCallback } from "react";

export type ExecutionEvent = {
  employee: string;
  model: string;
  filesLoaded: { path: string; name: string; sizeBytes: number }[];
  totalPromptChars: number;
  timestamp: number;
};

export function useExecutionFeedback() {
  const [events, setEvents] = useState<ExecutionEvent[]>([]);

  const recordExecution = useCallback(
    (meta: { employee: string; model: string; filesLoaded: { path: string; name: string; sizeBytes: number }[]; totalPromptChars: number }) => {
      setEvents((prev) => [...prev, { ...meta, timestamp: Date.now() }]);
    },
    []
  );

  const lastEventFor = useCallback(
    (employee: string) => {
      return events.filter((e) => e.employee === employee).at(-1) ?? null;
    },
    [events]
  );

  return { events, recordExecution, lastEventFor };
}
