---
title: 動的なURL（[id]）
fullName: Dynamic Route
description: URL の一部が変わるページを、1つのファイルで作る。
tags: [nextjs]
created: 2026-12-29
updated: 2026-12-29
related:
  - nextjs/pages-urls/routing
  - javascript/async/async-await
  - javascript/values-functions/destructuring
---

## ポイント

- ユーザーが100人いても、ページを100個作らなくていい
- フォルダ名を `[id]` にすると、そこには**何が入ってもよい**
- 入った値は `params` で受け取る

| 開いた URL | `id` の中身 |
| --- | --- |
| `/users/1` | `"1"` |
| `/users/2` | `"2"` |

## コード例

```tsx
// app/users/[id]/page.tsx
type Props = { params: Promise<{ id: string }> };

export default async function Page({ params }: Props) {
  const { id } = await params; // URL から id を取り出す
  return <p>{id}番のユーザー</p>; // /users/1 なら「1番のユーザー」
}
```

## 注意

> ⚠️ `id` は数字に見えても**文字列**。`params` は Promise なので `await` が必要。
