---
title: 同期と非同期
fullName: Synchronous / Asynchronous
description: 時間のかかる処理を待つ間、ほかのことができるかどうかの違い。
tags: [javascript, 非同期]
created: 2026-12-28
updated: 2027-01-02
related:
  - javascript/async/async-await
  - javascript/async/fetch
  - javascript/page-control/dom-event
  - computer/execution/thread
---

## ポイント

- **同期**：終わるまで、ほかのことができない（レジの前で待つ）
- **非同期**：待つ間も、ほかのことができる（番号札をもらって待つ）
- 通信は時間がかかるので非同期。同期だと、待つ間はボタンも反応しない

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
