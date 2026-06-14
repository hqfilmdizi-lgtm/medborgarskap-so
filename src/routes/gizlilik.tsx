import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";

export const Route = createFileRoute("/gizlilik")({
  head: () => ({ meta: [{ title: "Gizlilik Politikası — MedborgarskapTR" }] }),
  component: Page,
});

function Page() {
  return (
    <Layout>
      <div className="mx-auto max-w-3xl px-4 py-12 prose-tr text-foreground">
        <h1 className="text-3xl font-bold text-primary mb-6">Gizlilik Politikası</h1>

        <h2>Toplanan veriler</h2>
        <p>
          Kayıt sırasında e-posta adresiniz ve isminiz; ödeme sırasında Stripe üzerinden işlem bilgileri toplanır.
          Kart bilgileriniz bize ulaşmaz, Stripe tarafından işlenir.
        </p>

        <h2>Çalışma verileri</h2>
        <p>
          Bölüm okuma durumu, quiz sonuçları ve yanlış cevaplar tarayıcınızda (localStorage) saklanır.
          Giriş yaptığınızda bu veriler hesabınıza aktarılır.
        </p>

        <h2>Verilerin kullanımı</h2>
        <p>
          Verileriniz yalnızca hizmeti sunmak, aboneliğinizi yönetmek ve platformu geliştirmek için kullanılır.
          Verileriniz üçüncü taraflara satılmaz.
        </p>

        <h2>İletişim</h2>
        <p>
          Gizlilik ile ilgili sorularınız için: info@medborgarskaptr.se
        </p>

        <p className="text-sm text-muted-foreground mt-8">Son güncelleme: Haziran 2026</p>
      </div>
    </Layout>
  );
}
