import type { Question } from "@/data/types";

export const QUICK_TEST_SIZE = 10;

function shuffleWithSeed<T>(items: T[], seed: string): T[] {
  const arr = [...items];
  let state = 0;
  for (let i = 0; i < seed.length; i++) {
    state = (state + seed.charCodeAt(i) * (i + 1)) >>> 0;
  }
  const next = () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 0x100000000;
  };
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/** Bölümden rastgele N soru seç — her seed farklı set verir. */
export function pickQuickTestQuestions(
  questions: Question[],
  count = QUICK_TEST_SIZE,
  seed: string,
): Question[] {
  if (questions.length <= count) return [...questions];
  return shuffleWithSeed(questions, seed).slice(0, count);
}
