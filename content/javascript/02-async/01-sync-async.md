---
title: 同期と非同期
fullName: Synchronous / Asynchronous
description: 時間のかかる処理を待つ間、ほかのことができないのが同期、できるのが非同期。
tags: [javascript, 非同期]
created: 2026-12-28
updated: 2026-12-28
related:
  - javascript/async/async-await
  - javascript/async/fetch
  - javascript/page-control/dom-event
---

## ポイント

- **同期**はレジの前で待つ、**非同期**は番号札をもらって待つ。違いは順番ではなく、待つ間にほかのことができるか
- JS は一度に1つのことしかできない（店員が1人の店と同じ）。同期で待つと、ボタンを押しても反応しない
- だから `fetch` などの通信は非同期。`await` で待つのはその関数の続きだけで、ほかの処理は動ける

## コード例

```js
async function load() {
  console.log("1");
  await fetch("/api/users"); // load の続きだけが待つ
  console.log("2");
}

load();
console.log("外の処理"); // 待たずに実行される

// 1 → 外の処理 → 2 の順に表示される
```

## 注意

> ⚠️ `await` を付けても同期にはならない。関数の中は順番どおりに進むが、外は先に進む。
