export interface ReviewIssue {
  type: 'error' | 'warning' | 'info';
  message: string;
  line?: number;
  suggestion?: string;
}

export interface CodeReviewResult {
  score: number;
  readability: number;
  structure: number;
  maintainability: number;
  issues: ReviewIssue[];
  summary: string;
}
