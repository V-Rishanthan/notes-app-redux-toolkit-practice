export interface Note {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  createdAt: string;
}

export type FilterType = "ALL" | "COMPLETED" | "NOT_COMPLETED";
