
export type DocumentLanguage = "en" | "fa" | "prs" | "ps";

export interface DocumentContent {
  type: string;
  content?: DocumentContent[];
  text?: string;
  attrs?: Record<string, unknown>;
  marks?: {
    type: string;
    attrs?: Record<string, unknown>;
  }[];
}

export interface Document {
  id: string;
  user_id: string;
  title: string;
  content: DocumentContent;
  language: DocumentLanguage;
  is_favorite: boolean;
  deleted_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface CreateDocumentInput {
  title?: string;
  language?: DocumentLanguage;
}

export interface UpdateDocumentInput {
  title?: string;
  content?: DocumentContent;
  language?: DocumentLanguage;
  is_favorite?: boolean;
  deleted_at?: string | null;
}
