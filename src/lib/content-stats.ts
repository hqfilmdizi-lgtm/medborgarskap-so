import { CHAPTERS, MOCK_EXAMS, FREE_TRIAL_SIZE } from "@/data/chapters";

export { FREE_TRIAL_SIZE };

export const TOTAL_QUESTIONS = CHAPTERS.reduce((n, c) => n + c.questions.length, 0);
export const TOTAL_CHAPTERS = CHAPTERS.length;
export const AVAILABLE_MOCK_EXAMS = MOCK_EXAMS.filter((m) => m.available).length;

/** Ücretsiz erişilebilir bölümler (kayıt olmadan da) */
export const FREE_CHAPTER_SLUGS = ["demokrati", "historia"] as const;

export function isFreeChapter(slug: string): boolean {
  return (FREE_CHAPTER_SLUGS as readonly string[]).includes(slug);
}
