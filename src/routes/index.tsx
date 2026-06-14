import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { PricingCard } from "@/components/PricingCard";
import { PACKAGES } from "@/data/packages";
import { FAQ } from "@/data/faq";
import { useState } from "react";
import { TOTAL_QUESTIONS, TOTAL_CHAPTERS, AVAILABLE_MOCK_EXAMS, FREE_TRIAL_SIZE } from "@/lib/content-stats";
import { seoLinks } from "@/lib/seo";
import { listPublishedGuides } from "@/lib/guides.functions";
import { GuideCard } from "@/components/GuideContent";
import type { Guide } from "@/lib/guide-types";
import { ArrowRight, BookOpen, CheckCircle2, GraduationCap, Headphones, Languages, ChevronDown, Smartphone } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "İsveç Vatandaşlık Sınavı Türkçe Hazırlık 2026 — MedborgarskapTR",
      },
      {
        name: "description",
        content: `Samhällskunskap sınavına Türkçe hazırlanın. ${TOTAL_QUESTIONS}+ İsveççe soru, ${TOTAL_CHAPTERS} bölüm, ${AVAILABLE_MOCK_EXAMS} deneme sınavı, UHR sesi. ${FREE_TRIAL_SIZE} soru ücretsiz.`,
      },
      {
        name: "keywords",
        content: "isveç vatandaşlık sınavı, medborgarskap, samhällskunskap, sverige i fokus türkçe, isveç vatandaşlık sınavı 2026, medborgarskapsprovet",
      },
      { property: "og:url", content: "https://medborgarskaptr.se/" },
    ],
    links: seoLinks("/"),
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
  loader: () => listPublishedGuides(),
  component: Index,
});

function Index() {
  const guides = Route.useLoaderData() as Guide[];
  return (
    <Layout>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a2740] via-background to-[#15293f] -z-10" />
        <div className="absolute -top-32 -right-32 w-[600px] h-[600px] bg-gold/10 rounded-full blur-3xl -z-10" />
        <div className="absolute -bottom-40 -left-20 w-[500px] h-[500px] bg-gold/5 rounded-full blur-3xl -z-10" />
        <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24 text-foreground">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-gold text-gold-foreground px-3 py-1 rounded-full text-xs font-semibold mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-gold-foreground animate-pulse" />
              YENİ KURALLAR · 6 HAZİRAN 2026
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-foreground">
              İsveç Vatandaşlık Sınavına{" "}
              <span className="text-gold">Türkçe</span> Hazırlan
            </h1>
            <p className="mt-5 text-lg sm:text-xl text-muted-foreground max-w-2xl">
              6 Haziran 2026'dan itibaren <strong className="text-foreground">samhällskunskap</strong> sınavı zorunlu.
              Resmi Sverige i fokus kitabını Türkçe öğren, UHR İsveççe sesini dinle, İsveççe soru çöz.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/ucretsiz-dene" className="inline-flex items-center gap-2 bg-gold text-gold-foreground font-semibold px-6 py-3 rounded-xl hover:opacity-90 transition shadow-lg shadow-gold/20">
                15 Soruyu Ücretsiz Dene <ArrowRight size={18} />
              </Link>
              <Link to="/paketler" className="inline-flex items-center gap-2 bg-foreground/5 text-foreground font-semibold px-6 py-3 rounded-xl hover:bg-foreground/10 border border-border">
                Paketleri İncele
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-border bg-muted/30">
        <div className="mx-auto max-w-6xl px-4 py-6 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          {[
            { n: String(TOTAL_CHAPTERS), l: "Bölüm", icon: null },
            { n: `${TOTAL_QUESTIONS}+`, l: "Soru", icon: null },
            { n: String(AVAILABLE_MOCK_EXAMS), l: "Deneme Sınavı", icon: null },
            { n: null, l: "Mobil Uyumlu", icon: Smartphone },
          ].map((item) => (
            <div key={item.l}>
              <div className="text-2xl sm:text-3xl font-bold text-primary flex items-center justify-center gap-1">
                {item.icon ? <item.icon size={28} className="text-gold" /> : item.n}
              </div>
              <div className="text-xs sm:text-sm text-muted-foreground">{item.l}</div>
            </div>
          ))}
        </div>
        <p className="text-center text-xs text-muted-foreground pb-4">
          Ücretsiz:{" "}
          <Link to="/bolum/$slug" params={{ slug: "demokrati" }} className="text-primary font-semibold hover:underline">Demokrasi</Link>
          {" · "}
          <Link to="/bolum/$slug" params={{ slug: "historia" }} className="text-primary font-semibold hover:underline">Tarih</Link>
          {" · "}
          <Link to="/ucretsiz-dene" className="text-primary font-semibold hover:underline">15 soru dene</Link>
        </p>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary">4 adımda hazırlık</h2>
          <p className="text-muted-foreground mt-3">Karmaşık konuları kendi dilinde öğren, sınav diliyle pekiştir.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { i: BookOpen, t: "Türkçe Öğren", d: "13 bölümün her birini Türkçe özet ve örneklerle çalış. Karmaşık kavramları kendi dilinde anla." },
            { i: Headphones, t: "İsveççe Dinle", d: "UHR'nin resmi Sverige i fokus MP3'leri. Sınav diliyle aynı ses — özet okurken dinle, telaffuzu öğren." },
            { i: Languages, t: "İsveççe Soru Çöz", d: `Gerçek sınav diliyle ${TOTAL_QUESTIONS}+ soru. Bölüm başına 10 soruluk hızlı test veya tam quiz — Türkçe açıklamalarla.` },
            { i: GraduationCap, t: "Sınava Hazır Ol", d: `${AVAILABLE_MOCK_EXAMS} deneme sınavı, 60 soru · 90 dk — tam sınav simülasyonu.` },
          ].map((s, i) => (
            <div key={i} className="bg-card border border-border rounded-2xl p-6">
              <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                <s.i size={22} />
              </div>
              <div className="text-xs font-bold text-gold mb-1">ADIM {i + 1}</div>
              <h3 className="text-xl font-bold text-primary mb-2">{s.t}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Guides */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary">Sınav rehberleri</h2>
          <p className="text-muted-foreground mt-3">
            2026 kuralları, muafiyet şartları ve çalışma ipuçları — Türkçe ve güncel.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {guides.slice(0, 3).map((guide) => (
            <GuideCard key={guide.slug} guide={guide} />
          ))}
        </div>
        <div className="text-center mt-8">
          <Link to="/rehber" className="text-primary font-semibold hover:underline">
            Tüm rehberleri gör →
          </Link>
        </div>
      </section>

      {/* Pricing */}
      <section id="paketler" className="bg-muted/30 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-primary">Paketler</h2>
            <p className="text-muted-foreground mt-3">Sana uygun paketi seç. Güvenli Stripe ödemesi.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PACKAGES.map((p) => <PricingCard key={p.id} pkg={p} />)}
          </div>
          <p className="text-center text-xs text-muted-foreground mt-6">
            Güvenli ödeme · 7 günlük deneme paketi · 1 yıllık pakette uzatma desteği
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-muted/30 py-16">
        <div className="mx-auto max-w-3xl px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-primary">Sıkça Sorulan Sorular</h2>
          </div>
          <div className="space-y-2">
            {FAQ.map((item, i) => <FaqItem key={i} item={item} />)}
          </div>
          <div className="text-center mt-8">
            <Link to="/sss" className="text-primary font-semibold hover:underline">Tüm soruları gör →</Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-4xl px-4 py-16 text-center">
        <CheckCircle2 className="mx-auto text-gold mb-4" size={40} />
        <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-3">Sınava hazırlanmaya bugün başla</h2>
        <p className="text-muted-foreground mb-6">İlk 15 soruyu ücretsiz dene — hesap bile gerekmez.</p>
        <Link to="/ucretsiz-dene" className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-semibold px-6 py-3 rounded-xl hover:opacity-90">
          Ücretsiz Başla <ArrowRight size={18} />
        </Link>
      </section>
    </Layout>
  );
}

function FaqItem({ item }: { item: { q: string; a: string } }) {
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
