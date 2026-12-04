
export type AILanguage = "en" | "fa" | "prs" | "ps";

export type AIAction =
  | "grammar"
  | "improve"
  | "rewrite"
  | "summarize"
  | "expand"
  | "continue"
  | "tone"
  | "translate"
  | "custom";

export type AITone =
  | "professional"
  | "friendly"
  | "academic"
  | "formal"
  | "simple";

export interface AIRequest {
  action: AIAction;
  text: string;
  language: AILanguage;
  targetLanguage?: AILanguage;
  tone?: AITone;
  instruction?: string;
}

export interface AIResponse {
  text: string;
  isMock: boolean;
}

export interface TextSelection {
  from: number;
  to: number;
  text: string;
}

export type AIStatus =
  | "idle"
  | "loading"
  | "success"
  | "error";
