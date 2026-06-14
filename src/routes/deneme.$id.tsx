import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { MockExamTimer } from "@/components/MockExamTimer";
import { SubscriptionGate } from "@/components/SubscriptionGate";
import { getMockExam, getQuestion, type Question } from "@/data/chapters";
import { canAccessMockExam } from "@/lib/subscription-entitlements";
import { useAuth } from "@/lib/auth";
import { useMemo, useState, useCallback } from "react";
import { Check, X, ArrowLeft, ArrowRight, Trophy } from "lucide-react";

export const Route = createFileRoute("/deneme/$id")({
  loader: ({ params }) => {
    const exam = getMockExam(params.id);
    if (!exam) throw notFound();
    return { exam };
  },
  component: Page,
});

function Page() {
  const { exam } = Route.useLoaderData();
  const { isSubscribed, subscription, isAdmin, recordAnswer } = useAuth();

  if (!exam.available) {
    return (
      <Layout>
        <div className="mx-auto max-w-md px-4 py-12 text-center">
          <h1 className="text-2xl font-bold text-primary mb-3">{exam.name}</h1>
          <div className="bg-gold/10 border border-gold/40 rounded-2xl p-6">
            <p className="text-lg font-bold mb-2">Yakında</p>
            <p className="text-sm text-muted-foreground mb-4">Bu deneme sınavı henüz hazır değil — yakında eklenecek.</p>
            <Link to="/panel" className="inline-block bg-primary text-primary-foreground px-5 py-2.5 rounded-lg font-semibold">Panel'e dön</Link>
          </div>
        </div>
      </Layout>
    );
  }

  if (!isSubscribed) {
    return (
      <Layout>
        <div className="mx-auto max-w-md px-4 py-12">
          <SubscriptionGate>Deneme sınavları paket gerektirir.</SubscriptionGate>
        </div>
      </Layout>
    );
  }

  if (!canAccessMockExam(subscription, exam.id, isAdmin)) {
    return (
      <Layout>
        <div className="mx-auto max-w-md px-4 py-12 text-center">
          <h1 className="text-2xl font-bold text-primary mb-3">{exam.name}</h1>
          <div className="bg-muted border border-border rounded-2xl p-6">
            <p className="text-sm text-muted-foreground mb-4">
              7 günlük pakette yalnızca <strong>Deneme Sınavı 1</strong> açıktır. Tüm denemeler için 1 aylık veya üzeri paket seçin.
            </p>
            <Link to="/paketler" className="inline-block bg-primary text-primary-foreground px-5 py-2.5 rounded-lg font-semibold">Paketleri Gör</Link>
          </div>
        </div>
      </Layout>
    );
  }

  return <ExamRunner examName={exam.name} questionIds={exam.questionIds} onAnswerRecord={recordAnswer} />;
}

function ExamRunner({ examName, questionIds, onAnswerRecord }: {
  examName: string;
  questionIds: string[];
  onAnswerRecord: (slug: string, qid: string, ok: boolean) => void;
}) {
  const questions = useMemo(() => questionIds.map((id) => getQuestion(id)).filter(Boolean) as Question[], [questionIds]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const submit = useCallback(() => {
    if (submitted) return;
    questions.forEach((q, i) => {
      const sel = answers[i];
      if (sel !== undefined) onAnswerRecord(q.chapterSlug, q.id, sel === q.correctIndex);
    });
    setSubmitted(true);
  }, [questions, answers, onAnswerRecord, submitted]);

  const handleExpire = useCallback(() => {
    submit();
  }, [submit]);

  function selectOption(opt: number) {
    if (submitted) return;
    setAnswers((a) => ({ ...a, [index]: opt }));
  }

  if (submitted) {
    const correct = questions.filter((q, i) => answers[i] === q.correctIndex).length;
    const pct = Math.round((correct / questions.length) * 100);
    return (
      <Layout>
        <div className="mx-auto max-w-3xl px-4 py-8">
          <div className="bg-card border border-border rounded-2xl p-6 text-center mb-6">
            <Trophy className="mx-auto text-gold mb-3" size={40} />
            <h1 className="text-2xl font-bold text-primary mb-1">{examName} tamamlandı</h1>
            <div className="text-5xl font-bold text-primary mt-4">{correct}/{questions.length}</div>
            <div className="text-sm text-muted-foreground mt-1">%{pct} doğru</div>
            <Link to="/panel" className="inline-block mt-5 bg-primary text-primary-foreground px-5 py-2.5 rounded-lg font-semibold">Panel'e dön</Link>
          </div>

          <h2 className="text-lg font-bold text-primary mb-3">Sorular ve açıklamalar</h2>
          <div className="space-y-3">
            {questions.map((q, i) => {
              const sel = answers[i];
              const ok = sel === q.correctIndex;
              return (
                <div key={i} className="bg-card border border-border rounded-xl p-4">
                  <div className="flex items-start gap-2 mb-2">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded ${ok ? "bg-success/20 text-success" : "bg-destructive/20 text-destructive"}`}>
                      {ok ? <Check size={12} className="inline" /> : <X size={12} className="inline" />} {i + 1}
                    </span>
                    <p className="font-semibold flex-1" lang="sv">{q.textSv}</p>
                  </div>
                  <p className="text-xs text-success" lang="sv">Doğru: {q.optionsSv[q.correctIndex]}</p>
                  {sel !== undefined && !ok && (
                    <p className="text-xs text-destructive" lang="sv">Senin cevabın: {q.optionsSv[sel]}</p>
                  )}
                  <p className="text-sm text-muted-foreground mt-2">{q.explanationTr}</p>
                </div>
              );
            })}
          </div>
        </div>
      </Layout>
    );
  }

  const q = questions[index];
  const answered = answers[index];

  return (
    <Layout>
      <div className="mx-auto max-w-3xl px-4 py-6">
        <h1 className="sr-only">{examName} — İsveç Vatandaşlık Deneme Sınavı</h1>
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="text-xs text-muted-foreground">{examName}</div>
            <div className="font-bold text-primary">Soru {index + 1} / {questions.length}</div>
          </div>
          <MockExamTimer minutes={90} onExpire={handleExpire} />
        </div>

        <div className="h-1.5 bg-muted rounded-full overflow-hidden mb-5">
          <div className="h-full bg-primary transition-all" style={{ width: `${((index + 1) / questions.length) * 100}%` }} />
        </div>

        <div className="bg-card border border-border rounded-2xl p-5">
          <h2 className="text-lg font-bold mb-4 leading-snug" lang="sv">{q.textSv}</h2>
          <div className="space-y-2">
            {q.optionsSv.map((opt, i) => (
              <button
                key={i}
                onClick={() => selectOption(i)}
                className={`w-full text-left p-3 rounded-xl border-2 transition flex items-start gap-3 ${
                  answered === i ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
                }`}
                lang="sv"
              >
                <span className="font-bold text-primary">{String.fromCharCode(65 + i)}.</span>
                <span className="flex-1">{opt}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3">
          <button
            onClick={() => setIndex(Math.max(0, index - 1))}
            disabled={index === 0}
            className="px-4 py-2.5 border border-border rounded-lg inline-flex items-center gap-2 disabled:opacity-40 hover:bg-muted"
          >
            <ArrowLeft size={16} /> Önceki
          </button>

          {index + 1 < questions.length ? (
            <button
              onClick={() => setIndex(index + 1)}
              className="px-4 py-2.5 bg-primary text-primary-foreground rounded-lg inline-flex items-center gap-2 hover:opacity-90"
            >
              Sonraki <ArrowRight size={16} />
            </button>
          ) : (
            <button
              onClick={submit}
              className="px-5 py-2.5 bg-gold text-gold-foreground rounded-lg font-semibold hover:opacity-90"
            >
              Sınavı Bitir
            </button>
          )}
        </div>

        {/* Question navigator */}
        <div className="mt-6 p-4 bg-muted rounded-xl">
          <div className="text-xs font-semibold text-muted-foreground mb-2">Soru haritası</div>
          <div className="flex flex-wrap gap-1.5">
            {questions.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`w-8 h-8 text-xs rounded font-semibold ${
                  i === index ? "bg-primary text-primary-foreground" :
                  answers[i] !== undefined ? "bg-success/20 text-success" :
                  "bg-background border border-border"
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
