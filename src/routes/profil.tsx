import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { useAuth } from "@/lib/auth";

import { createPortalSession } from "@/utils/payments.functions";
import { isStripeManagedSubscription } from "@/lib/subscription-entitlements";
import { getStripeEnvironment } from "@/lib/stripe";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/profil")({
  head: () => ({ meta: [{ title: "Profil — MedborgarskapTR" }] }),
  component: Page,
});

const PLAN_NAMES: Record<string, string> = {
  trial_7: "7 Günlük",
  month_1: "1 Aylık",
  month_3: "3 Aylık",
  year_1: "1 Yıllık",
};

function Page() {
  const { user, logout, isSubscribed, subscription, isAdmin } = useAuth();

  const [portalErr, setPortalErr] = useState("");
  const [opening, setOpening] = useState(false);
  const [checkoutMsg, setCheckoutMsg] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("checkout") === "success") {
      setCheckoutMsg("Ödeme alındı. Paketin birkaç saniye içinde aktifleşir.");
      window.history.replaceState({}, "", window.location.pathname);
    }
  }, []);

  if (!user) {
    return <Layout><div className="mx-auto max-w-md px-4 py-12 text-center"><Link to="/giris" className="text-primary">Giriş yap</Link></div></Layout>;
  }
  const planName = subscription
    ? (PLAN_NAMES[subscription.price_id] || subscription.price_id)
    : isAdmin
      ? "Admin — tam erişim"
      : "Paket yok";
  const endDate = subscription?.current_period_end ? new Date(subscription.current_period_end).toLocaleDateString("tr-TR") : "—";

  const canUseStripePortal = isStripeManagedSubscription(subscription);

  async function openPortal() {
    setOpening(true); setPortalErr("");
    try {
      const r = await createPortalSession({ data: { environment: getStripeEnvironment(), returnUrl: window.location.href } });
      if ("error" in r) throw new Error(r.error);
      window.open(r.url, "_blank");
    } catch (e) {
      setPortalErr(e instanceof Error ? e.message : "Açılamadı");
    } finally { setOpening(false); }
  }

  return (
    <Layout>
      <div className="mx-auto max-w-md px-4 py-12">
        <h1 className="text-3xl font-bold text-primary mb-6">Profil</h1>

        {checkoutMsg && (
          <div className="mb-4 text-sm text-success bg-success/10 border border-success/30 rounded-lg px-4 py-3">
            {checkoutMsg}
          </div>
        )}

        <div className="bg-card border border-border rounded-2xl p-6 space-y-4">
          <Row label="İsim" value={user.name} />
          <Row label="E-posta" value={user.email} />
          <Row label="Aktif paket" value={planName} />
          <Row label="Bitiş tarihi" value={endDate} />
          <Row label="Durum" value={isSubscribed ? (isAdmin ? "Admin ✓" : "Aktif ✓") : "Pasif"} />
          {isAdmin && (
            <Link to="/admin" className="block text-center text-sm text-gold font-semibold hover:underline pt-2">
              Yönetim paneline git →
            </Link>
          )}
          {subscription?.cancel_at_period_end && (
            <div className="text-xs text-amber-600 bg-amber-50 dark:bg-amber-950/30 rounded p-2">
              Abonelik dönem sonunda otomatik bitecek.
            </div>
          )}
        </div>

        <div className="mt-6 flex flex-col gap-2">
          <Link to="/paketler" className="bg-primary text-primary-foreground py-3 rounded-lg font-semibold text-center hover:opacity-90">
            {isSubscribed ? "Paketi yenile / yükselt" : "Paket al"}
          </Link>
          {subscription && canUseStripePortal && (
            <button onClick={openPortal} disabled={opening} className="py-3 border border-border rounded-lg hover:bg-muted disabled:opacity-50">
              {opening ? "Açılıyor…" : "Aboneliği Yönet (Stripe)"}
            </button>
          )}
          {subscription && !canUseStripePortal && (
            <p className="text-xs text-muted-foreground text-center">
              Bu paket yönetici tarafından verildi. Uzatmak için paketler sayfasından yenileyebilir veya destek ile iletişime geçebilirsiniz.
            </p>
          )}
          {portalErr && <div className="text-sm text-destructive">{portalErr}</div>}
          <button onClick={logout} className="py-3 border border-border rounded-lg hover:bg-muted">Çıkış yap</button>
        </div>
      </div>
    </Layout>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-center text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-semibold">{value}</span>
    </div>
  );
}
