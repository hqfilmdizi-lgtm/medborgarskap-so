import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { ChapterCard } from "@/components/ChapterCard";
import { ProgressRing } from "@/components/ProgressRing";
import { SubscriptionGate } from "@/components/SubscriptionGate";
import { useAuth } from "@/lib/auth";

import { CHAPTERS, MOCK_EXAMS } from "@/data/chapters";
import { isFreeChapter, TOTAL_QUESTIONS, TOTAL_CHAPTERS } from "@/lib/content-stats";
import { canAccessMockExam } from "@/lib/subscription-entitlements";
import { useEffect } from "react";
import { Trophy, Target, AlertTriangle, GraduationCap } from "lucide-react";

const PLAN_NAMES: Record<string, string> = { trial_7: "7 Günlük", month_1: "1 Aylık", month_3: "3 Aylık", year_1: "1 Yıllık" };

export const Route = createFileRoute("/panel")({
  head: () => ({ meta: [{ title: "Panel — MedborgarskapTR" }] }),
  component: Page,
});

function Page() {
  const { user, isSubscribed, subscription, isAdmin, loading } = useAuth();
  const navigate = useNavigate();


  useEffect(() => {
    if (!loading && !user) navigate({ to: "/giris" });
  }, [user, loading, navigate]);

  if (!user) {
    return (
      <Layout>
        <div className="mx-auto max-w-md px-4 py-12 text-center">
          <p className="text-muted-foreground">Yükleniyor…</p>
        </div>
      </Layout>
    );
  }

  const totalAnswered = Object.values(user.chapterProgress).reduce((a, p) => a + p.answered, 0);
  const totalCorrect = Object.values(user.chapterProgress).reduce((a, p) => a + p.correct, 0);
  const correctRate = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;
  const totalQ = TOTAL_QUESTIONS;
  const overallPct = totalQ > 0 ? Math.min(100, (totalAnswered / totalQ) * 100) : 0;

  const weakest = Object.entries(user.chapterProgress)
    .map(([slug, p]) => ({ slug, rate: p.answered > 0 ? p.correct / p.answered : 1 }))
    .sort((a, b) => a.rate - b.rate)[0];
  const weakestChapter = weakest ? CHAPTERS.find((c) => c.slug === weakest.slug) : null;

  const planName = subscription ? (PLAN_NAMES[subscription.price_id] || subscription.price_id) : null;
  const daysLeft = subscription?.current_period_end
    ? Math.max(0, Math.ceil((new Date(subscription.current_period_end).getTime() - Date.now()) / (24 * 60 * 60 * 1000)))
    : 0;

  return (
    <Layout>
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-primary">Merhaba, {user.name}</h1>
            <p className="text-muted-foreground text-sm mt-1">Çalışmaya devam et — sınava hazırlanıyorsun.</p>
          </div>
          {isSubscribed && planName ? (
            <div className="bg-success/10 text-success px-4 py-2 rounded-lg text-sm font-semibold">
              {planName} · {daysLeft} gün kaldı
            </div>
          ) : (
            <Link to="/paketler" className="bg-gold text-gold-foreground px-4 py-2 rounded-lg text-sm font-semibold hover:opacity-90">
              Paket Al
            </Link>
          )}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-card border border-border rounded-2xl p-5 flex flex-col sm:flex-row items-center gap-4 col-span-2 md:col-span-1">
            <ProgressRing value={overallPct} size={80} stroke={8} />
            <div>
              <div className="text-xs text-muted-foreground">Genel ilerleme</div>
              <div className="font-bold text-primary">{totalAnswered}/{totalQ}</div>
              <div className="text-xs text-muted-foreground">soru çözüldü</div>
            </div>
          </div>
          <Stat icon={Target} label="Doğru oranı" value={`${correctRate}%`} />
          <Stat icon={Trophy} label="Okunan bölüm" value={`${user.readChapters.length}/${TOTAL_CHAPTERS}`} />
          <Stat
            icon={AlertTriangle}
            label="Zayıf bölüm"
            value={weakestChapter?.titleTr || "—"}
            small
          />
        </div>

        {!isSubscribed && (
          <div className="mb-8">
            <SubscriptionGate>
              Şu anda sadece ücretsiz içeriğe erişimin var. Tüm {TOTAL_CHAPTERS} bölüm ve {TOTAL_QUESTIONS}+ soru için paket seç.
            </SubscriptionGate>
          </div>
        )}

        {/* Mock exams */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-primary mb-3">Deneme sınavları</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {MOCK_EXAMS.filter((m) => m.available).map((exam) => {
              const locked = isSubscribed && !canAccessMockExam(subscription, exam.id, isAdmin);
              if (!isSubscribed) {
                return (
                  <div
                    key={exam.id}
                    className="bg-muted border border-dashed border-border rounded-xl p-4 opacity-70"
                  >
                    <GraduationCap size={22} className="text-muted-foreground mb-2" />
                    <div className="font-bold text-muted-foreground">{exam.name}</div>
                    <div className="text-xs text-muted-foreground mt-1">Paket gerekli</div>
                  </div>
                );
              }
              if (locked) {
                return (
                  <Link
                    key={exam.id}
                    to="/paketler"
                    className="bg-muted border border-dashed border-border rounded-xl p-4 hover:bg-muted/80 transition"
                  >
                    <GraduationCap size={22} className="text-muted-foreground mb-2" />
                    <div className="font-bold text-muted-foreground">{exam.name}</div>
                    <div className="text-xs text-muted-foreground mt-1">1 aylık+ paket gerekli</div>
                  </Link>
                );
              }
              return (
                <Link
                  key={exam.id}
                  to="/deneme/$id"
                  params={{ id: exam.id }}
                  className="bg-primary text-primary-foreground rounded-xl p-4 hover:opacity-95 transition"
                >
                  <GraduationCap size={22} className="text-gold mb-2" />
                  <div className="font-bold">{exam.name}</div>
                  <div className="text-xs text-primary-foreground/80 mt-1">60 soru · 90 dk</div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Chapters */}
        <h2 className="text-xl font-bold text-primary mb-4">Bölümler</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CHAPTERS.map((c) => {
            const p = user.chapterProgress[c.slug];
            const progress = p ? Math.min(100, (p.answered / c.questions.length) * 100) : 0;
            const locked = !isSubscribed && !isFreeChapter(c.slug);
            return (
              <ChapterCard
                key={c.slug}
                chapter={c}
                progress={progress}
                isRead={user.readChapters.includes(c.slug)}
                locked={locked}
              />
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/yanlislar" className="px-5 py-2.5 border border-border rounded-lg text-sm hover:bg-muted">
            Yanlış sorularımı gör ({user.wrongAnswerIds.length})
          </Link>
          <Link to="/profil" className="px-5 py-2.5 border border-border rounded-lg text-sm hover:bg-muted">
            Profil
          </Link>
        </div>
      </div>
    </Layout>
  );
}

function Stat({ icon: Icon, label, value, small }: { icon: typeof Target; label: string; value: string; small?: boolean }) {
  return (
    <div className="bg-card border border-border rounded-2xl p-5">
      <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-3">
        <Icon size={18} />
      </div>
      <div className="text-xs text-muted-foreground">{label}</div>
      <div className={`font-bold text-primary ${small ? "text-base" : "text-2xl"}`}>{value}</div>
    </div>
  );
}
