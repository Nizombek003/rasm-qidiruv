export type AnalysisStatus = "idle" | "uploading" | "analyzing" | "done" | "error";

export interface AnalysisResult {
  id: string;
  title: string;
  query: string;
  keywords: string[];
  category: string;
  color?: string;
  confidence: number;
  source: "mock-ai" | "filename" | "vision-api";
  createdAt: string;
  fileName: string;
  fileSize: number;
  note?: string;
}

export interface SearchHistoryItem extends AnalysisResult {
  imageUrl: string;
}
