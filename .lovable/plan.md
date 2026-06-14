# AI Rehber Üretim Sistemi

İsvecteori'deki yapıyı bu projenin stack'ine (TanStack Start + Lovable Cloud, Edge Functions yerine `createServerFn`) uyarlayacağız. Admin'den buton ile tetiklenir, AI hem konu seçer hem SEO uyumlu Türkçe rehber üretir, taslak olarak DB'ye yazılır, onaylayınca `/rehber/$slug` sayfasında yayına alınır.

## 1. Veritabanı

Yeni tablo: `guides`
- `slug` (unique), `title`, `description`, `keywords`, `read_minutes`
- `sections` (jsonb — mevcut `GuideSection` formatı: h2/h3/p/ul/ol/callout)
- `related_slugs` (text[])
- `status`: `draft` | `published`
- `published_at`, `created_at`, `updated_at`
- `generated_by_ai` (bool), `ai_prompt_topic` (text — hangi konuyla üretildi log için)

RLS:
- `anon` + `authenticated`: sadece `status='published'` SELECT
- yazma/güncelleme: yalnızca admin (`has_role(uid,'admin')`) — UPDATE/DELETE/INSERT politikaları

Seed migration: mevcut `src/data/guides.ts` içindeki 5 rehberi `status='published'` olarak tabloya taşır.

## 2. AI üretimi (server function)

`src/lib/guides.functions.ts`:

- `generateGuideDraft` — admin korumalı. Akış:
  1. DB'den mevcut tüm rehber `title`+`keywords`+`slug` listesini çeker
  2. Lovable AI Gateway (`google/gemini-3-flash-preview`) ile **konu seçimi** çağrısı: "Şu mevcut konular var, eksik/SEO değeri yüksek yeni bir konu öner" → `{ topic, keywords[], rationale }` (structured output / Output.object + zod)
  3. İkinci çağrı: tam rehber üretimi — `{ slug, title, description, keywords, readMinutes, sections[], relatedSlugs[] }` JSON şeması. Sections, mevcut `GuideSection` discriminated union'ına birebir uyacak.
  4. Slug çakışmasını kontrol eder, `status='draft'` olarak `guides` tablosuna insert eder
  5. Üretilen kaydı geri döner
- `publishGuide(slug)` — draft → published
- `deleteGuide(slug)` — admin
- `listGuides({ status })` — admin için tümü, public için sadece published

System prompt: mevcut 5 rehberin tonu (Türkçe sade, UHR/Migrationsverket kaynaklarına atıf, "MedborgarskapTR resmi kurum değildir" disclaimer callout, samhällskunskap/medborgarskap anahtar kelimeleri).

## 3. Public sayfaları DB'ye bağla

- `src/routes/rehber.index.tsx`: loader `listPublishedGuides` (public serverFn, `supabaseAdmin` ile published SELECT). Statik `GUIDES` importu kaldırılır.
- `src/routes/rehber.$slug.tsx`: loader `getPublishedGuide(slug)` ile DB'den çeker. `head()` ve component aynı tip (`Guide`) ile çalışmaya devam eder.
- `src/components/GuideContent.tsx`: tip importu `@/data/guides` yerine yeni `@/lib/guide-types.ts`'den.
- `public/sitemap.xml` güncellemesi: AI ürettikçe DB'den dinamik sitemap için `src/routes/sitemap[.]xml.ts` route'u (bonus, isteğe bağlı).

## 4. Admin paneli UI

`src/routes/_authenticated/admin.rehber.tsx` (veya mevcut `/admin` altında sekme):
- **Yeni Rehber Üret** butonu → `generateGuideDraft()` çağrısı, loading state, üretilen taslağı tabloda gösterir
- Taslak listesi: başlık, slug, oluşturma tarihi, **Önizle** / **Yayınla** / **Sil** butonları
- Önizleme: aynı `GuideSectionRenderer` ile render
- Opsiyonel: konu manuel girme inputu (boş bırakılırsa AI seçer)

## 5. Teknik notlar

- Lovable AI Gateway helper'ı `src/lib/ai-gateway.server.ts` olarak oluşturulur (yoksa)
- `generateGuideDraft`: `requireSupabaseAuth` + `has_role(uid,'admin')` kontrolü handler içinde
- `supabaseAdmin` import handler içinde dinamik (`await import(...)`)
- Public loader'lar `supabaseAdmin` üzerinden published rehberleri çeker (SSR uyumlu, bearer gerekmez)
- AI yanıtı validate edilir (zod); fail olursa draft DB'ye yazılmaz, hata UI'a döner
- 429/402 hataları admin UI'da toast olarak gösterilir

## 6. Statik veriden geçiş

`src/data/guides.ts` migration seed'inden sonra silinir; `GuideSection` tipi `src/lib/guide-types.ts`'e taşınır.

---

**Sırasıyla yapılacak:**
1. Migration: `guides` tablosu + RLS + 5 mevcut rehberin seed'i
2. `guide-types.ts` + `guides.functions.ts` (generate/list/publish/delete)
3. `/rehber` ve `/rehber/$slug` route'larını DB'ye bağla
4. Admin sayfası
5. Statik `src/data/guides.ts` sil
