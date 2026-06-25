import { useMemo, useState } from "react";
import { ArrowUp, Check, Copy, Ruler, SunMoon, Type } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";
import { cn } from "@/lib/utils";
import { useReadingStore } from "@/store/useReadingStore";

type Props = {
  progress: number;
};

function formatPercent(n: number) {
  return `${Math.round(n * 100)}%`;
}

export default function ReadingTools({ progress }: Props) {
  const { toggleTheme } = useTheme();
  const { fontSize, measure, setFontSize, setMeasure } = useReadingStore();
  const [copied, setCopied] = useState(false);

  const fontLabel = useMemo(() => {
    if (fontSize === "sm") return "小";
    if (fontSize === "lg") return "大";
    return "中";
  }, [fontSize]);

  const measureLabel = useMemo(() => {
    if (measure === "compact") return "专注";
    if (measure === "wide") return "舒展";
    return "标准";
  }, [measure]);

  const cycleFont = () => {
    setFontSize(fontSize === "sm" ? "md" : fontSize === "md" ? "lg" : "sm");
  };

  const cycleMeasure = () => {
    setMeasure(measure === "compact" ? "comfortable" : measure === "comfortable" ? "wide" : "compact");
  };

  const copyLink = async () => {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1200);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = url;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1200);
    }
  };

  return (
    <>
      <div className="fixed left-0 top-0 z-50 h-[3px] w-full bg-[color:var(--track)]">
        <div
          className="h-full bg-[linear-gradient(90deg,var(--accent),var(--accent-2))]"
          style={{ width: `${Math.round(progress * 1000) / 10}%` }}
        />
      </div>

      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
        <div className="hidden rounded-full border border-[color:var(--border)] bg-[color:var(--panel)] px-4 py-2 text-xs font-medium tracking-[0.18em] text-[color:var(--muted)] shadow-[0_18px_40px_rgba(0,0,0,0.35)] backdrop-blur sm:inline-flex">
          {formatPercent(progress)} · READING
        </div>

        <div className="flex items-center gap-2 rounded-2xl border border-[color:var(--border)] bg-[color:var(--panel)] p-2 shadow-[0_18px_40px_rgba(0,0,0,0.35)] backdrop-blur">
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[color:var(--panel-2)] text-[color:var(--fg)] transition hover:brightness-110"
            onClick={toggleTheme}
            aria-label="切换主题"
            title="切换主题"
          >
            <SunMoon className="h-5 w-5" />
          </button>

          <button
            type="button"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-[color:var(--panel-2)] px-3 text-[color:var(--fg)] transition hover:brightness-110"
            onClick={cycleFont}
            aria-label="调整字号"
            title="调整字号"
          >
            <Type className="h-5 w-5" />
            <span className="text-xs font-semibold">{fontLabel}</span>
          </button>

          <button
            type="button"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-[color:var(--panel-2)] px-3 text-[color:var(--fg)] transition hover:brightness-110"
            onClick={cycleMeasure}
            aria-label="切换行宽"
            title="切换行宽"
          >
            <Ruler className="h-5 w-5" />
            <span className="text-xs font-semibold">{measureLabel}</span>
          </button>

          <button
            type="button"
            className={cn(
              "inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[color:var(--panel-2)] text-[color:var(--fg)] transition hover:brightness-110",
              copied && "bg-[color:var(--ok)]/20 text-[color:var(--ok)]",
            )}
            onClick={copyLink}
            aria-label="复制链接"
            title={copied ? "已复制" : "复制链接"}
          >
            {copied ? <Check className="h-5 w-5" /> : <Copy className="h-5 w-5" />}
          </button>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[color:var(--panel-2)] text-[color:var(--fg)] transition hover:brightness-110"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="返回顶部"
            title="返回顶部"
          >
            <ArrowUp className="h-5 w-5" />
          </button>
        </div>
      </div>
    </>
  );
}
