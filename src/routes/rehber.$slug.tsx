import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import {
  GuideCta,
  GuideMeta,
  GuideSectionRenderer,
  RelatedGuides,
} from "@/components/GuideContent";
import { getPublishedGuide, listPublishedGuides } from "@/lib/guides.functions";
import type { Guide } from "@/lib/guide-types";
import { canonicalUrl, seoLinks } from "@/lib/seo";
import { ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/rehber/$slug")({
  loader: async ({ params }) => {
    const [guide, all] = await Promise.all([
      getPublishedGuide({ data: { slug: params.slug } }),
      listPublishedGuides(),
    ]);
    if (!guide) throw notFound();
    return { guide, all };
  },
  head: ({ loaderData }) => {
    const guide = loaderData?.guide;
    if (!guide) return {};
    return {
      meta: [
        { title: `${guide.title} — MedborgarskapTR` },
        { name: "description", content: guide.description },
        { name: "keywords", content: guide.keywords },
        { property: "og:title", content: guide.title },
        { property: "og:description", content: guide.description },
        { property: "og:type", content: "article" },
      ],
      links: seoLinks(`/rehber/${guide.slug}`),
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: guide.title,
            description: guide.description,
            datePublished: guide.publishedAt,
            dateModified: guide.publishedAt,
            author: { "@type": "Organization", name: "MedborgarskapTR" },
            publisher: { "@type": "Organization", name: "MedborgarskapTR" },
            mainEntityOfPage: canonicalUrl(`/rehber/${guide.slug}`),
            inLanguage: "tr",
          }),
        },
      ],
    };
  },
  component: Page,
});

function Page() {
  const { guide, all } = Route.useLoaderData() as { guide: Guide; all: Guide[] };

  return (
    <Layout>
      <article className="mx-auto max-w-3xl px-4 py-12">
        <Link
          to="/rehber"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary mb-6"
        >
          <ArrowLeft size={14} /> Tüm rehberler
        </Link>

        <h1 className="text-3xl sm:text-4xl font-bold text-primary mb-4 leading-tight">
          {guide.title}
        </h1>
        <GuideMeta guide={guide} />

        <div className="prose-tr text-foreground">
          {guide.sections.map((section, i) => (
            <GuideSectionRenderer key={i} section={section} />
          ))}
        </div>

        <GuideCta />
        <RelatedGuides guide={guide} allGuides={all} />
      </article>
    </Layout>
  );
}
