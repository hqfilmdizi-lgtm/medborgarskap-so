import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { useAuth } from "@/lib/auth";
import { useState, useEffect } from "react";

export const Route = createFileRoute("/giris")({
  head: () => ({ meta: [{ title: "Giriş — MedborgarskapTR" }] }),
  component: Page,
});

function Page() {
  const { login, loginWithGoogle, user } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => { if (user) navigate({ to: "/panel" }); }, [user, navigate]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(""); setSubmitting(true);
    const r = await login(email, password);
    setSubmitting(false);
    if (!r.ok) setError(r.error || "Giriş başarısız");
    else navigate({ to: "/panel" });
  }

  return (
    <Layout>
      <div className="mx-auto max-w-md px-4 py-12">
        <h1 className="text-3xl font-bold text-primary mb-2">Giriş Yap</h1>
        <p className="text-muted-foreground mb-6 text-sm">Hesabınıza erişin ve çalışmaya devam edin.</p>

        <button onClick={loginWithGoogle} className="w-full border border-border rounded-lg py-3 font-semibold bg-card hover:bg-muted mb-4 flex items-center justify-center gap-2">
          <svg width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
          Google ile devam et
        </button>

        <div className="flex items-center gap-2 my-4 text-xs text-muted-foreground"><div className="flex-1 border-t"/>veya<div className="flex-1 border-t"/></div>

        <form onSubmit={submit} className="space-y-4 bg-card border border-border rounded-2xl p-6">
          <div>
            <label className="block text-sm font-semibold mb-1">E-posta</label>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full p-3 border border-input rounded-lg bg-background" placeholder="ornek@email.com" />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1">Şifre</label>
            <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="w-full p-3 border border-input rounded-lg bg-background" placeholder="••••••••" />
          </div>
          {error && <div className="text-sm text-destructive bg-destructive/10 p-2 rounded">{error}</div>}
          <button type="submit" disabled={submitting} className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:opacity-90 disabled:opacity-50">
            {submitting ? "Giriş yapılıyor…" : "Giriş Yap"}
          </button>
          <Link to="/sifre-unuttum" className="block text-center text-xs text-muted-foreground hover:text-primary">Şifreni mi unuttun?</Link>
        </form>

        <p className="text-center text-sm mt-4 text-muted-foreground">
          Hesabın yok mu? <Link to="/kayit" className="text-primary font-semibold hover:underline">Kayıt ol</Link>
        </p>
      </div>
    </Layout>
  );
}
