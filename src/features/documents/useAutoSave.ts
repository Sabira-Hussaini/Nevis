
import { useCallback, useEffect, useRef, useState } from "react";
import { updateDocument } from "./documentService";
import type { UpdateDocumentInput } from "./types";

export type SaveStatus =
  | "saved"
  | "unsaved"
  | "saving"
  | "error";

export function useAutoSave(documentId: string) {
  const [status, setStatus] = useState<SaveStatus>("saved");

  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pending = useRef<UpdateDocumentInput>({});
  const inFlight = useRef<Promise<void> | null>(null);

  const saveNow = useCallback(async () => {
    if (timer.current) {
      clearTimeout(timer.current);
      timer.current = null;
    }

    if (inFlight.current) {
      await inFlight.current;
    }

    if (!Object.keys(pending.current).length) return;

    const updates = pending.current;
    pending.current = {};

    setStatus("saving");

    const request = (async () => {
      try {
        await updateDocument(documentId, updates);

        setStatus(
          Object.keys(pending.current).length
            ? "unsaved"
            : "saved"
        );
      } catch {
        pending.current = {
          ...updates,
          ...pending.current,
        };

        setStatus("error");
      }
    })();

    inFlight.current = request;

    await request;
    inFlight.current = null;
  }, [documentId]);

  const scheduleSave = useCallback(
    (updates: UpdateDocumentInput) => {
      pending.current = {
        ...pending.current,
        ...updates,
      };

      setStatus("unsaved");

      if (timer.current) {
        clearTimeout(timer.current);
      }

      timer.current = setTimeout(() => {
        void saveNow();
      }, 1000);
    },
    [saveNow]
  );

  useEffect(() => {
    return () => {
      if (timer.current) {
        clearTimeout(timer.current);
      }
    };
  }, []);

  return {
    status,
    scheduleSave,
    saveNow,
  };
}
