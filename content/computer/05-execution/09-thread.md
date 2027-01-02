---
title: スレッド
fullName: Thread
description: プロセスの中で、処理を進める人。
tags: [computer]
created: 2027-01-02
updated: 2027-01-02
related:
  - computer/machine/process
  - computer/execution/concurrency
  - computer/execution/race-condition
  - javascript/async/sync-async
---

## ポイント

- プロセスが**店**なら、スレッドは**店員**。同じ店の中なので、メモリを共有する
- 店員を増やせば同時に進められるが、**同じものを同時に触る**事故も起きる
- **自分の書いた JS は、基本1人の店員**が動かす。通信やタイマーの待ち時間は、裏側に任せている

## コード例

```js
setTimeout(() => console.log("0.1秒たった"), 100);

// 1秒間、計算し続ける（店員がふさがる）
const start = Date.now();
while (Date.now() - start < 1000) {}

// 0.1秒ではなく、約1秒後に表示される
```

## 注意

> ⚠️ Node.js のサーバーで重い計算をすると、**ほかの人のリクエストも全部待たされる**。別のプロセスやスレッドに分ける。
