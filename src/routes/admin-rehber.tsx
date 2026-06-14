import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { GuideSectionRenderer } from "@/components/GuideContent";
import { useAuth } from "@/lib/auth";
import {
  adminListGuides,
  adminGenerateGuideDraft,
  adminSetGuideStatus,
  adminDeleteGuide,
} from "@/lib/guides.functions";
import type { GuideAdminRow } from "@/lib/guide-types";
import { useEffect, useState } from "react";
import {
  Shield,
  Sparkles,
  Loader2,
  CheckCircle2,
  XCircle,
  Eye,
  Trash2,
  Globe,
  EyeOff,
  FileText,
} from "lucide-react";

export const Route = createFileRoute("/admin-rehber")({
  head: () => ({ meta: [{ title: "AI Rehber — Admin" }] }),
  component: Page,
});

function Page() {
  const { user, isAdmin, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [access, setAccess] = useState<"loading" | "ok" | "denied">("loading");
  const [guides, setGuides] = useState<GuideAdminRow[]>([]);
  const [topic, setTopic] = useState("");
  const [generating, setGenerating] = useState(false);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [preview, setPreview] = useState<GuideAdminRow | null>(null);

  async function refresh() {
    const rows = await adminListGuides();
    setGuides(rows);
  }

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      navigate({ to: "/giris" });
      return;
    }
    if (!isAdmin) {
      setAccess("denied");
      return;
    }
    (async () => {
      try {
        await refresh();
        setAccess("ok");
      } catch {
        setAccess("denied");
      }
    })();
  }, [authLoading, user, isAdmin, navigate]);

  async function generate() {
    setGenerating(true);
    setMsg("");
    setErr("");
    try {
      const row = await adminGenerateGuideDraft({ data: { topic: topic.trim() || undefined } });
      setMsg(`Taslak üretildi: ${row.title}`);
      setTopic("");
      await refresh();
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Üretim başarısız");
    } finally {
      setGenerating(false);
    }
  }

  async function setStatus(id: string, status: "draft" | "published") {
    setErr("");
    setMsg("");
    try {
      await adminSetGuideStatus({ data: { id, status } });
      setMsg(status === "published" ? "Yayınlandı" : "Taslağa alındı");
      await refresh();
    } catch (e) {
      setErr(e instanceof Error ? e.message : "İşlem başarısız");
    }
  }

  async function remove(id: string, title: string) {
    if (!confirm(`"${title}" silinsin mi?`)) return;
    try {
      await adminDeleteGuide({ data: { id } });
      setMsg("Silindi");
      await refresh();
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Silme başarısız");
    }
  }

  if (authLoading || access === "loading") {
    return (
      <Layout>
        <div className="mx-auto max-w-4xl px-4 py-16 flex justify-center text-muted-foreground">
          <Loader2 className="animate-spin" size={28} />
        </div>
      </Layout>
    );
  }

  if (!user || access === "denied") {
    return (
      <Layout>
        <div className="mx-auto max-w-md px-4 py-16 text-center">
          <Shield className="mx-auto text-muted-foreground mb-4" size={40} />
          <h1 className="text-xl font-bold text-primary mb-2">Erişim yok</h1>
          <Link to="/panel" className="text-primary font-semibold hover:underline">Panele dön</Link>
        </div>
      </Layout>
    );
  }

  const drafts = guides.filter((g) => g.status === "draft");
  const published = guides.filter((g) => g.status === "published");

  return (
    <Layout>
      <div className="mx-auto max-w-5xl px-4 py-8">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold text-gold bg-gold/10 px-3 py-1 rounded-full mb-2">
              <Sparkles size={14} /> AI REHBER ÜRETİMİ
            </div>
            <h1 className="text-3xl font-bold text-primary">Rehber Yönetimi</h1>
            <p className="text-sm text-muted-foreground mt-1">
              AI ile SEO odaklı yeni rehberler üret, önizle, yayınla.
            </p>
          </div>
          <Link to="/admin" className="text-sm text-muted-foreground hover:text-primary">
            ← Admin
          </Link>
        </div>

        {msg && (
          <div className="mb-4 text-sm text-success bg-success/10 border border-success/30 rounded-lg px-4 py-3 flex items-center gap-2">
            <CheckCircle2 size={16} /> {msg}
          </div>
        )}
        {err && (
          <div className="mb-4 text-sm text-destructive bg-destructive/10 border border-destructive/30 rounded-lg px-4 py-3 flex items-center gap-2">
            <XCircle size={16} /> {err}
          </div>
        )}

        <section className="bg-card border border-border rounded-2xl p-5 mb-8">
          <h2 className="font-bold text-primary mb-3 flex items-center gap-2">
            <Sparkles size={18} /> Yeni rehber üret
          </h2>
          <p className="text-xs text-muted-foreground mb-3">
            Konuyu boş bırakırsan AI mevcut rehberlere bakıp eksik bir konu seçer.
          </p>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="Örn: Vatandaşlık başvurusunda gerekli belgeler (opsiyonel)"
              className="flex-1 border border-border rounded-lg px-3 py-2 text-sm bg-background"
              disabled={generating}
            />
            <button
              onClick={generate}
              disabled={generating}
              className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-lg font-semibold text-sm hover:opacity-90 disabled:opacity-50"
            >
              {generating ? <Loader2 className="animate-spin" size={16} /> : <Sparkles size={16} />}
              {generating ? "Üretiliyor… (~20 sn)" : "AI ile Üret"}
            </button>
          </div>
        </section>

        {drafts.length > 0 && (
          <section className="mb-8">
            <h2 className="font-bold text-primary mb-3 flex items-center gap-2">
              <FileText size={18} /> Taslaklar ({drafts.length})
            </h2>
            <div className="space-y-2">
              {drafts.map((g) => (
                <GuideRow
                  key={g.id}
                  guide={g}
                  onPreview={() => setPreview(g)}
                  onPublish={() => setStatus(g.id, "published")}
                  onUnpublish={() => setStatus(g.id, "draft")}
                  onDelete={() => remove(g.id, g.title)}
                />
              ))}
            </div>
          </section>
        )}

        <section>
          <h2 className="font-bold text-primary mb-3 flex items-center gap-2">
            <Globe size={18} /> Yayında ({published.length})
          </h2>
          <div className="space-y-2">
            {published.map((g) => (
              <GuideRow
                key={g.id}
                guide={g}
                onPreview={() => setPreview(g)}
                onPublish={() => setStatus(g.id, "published")}
                onUnpublish={() => setStatus(g.id, "draft")}
                onDelete={() => remove(g.id, g.title)}
              />
            ))}
          </div>
        </section>
      </div>

      {preview && (
        <div
          className="fixed inset-0 bg-black/60 z-50 flex items-start justify-center overflow-y-auto p-4"
          onClick={() => setPreview(null)}
        >
          <div
            className="bg-background rounded-2xl max-w-3xl w-full my-8 p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-start mb-4 gap-4">
              <h2 className="text-2xl font-bold text-primary">{preview.title}</h2>
              <button onClick={() => setPreview(null)} className="text-muted-foreground hover:text-primary">
                ✕
              </button>
            </div>
            <p className="text-sm text-muted-foreground mb-2">
              /{preview.slug} · {preview.readMinutes} dk
            </p>
            <p className="text-sm text-muted-foreground mb-4 italic">{preview.description}</p>
            <p className="text-xs text-muted-foreground mb-6">
              <strong>Keywords:</strong> {preview.keywords}
            </p>
            <div className="prose-tr text-foreground">
              {preview.sections.map((s, i) => (
                <GuideSectionRenderer key={i} section={s} />
              ))}
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}

function GuideRow({
  guide,
  onPreview,
  onPublish,
  onUnpublish,
  onDelete,
}: {
  guide: GuideAdminRow;
  onPreview: () => void;
  onPublish: () => void;
  onUnpublish: () => void;
  onDelete: () => void;
}) {
  return (
    <div className="bg-card border border-border rounded-xl p-4 flex flex-col sm:flex-row sm:items-center gap-3">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-semibold text-primary truncate">{guide.title}</span>
          {guide.generatedByAi && (
            <span className="text-[10px] bg-gold/20 text-gold px-2 py-0.5 rounded-full font-bold">
              AI
            </span>
          )}
        </div>
        <div className="text-xs text-muted-foreground mt-1">
          /{guide.slug} · {new Date(guide.createdAt).toLocaleDateString("tr-TR")}
        </div>
      </div>
      <div className="flex flex-wrap gap-2 shrink-0">
        <button
          onClick={onPreview}
          className="inline-flex items-center gap-1 text-xs px-3 py-1.5 bg-muted rounded-lg font-semibold hover:bg-muted/80"
        >
          <Eye size={14} /> Önizle
        </button>
        {guide.status === "draft" ? (
          <button
            onClick={onPublish}
            className="inline-flex items-center gap-1 text-xs px-3 py-1.5 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90"
          >
            <Globe size={14} /> Yayınla
          </button>
        ) : (
          <button
            onClick={onUnpublish}
            className="inline-flex items-center gap-1 text-xs px-3 py-1.5 bg-muted rounded-lg font-semibold hover:bg-muted/80"
          >
            <EyeOff size={14} /> Taslağa al
          </button>
        )}
        <button
          onClick={onDelete}
          className="inline-flex items-center gap-1 text-xs px-3 py-1.5 bg-destructive/10 text-destructive rounded-lg font-semibold hover:bg-destructive/20"
        >
          <Trash2 size={14} /> Sil
        </button>
      </div>
    </div>
  );
}
