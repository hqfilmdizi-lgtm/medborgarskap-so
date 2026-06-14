import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { useAuth } from "@/lib/auth";
import { getStripeEnvironment } from "@/lib/stripe";
import { PACKAGES, type PlanId } from "@/data/packages";
import {
  adminGetOverview,
  adminGrantPackage,
  adminPing,
  adminRevokePackage,
  adminSearchUsers,
  type AdminUserRow,
} from "@/utils/admin.functions";
import { useEffect, useState } from "react";
import {
  Shield,
  Users,
  Package,
  BookOpen,
  Search,
  Loader2,
  CheckCircle2,
  XCircle,
  Zap,
} from "lucide-react";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin — MedborgarskapTR" }] }),
  component: Page,
});

type Overview = Awaited<ReturnType<typeof adminGetOverview>>;

const PLAN_OPTIONS = PACKAGES.filter((p) => p.id !== "free");

function Page() {
  const { user, isAdmin, subscription, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [access, setAccess] = useState<"loading" | "ok" | "denied">("loading");
  const [overview, setOverview] = useState<Overview | null>(null);

  const [searchQ, setSearchQ] = useState("");
  const [searching, setSearching] = useState(false);
  const [results, setResults] = useState<AdminUserRow[]>([]);

  const [grantEmail, setGrantEmail] = useState("");
  const [grantPlan, setGrantPlan] = useState<Exclude<PlanId, "free">>("year-1");
  const [granting, setGranting] = useState(false);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  const env = getStripeEnvironment();

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      navigate({ to: "/giris" });
      return;
    }
    if (!isAdmin) {
      setAccess("denied");
      return;
    }

    (async () => {
      try {
        await adminPing();
        const data = await adminGetOverview({ data: { environment: env } });
        setOverview(data);
        setAccess("ok");
        setGrantEmail(user.email);
      } catch {
        setAccess("denied");
      }
    })();
  }, [authLoading, user, isAdmin, navigate, env]);

  async function runSearch() {
    if (!searchQ.trim()) return;
    setSearching(true);
    setErr("");
    try {
      const rows = await adminSearchUsers({ data: { query: searchQ.trim(), environment: env } });
      setResults(rows);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Arama başarısız");
    } finally {
      setSearching(false);
    }
  }

  async function grant(email: string, planId: Exclude<PlanId, "free">) {
    setGranting(true);
    setMsg("");
    setErr("");
    try {
      const r = await adminGrantPackage({ data: { email, planId, environment: env } });
      setMsg(`${r.email} → ${planId} paketi verildi. Bitiş: ${new Date(r.endsAt).toLocaleDateString("tr-TR")}`);
      if (searchQ.trim()) await runSearch();
      const data = await adminGetOverview({ data: { environment: env } });
      setOverview(data);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Paket verilemedi");
    } finally {
      setGranting(false);
    }
  }

  async function revoke(email: string) {
    if (!confirm(`${email} paketini iptal etmek istediğine emin misin?`)) return;
    setErr("");
    setMsg("");
    try {
      await adminRevokePackage({ data: { email, environment: env } });
      setMsg(`${email} paketi iptal edildi.`);
      if (searchQ.trim()) await runSearch();
    } catch (e) {
      setErr(e instanceof Error ? e.message : "İptal başarısız");
    }
  }

  if (authLoading || access === "loading") {
    return (
      <Layout>
        <div className="mx-auto max-w-4xl px-4 py-16 flex justify-center text-muted-foreground">
          <Loader2 className="animate-spin" size={28} />
        </div>
      </Layout>
    );
  }

  if (!user || access === "denied") {
    return (
      <Layout>
        <div className="mx-auto max-w-md px-4 py-16 text-center">
          <Shield className="mx-auto text-muted-foreground mb-4" size={40} />
          <h1 className="text-xl font-bold text-primary mb-2">Erişim yok</h1>
          <p className="text-sm text-muted-foreground mb-6">Bu sayfa yalnızca yöneticiler içindir.</p>
          <Link to="/panel" className="text-primary font-semibold hover:underline">Panele dön</Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="mx-auto max-w-4xl px-4 py-8">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold text-gold bg-gold/10 px-3 py-1 rounded-full mb-2">
              <Shield size={14} /> ADMIN
            </div>
            <h1 className="text-3xl font-bold text-primary">Yönetim Paneli</h1>
            <p className="text-sm text-muted-foreground mt-1">{user.email}</p>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/admin-rehber" className="inline-flex items-center gap-1.5 text-sm font-semibold bg-primary text-primary-foreground px-3 py-1.5 rounded-lg hover:opacity-90">
              <BookOpen size={14} /> Rehber Yönetimi
            </Link>
            <Link to="/panel" className="text-sm text-muted-foreground hover:text-primary">← Panel</Link>
          </div>
        </div>

        {!subscription && (
          <div className="mb-6 rounded-xl border border-gold/40 bg-gold/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="font-semibold text-primary">Profilde aktif paket kaydı yok</p>
              <p className="text-xs text-muted-foreground mt-1">Admin olarak tüm içeriğe erişimin var. İstersen kendine de paket kaydı ekleyebilirsin.</p>
            </div>
            <button
              onClick={() => grant(user.email, "year-1")}
              disabled={granting}
              className="shrink-0 inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg font-semibold text-sm hover:opacity-90 disabled:opacity-50"
            >
              <Zap size={16} /> Kendime 1 yıllık ver
            </button>
          </div>
        )}

        {msg && (
          <div className="mb-4 text-sm text-success bg-success/10 border border-success/30 rounded-lg px-4 py-3 flex items-center gap-2">
            <CheckCircle2 size={16} /> {msg}
          </div>
        )}
        {err && (
          <div className="mb-4 text-sm text-destructive bg-destructive/10 border border-destructive/30 rounded-lg px-4 py-3 flex items-center gap-2">
            <XCircle size={16} /> {err}
          </div>
        )}

        {overview && (
          <div className="grid sm:grid-cols-4 gap-3 mb-8">
            {[
              { icon: BookOpen, n: overview.content.chapters, l: "Bölüm" },
              { icon: BookOpen, n: overview.content.questions, l: "Soru" },
              { icon: Users, n: overview.users.total, l: "Kullanıcı" },
              { icon: Package, n: overview.users.activeSubscriptions, l: "Aktif paket" },
            ].map((s) => (
              <div key={s.l} className="bg-card border border-border rounded-xl p-4">
                <s.icon size={18} className="text-gold mb-2" />
                <div className="text-2xl font-bold text-primary">{s.n}</div>
                <div className="text-xs text-muted-foreground">{s.l}</div>
              </div>
            ))}
          </div>
        )}

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <section className="bg-card border border-border rounded-2xl p-5">
            <h2 className="font-bold text-primary mb-4 flex items-center gap-2">
              <Package size={18} /> Paket ver
            </h2>
            <div className="space-y-3">
              <input
                type="email"
                value={grantEmail}
                onChange={(e) => setGrantEmail(e.target.value)}
                placeholder="kullanici@email.com"
                className="w-full border border-border rounded-lg px-3 py-2 text-sm bg-background"
              />
              <select
                value={grantPlan}
                onChange={(e) => setGrantPlan(e.target.value as Exclude<PlanId, "free">)}
                className="w-full border border-border rounded-lg px-3 py-2 text-sm bg-background"
              >
                {PLAN_OPTIONS.map((p) => (
                  <option key={p.id} value={p.id}>{p.name} — {p.durationDays} gün</option>
                ))}
              </select>
              <button
                onClick={() => grant(grantEmail, grantPlan)}
                disabled={granting || !grantEmail.trim()}
                className="w-full py-2.5 bg-primary text-primary-foreground rounded-lg font-semibold text-sm hover:opacity-90 disabled:opacity-50"
              >
                {granting ? "Veriliyor…" : "Paketi aktifleştir"}
              </button>
              <p className="text-xs text-muted-foreground">
                Kullanıcı önce siteye Google veya e-posta ile kayıt olmalı. Ortam: <strong>{env}</strong>
              </p>
            </div>
          </section>

          <section className="bg-card border border-border rounded-2xl p-5">
            <h2 className="font-bold text-primary mb-4 flex items-center gap-2">
              <Search size={18} /> Kullanıcı ara
            </h2>
            <div className="flex gap-2 mb-4">
              <input
                type="text"
                value={searchQ}
                onChange={(e) => setSearchQ(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && runSearch()}
                placeholder="E-posta ara…"
                className="flex-1 border border-border rounded-lg px-3 py-2 text-sm bg-background"
              />
              <button
                onClick={runSearch}
                disabled={searching}
                className="px-4 py-2 bg-muted rounded-lg text-sm font-semibold hover:bg-muted/80 disabled:opacity-50"
              >
                {searching ? "…" : "Ara"}
              </button>
            </div>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {results.length === 0 && (
                <p className="text-xs text-muted-foreground">Sonuç yok — e-posta ile ara.</p>
              )}
              {results.map((r) => (
                <div key={r.id} className="border border-border rounded-lg p-3 text-sm">
                  <div className="font-semibold text-primary">{r.email}</div>
                  <div className="text-xs text-muted-foreground">{r.name || "—"} · {r.role}</div>
                  <div className="text-xs mt-1">
                    {r.subscription
                      ? `${r.subscription.price_id} · ${r.subscription.status} · ${r.subscription.current_period_end ? new Date(r.subscription.current_period_end).toLocaleDateString("tr-TR") : "—"}`
                      : "Paket yok"}
                  </div>
                  <div className="flex gap-2 mt-2">
                    <button
                      onClick={() => { setGrantEmail(r.email ?? ""); setGrantPlan("month-1"); }}
                      className="text-xs text-primary font-semibold hover:underline"
                    >
                      Paket ver
                    </button>
                    {r.subscription && (
                      <button
                        onClick={() => r.email && revoke(r.email)}
                        className="text-xs text-destructive font-semibold hover:underline"
                      >
                        İptal et
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {overview && (
          <section className="bg-card border border-border rounded-2xl p-5">
            <h2 className="font-bold text-primary mb-4">İçerik özeti</h2>
            <p className="text-xs text-muted-foreground mb-4">
              {overview.content.mockExams} deneme sınavı · Sorular kodda (GitHub/Lovable ile güncellenir)
            </p>
            <div className="grid sm:grid-cols-2 gap-2 text-sm">
              {overview.content.chapterRows.map((c) => (
                <div key={c.slug} className="flex justify-between border border-border rounded-lg px-3 py-2">
                  <span>{c.titleTr}</span>
                  <span className="text-muted-foreground">{c.questions} soru</span>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </Layout>
  );
}
