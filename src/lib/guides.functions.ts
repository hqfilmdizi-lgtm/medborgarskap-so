import { createServerFn } from "@tanstack/react-start";
import { requireAdmin } from "@/integrations/supabase/admin-middleware";
import { generateText } from "ai";
import { z } from "zod";
import type { Guide, GuideAdminRow, GuideSection } from "@/lib/guide-types";

// ---- Zod schemas for AI output ----
const sectionSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("h2"), text: z.string().min(1) }),
  z.object({ type: z.literal("h3"), text: z.string().min(1) }),
  z.object({ type: z.literal("p"), text: z.string().min(1) }),
  z.object({ type: z.literal("ul"), items: z.array(z.string().min(1)).min(2) }),
  z.object({ type: z.literal("ol"), items: z.array(z.string().min(1)).min(2) }),
  z.object({ type: z.literal("callout"), text: z.string().min(1) }),
]);

const topicSchema = z.object({
  topic: z.string().min(3),
  keywords: z.array(z.string().min(2)).min(3).max(20),
  rationale: z.string(),
});

const guideSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/, "lowercase slug with hyphens only"),
  title: z.string().min(10).max(120),
  description: z.string().min(40).max(220),
  keywords: z.string().min(10),
  readMinutes: z.number().int().min(3).max(15),
  sections: z.array(sectionSchema).min(6),
  relatedSlugs: z.array(z.string()).max(4),
});

// ---- Row → DTO mapper ----
type DbRow = {
  id: string;
  slug: string;
  title: string;
  description: string;
  keywords: string;
  read_minutes: number;
  sections: unknown;
  related_slugs: string[];
  status: string;
  generated_by_ai: boolean;
  ai_prompt_topic: string | null;
  published_at: string | null;
  created_at: string;
  updated_at: string;
};

function mapRow(row: DbRow): GuideAdminRow {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    description: row.description,
    keywords: row.keywords,
    readMinutes: row.read_minutes,
    sections: (row.sections as GuideSection[]) ?? [],
    relatedSlugs: row.related_slugs ?? [],
    status: row.status === "published" ? "published" : "draft",
    generatedByAi: row.generated_by_ai,
    aiPromptTopic: row.ai_prompt_topic,
    publishedAt: row.published_at ?? row.created_at,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

// ---- Public reads (server-side, no auth needed) ----
export const listPublishedGuides = createServerFn({ method: "GET" }).handler(async (): Promise<Guide[]> => {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data, error } = await supabaseAdmin
    .from("guides")
    .select("*")
    .eq("status", "published")
    .order("published_at", { ascending: false });
  if (error) throw new Error(error.message);
  return (data ?? []).map(mapRow);
});

export const getPublishedGuide = createServerFn({ method: "GET" })
  .inputValidator((data: { slug: string }) => data)
  .handler(async ({ data }): Promise<Guide | null> => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: row, error } = await supabaseAdmin
      .from("guides")
      .select("*")
      .eq("slug", data.slug)
      .eq("status", "published")
      .maybeSingle();
    if (error) throw new Error(error.message);
    return row ? mapRow(row) : null;
  });

// ---- Admin: list all ----
export const adminListGuides = createServerFn({ method: "POST" })
  .middleware([requireAdmin])
  .handler(async (): Promise<GuideAdminRow[]> => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data, error } = await supabaseAdmin
      .from("guides")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) throw new Error(error.message);
    return (data ?? []).map(mapRow);
  });

// ---- Admin: AI generation ----
const SYSTEM_PROMPT = `Sen MedborgarskapTR (medborgarskaptr.se) için SEO odaklı, Türkçe vatandaşlık sınavı hazırlık rehberleri yazan bir editörsün.

Bağlam:
- Hedef kitle: İsveç'te yaşayan, vatandaşlık başvurusu yapacak Türkçe konuşurlar.
- Sınav: Medborgarskapsprovet (samhällskunskap) — 6 Haziran 2026'dan itibaren zorunlu.
- Resmi kaynaklar: UHR (uhr.se), Migrationsverket (migrationsverket.se), Sverige i fokus.
- Site resmi kurum DEĞİLDİR; sadece hazırlık platformudur. Bunu callout'ta belirt.

Yazım kuralları:
- Türkçe, sade, doğrudan ton. Abartılı pazarlama dili yok.
- İsveççe terimler parantezsiz doğal kullanılabilir (samhällskunskap, anvisningsbrev, medborgarskapsprovet, vb.).

SEO kuralları (ZORUNLU):
- 'keywords' alanına HEM Türkçe HEM İsveççe en popüler arama terimlerini virgülle ayır. Türkçe örnek: "isveç vatandaşlık sınavı, medborgarskap sınavı türkçe, samhällskunskap türkçe, isveç vatandaşlığı şartları, uhr sınavı". İsveççe örnek: "medborgarskapsprovet, samhällskunskap prov, bli svensk medborgare, medborgarskap krav, uhr medborgarskap". Konuya göre seç, en az 8 anahtar kelime.
- Title 50-65 karakter, ana anahtar kelimeyi başa al.
- Description 140-160 karakter, ana anahtar kelimeyi ilk 100 karakterde geçir.
- İlk paragrafta ana anahtar kelimeyi (Türkçe + İsveççe karşılığı) doğal kullan.
- H2 başlıklarda long-tail anahtar kelimeler kullan.

İç linklendirme (ZORUNLU):
- Metin içinde mevcut rehberlere markdown link sözdizimiyle EN AZ 3 inline link ekle: [bağlantı metni](/rehber/slug). Slug listesi prompt'ta verilecek; SADECE o slug'ları kullan.
- Linkler doğal akış içinde olsun (örn. "...detaylar için [sınav formatı rehberine](/rehber/samhallskunskap-sinavi-formati) bakabilirsin").
- Resmi kaynaklara da en az 1 external link ekle: [UHR](https://www.uhr.se) gibi tam URL.
- relatedSlugs (kart bölümü için) ayrıca 2-3 ilgili rehber slug'ı içersin.

Yapı:
- 1 giriş paragrafı (anahtar kelime + inline link içeren), en az 4 H2 alt başlık, H2 altında p+ul/ol karışımı, en sonda bir callout (disclaimer + pratik uyarı).
- Slug: küçük harf, tire ile ayrılmış, Türkçe karakter yok (ş→s, ı→i, ö→o, ü→u, ç→c, ğ→g).`;


export const adminGenerateGuideDraft = createServerFn({ method: "POST" })
  .middleware([requireAdmin])
  .inputValidator((data: { topic?: string }) => data)
  .handler(async ({ data }): Promise<GuideAdminRow> => {
    const apiKey = process.env.LOVABLE_API_KEY;
    if (!apiKey) throw new Error("LOVABLE_API_KEY ayarlı değil");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { createLovableAiGatewayProvider } = await import("@/lib/ai-gateway.server");

    // Existing guides for context
    const { data: existing } = await supabaseAdmin
      .from("guides")
      .select("slug, title, keywords");
    const existingList = (existing ?? [])
      .map((g) => `- ${g.slug}: ${g.title} (${g.keywords})`)
      .join("\n");
    const existingSlugs = new Set((existing ?? []).map((g) => g.slug));

    const gateway = createLovableAiGatewayProvider(apiKey);
    const model = gateway("google/gemini-3-flash-preview");

    // Helper: extract JSON from possibly-fenced text
    const extractJson = (raw: string): unknown => {
      let s = raw.trim();
      // strip ```json ... ``` fences
      s = s.replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/i, "").trim();
      // find first { ... last }
      const first = s.indexOf("{");
      const last = s.lastIndexOf("}");
      if (first === -1 || last === -1) throw new Error("AI çıktısında JSON yok");
      const slice = s.slice(first, last + 1);
      return JSON.parse(slice);
    };

    // Step 1: choose topic if not provided
    let chosenTopic = data.topic?.trim() ?? "";
    let chosenKeywords: string[] = [];
    if (!chosenTopic) {
      const topicResult = await generateText({
        model,
        system: SYSTEM_PROMPT,
        prompt: `Mevcut rehberler:\n${existingList || "(henüz yok)"}\n\nBu listede EKSİK olan, Türkçe konuşan vatandaşlık adaylarının arayacağı, SEO değeri yüksek YENİ bir rehber konusu öner. Mevcut başlıklarla çakışmasın.\n\nSADECE şu yapıda JSON döndür (markdown fence yok):\n{"topic":"...","keywords":["...","..."],"rationale":"..."}`,
      });
      const topicOut = topicSchema.parse(extractJson(topicResult.text));
      chosenTopic = topicOut.topic;
      chosenKeywords = topicOut.keywords;
    }

    // Step 2: full guide
    const slugList = (existing ?? []).map((g) => `/rehber/${g.slug}  — ${g.title}`).join("\n");
    const guideResult = await generateText({
      model,
      system: SYSTEM_PROMPT,
      prompt: `Konu: ${chosenTopic}${chosenKeywords.length ? `\nÖnerilen anahtar kelimeler: ${chosenKeywords.join(", ")}` : ""}\n\nİç linklendirme için kullanabileceğin mevcut rehber yolları (SADECE bunlardan seç, başka slug uydurma):\n${slugList || "(henüz başka rehber yok — sadece external link ekle)"}\n\nGörev: Bu konu için tam bir SEO rehberi üret. SADECE şu yapıda JSON döndür (markdown fence yok, başka açıklama yok):\n\n{\n  "slug": "kucuk-harf-tireli",\n  "title": "...",\n  "description": "...",\n  "keywords": "tr1, tr2, sv1, sv2, ...",\n  "readMinutes": 6,\n  "sections": [\n    {"type":"p","text":"giriş..."},\n    {"type":"h2","text":"..."},\n    {"type":"p","text":"... [link metni](/rehber/slug) ..."},\n    {"type":"ul","items":["...","..."]},\n    {"type":"h2","text":"..."},\n    {"type":"ol","items":["...","..."]},\n    {"type":"callout","text":"Disclaimer..."}\n  ],\n  "relatedSlugs": ["slug1","slug2"]\n}\n\nKurallar:\n- section.type SADECE şunlardan biri: "h2","h3","p","ul","ol","callout"\n- ul/ol için "items" dizisi (en az 2 madde), diğerleri için "text" alanı\n- keywords: Türkçe + İsveççe karışık, en az 8 popüler arama terimi (virgülle)\n- Metin gövdesine yukarıdaki yollardan EN AZ 3 inline markdown link [metin](/rehber/slug)\n- En az 1 external link (UHR / Migrationsverket gibi tam URL)\n- relatedSlugs: yukarıdaki listeden 2-3 slug (sadece slug, yol değil)\n- En az 4 H2 alt başlık, en sonda callout`,
    });

    const guide = guideSchema.parse(extractJson(guideResult.text));

    // Ensure unique slug
    let finalSlug = guide.slug;
    let suffix = 2;
    while (existingSlugs.has(finalSlug)) {
      finalSlug = `${guide.slug}-${suffix++}`;
    }

    // Filter relatedSlugs to existing
    const relatedSlugs = guide.relatedSlugs.filter((s) => existingSlugs.has(s)).slice(0, 4);

    const { data: inserted, error } = await supabaseAdmin
      .from("guides")
      .insert({
        slug: finalSlug,
        title: guide.title,
        description: guide.description,
        keywords: guide.keywords,
        read_minutes: guide.readMinutes,
        sections: guide.sections,
        related_slugs: relatedSlugs,
        status: "draft",
        generated_by_ai: true,
        ai_prompt_topic: chosenTopic,
      })
      .select("*")
      .single();

    if (error) throw new Error(error.message);
    return mapRow(inserted);
  });

// ---- Admin: publish / unpublish / delete ----
export const adminSetGuideStatus = createServerFn({ method: "POST" })
  .middleware([requireAdmin])
  .inputValidator((data: { id: string; status: "draft" | "published" }) => data)
  .handler(async ({ data }): Promise<GuideAdminRow> => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const patch =
      data.status === "published"
        ? { status: data.status, published_at: new Date().toISOString() }
        : { status: data.status };
    const { data: row, error } = await supabaseAdmin
      .from("guides")
      .update(patch)
      .eq("id", data.id)
      .select("*")
      .single();
    if (error) throw new Error(error.message);
    return mapRow(row);
  });

export const adminDeleteGuide = createServerFn({ method: "POST" })
  .middleware([requireAdmin])
  .inputValidator((data: { id: string }) => data)
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("guides").delete().eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true as const };
  });
