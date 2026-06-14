import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { PricingCard } from "@/components/PricingCard";
import { PaymentTestModeBanner } from "@/components/PaymentTestModeBanner";
import { StripeEmbeddedCheckout } from "@/components/StripeEmbeddedCheckout";
import { PACKAGES, type PlanId } from "@/data/packages";
import { seoLinks } from "@/lib/seo";
import { useAuth } from "@/lib/auth";
import { useState } from "react";
import { Shield, Check, X } from "lucide-react";

export const Route = createFileRoute("/paketler")({
  head: () => ({
    meta: [
      { title: "Paketler ve Fiyatlar — MedborgarskapTR" },
      { name: "description", content: "İsveç vatandaşlık sınavı hazırlık paketleri. 7 gün 179 kr, 1 ay 399 kr, 3 ay 649 kr, 1 yıl 949 kr." },
    ],
    links: seoLinks("/paketler"),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": PACKAGES.filter((p) => p.id !== "free").map((p) => ({
            "@type": "Product",
            name: `MedborgarskapTR — ${p.name}`,
            description: p.features.join(", "),
            brand: { "@type": "Brand", name: "MedborgarskapTR" },
            offers: {
              "@type": "Offer",
              price: p.price,
              priceCurrency: "SEK",
              availability: "https://schema.org/InStock",
              url: "https://medborgarskaptr.se/paketler",
            },
          })),
        }),
      },
    ],
  }),
  component: Page,
});

// PlanId → Stripe price lookup_key
const PRICE_LOOKUP: Record<PlanId, string> = {
  "free": "",
  "trial-7": "trial_7",
  "month-1": "month_1",
  "month-3": "month_3",
  "year-1": "year_1",
};

function Page() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [selected, setSelected] = useState<PlanId | null>(null);

  function onSelect(id: PlanId) {
    if (!user) { navigate({ to: "/giris" }); return; }
    setSelected(id);
  }

  return (
    <Layout>
      <PaymentTestModeBanner />
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="text-center mb-12 max-w-2xl mx-auto">
          <h1 className="text-4xl font-bold text-primary">Sana uygun paketi seç</h1>
          <p className="text-muted-foreground mt-3">Ödeme güvenli Stripe altyapısı ile.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {PACKAGES.map((p) => (
            <PricingCard key={p.id} pkg={p} onSelect={onSelect} ctaLabel={user ? "Paketi Seç" : "Giriş Yap ve Seç"} />
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-4 max-w-3xl mx-auto text-sm">
          <div className="flex items-start gap-3 p-4 bg-muted rounded-xl">
            <Shield className="text-success shrink-0" size={20} />
            <div>
              <div className="font-semibold">Güvenli ödeme</div>
              <div className="text-muted-foreground">Kart bilgileriniz Stripe tarafından korunur, bize ulaşmaz.</div>
            </div>
          </div>
          <div className="flex items-start gap-3 p-4 bg-muted rounded-xl">
            <Check className="text-success shrink-0" size={20} />
            <div>
              <div className="font-semibold">1 yıllık pakette uzatma desteği</div>
              <div className="text-muted-foreground">Sınavı geçene kadar destek ekibinden uzatma talep edebilirsiniz.</div>
            </div>
          </div>
        </div>
      </div>

      {selected && user && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setSelected(null)}>
          <div className="bg-background rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between p-4 border-b sticky top-0 bg-background z-10">
              <h3 className="font-bold text-lg">Ödeme</h3>
              <button onClick={() => setSelected(null)} className="p-2 hover:bg-muted rounded-lg"><X size={18} /></button>
            </div>
            <div className="p-2">
              <StripeEmbeddedCheckout
                priceId={PRICE_LOOKUP[selected]}
                customerEmail={user.email}
                returnUrl={`${typeof window !== "undefined" ? window.location.origin : ""}/profil?checkout=success`}
              />
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}
