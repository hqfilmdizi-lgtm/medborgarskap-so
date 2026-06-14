import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { QuizQuestion } from "@/components/QuizQuestion";
import { useAuth } from "@/lib/auth";
import { getQuestion } from "@/data/chapters";
import { useMemo, useState } from "react";
import { CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/yanlislar")({
  head: () => ({ meta: [{ title: "Yanlışlarım — MedborgarskapTR" }] }),
  component: Page,
});

function Page() {
  const { user, study, recordAnswer } = useAuth();
  const [retryMode, setRetryMode] = useState(false);
  const [index, setIndex] = useState(0);

  const wrongs = useMemo(() => {
    return study.wrongAnswerIds.map((id) => getQuestion(id)).filter(Boolean) as NonNullable<ReturnType<typeof getQuestion>>[];
  }, [study.wrongAnswerIds]);

  if (wrongs.length === 0) {
    return (
      <Layout>
        <div className="mx-auto max-w-md px-4 py-12 text-center">
          <CheckCircle2 className="mx-auto text-success mb-3" size={40} />
          <h1 className="text-2xl font-bold text-primary mb-2">Hiç yanlışın yok!</h1>
          <p className="text-muted-foreground mb-5">Quiz çözmeye başla ya da bölüm sorularını tekrar çöz.</p>
          <Link to={user ? "/panel" : "/ucretsiz-dene"} className="inline-block bg-primary text-primary-foreground px-5 py-2.5 rounded-lg font-semibold">
            {user ? "Panel'e dön" : "Ücretsiz dene"}
          </Link>
        </div>
      </Layout>
    );
  }

  if (retryMode) {
    const q = wrongs[index]!;
    return (
      <Layout>
        <div className="mx-auto max-w-2xl px-4 py-6">
          <p className="text-xs text-muted-foreground mb-3 text-center">YANLIŞLARI TEKRARLA</p>
          <QuizQuestion
            key={q.id}
            question={q}
            index={index}
            total={wrongs.length}
            onAnswered={(ok) => recordAnswer(q.chapterSlug, q.id, ok)}
            onNext={() => {
              if (index + 1 === wrongs.length) setRetryMode(false);
              else setIndex(index + 1);
            }}
          />
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="mx-auto max-w-3xl px-4 py-8">
        <h1 className="text-3xl font-bold text-primary mb-2">Yanlış Cevaplarım</h1>
        <p className="text-muted-foreground mb-5">{wrongs.length} soru. Tekrar çözerek pekiştir.</p>
        {!user && (
          <p className="text-sm text-muted-foreground mb-5">
            İlerleme bu cihazda tutuluyor.{" "}
            <Link to="/kayit" className="text-primary font-semibold hover:underline">Kayıt ol</Link>
            {" "}ile koru.
          </p>
        )}

        <button onClick={() => { setIndex(0); setRetryMode(true); }} className="mb-6 bg-primary text-primary-foreground px-5 py-3 rounded-lg font-semibold hover:opacity-90">
          Tekrar çöz ({wrongs.length})
        </button>

        <div className="space-y-3">
          {wrongs.map((q) => (
            <div key={q.id} className="bg-card border border-border rounded-xl p-4">
              <p className="font-semibold mb-1" lang="sv">{q.textSv}</p>
              <p className="text-sm text-success" lang="sv">Doğru: {q.optionsSv[q.correctIndex]}</p>
              <p className="text-sm text-muted-foreground mt-2">{q.explanationTr}</p>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
