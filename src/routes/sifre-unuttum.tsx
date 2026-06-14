import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { useAuth } from "@/lib/auth";
import { useState } from "react";

export const Route = createFileRoute("/sifre-unuttum")({
  head: () => ({ meta: [{ title: "Şifre Sıfırla — MedborgarskapTR" }] }),
  component: Page,
});

function Page() {
  const { resetPassword } = useAuth();
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setMsg(""); setErr(""); setSubmitting(true);
    const r = await resetPassword(email);
    setSubmitting(false);
    if (r.ok) setMsg("Eğer bu e-posta kayıtlıysa sıfırlama bağlantısı gönderildi.");
    else setErr(r.error || "İşlem başarısız");
  }

  return (
    <Layout>
      <div className="mx-auto max-w-md px-4 py-12">
        <h1 className="text-3xl font-bold text-primary mb-2">Şifremi Unuttum</h1>
        <p className="text-muted-foreground mb-6 text-sm">E-postanı gir, sıfırlama bağlantısı gönderelim.</p>
        <form onSubmit={submit} className="space-y-4 bg-card border border-border rounded-2xl p-6">
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full p-3 border border-input rounded-lg bg-background" placeholder="ornek@email.com" />
          {msg && <div className="text-sm text-success bg-success/10 p-2 rounded">{msg}</div>}
          {err && <div className="text-sm text-destructive bg-destructive/10 p-2 rounded">{err}</div>}
          <button type="submit" disabled={submitting} className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:opacity-90 disabled:opacity-50">
            {submitting ? "Gönderiliyor…" : "Sıfırlama Bağlantısı Gönder"}
          </button>
        </form>
        <p className="text-center text-sm mt-4 text-muted-foreground">
          <Link to="/giris" className="text-primary hover:underline">Girişe dön</Link>
        </p>
      </div>
    </Layout>
  );
}
