export interface Question {
  id: string;
  chapterSlug: string;
  textSv: string;
  optionsSv: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanationTr: string;
  keywordSv?: string;
}

export interface KeyTerm {
  sv: string;
  tr: string;
  example: string;
}

export interface Chapter {
  id: number;
  slug: string;
  titleSv: string;
  titleTr: string;
  icon: string;
  readMinutes: number;
  summaryTr: string;
  keyTerms: KeyTerm[];
  questions: Question[];
}
