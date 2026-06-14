import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { GuideCard } from "@/components/GuideContent";
import { listPublishedGuides } from "@/lib/guides.functions";
import { seoLinks } from "@/lib/seo";

export const Route = createFileRoute("/rehber/")({
  head: () => ({
    meta: [
      {
        title: "İsveç Vatandaşlık Sınavı Rehberleri — MedborgarskapTR",
      },
      {
        name: "description",
        content:
          "2026 yeni kurallar, muafiyet şartları, Sverige i fokus çalışma rehberi, sınav tarihleri ve en çok çıkan konular. Türkçe hazırlık rehberleri.",
      },
      {
        name: "keywords",
        content:
          "isveç vatandaşlık sınavı rehber, medborgarskap 2026, samhällskunskap türkçe, sverige i fokus rehber",
      },
    ],
    links: seoLinks("/rehber"),
  }),
  loader: () => listPublishedGuides(),
  component: Page,
});

function Page() {
  const guides = Route.useLoaderData() as import("@/lib/guide-types").Guide[];
  return (
    <Layout>
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="max-w-3xl mb-10">
          <p className="text-sm font-semibold text-gold mb-2">HAZIRLIK REHBERLERİ</p>
          <h1 className="text-4xl font-bold text-primary mb-3">
            İsveç Vatandaşlık Sınavı Rehberleri
          </h1>
          <p className="text-muted-foreground leading-relaxed">
            2026 kuralları, muafiyet şartları, çalışma yöntemi ve sınav takvimi — Türkçe ve
            güncel. Resmi kaynaklar UHR ve Migrationsverket; bu sayfalar hazırlık amaçlıdır.
          </p>
        </div>

        {guides.length === 0 ? (
          <p className="text-muted-foreground">Henüz rehber yok.</p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {guides.map((guide) => (
              <GuideCard key={guide.slug} guide={guide} />
            ))}
          </div>
        )}

        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-4">Pratiğe geçmek için hemen soru çöz.</p>
          <Link
            to="/ucretsiz-dene"
            className="inline-flex items-center gap-2 text-primary font-semibold hover:underline"
          >
            15 soruyu ücretsiz dene →
          </Link>
        </div>
      </div>
    </Layout>
  );
}
