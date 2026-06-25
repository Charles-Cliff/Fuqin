import { useEffect } from "react";
import { List, X } from "lucide-react";
import { cn } from "@/lib/utils";

type TocItem = { id: string; title: string };

type Props = {
  items: TocItem[];
  activeId: string | null;
  open: boolean;
  setOpen: (open: boolean) => void;
  onNavigate: (id: string) => void;
};

export default function ArticleToc({ items, activeId, open, setOpen, onNavigate }: Props) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    if (!open) return;
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, setOpen]);

  return (
    <>
      <button
        type="button"
        className="fixed bottom-5 left-5 z-40 inline-flex items-center gap-2 rounded-full border border-[color:var(--border)] bg-[color:var(--panel)] px-4 py-2 text-sm font-medium text-[color:var(--fg)] shadow-[0_18px_40px_rgba(0,0,0,0.35)] backdrop-blur lg:hidden"
        onClick={() => setOpen(true)}
      >
        <List className="h-4 w-4" />
        <span>目录</span>
      </button>

      <aside className="hidden lg:block">
        <div className="sticky top-24">
          <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--panel)] p-5 shadow-[0_14px_40px_rgba(0,0,0,0.28)]">
            <p className="text-xs font-semibold tracking-[0.2em] text-[color:var(--muted)]">CONTENTS</p>
            <nav className="mt-4 flex flex-col gap-1.5">
              {items.map((it) => (
                <button
                  key={it.id}
                  type="button"
                  className={cn(
                    "group rounded-xl px-3 py-2 text-left text-sm leading-snug text-[color:var(--muted)] transition hover:bg-[color:var(--panel-2)] hover:text-[color:var(--fg)]",
                    activeId === it.id && "bg-[color:var(--panel-2)] text-[color:var(--fg)]",
                  )}
                  onClick={() => onNavigate(it.id)}
                >
                  <span className="block font-medium">{it.title}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>
      </aside>

      <div
        className={cn(
          "fixed inset-0 z-50 flex items-end justify-center bg-black/45 px-4 pb-6 backdrop-blur-sm transition lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        onClick={() => setOpen(false)}
        role="dialog"
        aria-modal="true"
      >
        <div
          className={cn(
            "w-full max-w-[32rem] translate-y-2 rounded-3xl border border-[color:var(--border)] bg-[color:var(--panel)] p-5 shadow-[0_24px_80px_rgba(0,0,0,0.45)] transition",
            open ? "translate-y-0" : "translate-y-2",
          )}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold tracking-[0.2em] text-[color:var(--muted)]">目录</p>
            <button
              type="button"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[color:var(--border)] bg-[color:var(--panel-2)] text-[color:var(--fg)]"
              onClick={() => setOpen(false)}
              aria-label="关闭目录"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <nav className="mt-4 max-h-[62vh] overflow-auto pr-1">
            <div className="flex flex-col gap-1.5">
              {items.map((it) => (
                <button
                  key={it.id}
                  type="button"
                  className={cn(
                    "rounded-2xl px-4 py-3 text-left text-sm leading-snug text-[color:var(--muted)] transition hover:bg-[color:var(--panel-2)] hover:text-[color:var(--fg)]",
                    activeId === it.id && "bg-[color:var(--panel-2)] text-[color:var(--fg)]",
                  )}
                  onClick={() => {
                    onNavigate(it.id);
                    setOpen(false);
                  }}
                >
                  {it.title}
                </button>
              ))}
            </div>
          </nav>
        </div>
      </div>
    </>
  );
}

