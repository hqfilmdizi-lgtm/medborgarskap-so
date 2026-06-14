import { Link } from "@tanstack/react-router";
import type { Package } from "@/data/packages";
import { Check } from "lucide-react";

export function PricingCard({ pkg, onSelect, ctaLabel = "Paketi Seç" }: {
  pkg: Package;
  onSelect?: (id: Package["id"]) => void;
  ctaLabel?: string;
}) {
  const isPopular = pkg.popular;
  return (
    <div className={`relative rounded-2xl border bg-card p-6 flex flex-col ${
      isPopular ? "border-gold shadow-lg shadow-gold/20 ring-1 ring-gold/40" : "border-border"
    }`}>
      {isPopular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gold text-gold-foreground text-xs font-bold px-3 py-1 rounded-full">
          EN POPÜLER
        </div>
      )}
      <h3 className="text-xl font-bold text-primary">{pkg.name}</h3>
      <div className="mt-3 flex items-baseline gap-1">
        <span className="text-4xl font-bold">{pkg.price}</span>
        <span className="text-muted-foreground">kr</span>
      </div>
      <p className="text-sm text-muted-foreground">{pkg.durationDays} gün erişim</p>
      <ul className="mt-5 space-y-2 text-sm flex-1">
        {pkg.features.map((f) => (
          <li key={f} className="flex items-start gap-2">
            <Check size={16} className="text-success mt-0.5 shrink-0" />
            <span>{f}</span>
          </li>
        ))}
      </ul>
      {onSelect ? (
        <button
          onClick={() => onSelect(pkg.id)}
          className={`mt-6 w-full py-2.5 rounded-lg font-semibold transition ${
            isPopular ? "bg-gold text-gold-foreground hover:opacity-90" : "bg-primary text-primary-foreground hover:opacity-90"
          }`}
        >
          {ctaLabel}
        </button>
      ) : (
        <Link
          to="/paketler"
          className={`mt-6 w-full py-2.5 rounded-lg font-semibold transition text-center ${
            isPopular ? "bg-gold text-gold-foreground hover:opacity-90" : "bg-primary text-primary-foreground hover:opacity-90"
          }`}
        >
          {ctaLabel}
        </Link>
      )}
    </div>
  );
}
