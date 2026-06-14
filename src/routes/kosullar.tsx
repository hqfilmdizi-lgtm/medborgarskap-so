import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";

export const Route = createFileRoute("/kosullar")({
  head: () => ({ meta: [{ title: "Kullanım Koşulları — MedborgarskapTR" }] }),
  component: Page,
});

function Page() {
  return (
    <Layout>
      <div className="mx-auto max-w-3xl px-4 py-12 prose-tr text-foreground">
        <h1 className="text-3xl font-bold text-primary mb-6">Kullanım Koşulları</h1>

        <h2>Hizmet</h2>
        <p>
          MedborgarskapTR, İsveç vatandaşlık sınavına (samhällskunskap) hazırlık amaçlı bir eğitim platformudur.
          Resmi sınav kurumu (UHR) veya Migrationsverket ile bağlantılı değildir.
        </p>

        <h2>Abonelik</h2>
        <p>
          Ücretli paketler belirtilen süre boyunca tüm içeriğe erişim sağlar.
          Ödemeler Stripe üzerinden yapılır. İade koşulları paket sayfasında belirtilmiştir.
        </p>

        <h2>Sorumluluk</h2>
        <p>
          Platform eğitim amaçlıdır; sınavı geçme garantisi verilmez.
          Resmi bilgiler için her zaman uhr.se ve migrationsverket.se kaynaklarına başvurun.
        </p>

        <h2>Hesap</h2>
        <p>
          Hesap bilgilerinizin güvenliğinden siz sorumlusunuz.
          Platformu yasadışı amaçlarla kullanmak yasaktır.
        </p>

        <p className="text-sm text-muted-foreground mt-8">
          Kayıt olarak <Link to="/gizlilik" className="text-primary hover:underline">Gizlilik Politikası</Link>'nı kabul etmiş olursunuz.
        </p>
        <p className="text-sm text-muted-foreground">Son güncelleme: Haziran 2026</p>
      </div>
    </Layout>
  );
}
