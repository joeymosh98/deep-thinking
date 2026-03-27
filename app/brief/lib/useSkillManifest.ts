"use client";

import { useState, useEffect } from "react";
import type { SkillFileInfo } from "./types";

export type SkillManifest = {
  key: string;
  displayName: string;
  role: string;
  model: string;
  files: SkillFileInfo[];
};

export function useSkillManifest() {
  const [manifests, setManifests] = useState<Record<string, SkillManifest> | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/skills")
      .then((r) => r.json())
      .then((data) => {
        const map: Record<string, SkillManifest> = {};
        for (const emp of data.employees || []) {
          map[emp.key] = emp;
        }
        setManifests(map);
      })
      .catch((err) => console.error("Failed to load skill manifests:", err))
      .finally(() => setLoading(false));
  }, []);

  return { manifests, loading };
}
