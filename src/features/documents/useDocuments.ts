
import { useCallback, useEffect, useRef, useState } from "react";

import {
  getDocuments,
  getTrashedDocuments,
  createDocument,
  updateDocument,
  moveToTrash,
  restoreDocument,
  deleteDocument,
} from "./documentService";

import type {
  Document,
  CreateDocumentInput,
} from "./types";

export function useDocuments() {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [trashedDocuments, setTrashedDocuments] = useState<Document[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const locked = useRef(false);

  useEffect(() => {
    let cancelled = false;

    async function initialize() {
      try {
        const [active, trashed] = await Promise.all([
          getDocuments(),
          getTrashedDocuments(),
        ]);

        if (!cancelled) {
          setDocuments(active);
          setTrashedDocuments(trashed);
          setError(null);
        }
      } catch {
        if (!cancelled) {
          setError("Unable to load your documents.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void initialize();

    return () => {
      cancelled = true;
    };
  }, []);

  const reload = useCallback(async () => {
    const [active, trashed] = await Promise.all([
      getDocuments(),
      getTrashedDocuments(),
    ]);

    setDocuments(active);
    setTrashedDocuments(trashed);
  }, []);

  const refresh = useCallback(async () => {
    if (locked.current) return;

    locked.current = true;
    setLoading(true);
    setError(null);

    try {
      await reload();
    } catch {
      setError("Unable to load your documents.");
    } finally {
      setLoading(false);
      locked.current = false;
    }
  }, [reload]);

  async function addDocument(
    input: CreateDocumentInput = {}
  ): Promise<Document | null> {
    if (locked.current || loading) return null;

    locked.current = true;
    setCreating(true);
    setError(null);

    try {
      const document = await createDocument(input);

      setDocuments((previous) => [
        document,
        ...previous,
      ]);

      return document;
    } catch {
      setError("Unable to create a document.");
      return null;
    } finally {
      setCreating(false);
      locked.current = false;
    }
  }

  async function performAction(
    action: () => Promise<unknown>,
    errorMessage: string
  ): Promise<boolean> {
    if (locked.current || loading) return false;

    locked.current = true;
    setBusy(true);
    setError(null);

    try {
      await action();
      await reload();
      return true;
    } catch {
      setError(errorMessage);
      return false;
    } finally {
      setBusy(false);
      locked.current = false;
    }
  }

  function renameDocument(id: string, title: string) {
    return performAction(
      () =>
        updateDocument(id, {
          title: title.trim() || "Untitled document",
        }),
      "Unable to rename this document."
    );
  }

  function toggleFavorite(document: Document) {
    return performAction(
      () =>
        updateDocument(document.id, {
          is_favorite: !document.is_favorite,
        }),
      "Unable to update favorites."
    );
  }

  function trashDocument(id: string) {
    return performAction(
      () => moveToTrash(id),
      "Unable to move this document to trash."
    );
  }

  function recoverDocument(id: string) {
    return performAction(
      () => restoreDocument(id),
      "Unable to restore this document."
    );
  }

  function permanentlyDeleteDocument(id: string) {
    return performAction(
      () => deleteDocument(id),
      "Unable to delete this document."
    );
  }

  return {
    documents,
    trashedDocuments,
    loading,
    creating,
    busy,
    error,
    addDocument,
    refresh,
    renameDocument,
    toggleFavorite,
    trashDocument,
    recoverDocument,
    permanentlyDeleteDocument,
  };
}
