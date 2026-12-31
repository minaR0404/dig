import Link from "next/link";
import type { RoadmapStage } from "@/lib/roadmap";

/** 枝。左の縦線と横線を引き、最初と最後の行は線の端をそろえる（1.125rem = 1行目の中央） */
const BRANCH =
  "relative py-0.5 pl-6 before:absolute before:left-0 before:top-[1.125rem] before:w-4 before:border-t before:border-muted/60 " +
  "after:absolute after:inset-y-0 after:left-0 after:border-l after:border-muted/60 last:after:bottom-auto last:after:h-[1.125rem] " +
  "sm:first:after:top-[1.125rem] sm:only:after:hidden sm:last:first:after:hidden";

/** 学習の全体像: 段 → 分野 → 章 のツリー */
export function Roadmap({ stages }: { stages: RoadmapStage[] }) {
  return (
    <ol>
      {stages.map((s, i) => {
        const next = stages[i + 1];
        return (
          <li key={s.title} className={`sm:flex ${s.side ? "mt-2 border-t border-dashed border-line pt-6" : ""}`}>
            <div className="relative shrink-0 sm:w-36 sm:pb-8">
              <div
                className={`relative z-10 flex h-9 items-center gap-2 rounded-md px-3 font-bold ${
                  s.side ? "border border-line bg-bg" : "bg-accent text-bg"
                }`}
              >
                {!s.side && <span className="text-xs tabular-nums opacity-80">{i + 1}</span>}
                {s.title}
              </div>
              <p className="mt-1.5 inline-block bg-bg text-xs text-muted sm:relative sm:z-10 sm:pr-1">{s.hint}</p>
              {next && !next.side && (
                <svg
                  className="absolute bottom-0 left-[4.25rem] hidden h-7 w-2 text-accent sm:block"
                  viewBox="0 0 8 28"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden
                >
                  <path d="M4 0v26M1 22l3 4 3-4" />
                </svg>
              )}
            </div>
            <div className="hidden h-px w-5 shrink-0 translate-y-[1.125rem] bg-muted/60 sm:block" />
            <ul className="mb-7 ml-4 mt-1 min-w-0 flex-1 sm:mb-6 sm:ml-0 sm:mt-0">
              {s.topics.map((t) => (
                <li key={t.title} className={BRANCH}>
                  <div className="py-1 sm:flex sm:gap-4">
                    <span className="block shrink-0 font-medium leading-6 sm:w-32">
                      {t.href ? (
                        <Link href={t.href} className="hover:text-accent">
                          {t.title}
                        </Link>
                      ) : (
                        t.title
                      )}
                    </span>
                    <ul className="flex flex-wrap gap-x-4 text-sm leading-6 text-fg-2">
                      {t.chapters.map((c) => (
                        <li key={c.href}>
                          <Link href={c.href} className="hover:text-accent">
                            {c.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
              {s.future.map((f) => (
                <li key={f} className={`${BRANCH} text-muted`}>
                  <div className="py-1 leading-6">
                    {f}
                    <span className="ml-2 rounded border border-dashed border-muted/60 px-1.5 py-0.5 text-[11px]">これから</span>
                  </div>
                </li>
              ))}
            </ul>
          </li>
        );
      })}
    </ol>
  );
}
