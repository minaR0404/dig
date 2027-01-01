import Link from "next/link";
import type { RoadmapStage, RoadmapTopic } from "@/lib/roadmap";

/** 分野1つ分の高さと、幹から分野までの枝の幅（px）。枝の曲線の計算に使う */
const ROW = 56;
const BRANCH = 72;

/**
 * 学習の全体像。中央の幹に段が並び、左右に分野が枝分かれする。
 * 狭い画面では、幹を左端に寄せて縦に並べる。
 */
export function Roadmap({ stages }: { stages: RoadmapStage[] }) {
  const lastMain = stages.findLastIndex((s) => !s.side);
  return (
    <div className="@container rounded-2xl border border-line bg-[radial-gradient(var(--line)_1px,transparent_1px)] bg-[size:20px_20px] px-4 py-6">
      <ol>
        {stages.map((s, i) => {
          const half = Math.ceil(s.topics.length / 2);
          return (
            <li
              key={s.title}
              className={`relative py-4 @2xl:grid @2xl:grid-cols-[1fr_9rem_1fr] @2xl:items-center ${s.side ? "mt-4" : ""}`}
            >
              {/* 幹 */}
              <span
                aria-hidden
                className={`absolute left-5 w-0.5 -translate-x-1/2 bg-accent @2xl:left-1/2 ${
                  i === 0 || s.side ? "top-9 @2xl:top-1/2" : "top-0"
                } ${i === lastMain || s.side ? "bottom-14 @2xl:bottom-1/2" : "bottom-0"}`}
              />
              <div
                className={`relative flex h-11 w-36 items-center justify-center gap-2.5 rounded-full font-bold tracking-wide @2xl:col-start-2 @2xl:row-start-1 ${
                  s.side ? "border-2 border-accent bg-bg text-accent" : "bg-accent text-bg shadow-lg shadow-accent/25"
                }`}
              >
                {!s.side && <span className="font-mono text-xs opacity-70">{i + 1}</span>}
                {s.title}
              </div>
              <Side topics={s.topics.slice(0, half)} side="left" />
              <Side topics={s.topics.slice(half)} side="right" />
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function Side({ topics, side }: { topics: RoadmapTopic[]; side: "left" | "right" }) {
  const left = side === "left";
  const height = topics.length * ROW;
  return (
    <div className={`relative @2xl:row-start-1 ${left ? "@2xl:col-start-1" : "@2xl:col-start-3"}`}>
      <svg
        aria-hidden
        width={BRANCH}
        height={height}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className={`absolute top-0 hidden text-accent @2xl:block ${left ? "right-0 -scale-x-100" : "left-0"}`}
      >
        {topics.map((t, i) => {
          const y = i * ROW + ROW / 2;
          const mid = BRANCH / 2;
          return (
            <path
              key={t.title}
              d={`M0 ${height / 2}C${mid} ${height / 2} ${mid} ${y} ${BRANCH} ${y}`}
              strokeDasharray={t.href ? undefined : "4 5"}
              opacity={t.href ? 0.55 : 0.35}
            />
          );
        })}
      </svg>
      <ul className={left ? "@2xl:pr-[72px]" : "@2xl:pl-[72px]"}>
        {topics.map((t) => (
          <li
            key={t.title}
            style={{ height: ROW }}
            className={`relative flex items-center pl-12 before:absolute before:left-5 before:top-0 before:h-1/2 before:w-7 before:rounded-bl-xl before:border-b-2 before:border-accent/50 @2xl:pl-0 @2xl:before:hidden ${
              left ? "@2xl:justify-end" : ""
            }`}
          >
            <Topic topic={t} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function Topic({ topic }: { topic: RoadmapTopic }) {
  const base = "flex h-11 w-full max-w-52 items-center justify-center rounded-xl px-3 text-[15px]";
  if (!topic.href) {
    return <span className={`${base} border-2 border-dashed border-muted/50 bg-bg text-muted`}>{topic.title}</span>;
  }
  return (
    <Link
      href={topic.href}
      className={`${base} border border-line bg-bg font-medium shadow-sm transition hover:-translate-y-0.5 hover:border-accent hover:text-accent hover:shadow-md`}
    >
      {topic.title}
    </Link>
  );
}
