---
title: children
description: タグで挟んだ中身を受け取る props。
tags: [react]
created: 2026-12-29
updated: 2026-12-29
related:
  - react/component-jsx/props
  - react/component-jsx/parent-child
  - typescript/react-types/react-types
  - nextjs/pages-urls/layout
---

## ポイント

- `<Card>ここ</Card>` の「ここ」が、`children` という名前で届く
- この名前は **React が決めている**。`content` などの別名では受け取れない
- 枠だけ作って、中身は使う側に任せたいときに使う（Next.js の `layout.tsx` も同じ）

## コード例

```tsx
function Card({ children }: { children: React.ReactNode }) {
  return <div className="card">{children}</div>; // 挟んだ中身がここに入る
}

<Card>こんにちは</Card>;
<Card><button>保存</button></Card>;
```

## 注意

> ⚠️ 「親と子」の子（中で使うコンポーネント）とは別の話。`children` は挟んだもの全部で、ただの文字も入る。
