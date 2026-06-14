import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { FAQ } from "@/data/faq";
import { seoLinks } from "@/lib/seo";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

export const Route = createFileRoute("/sss")({
  head: () => ({
    meta: [
      { title: "SSS — MedborgarskapTR" },
      { name: "description", content: "İsveç vatandaşlık sınavı hakkında sıkça sorulan sorular ve cevapları." },
    ],
    links: seoLinks("/sss"),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQ.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }),
      },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <Layout>
      <div className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="text-4xl font-bold text-primary mb-3">Sıkça Sorulan Sorular</h1>
        <p className="text-muted-foreground mb-8">Sınav ve platform hakkında en çok sorulanlar.</p>
        <div className="space-y-2">
          {FAQ.map((item, i) => <Item key={i} item={item} />)}
        </div>
        <p className="mt-8 text-sm text-muted-foreground">
          Daha ayrıntılı bilgi için{" "}
          <Link to="/rehber" className="text-primary font-semibold hover:underline">
            sınav rehberlerimize
          </Link>{" "}
          göz atın.
        </p>
      </div>
    </Layout>
  );
}

function Item({ item }: { item: { q: string; a: string } }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden">
      <button onClick={() => setOpen(!open)} className="w-full p-4 text-left flex items-center justify-between gap-3 hover:bg-muted/50">
        <span className="font-semibold text-primary">{item.q}</span>
        <ChevronDown size={18} className={`shrink-0 transition ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <div className="p-4 pt-0 text-sm text-muted-foreground leading-relaxed">{item.a}</div>}
    </div>
  );
}
