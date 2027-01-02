import { findNode, href, type Node } from "./content";

/**
 * ホームに出す「学習の全体像」。上から順に学ぶ想定で、下の段ほど上の段の知識を使う。
 * notes には content/ のパス（番号なし）を書く。トピックでも章でもよい。
 */
type StageDef = {
  title: string;
  notes: string[];
  /** まだノートのない分野（点線で表示する） */
  future?: string[];
  /** 順番に関係なく、どの段でも使うもの。幹にはつながない */
  side?: boolean;
};

const STAGES: StageDef[] = [
  { title: "土台", notes: ["computer", "web/network", "web/http"] },
  { title: "言葉", notes: ["web/html", "javascript", "typescript"], future: ["見た目（CSS）"] },
  { title: "画面", notes: ["react", "nextjs", "web/rendering"] },
  { title: "裏側", notes: ["database", "web/auth", "web/security"], future: ["API を作る"] },
  { title: "動かす", notes: ["aws", "azure", "tools/ci-cd"] },
  { title: "道具", notes: ["tools", "tools/terminal", "tools/test"], side: true },
];

/** href がないものは「これから」の分野 */
export type RoadmapTopic = { title: string; href?: string };
export type RoadmapStage = { title: string; side: boolean; topics: RoadmapTopic[] };

const toTopic = (n: Node): RoadmapTopic => ({ title: n.title, href: href(n.slug) });

export function getRoadmap(tree: Node[]): RoadmapStage[] {
  const stages = STAGES.map(({ title, notes, future = [], side = false }) => ({
    title,
    side,
    topics: [
      ...notes.flatMap((p) => {
        const node = findNode(tree, p.split("/"));
        if (!node) console.error(`[roadmap] ノートが見つからない: ${p}`);
        return node ? [toTopic(node)] : [];
      }),
      ...future.map((f) => ({ title: f })),
    ],
  }));

  // 新しい章を足したときに、地図から漏れたままにしない
  const placed = new Set(STAGES.flatMap((s) => s.notes));
  const rest = tree
    .filter((topic) => !placed.has(topic.slug.join("/")))
    .flatMap((topic) => topic.children)
    .filter((c) => !placed.has(c.slug.join("/")));
  if (rest.length > 0) stages.push({ title: "未分類", side: true, topics: rest.map(toTopic) });

  return stages;
}
