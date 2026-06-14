import { useState } from "react";
import { Headphones, ExternalLink, FileText } from "lucide-react";
import { audioUrl, UHR_MATERIAL_PAGE, UHR_PDF_URL, type AudioTrack } from "@/data/uhr-resources";

export function ChapterAudio({ tracks }: { tracks: AudioTrack[] }) {
  const [active, setActive] = useState(0);

  if (tracks.length === 0) {
    return (
      <div className="rounded-xl border border-border bg-muted/50 p-5 text-sm text-muted-foreground">
        Bu bölüm için UHR ses dosyası eşleştirilmedi.{" "}
        <a href={UHR_MATERIAL_PAGE} target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">
          UHR sayfasından dinle
        </a>
      </div>
    );
  }

  const track = tracks[active];

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-gold/30 bg-gradient-to-br from-gold/10 to-transparent p-4 sm:p-5">
        <div className="flex items-start gap-3 mb-4">
          <div className="w-10 h-10 rounded-lg bg-primary text-gold flex items-center justify-center shrink-0">
            <Headphones size={20} />
          </div>
          <div>
            <h3 className="font-bold text-primary">Dinle — Sverige i fokus</h3>
            <p className="text-xs text-muted-foreground mt-1">
              UHR'nin resmi İsveççe ses kaydı. Türkçe özeti okurken dinleyerek sınav diline alış.
            </p>
          </div>
        </div>

        {tracks.length > 1 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {tracks.map((t, i) => (
              <button
                key={t.id}
                onClick={() => setActive(i)}
                className={`text-xs px-3 py-1.5 rounded-lg font-medium transition text-left ${
                  i === active
                    ? "bg-primary text-primary-foreground"
                    : "bg-background border border-border hover:bg-muted text-foreground"
                }`}
              >
                <span className="block">{t.titleTr}</span>
                <span className="block text-[10px] opacity-70" lang="sv">{t.titleSv}</span>
              </button>
            ))}
          </div>
        )}

        <div className="bg-card rounded-xl border border-border p-4">
          <p className="font-semibold text-primary mb-1">{track.titleTr}</p>
          <p className="text-xs text-muted-foreground mb-3" lang="sv">{track.titleSv}</p>
          <audio
            key={track.file}
            controls
            preload="metadata"
            className="w-full h-11 accent-primary"
            src={audioUrl(track.file)}
          >
            Tarayıcınız ses oynatmayı desteklemiyor.
          </audio>
          <p className="text-xs text-muted-foreground mt-2">Kaynak: UHR (Universitets- och högskolerådet)</p>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-3 text-sm">
        <a
          href={UHR_PDF_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 p-3 rounded-xl border border-border hover:bg-muted transition"
        >
          <FileText size={18} className="text-primary shrink-0" />
          <span>
            <span className="font-semibold block">PDF indir</span>
            <span className="text-xs text-muted-foreground" lang="sv">Sverige i fokus</span>
          </span>
        </a>
        <a
          href={UHR_MATERIAL_PAGE}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 p-3 rounded-xl border border-border hover:bg-muted transition"
        >
          <ExternalLink size={18} className="text-primary shrink-0" />
          <span>
            <span className="font-semibold block">UHR materyal sayfası</span>
            <span className="text-xs text-muted-foreground">14 mp3 dosyası</span>
          </span>
        </a>
      </div>
    </div>
  );
}
