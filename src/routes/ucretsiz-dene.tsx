import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { QuizQuestion } from "@/components/QuizQuestion";
import { FREE_TRIAL_QUESTIONS } from "@/data/chapters";
import { FREE_TRIAL_SIZE } from "@/lib/content-stats";
import { seoLinks } from "@/lib/seo";
import { useState } from "react";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/ucretsiz-dene")({
  head: () => ({
    meta: [
      { title: `Ücretsiz Dene — ${FREE_TRIAL_SIZE} Soru | MedborgarskapTR` },
      { name: "description", content: `${FREE_TRIAL_SIZE} İsveççe soruyu Türkçe açıklamalarla ücretsiz dene. Hesap gerekmez.` },
    ],
    links: seoLinks("/ucretsiz-dene"),
  }),
  component: Page,
});

function Page() {
  const [index, setIndex] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [done, setDone] = useState(false);

  const questions = FREE_TRIAL_QUESTIONS;

  if (done) {
    const pct = Math.round((correct / questions.length) * 100);
    return (
      <Layout>
        <div className="mx-auto max-w-md px-4 py-12 text-center">
          <div className="bg-card border border-border rounded-2xl p-6">
            <h1 className="text-3xl font-bold text-primary mb-2">Tebrikler!</h1>
            <p className="text-muted-foreground mb-6">Ücretsiz denemeyi tamamladın.</p>
            <div className="bg-gold/10 rounded-xl p-6 mb-6">
              <div className="text-5xl font-bold text-primary">{correct}/{questions.length}</div>
              <div className="text-sm text-muted-foreground mt-1">%{pct} doğru</div>
            </div>
            <p className="text-sm mb-4">Tüm soru bankasına erişmek için paket seç.</p>
            <Link to="/paketler" className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-semibold px-5 py-3 rounded-xl hover:opacity-90">
              Paketleri İncele <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="mx-auto max-w-2xl px-4 py-6">
        <h1 className="sr-only">Ücretsiz İsveç Vatandaşlık Sınavı Deneme — {FREE_TRIAL_SIZE} Soru</h1>
        <p className="text-xs text-muted-foreground mb-3 text-center">ÜCRETSİZ DENEME · {FREE_TRIAL_SIZE} SORU</p>
        <QuizQuestion
          key={questions[index].id}
          question={questions[index]}
          index={index}
          total={questions.length}
          onAnswered={(ok) => { if (ok) setCorrect((c) => c + 1); }}
          onNext={() => {
            if (index + 1 === questions.length) setDone(true);
            else setIndex(index + 1);
          }}
        />
      </div>
    </Layout>
  );
}
