---
title: ルーティング
fullName: Routing
description: どの URL で、どのページを表示するかの対応づけ。
tags: [nextjs]
created: 2026-12-14
updated: 2026-12-29
related:
  - nextjs/pages-urls/project-structure
  - nextjs/pages-urls/dynamic-route
  - nextjs/pages-urls/layout
---

## ポイント

- Next.js では、**フォルダを作って `page.tsx` を置く**だけで URL が増える
- `app/users/page.tsx` を作ると、`/users` で開ける
- `page.tsx` がないフォルダは、開いても 404 になる

## コード例

```text
app/
  page.tsx          ← /
  users/
    page.tsx        ← /users
    new/
      page.tsx      ← /users/new
```

## 注意

> ⚠️ ページの移動は `<a>` ではなく `<Link href="/users">` を使う。`<a>` だとページ全体が読み込み直され、state が消える。
