export type GuideSection =
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "callout"; text: string };

export interface Guide {
  slug: string;
  title: string;
  description: string;
  keywords: string;
  publishedAt: string;
  readMinutes: number;
  sections: GuideSection[];
  relatedSlugs: string[];
}

export interface GuideAdminRow extends Guide {
  id: string;
  status: "draft" | "published";
  generatedByAi: boolean;
  aiPromptTopic: string | null;
  createdAt: string;
  updatedAt: string;
}
