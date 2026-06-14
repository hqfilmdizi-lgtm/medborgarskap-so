import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { QuizQuestion } from "@/components/QuizQuestion";
import { SubscriptionGate } from "@/components/SubscriptionGate";
import { getChapter } from "@/data/chapters";
import { isFreeChapter } from "@/lib/content-stats";
import { pickQuickTestQuestions, QUICK_TEST_SIZE } from "@/lib/quick-test";
import { useAuth } from "@/lib/auth";
import { useMemo, useState } from "react";
import { Trophy, RotateCcw, ArrowLeft, Zap, ListChecks } from "lucide-react";

type QuizMode = "full" | "quick";

export const Route = createFileRoute("/quiz/$slug")({
  validateSearch: (search: Record<string, unknown>): { mode: QuizMode } => ({
    mode: search.mode === "quick" ? "quick" : "full",
  }),
  loader: ({ params }) => {
    const chapter = getChapter(params.slug);
    if (!chapter) throw notFound();
    return { chapter };
  },
  component: Page,
});

function Page() {
  const { chapter } = Route.useLoaderData();
  const { mode } = Route.useSearch();
  const { isSubscribed, recordAnswer, user } = useAuth();
  const [index, setIndex] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [wrong, setWrong] = useState<string[]>([]);
  const [done, setDone] = useState(false);
  const [shuffleSeed, setShuffleSeed] = useState(0);

  const isQuick = mode === "quick";

  const questions = useMemo(
    () =>
      isQuick
        ? pickQuickTestQuestions(chapter.questions, QUICK_TEST_SIZE, `${chapter.slug}-${shuffleSeed}`)
        : chapter.questions,
    [chapter.questions, chapter.slug, isQuick, shuffleSeed],
  );

  const locked = !isSubscribed && !isFreeChapter(chapter.slug);

  function restart() {
    setIndex(0);
    setCorrect(0);
    setWrong([]);
    setDone(false);
    if (isQuick) setShuffleSeed((s) => s + 1);
  }

  if (locked) {
    return (
      <Layout>
        <div className="mx-auto max-w-md px-4 py-12">
          <SubscriptionGate />
        </div>
      </Layout>
    );
  }

  if (done) {
    const pct = Math.round((correct / questions.length) * 100);
    return (
      <Layout>
        <div className="mx-auto max-w-md px-4 py-12 text-center">
          <div className="bg-card border border-border rounded-2xl p-6">
            <Trophy className="mx-auto text-gold mb-3" size={40} />
            <h1 className="text-2xl font-bold text-primary mb-1">{chapter.titleTr}</h1>
            <p className="text-sm text-muted-foreground mb-6">
              {isQuick ? "Hızlı test tamamlandı" : "Quiz tamamlandı"}
            </p>
            <div className="bg-muted rounded-xl p-6 mb-6">
              <div className="text-5xl font-bold text-primary">
                {correct}/{questions.length}
              </div>
              <div className="text-sm text-muted-foreground mt-1">%{pct} doğru</div>
            </div>
            <div className="flex flex-col gap-2">
              <button
                onClick={restart}
                className="w-full py-3 bg-primary text-primary-foreground rounded-lg font-semibold inline-flex items-center justify-center gap-2 hover:opacity-90"
              >
                <RotateCcw size={16} />
                {isQuick ? "Yeni 10 soru" : "Tekrar çöz"}
              </button>
              {isQuick ? (
                <Link
                  to="/quiz/$slug"
                  params={{ slug: chapter.slug }}
                  search={{ mode: "full" }}
                  className="w-full py-3 border border-border rounded-lg font-semibold hover:bg-muted inline-flex items-center justify-center gap-2"
                >
                  <ListChecks size={16} />
                  Tüm soruları çöz ({chapter.questions.length})
                </Link>
              ) : (
                <Link
                  to="/quiz/$slug"
                  params={{ slug: chapter.slug }}
                  search={{ mode: "quick" }}
                  className="w-full py-3 border border-border rounded-lg font-semibold hover:bg-muted inline-flex items-center justify-center gap-2"
                >
                  <Zap size={16} />
                  10 soruluk hızlı test
                </Link>
              )}
              {wrong.length > 0 && (
                <Link to="/yanlislar" className="w-full py-3 border border-border rounded-lg font-semibold hover:bg-muted">
                  Yanlışları gözden geçir ({wrong.length})
                </Link>
              )}
              <Link
                to="/bolum/$slug"
                params={{ slug: chapter.slug }}
                className="w-full py-3 text-sm text-muted-foreground hover:text-primary inline-flex items-center justify-center gap-2"
              >
                <ArrowLeft size={14} /> Bölüme dön
              </Link>
              <Link to={user ? "/panel" : "/"} className="w-full py-3 text-sm text-muted-foreground hover:text-primary inline-flex items-center justify-center gap-2">
                {user ? "Panel'e dön" : "Ana sayfaya dön"}
              </Link>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="mx-auto max-w-2xl px-4 py-6">
        <div className="flex items-center justify-between mb-3">
          <Link to="/bolum/$slug" params={{ slug: chapter.slug }} className="text-xs text-muted-foreground hover:text-primary">
            ← Bölüme dön
          </Link>
          <p className="text-xs text-muted-foreground">{chapter.titleTr}</p>
        </div>

        {isQuick && (
          <div className="mb-4 inline-flex items-center gap-2 text-xs font-semibold text-gold bg-gold/10 border border-gold/30 px-3 py-1.5 rounded-full">
            <Zap size={14} />
            Hızlı test · {QUICK_TEST_SIZE} soru · ~3 dk
          </div>
        )}

        {!user && (
          <p className="text-xs text-center text-muted-foreground mb-3">
            İlerleme bu cihazda kaydediliyor.{" "}
            <Link to="/kayit" className="text-primary font-semibold hover:underline">
              Kayıt ol
            </Link>{" "}
            ile koru.
          </p>
        )}

        <QuizQuestion
          key={`${questions[index].id}-${shuffleSeed}`}
          question={questions[index]}
          index={index}
          total={questions.length}
          onAnswered={(ok) => {
            recordAnswer(chapter.slug, questions[index].id, ok);
            if (ok) setCorrect((c) => c + 1);
            else setWrong((w) => [...w, questions[index].id]);
          }}
          onNext={() => {
            if (index + 1 === questions.length) setDone(true);
            else setIndex(index + 1);
          }}
        />
      </div>
    </Layout>
  );
}
