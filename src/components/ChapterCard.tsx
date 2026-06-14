import { Link } from "@tanstack/react-router";
import type { Chapter } from "@/data/chapters";
import * as Icons from "lucide-react";
import { Lock, Check, Zap } from "lucide-react";
import { QUICK_TEST_SIZE } from "@/lib/quick-test";

export function ChapterCard({ chapter, progress, isRead, locked }: {
  chapter: Chapter;
  progress: number;
  isRead: boolean;
  locked?: boolean;
}) {
  const Icon = (Icons[chapter.icon as keyof typeof Icons] as typeof Icons.Landmark) || Icons.BookOpen;

  if (locked) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-card p-5 flex flex-col items-center justify-center gap-3 text-center min-h-[200px]">
        <Lock size={20} className="text-primary" />
        <div>
          <div className="text-xs font-bold text-muted-foreground mb-1">BÖLÜM {chapter.id}</div>
          <h3 className="font-bold text-primary">{chapter.titleTr}</h3>
          <p className="text-xs text-muted-foreground mt-1" lang="sv">{chapter.titleSv}</p>
        </div>
        <Link to="/paketler" className="text-xs bg-gold text-gold-foreground px-3 py-1.5 rounded-lg font-semibold hover:opacity-90">
          Paketleri Gör
        </Link>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-card p-5 flex flex-col gap-3">
      <div className="flex items-start gap-3">
        <div className="w-11 h-11 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
          <Icon size={22} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-muted-foreground">BÖLÜM {chapter.id}</span>
            {isRead && <Check size={14} className="text-success" />}
          </div>
          <h3 className="font-bold text-primary leading-tight">{chapter.titleTr}</h3>
          <p className="text-xs text-muted-foreground" lang="sv">{chapter.titleSv}</p>
        </div>
      </div>

      <div className="h-1.5 bg-muted rounded-full overflow-hidden">
        <div className="h-full bg-gold transition-all" style={{ width: `${progress}%` }} />
      </div>
      <div className="text-xs text-muted-foreground">
        {Math.round(progress)}% tamamlandı · {chapter.questions.length} soru
      </div>

      <div className="grid grid-cols-3 gap-2 mt-1">
        <Link
          to="/bolum/$slug"
          params={{ slug: chapter.slug }}
          className="text-center text-sm py-2 rounded-lg border border-border hover:bg-muted transition"
        >
          Oku
        </Link>
        <Link
          to="/quiz/$slug"
          params={{ slug: chapter.slug }}
          search={{ mode: "quick" }}
          className="text-center text-sm py-2 rounded-lg border border-gold/40 bg-gold/10 text-primary hover:bg-gold/20 transition inline-flex items-center justify-center gap-1"
        >
          <Zap size={14} />
          {QUICK_TEST_SIZE}
        </Link>
        <Link
          to="/quiz/$slug"
          params={{ slug: chapter.slug }}
          search={{ mode: "full" }}
          className="text-center text-sm py-2 rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition"
        >
          Tümü
        </Link>
      </div>
    </div>
  );
}
