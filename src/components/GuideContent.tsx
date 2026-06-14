import { Link } from "@tanstack/react-router";
import type { Guide, GuideSection } from "@/lib/guide-types";
import { ArrowRight, BookOpen, Clock } from "lucide-react";

// Parses inline markdown links [text](url) and renders internal links via <Link>.
function renderInline(text: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  const regex = /\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = regex.exec(text)) !== null) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    const [, label, href] = m;
    const isExternal = /^https?:\/\//i.test(href);
    if (isExternal) {
      parts.push(
        <a key={i++} href={href} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:text-gold">
          {label}
        </a>
      );
    } else {
      parts.push(
        <Link key={i++} to={href} className="text-primary underline underline-offset-2 hover:text-gold">
          {label}
        </Link>
      );
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

export function GuideSectionRenderer({ section }: { section: GuideSection }) {
  switch (section.type) {
    case "h2":
      return <h2>{section.text}</h2>;
    case "h3":
      return <h3>{section.text}</h3>;
    case "p":
      return <p>{renderInline(section.text)}</p>;
    case "ul":
      return (
        <ul>
          {section.items.map((item, i) => (
            <li key={i}>{renderInline(item)}</li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol>
          {section.items.map((item, i) => (
            <li key={i}>{renderInline(item)}</li>
          ))}
        </ol>
      );
    case "callout":
      return (
        <div className="not-prose my-6 rounded-xl border border-gold/30 bg-gold/10 px-4 py-3 text-sm text-foreground">
          {renderInline(section.text)}
        </div>
      );
    default:
      return null;
  }
}

export function GuideCard({ guide }: { guide: Guide }) {
  return (
    <Link
      to="/rehber/$slug"
      params={{ slug: guide.slug }}
      preload="intent"
      className="group block bg-card border border-border rounded-2xl p-6 hover:border-primary/40 hover:shadow-md transition cursor-pointer"
    >
      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
        <BookOpen size={14} />
        <span>{guide.readMinutes} dk okuma</span>
      </div>
      <h2 className="text-lg font-bold text-primary group-hover:text-gold transition mb-2">
        {guide.title}
      </h2>
      <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">{guide.description}</p>
      <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary mt-4 group-hover:gap-2 transition-all">
        Oku <ArrowRight size={14} />
      </span>
    </Link>
  );
}

export function RelatedGuides({ guide, allGuides }: { guide: Guide; allGuides: Guide[] }) {
  const related = guide.relatedSlugs
    .map((slug) => allGuides.find((g) => g.slug === slug))
    .filter((g): g is Guide => Boolean(g));

  if (related.length === 0) return null;

  return (
    <section className="mt-12 pt-8 border-t border-border">
      <h2 className="text-xl font-bold text-primary mb-4">İlgili rehberler</h2>
      <div className="grid sm:grid-cols-2 gap-4">
        {related.map((g) => (
          <GuideCard key={g.slug} guide={g} />
        ))}
      </div>
    </section>
  );
}

export function GuideCta() {
  return (
    <div className="not-prose mt-10 rounded-2xl bg-primary text-primary-foreground p-6 sm:p-8 text-center">
      <h2 className="text-xl font-bold mb-2">Hazırlığa bugün başla</h2>
      <p className="text-primary-foreground/80 text-sm mb-4">
        15 soruyu ücretsiz dene — Türkçe özet, İsveççe soru, UHR sesi.
      </p>
      <Link
        to="/ucretsiz-dene"
        className="inline-flex items-center gap-2 bg-gold text-gold-foreground font-semibold px-5 py-2.5 rounded-xl hover:opacity-90 transition"
      >
        Ücretsiz Dene <ArrowRight size={16} />
      </Link>
    </div>
  );
}

export function GuideMeta({ guide }: { guide: Guide }) {
  return (
    <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground mb-6">
      <span className="inline-flex items-center gap-1">
        <Clock size={14} /> {guide.readMinutes} dk okuma
      </span>
      <span>·</span>
      <span>
        Güncelleme:{" "}
        {new Date(guide.publishedAt).toLocaleDateString("tr-TR", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })}
      </span>
    </div>
  );
}
