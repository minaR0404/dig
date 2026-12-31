import { getTree } from "@/lib/content";
import { getRoadmap } from "@/lib/roadmap";
import { ChapterList } from "@/components/FolderList";
import { Roadmap } from "@/components/Roadmap";

export default function Home() {
  const tree = getTree();
  return (
    <div className="mx-auto max-w-[61rem] px-5 py-8 lg:px-12 lg:py-10">
      <div className="flex items-end justify-between gap-4">
        <h1 className="text-2xl font-bold tracking-tight lg:text-[2rem]">学習の全体像</h1>
        <span className="flex items-center gap-2 pb-1 text-xs text-muted">
          <span className="h-3.5 w-6 rounded border-2 border-dashed border-muted/50" aria-hidden />
          これから
        </span>
      </div>
      <div className="mt-6">
        <Roadmap stages={getRoadmap(tree)} />
      </div>
      <h2 className="mt-14 text-2xl font-bold tracking-tight">ノート</h2>
      <div className="mt-6">
        <ChapterList nodes={tree} />
      </div>
    </div>
  );
}
