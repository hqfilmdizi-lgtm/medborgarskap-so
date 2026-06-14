import { TOTAL_QUESTIONS, TOTAL_CHAPTERS, AVAILABLE_MOCK_EXAMS } from "@/lib/content-stats";

export type PlanId = "free" | "trial-7" | "month-1" | "month-3" | "year-1";

export interface Package {
  id: PlanId;
  name: string;
  price: number;
  durationDays: number;
  popular?: boolean;
  features: string[];
}

export const PACKAGES: Package[] = [
  {
    id: "trial-7",
    name: "7 Günlük",
    price: 179,
    durationDays: 7,
    features: ["Tüm soru bankası", "Tüm bölümler", "1 deneme sınavı", "UHR resmi ses"],
  },
  {
    id: "month-1",
    name: "1 Aylık",
    price: 399,
    durationDays: 30,
    popular: true,
    features: [
      `${TOTAL_QUESTIONS}+ soru erişimi`,
      `${TOTAL_CHAPTERS} bölüm tam içerik`,
      `${AVAILABLE_MOCK_EXAMS} deneme sınavı`,
      "İlerleme takibi",
      "Yanlış soru analizi",
      "UHR resmi İsveççe ses",
    ],
  },
  {
    id: "month-3",
    name: "3 Aylık",
    price: 649,
    durationDays: 90,
    features: [
      `${TOTAL_QUESTIONS}+ soru + güncellemeler`,
      `${TOTAL_CHAPTERS} bölüm tam içerik`,
      `${AVAILABLE_MOCK_EXAMS} deneme sınavı`,
      "Yanlış analizi + tekrar modu",
      "Öncelikli destek",
    ],
  },
  {
    id: "year-1",
    name: "1 Yıllık",
    price: 949,
    durationDays: 365,
    features: [
      "Tüm içerik + güncellemeler",
      "Yeni soru bankası eklemeleri",
      "Sınavı geçene kadar destek ile uzatma talebi (1 yıllık paket)",
      "Tüm deneme sınavları",
    ],
  },
];

export function getPackage(id: PlanId): Package | undefined {
  return PACKAGES.find((p) => p.id === id);
}
