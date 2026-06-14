export interface StudyData {
  readChapters: string[];
  chapterProgress: Record<string, { answered: number; correct: number }>;
  questionResults: Record<string, boolean>;
  wrongAnswerIds: string[];
}

const GUEST_KEY = "mtr_study_guest";

export const emptyStudy = (): StudyData => ({
  readChapters: [],
  chapterProgress: {},
  questionResults: {},
  wrongAnswerIds: [],
});

function studyKey(userId: string) {
  return `mtr_study_${userId}`;
}

function reconcile(data: StudyData): StudyData {
  const wrongAnswerIds = Object.entries(data.questionResults)
    .filter(([, ok]) => !ok)
    .map(([id]) => id);
  return { ...data, wrongAnswerIds };
}

export function loadStudy(userId: string): StudyData {
  if (typeof window === "undefined") return emptyStudy();
  try {
    return reconcile({ ...emptyStudy(), ...JSON.parse(localStorage.getItem(studyKey(userId)) || "{}") });
  } catch {
    return emptyStudy();
  }
}

export function loadGuestStudy(): StudyData {
  if (typeof window === "undefined") return emptyStudy();
  try {
    return reconcile({ ...emptyStudy(), ...JSON.parse(localStorage.getItem(GUEST_KEY) || "{}") });
  } catch {
    return emptyStudy();
  }
}

export function saveStudy(userId: string, data: StudyData) {
  localStorage.setItem(studyKey(userId), JSON.stringify(data));
}

export function saveGuestStudy(data: StudyData) {
  localStorage.setItem(GUEST_KEY, JSON.stringify(data));
}

export function clearGuestStudy() {
  localStorage.removeItem(GUEST_KEY);
}

export function mergeStudy(base: StudyData, incoming: StudyData): StudyData {
  const questionResults = { ...base.questionResults, ...incoming.questionResults };
  const readChapters = [...new Set([...base.readChapters, ...incoming.readChapters])];
  const wrongAnswerIds = Object.entries(questionResults)
    .filter(([, ok]) => !ok)
    .map(([id]) => id);
  const chapterProgress = { ...base.chapterProgress };

  for (const slug of new Set([
    ...Object.keys(chapterProgress),
    ...readChapters,
    ...Object.keys(questionResults).map((id) => id.split("-")[0]),
  ])) {
    const ids = Object.keys(questionResults).filter((id) => id.startsWith(`${slug}-`));
    if (ids.length === 0) continue;
    chapterProgress[slug] = {
      answered: ids.length,
      correct: ids.filter((id) => questionResults[id]).length,
    };
  }

  return { readChapters, chapterProgress, questionResults, wrongAnswerIds };
}

export function applyAnswer(data: StudyData, chapterSlug: string, questionId: string, correct: boolean): StudyData {
  const questionResults = { ...data.questionResults, [questionId]: correct };
  const wrongAnswerIds = Object.entries(questionResults)
    .filter(([, ok]) => !ok)
    .map(([id]) => id);
  const chapterQuestionIds = Object.keys(questionResults).filter((id) => id.startsWith(`${chapterSlug}-`));
  const chapterProgress = {
    ...data.chapterProgress,
    [chapterSlug]: {
      answered: chapterQuestionIds.length,
      correct: chapterQuestionIds.filter((id) => questionResults[id]).length,
    },
  };
  return { ...data, questionResults, chapterProgress, wrongAnswerIds };
}

export function applyChapterRead(data: StudyData, slug: string): StudyData {
  if (data.readChapters.includes(slug)) return data;
  return { ...data, readChapters: [...data.readChapters, slug] };
}
