import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { supabase } from "@/integrations/supabase/client";
import { useState } from "react";

export const Route = createFileRoute("/sifre-sifirla")({
  head: () => ({ meta: [{ title: "Yeni Şifre — MedborgarskapTR" }] }),
  component: Page,
});

function Page() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr(""); setMsg(""); setSubmitting(true);
    if (password.length < 6) { setErr("Şifre en az 6 karakter olmalı."); setSubmitting(false); return; }
    const { error } = await supabase.auth.updateUser({ password });
    setSubmitting(false);
    if (error) setErr(error.message);
    else {
      setMsg("Şifre güncellendi. Yönlendiriliyorsun…");
      setTimeout(() => navigate({ to: "/panel" }), 1500);
    }
  }

  return (
    <Layout>
      <div className="mx-auto max-w-md px-4 py-12">
        <h1 className="text-3xl font-bold text-primary mb-2">Yeni Şifre Belirle</h1>
        <form onSubmit={submit} className="space-y-4 bg-card border border-border rounded-2xl p-6 mt-6">
          <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="w-full p-3 border border-input rounded-lg bg-background" placeholder="Yeni şifre (en az 6 karakter)" />
          {msg && <div className="text-sm text-success bg-success/10 p-2 rounded">{msg}</div>}
          {err && <div className="text-sm text-destructive bg-destructive/10 p-2 rounded">{err}</div>}
          <button type="submit" disabled={submitting} className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:opacity-90 disabled:opacity-50">
            {submitting ? "Güncelleniyor…" : "Şifreyi Güncelle"}
          </button>
        </form>
      </div>
    </Layout>
  );
}
