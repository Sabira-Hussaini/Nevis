
import { supabase } from "../../lib/supabase";

import type {
  Document,
  CreateDocumentInput,
  UpdateDocumentInput,
} from "./types";

export async function getDocuments(): Promise<Document[]> {
  const { data, error } = await supabase
    .from("documents")
    .select("*")
    .is("deleted_at", null)
    .order("updated_at", { ascending: false });

  if (error) throw error;

  return data ?? [];
}

export async function createDocument(
  input: CreateDocumentInput = {}
): Promise<Document> {
  const { data, error } = await supabase
    .from("documents")
    .insert({
      title: input.title?.trim() || "Untitled document",
      language: input.language ?? "en",
    })
    .select()
    .single();

  if (error) throw error;

  return data;
}

export async function getDocument(
  id: string
): Promise<Document> {
  const { data, error } = await supabase
    .from("documents")
    .select("*")
    .eq("id", id)
    .single();

  if (error) throw error;

  return data;
}

export async function updateDocument(
  id: string,
  updates: UpdateDocumentInput
): Promise<Document> {
  const { data, error } = await supabase
    .from("documents")
    .update(updates)
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;

  return data;
}

export async function moveToTrash(id: string) {
  return updateDocument(id, {
    deleted_at: new Date().toISOString(),
  });
}

export async function restoreDocument(id: string) {
  return updateDocument(id, {
    deleted_at: null,
  });
}

export async function deleteDocument(
  id: string
): Promise<void> {
  const { error } = await supabase
    .from("documents")
    .delete()
    .eq("id", id)
    .not("deleted_at", "is", null);

  if (error) throw error;
}

export async function getTrashedDocuments(): Promise<Document[]> {
  const { data, error } = await supabase
    .from("documents")
    .select("*")
    .not("deleted_at", "is", null)
    .order("deleted_at", { ascending: false });

  if (error) throw error;

  return data ?? [];
}
