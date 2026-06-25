import { useEffect, useState } from "react";
import ArticleHero from "@/components/ArticleHero";
import ArticleSection from "@/components/ArticleSection";
import ArticleToc from "@/components/ArticleToc";
import Atmosphere from "@/components/Atmosphere";
import ReadingTools from "@/components/ReadingTools";
import { article } from "@/content/article";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { initReadingPreferences, useReadingStore } from "@/store/useReadingStore";
import { cn } from "@/lib/utils";

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Home() {
  const progress = useScrollProgress();
  const { fontSize, measure } = useReadingStore();
  const [tocOpen, setTocOpen] = useState(false);

  const tocItems = article.sections.map((s) => ({ id: s.id, title: s.title }));
  const activeId = useScrollSpy(tocItems.map((i) => i.id));

  useEffect(() => initReadingPreferences(), []);

  return (
    <div className="min-h-screen bg-[color:var(--bg)] text-[color:var(--fg)]">
      <Atmosphere />
      <ReadingTools progress={progress} />
      <ArticleHero title={article.title} subtitle={article.subtitle} author={article.author} />

      <main className="mx-auto mt-10 max-w-[76rem] px-4 pb-24 sm:px-6 lg:mt-12 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[18rem_1fr]">
          <ArticleToc
            items={tocItems}
            activeId={activeId}
            open={tocOpen}
            setOpen={setTocOpen}
            onNavigate={scrollToId}
          />

          <article
            className={cn(
              "mx-auto w-full rounded-[28px] border border-[color:var(--border)] bg-[color:var(--panel)] px-6 py-10 shadow-[0_24px_80px_rgba(0,0,0,0.35)] sm:px-10 sm:py-12 lg:px-14",
              fontSize === "sm" && "text-[0.98rem]",
              fontSize === "md" && "text-[1.06rem]",
              fontSize === "lg" && "text-[1.14rem]",
              measure === "compact" && "max-w-[46rem]",
              measure === "comfortable" && "max-w-[56rem]",
              measure === "wide" && "max-w-[66rem]",
            )}
          >
            <div className="flex flex-col gap-12">
              {article.sections.map((section) => (
                <ArticleSection key={section.id} section={section} />
              ))}

              <footer className="pt-6">
                <div className="h-px w-full bg-[linear-gradient(to_right,transparent,rgba(255,255,255,0.18),transparent)]" />
                <div className="mt-6 flex flex-col gap-2 text-sm text-[color:var(--muted)]">
                  <p>本文为作者叙述文本的网页排版展示。</p>
                  <p className="font-medium text-[color:var(--fg)]/70">
                    “理解不等于认同，更不等于拯救。”
                  </p>
                </div>
              </footer>
            </div>
          </article>
        </div>
      </main>
    </div>
  );
}
