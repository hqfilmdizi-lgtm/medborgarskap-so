import { Link } from "@tanstack/react-router";
import { Lock } from "lucide-react";

export function SubscriptionGate({ children }: { children?: React.ReactNode }) {
  return (
    <div className="rounded-2xl border-2 border-dashed border-gold/60 bg-gradient-to-b from-gold/10 to-transparent p-6 sm:p-8 text-center">
      <div className="w-12 h-12 mx-auto rounded-full bg-primary text-gold flex items-center justify-center mb-3">
        <Lock size={20} />
      </div>
      <h3 className="font-bold text-primary mb-1">Bu içerik paket gerektirir</h3>
      <p className="text-sm text-muted-foreground mb-4">
        {children || "Tüm bölümlere ve soru bankasının tamamına erişmek için bir paket seçin."}
      </p>
      <Link to="/paketler" className="inline-block bg-gold text-gold-foreground font-semibold px-5 py-2.5 rounded-lg hover:opacity-90">
        Paketleri Gör
      </Link>
    </div>
  );
}
