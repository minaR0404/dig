---
title: ガベージコレクション
fullName: Garbage Collection（GC）
description: 使わなくなったデータを、自動で片付ける仕組み。
tags: [computer]
created: 2027-01-02
updated: 2027-01-02
related:
  - computer/execution/stack-heap
  - computer/execution/reference
  - computer/machine/process
---

## ポイント

- **どこからも参照されなくなった**ものをゴミとみなし、メモリから消す
- JS、Python、Java、Go にはある。C は自分で片付ける
- まだ参照が残っていると片付けられず、たまり続ける。これが**メモリリーク**

## コード例

```js
// サーバーのコード。この配列は、サーバーが動いている間ずっと残る
const logs = [];

function handleRequest(req) {
  logs.push(req); // アクセスのたびに増え、減らない → だんだん重くなって落ちる
}
```

## 注意

> ⚠️ 再起動すると直るが、しばらくするとまた重くなるなら、メモリリークを疑う。
