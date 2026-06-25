import { ArrowDown } from "lucide-react";

type Props = {
  title: string;
  subtitle: string;
  author: string;
};

export default function ArticleHero({ title, subtitle, author }: Props) {
  return (
    <header className="relative mx-auto max-w-[76rem] px-4 pt-16 sm:px-6 sm:pt-20 lg:px-10 lg:pt-24">
      <div className="relative overflow-hidden rounded-[28px] border border-[color:var(--border)] bg-[color:var(--panel)] shadow-[0_24px_80px_rgba(0,0,0,0.35)]">
        <div className="absolute inset-0 opacity-[0.75] [background:radial-gradient(900px_420px_at_18%_18%,rgba(205,156,96,0.22),transparent_55%),radial-gradient(760px_420px_at_85%_28%,rgba(183,68,98,0.18),transparent_60%)]" />
        <div className="relative px-6 py-12 sm:px-10 sm:py-14 lg:px-14 lg:py-16">
          <div className="flex flex-col gap-6">
            <div className="max-w-[62rem]">
              <p className="text-xs font-medium tracking-[0.24em] text-[color:var(--muted)]">
                LONGFORM · ESSAY
              </p>
              <h1 className="mt-4 text-balance font-[var(--font-display)] text-[2.15rem] leading-[1.08] text-[color:var(--fg)] sm:text-[2.7rem] lg:text-[3.4rem]">
                {title}
              </h1>
              <p className="mt-5 max-w-[52rem] font-[var(--font-serif)] text-[1.03rem] leading-[1.9] text-[color:var(--fg)]/90 sm:text-[1.1rem]">
                {subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-[color:var(--muted)]">
              <span className="font-medium text-[color:var(--fg)]/80">{author}</span>
              <span className="h-4 w-px bg-[color:var(--border)]" />
              <span>建议桌面端阅读</span>
              <span className="h-4 w-px bg-[color:var(--border)]" />
              <span>可切换主题 / 字号 / 行宽</span>
            </div>

            <div className="mt-2 inline-flex w-fit items-center gap-2 rounded-full border border-[color:var(--border)] bg-[color:var(--panel-2)] px-4 py-2 text-xs font-medium tracking-[0.18em] text-[color:var(--muted)]">
              <ArrowDown className="h-4 w-4" />
              <span>向下开始阅读</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

