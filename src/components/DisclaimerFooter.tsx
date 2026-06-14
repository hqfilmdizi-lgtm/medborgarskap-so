import { Link } from "@tanstack/react-router";

export function DisclaimerFooter() {
  return (
    <footer className="mt-16 border-t border-border bg-muted/50">
      <div className="mx-auto max-w-6xl px-4 py-10 grid gap-8 md:grid-cols-3 text-sm">
        <div>
          <h3 className="font-bold text-primary mb-2">MedborgarskapTR</h3>
          <p className="text-muted-foreground">
            İsveç vatandaşlık sınavına Türkçe hazırlık platformu. Sverige i fokus temelli içerik,
            İsveççe soru bankası.
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Bağlantılar</h4>
          <ul className="space-y-1 text-muted-foreground">
            <li><Link to="/nasil-calisir" className="hover:text-primary">Nasıl Çalışır</Link></li>
            <li><Link to="/paketler" className="hover:text-primary">Paketler</Link></li>
            <li><Link to="/sss" className="hover:text-primary">Sıkça Sorulan Sorular</Link></li>
            <li><Link to="/rehber" className="hover:text-primary">Sınav Rehberleri</Link></li>
            <li><Link to="/ucretsiz-dene" className="hover:text-primary">Ücretsiz Dene</Link></li>
            <li><Link to="/gizlilik" className="hover:text-primary">Gizlilik Politikası</Link></li>
            <li><Link to="/kosullar" className="hover:text-primary">Kullanım Koşulları</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Resmi Kaynaklar</h4>
          <ul className="space-y-1 text-muted-foreground">
            <li><a href="https://www.uhr.se/medborgarskapsprovet/" target="_blank" rel="noopener noreferrer" className="hover:text-primary">uhr.se — Medborgarskapsprovet</a></li>
            <li><a href="https://www.migrationsverket.se" target="_blank" rel="noopener noreferrer" className="hover:text-primary">migrationsverket.se</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border bg-background">
        <div className="mx-auto max-w-6xl px-4 py-4 text-xs text-muted-foreground text-center">
          <p>
            <strong>Yasal uyarı:</strong> MedborgarskapTR, Migrationsverket veya UHR ile bağlantılı değildir.
            Bu bir hazırlık platformudur. Resmi kaynak: uhr.se — Sverige i fokus.
          </p>
          <p className="mt-2">© {new Date().getFullYear()} MedborgarskapTR</p>
        </div>
      </div>
    </footer>
  );
}
