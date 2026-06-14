import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { KeyTermsTable } from "@/components/KeyTermsTable";
import { ChapterAudio } from "@/components/ChapterAudio";
import { SubscriptionGate } from "@/components/SubscriptionGate";
import { getChapter, getChapterNeighbors } from "@/data/chapters";
import { getChapterAudio } from "@/data/uhr-resources";
import { isFreeChapter } from "@/lib/content-stats";
import { useAuth } from "@/lib/auth";
import { useState } from "react";
import { Clock, Check, ArrowRight, Headphones, ChevronLeft, ChevronRight, Zap } from "lucide-react";
import { QUICK_TEST_SIZE } from "@/lib/quick-test";

export const Route = createFileRoute("/bolum/$slug")({
  loader: ({ params }) => {
    const chapter = getChapter(params.slug);
    if (!chapter) throw notFound();
    return { chapter };
  },
  head: ({ params, loaderData }) => {
    const chapter = loaderData?.chapter;
    if (!chapter) return {};
    const title = `${chapter.titleTr} (${chapter.titleSv}) — MedborgarskapTR`;
    const description = `İsveç vatandaşlık sınavı ${chapter.titleTr} bölümü: Türkçe özet, İsveççe anahtar terimler ve ${chapter.questions.length} soru. ${chapter.readMinutes} dk okuma.`;
    const url = `https://medborgarskaptr.se/bolum/${params.slug}`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: url },
        { property: "og:type", content: "article" },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: Page,
  notFoundComponent: () => (
    <Layout>
      <div className="mx-auto max-w-md px-4 py-12 text-center">
        <h1 className="text-2xl font-bold mb-2">Bölüm bulunamadı</h1>
        <Link to="/panel" className="text-primary hover:underline">Panel'e dön</Link>
      </div>
    </Layout>
  ),
});

type Tab = "tr" | "sv" | "audio";

function Page() {
  const { chapter } = Route.useLoaderData();
  const { user, study, isSubscribed, markChapterRead } = useAuth();
  const navigate = useNavigate();
  const { prev, next } = getChapterNeighbors(chapter.slug);
  const audioTracks = getChapterAudio(chapter.slug);
  const [tab, setTab] = useState<Tab>(audioTracks.length > 0 ? "audio" : "tr");
  const read = study.readChapters.includes(chapter.slug);

  const locked = !isSubscribed && !isFreeChapter(chapter.slug);

  function toggleRead() {
    markChapterRead(chapter.slug);
  }

  const tabs: { id: Tab; label: string; icon?: typeof Headphones }[] = [
    { id: "tr", label: "Türkçe Özet" },
    { id: "sv", label: "İsveççe Terimler" },
    { id: "audio", label: "Lyssna (SV)", icon: Headphones },
  ];

  return (
    <Layout>
      <div className="mx-auto max-w-3xl px-4 py-8">
        <Link to={user ? "/panel" : "/"} className="text-sm text-muted-foreground hover:text-primary">
          ← {user ? "Panel" : "Ana sayfa"}
        </Link>

        <div className="mt-4 mb-6">
          <div className="text-xs font-bold text-gold mb-1">BÖLÜM {chapter.id}</div>
          <h1 className="text-3xl sm:text-4xl font-bold text-primary">{chapter.titleTr}</h1>
          <p className="text-muted-foreground" lang="sv">{chapter.titleSv}</p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 text-xs text-muted-foreground bg-muted px-3 py-1 rounded-full">
              <Clock size={12} /> {chapter.readMinutes} dk okuma
            </span>
            <span className="inline-flex items-center gap-2 text-xs text-muted-foreground bg-muted px-3 py-1 rounded-full">
              {chapter.questions.length} soru
            </span>
            {audioTracks.length > 0 && (
              <span className="inline-flex items-center gap-1 text-xs text-gold bg-gold/10 px-3 py-1 rounded-full font-medium">
                <Headphones size={12} /> UHR ses
              </span>
            )}
          </div>
        </div>

        {locked ? (
          <SubscriptionGate />
        ) : (
          <>
            <div className="flex gap-1 border-b border-border mb-6 overflow-x-auto">
              {tabs.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={`px-4 py-2 text-sm font-semibold border-b-2 -mb-px whitespace-nowrap inline-flex items-center gap-1.5 ${
                    tab === t.id ? "border-primary text-primary" : "border-transparent text-muted-foreground"
                  }`}
                >
                  {t.icon && <t.icon size={14} />}
                  {t.label}
                </button>
              ))}
            </div>

            {tab === "tr" && (
              <article className="prose-tr text-foreground">
                <Markdown content={chapter.summaryTr} />
              </article>
            )}
            {tab === "sv" && <KeyTermsTable terms={chapter.keyTerms} />}
            {tab === "audio" && (
              <ChapterAudio tracks={audioTracks} />
            )}

            <div className="mt-8 space-y-3">
              <button
                onClick={toggleRead}
                className={`w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl border-2 font-semibold ${
                  read ? "border-success bg-success/10 text-success" : "border-border hover:bg-muted"
                }`}
              >
                <Check size={18} /> {read ? "Okundu olarak işaretlendi" : "Okundu olarak işaretle"}
              </button>
              <div className="grid sm:grid-cols-2 gap-3">
                <button
                  onClick={() =>
                    navigate({ to: "/quiz/$slug", params: { slug: chapter.slug }, search: { mode: "quick" } })
                  }
                  className="inline-flex items-center justify-center gap-2 py-3 rounded-xl border-2 border-gold/50 bg-gold/10 text-primary font-semibold hover:bg-gold/20 transition"
                >
                  <Zap size={18} />
                  Hızlı test · {QUICK_TEST_SIZE} soru
                </button>
                <button
                  onClick={() =>
                    navigate({ to: "/quiz/$slug", params: { slug: chapter.slug }, search: { mode: "full" } })
                  }
                  className="inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:opacity-90"
                >
                  {chapter.questions.length} soru çöz <ArrowRight size={18} />
                </button>
              </div>
            </div>

            {(prev || next) && (
              <div className="mt-6 flex items-center justify-between gap-3 border-t border-border pt-6">
                {prev ? (
                  <Link
                    to="/bolum/$slug"
                    params={{ slug: prev.slug }}
                    className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary"
                  >
                    <ChevronLeft size={16} /> {prev.titleTr}
                  </Link>
                ) : <span />}
                {next ? (
                  <Link
                    to="/bolum/$slug"
                    params={{ slug: next.slug }}
                    className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary"
                  >
                    {next.titleTr} <ChevronRight size={16} />
                  </Link>
                ) : <span />}
              </div>
            )}
          </>
        )}
      </div>
    </Layout>
  );
}

function Markdown({ content }: { content: string }) {
  const lines = content.split("\n");
  const out: React.ReactNode[] = [];
  let listBuf: string[] = [];
  const flushList = () => {
    if (listBuf.length) {
      out.push(<ul key={`ul-${out.length}`}>{listBuf.map((li, i) => <li key={i}>{renderInline(li)}</li>)}</ul>);
      listBuf = [];
    }
  };
  lines.forEach((raw, i) => {
    const line = raw.trimEnd();
    if (line.startsWith("## ")) { flushList(); out.push(<h2 key={i}>{line.slice(3)}</h2>); }
    else if (line.startsWith("### ")) { flushList(); out.push(<h3 key={i}>{line.slice(4)}</h3>); }
    else if (line.startsWith("- ")) { listBuf.push(line.slice(2)); }
    else if (line.trim() === "") { flushList(); }
    else { flushList(); out.push(<p key={i}>{renderInline(line)}</p>); }
  });
  flushList();
  return <>{out}</>;
}

function renderInline(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((p, i) =>
    p.startsWith("**") && p.endsWith("**") ? <strong key={i}>{p.slice(2, -2)}</strong> : <span key={i}>{p}</span>,
  );
}
