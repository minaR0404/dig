---
title: Next.js
description: React で Web サイトを作るのに必要なものを、まとめて用意してくれるフレームワーク。
tags: [nextjs]
created: 2026-12-28
updated: 2026-12-28
related:
  - react/component-jsx/component
  - javascript/runtime/build
  - web/rendering/csr-ssr-ssg
  - nextjs/pages-urls/routing
  - tools/build-tool/vite
---

## ポイント

React は**画面の部品**を作るだけ。サイトに必要な残りを Next.js が受け持つ

| 必要なこと | Next.js では |
| --- | --- |
| ページごとの URL | `app/` のフォルダの置き方で決まる |
| サーバーで HTML を作る | 標準でやってくれる（SSR / SSG） |
| API を作る | `route.ts` を置く |
| ビルド | 設定なしで動く |

## コード例

```tsx
// app/users/page.tsx → /users で表示される
export default function UsersPage() {
  return <h1>ユーザー一覧</h1>; // ここは React
}
```

## 注意

> ⚠️ `useState` や `onClick` は React、`Link` や `page.tsx` は Next.js の機能。調べるときは、どちらの話かを分ける。
