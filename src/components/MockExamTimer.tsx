import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

export function MockExamTimer({ minutes, onExpire }: { minutes: number; onExpire: () => void }) {
  const [seconds, setSeconds] = useState(minutes * 60);
  const [paused, setPaused] = useState(false);
  const expiredRef = useRef(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => {
      setSeconds((s) => {
        if (s <= 1 && !expiredRef.current) {
          expiredRef.current = true;
          onExpire();
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [paused, onExpire]);

  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");
  const low = seconds < 5 * 60;

  return (
    <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg font-mono font-bold ${low ? "bg-destructive/10 text-destructive" : "bg-primary/10 text-primary"}`}>
      <span>{mm}:{ss}</span>
      <button onClick={() => setPaused(!paused)} className="p-1 hover:bg-background rounded" aria-label={paused ? "Devam" : "Duraklat"}>
        {paused ? <Play size={14} /> : <Pause size={14} />}
      </button>
    </div>
  );
}
