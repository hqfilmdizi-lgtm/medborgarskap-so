import { useState } from "react";
import type { Question } from "@/data/chapters";
import { Check, X, ChevronRight } from "lucide-react";

export function QuizQuestion({
  question,
  index,
  total,
  onAnswered,
  onNext,
  showExplanation = true,
}: {
  question: Question;
  index: number;
  total: number;
  onAnswered: (correct: boolean, selectedIndex: number) => void;
  onNext: () => void;
  showExplanation?: boolean;
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);

  function choose(i: number) {
    if (revealed) return;
    setSelected(i);
    setRevealed(true);
    onAnswered(i === question.correctIndex, i);
  }

  function highlightKeyword(text: string, kw?: string) {
    if (!kw) return text;
    const parts = text.split(new RegExp(`(${kw})`, "gi"));
    return parts.map((p, i) =>
      p.toLowerCase() === kw.toLowerCase() ? (
        <strong key={i} className="text-primary bg-gold/20 px-1 rounded">{p}</strong>
      ) : (
        <span key={i}>{p}</span>
      ),
    );
  }

  return (
    <div className="bg-card rounded-2xl border border-border p-5 sm:p-6">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-semibold text-muted-foreground">
          Soru {index + 1} / {total}
        </span>
        <div className="flex-1 mx-3 h-1.5 bg-muted rounded-full overflow-hidden">
          <div className="h-full bg-primary transition-all" style={{ width: `${((index + 1) / total) * 100}%` }} />
        </div>
      </div>

      <h2 className="text-lg sm:text-xl font-bold text-foreground mb-4 leading-snug" lang="sv">
        {question.textSv}
      </h2>

      <div className="space-y-2">
        {question.optionsSv.map((opt, i) => {
          const isCorrect = i === question.correctIndex;
          const isSelected = selected === i;
          let cls = "border-border hover:border-primary hover:bg-accent";
          if (revealed) {
            if (isCorrect) cls = "border-success bg-success/10 text-foreground";
            else if (isSelected && !isCorrect) cls = "border-destructive bg-destructive/10 text-foreground";
            else cls = "border-border opacity-60";
          }
          return (
            <button
              key={i}
              onClick={() => choose(i)}
              disabled={revealed}
              className={`w-full text-left p-3 sm:p-4 rounded-xl border-2 transition flex items-start gap-3 ${cls}`}
              lang="sv"
            >
              <span className="font-bold text-primary shrink-0">{String.fromCharCode(65 + i)}.</span>
              <span className="flex-1">{opt}</span>
              {revealed && isCorrect && <Check size={20} className="text-success shrink-0" />}
              {revealed && isSelected && !isCorrect && <X size={20} className="text-destructive shrink-0" />}
            </button>
          );
        })}
      </div>

      {revealed && showExplanation && (
        <div className="mt-4 p-4 rounded-xl bg-muted border border-border animate-in fade-in slide-in-from-bottom-2">
          <div className="text-xs font-bold text-muted-foreground mb-1">AÇIKLAMA</div>
          <p className="text-sm leading-relaxed">
            {highlightKeyword(question.explanationTr, question.keywordSv)}
          </p>
        </div>
      )}

      {revealed && (
        <button
          onClick={onNext}
          className="mt-4 w-full py-3 rounded-xl bg-primary text-primary-foreground font-semibold flex items-center justify-center gap-2 hover:opacity-90"
        >
          {index + 1 === total ? "Sonuçları Gör" : "Sonraki Soru"}
          <ChevronRight size={18} />
        </button>
      )}
    </div>
  );
}
