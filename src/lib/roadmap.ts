import { findNode, href, type Node } from "./content";

/**
 * ホームに出す「学習の全体像」。上から順に学ぶ想定で、下の段は上の段の知識を使う。
 * notes には content/ のパス（番号なし）を書く。トピックでも章でもよい。
 * future は、まだノートのない分野（薄く表示する）。
 */
type StageDef = {
  title: string;
  hint: string;
  topics: { title?: string; notes: string[] }[];
  future?: string[];
  /** 順番に関係なく、どの段でも使うもの */
  side?: boolean;
};

const STAGES: StageDef[] = [
  {
    title: "土台",
    hint: "動く仕組みと、通信",
    topics: [{ notes: ["computer"] }, { title: "通信", notes: ["web/network", "web/http"] }],
  },
  {
    title: "言葉",
    hint: "書くための言語",
    topics: [{ title: "HTML", notes: ["web/html"] }, { notes: ["javascript"] }, { notes: ["typescript"] }],
    future: ["見た目の作り方（CSS）"],
  },
  {
    title: "画面",
    hint: "見える部分を作る",
    topics: [{ notes: ["react"] }, { notes: ["nextjs"] }, { title: "画面の出し方", notes: ["web/rendering"] }],
  },
  {
    title: "裏側",
    hint: "データを扱い、守る",
    topics: [{ notes: ["database"] }, { title: "認証と守り", notes: ["web/auth", "web/security"] }],
    future: ["API を作る"],
  },
  {
    title: "動かす",
    hint: "世の中に公開する",
    topics: [{ notes: ["aws"] }, { notes: ["azure"] }],
    future: ["自動デプロイ（CI/CD）"],
  },
  {
    title: "道具",
    hint: "どの段でも使う",
    topics: [{ notes: ["tools"] }],
    future: ["テスト"],
    side: true,
  },
];

export type RoadmapLink = { title: string; href: string };
export type RoadmapTopic = { title: string; href?: string; chapters: RoadmapLink[] };
export type RoadmapStage = Pick<StageDef, "title" | "hint" | "side"> & {
  topics: RoadmapTopic[];
  future: string[];
};

const toLink = (n: Node): RoadmapLink => ({ title: n.title, href: href(n.slug) });

export function getRoadmap(tree: Node[]): RoadmapStage[] {
  const placed = new Set<string>();

  const stages = STAGES.map(({ topics, future = [], ...rest }) => ({
    ...rest,
    future,
    topics: topics.flatMap((t): RoadmapTopic[] => {
      const nodes = t.notes.flatMap((p) => {
        const node = findNode(tree, p.split("/"));
        if (!node) console.error(`[roadmap] ノートが見つからない: ${p}`);
        return node ? [node] : [];
      });
      if (nodes.length === 0) return [];
      // トピックを1つだけ指定したときは、その中の章を並べる
      const whole = nodes.length === 1 && nodes[0].slug.length === 1 ? nodes[0] : null;
      const chapters = whole ? whole.children : nodes;
      chapters.forEach((c) => placed.add(href(c.slug)));
      return [
        {
          title: t.title ?? nodes[0].title,
          href: nodes.length === 1 ? href(nodes[0].slug) : undefined,
          chapters: (nodes.length === 1 ? nodes[0].children : nodes).map(toLink),
        },
      ];
    }),
  }));

  // 新しい章を足したときに、地図から漏れたままにしない
  const rest = tree.flatMap((topic) => topic.children).filter((c) => !placed.has(href(c.slug)));
  if (rest.length > 0) {
    stages.push({
      title: "未分類",
      hint: "まだ地図に置いていない",
      side: true,
      future: [],
      topics: [{ title: "その他", chapters: rest.map(toLink) }],
    });
  }
  return stages;
}
