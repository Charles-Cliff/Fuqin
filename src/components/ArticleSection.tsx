import type { ArticleSection as Section } from "@/content/article";

type Props = {
  section: Section;
};

export default function ArticleSection({ section }: Props) {
  return (
    <section id={section.id} className="scroll-mt-28">
      <div className="relative">
        <div className="absolute -left-4 top-2 hidden h-[calc(100%-8px)] w-px bg-[linear-gradient(to_bottom,transparent,rgba(255,255,255,0.18),transparent)] lg:block" />
        <h2 className="text-balance font-[var(--font-display)] text-[1.45rem] leading-[1.25] text-[color:var(--fg)] sm:text-[1.65rem]">
          {section.title}
        </h2>
      </div>

      <div className="mt-6 flex flex-col gap-5">
        {section.blocks.map((b) => {
          if (b.type === "quote") {
            return (
              <blockquote
                key={b.id}
                className="relative overflow-hidden rounded-2xl border border-[color:var(--border)] bg-[color:var(--panel)] px-5 py-4 shadow-[0_16px_44px_rgba(0,0,0,0.22)]"
              >
                <div className="absolute inset-0 opacity-[0.8] [background:radial-gradient(650px_280px_at_20%_30%,rgba(205,156,96,0.20),transparent_60%),radial-gradient(520px_240px_at_80%_40%,rgba(183,68,98,0.16),transparent_60%)]" />
                <p className="relative font-[var(--font-serif)] text-[1.02rem] leading-[1.85] text-[color:var(--fg)]/90">
                  {b.text}
                </p>
              </blockquote>
            );
          }

          return (
            <p
              key={b.id}
              className="font-[var(--font-serif)] text-[color:var(--fg)]/85 [text-wrap:pretty] leading-[2.05]"
            >
              {b.text}
            </p>
          );
        })}
      </div>
    </section>
  );
}

