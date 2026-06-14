import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { Clock, FileText, Users, AlertCircle, CheckCircle2, ExternalLink } from "lucide-react";
import { AVAILABLE_MOCK_EXAMS } from "@/lib/content-stats";
import { seoLinks } from "@/lib/seo";

export const Route = createFileRoute("/nasil-calisir")({
  head: () => ({
    meta: [
      { title: "İsveç Vatandaşlık Sınavı Nasıl Çalışır? — MedborgarskapTR" },
      {
        name: "description",
        content: "Samhällskunskap (medborgarskap) sınavı kuralları, kimler girer, kimler muaf, format ve 2026 tarihleri — Türkçe rehber.",
      },
    ],
    links: seoLinks("/nasil-calisir"),
  }),
  component: Page,
});

function Page() {
  return (
    <Layout>
      <div className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="text-4xl font-bold text-primary mb-3">Nasıl Çalışır</h1>
        <p className="text-muted-foreground mb-10">İsveç vatandaşlık sınavı (medborgarskapsprovet) hakkında bilmeniz gereken her şey.</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-10">
          <Box icon={FileText} label="Soru sayısı" value="~60 çoktan seçmeli" />
          <Box icon={Clock} label="Süre" value="90 dakika" />
          <Box icon={Users} label="Sınav dili" value="İsveççe" />
          <Box icon={AlertCircle} label="Geçme notu" value="UHR tarafından belirlenir" />
        </div>

        <Section title="Kimler sınava girmek zorunda?">
          <p>6 Haziran 2026'dan itibaren İsveç vatandaşlığı için başvuran <strong>16–66 yaş arası</strong> kişilerin çoğu samhällskunskap sınavına girmek zorundadır.</p>
          <ul>
            <li>✓ İsveç dışında doğmuş ve vatandaşlık başvurusu yapanlar</li>
            <li>✓ Anvisningsbrev (yönlendirme mektubu) almış olanlar</li>
          </ul>
        </Section>

        <Section title="Kimler muaf?">
          <ul>
            <li>✓ 16 yaş altı veya 66 yaş üstü</li>
            <li>✓ <strong>SFI D</strong> seviyesini geçmiş olanlar</li>
            <li>✓ İsveç gymnasium (lise) mezunları</li>
            <li>✓ Bazı engelliliğe bağlı durumlar (tıbbi belge ile)</li>
            <li>✓ Nordic ülke vatandaşları (Norveç, Danimarka, Finlandiya, İzlanda)</li>
          </ul>
          <p className="text-sm text-muted-foreground">Muafiyet kararı Migrationsverket tarafından verilir.</p>
        </Section>

        <Section title="Sınav formatı">
          <ul>
            <li>📝 Yaklaşık 60 çoktan seçmeli soru, her soruda 4 şık</li>
            <li>⏱️ Toplam süre: 90 dakika</li>
            <li>🇸🇪 Tüm sorular İsveççedir</li>
            <li>📄 Kâğıt üzerinde yapılır (digital değil)</li>
            <li>🏢 UHR (Universitets- och högskolerådet) tarafından düzenlenir</li>
            <li>📅 İlk pilot sınav: <strong>15 Ağustos 2026, Stockholm</strong> (ücretsiz)</li>
            <li>💰 Sonraki sınavlar için tahmini ücret: ~2.000 kr</li>
          </ul>
        </Section>

        <Section title="Önerilen çalışma planı">
          <p>Her gün <strong>30 dakika</strong>, <strong>2–4 hafta</strong> sürekli çalışma çoğu kişi için yeterlidir:</p>
          <ul>
            <li>1. Hafta: 1–4. bölümler — özet oku + bölüm quizleri</li>
            <li>2. Hafta: 5–9. bölümler — özet oku + bölüm quizleri</li>
            <li>3. Hafta: 10–13. bölümler + tekrar</li>
            <li>4. Hafta: {AVAILABLE_MOCK_EXAMS} deneme sınavı, yanlışlar üzerinde çalış</li>
          </ul>
        </Section>

        <Section title="Resmi kaynak">
          <p>Sınavın temel aldığı resmi içerik <strong>Sverige i fokus</strong> başlıklı UHR yayınıdır:</p>
          <a href="https://www.uhr.se/medborgarskapsprovet/utbildningsmaterial/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-primary font-semibold hover:underline">
            uhr.se — Utbildningsmaterial <ExternalLink size={14} />
          </a>
        </Section>

        <div className="mt-10 p-6 bg-primary text-primary-foreground rounded-2xl text-center">
          <CheckCircle2 className="mx-auto mb-3 text-gold" size={32} />
          <h2 className="text-xl font-bold mb-2">Hazır mısın?</h2>
          <p className="text-primary-foreground/80 mb-4">15 soruyu ücretsiz dene, paket almadan platformu tanı.</p>
          <Link to="/ucretsiz-dene" className="inline-block bg-gold text-gold-foreground font-semibold px-5 py-2.5 rounded-lg hover:opacity-90">
            Ücretsiz Dene
          </Link>
        </div>
      </div>
    </Layout>
  );
}

function Box({ icon: Icon, label, value }: { icon: typeof Clock; label: string; value: string }) {
  return (
    <div className="bg-card border border-border rounded-xl p-4 flex items-start gap-3">
      <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
        <Icon size={18} />
      </div>
      <div>
        <div className="text-xs text-muted-foreground">{label}</div>
        <div className="font-bold text-primary">{value}</div>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-8">
      <h2 className="text-xl font-bold text-primary mb-3">{title}</h2>
      <div className="prose-tr text-foreground/90">{children}</div>
    </div>
  );
}
