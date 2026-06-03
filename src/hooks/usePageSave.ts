"use client";

import { useState, useCallback } from "react";

export type SaveStatus = "idle" | "saving" | "saved" | "error";

export function usePageSave(projectId: string, pageKey: string) {
  const [status, setStatus] = useState<SaveStatus>("saved");

  const markDirty = useCallback(() => setStatus("idle"), []);

  const save = useCallback(
    async (fields: Record<string, string>) => {
      setStatus("saving");
      try {
        const res = await fetch(`/api/projects/${projectId}/data`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ pageKey, fields }),
        });
        if (!res.ok) throw new Error("Failed");
        setStatus("saved");
      } catch {
        setStatus("error");
      }
    },
    [projectId, pageKey]
  );

  return { status, save, markDirty };
}
