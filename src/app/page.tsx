import { getTree } from "@/lib/content";
import { getRoadmap } from "@/lib/roadmap";
import { ChapterList } from "@/components/FolderList";
import { Roadmap } from "@/components/Roadmap";

export default function Home() {
  const tree = getTree();
  return (
    <div className="mx-auto max-w-[61rem] px-5 py-8 lg:px-12 lg:py-10">
      <h1 className="text-2xl font-bold tracking-tight lg:text-[2rem]">学習の全体像</h1>
      <p className="mt-2 text-sm text-fg-2">だいたい上から順に積み上がる。下の段ほど、上の段の知識を使う。</p>
      <div className="mt-8">
        <Roadmap stages={getRoadmap(tree)} />
      </div>
      <h2 className="mt-14 text-2xl font-bold tracking-tight">ノート</h2>
      <div className="mt-6">
        <ChapterList nodes={tree} />
      </div>
    </div>
  );
}
