import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";

const BASE_URL = "https://medborgarskaptr.se";

interface SitemapEntry {
  path: string;
  lastmod?: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

const STATIC_ENTRIES: SitemapEntry[] = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/nasil-calisir", changefreq: "monthly", priority: "0.9" },
  { path: "/ucretsiz-dene", changefreq: "monthly", priority: "0.9" },
  { path: "/paketler", changefreq: "weekly", priority: "0.8" },
  { path: "/sss", changefreq: "monthly", priority: "0.7" },
  { path: "/rehber", changefreq: "weekly", priority: "0.8" },
  { path: "/kayit", changefreq: "monthly", priority: "0.6" },
  { path: "/giris", changefreq: "monthly", priority: "0.5" },
  { path: "/bolum/demokrati", changefreq: "monthly", priority: "0.8" },
  { path: "/bolum/historia", changefreq: "monthly", priority: "0.8" },
  { path: "/bolum/kultur", changefreq: "monthly", priority: "0.7" },
  { path: "/bolum/valfard", changefreq: "monthly", priority: "0.7" },
  { path: "/bolum/arbete", changefreq: "monthly", priority: "0.7" },
  { path: "/bolum/klimat", changefreq: "monthly", priority: "0.7" },
  { path: "/bolum/rattigheter", changefreq: "monthly", priority: "0.7" },
  { path: "/bolum/religion", changefreq: "monthly", priority: "0.7" },
  { path: "/bolum/media", changefreq: "monthly", priority: "0.7" },
  { path: "/bolum/geografi", changefreq: "monthly", priority: "0.7" },
  { path: "/bolum/eu", changefreq: "monthly", priority: "0.7" },
  { path: "/bolum/vardag", changefreq: "monthly", priority: "0.7" },
  { path: "/bolum/lagar", changefreq: "monthly", priority: "0.7" },
  { path: "/kosullar", changefreq: "yearly", priority: "0.3" },
  { path: "/gizlilik", changefreq: "yearly", priority: "0.3" },
];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries: SitemapEntry[] = [...STATIC_ENTRIES];

        // Dynamic: published guides
        try {
          const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
          const { data, error } = await supabaseAdmin
            .from("guides")
            .select("slug, updated_at, published_at")
            .eq("status", "published")
            .order("published_at", { ascending: false });
          if (!error && data) {
            for (const g of data) {
              entries.push({
                path: `/rehber/${g.slug}`,
                lastmod: (g.updated_at ?? g.published_at ?? undefined)?.slice(0, 10),
                changefreq: "monthly",
                priority: "0.8",
              });
            }
          }
        } catch (e) {
          console.error("[sitemap] guides fetch failed", e);
        }

        const urls = entries.map((e) =>
          [
            `  <url>`,
            `    <loc>${BASE_URL}${e.path}</loc>`,
            e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>` : null,
            e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
            `  </url>`,
          ]
            .filter(Boolean)
            .join("\n"),
        );

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=300",
          },
        });
      },
    },
  },
});
