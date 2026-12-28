---
title: async / await
description: 「結果が届いたら続きをやる」と書いておく方法。その間、ほかの処理は止まらない。
tags: [javascript, 非同期]
created: 2026-12-14
updated: 2026-12-28
related:
  - javascript/async/sync-async
  - javascript/async/promise
  - javascript/async/fetch
---

## ポイント

- `fetch` などは結果を **Promise**（あとで届く値）で返す
- `await` を付けると、結果が届くまで**その関数の続きだけ**が待つ（ほかの処理は止まらない）
- `await` は `async` 関数の中でだけ使える

## コード例

```ts
async function getUsers() {
  const res = await fetch("/api/users");
  const data = await res.json();
  return data;
}
```

## 注意

> ⚠️ エラーは `try / catch` で受け取る。
