---
title: 配列と Map
fullName: Array / Map
description: 順番に探すか、名前で直行するか。
tags: [computer]
created: 2027-01-02
updated: 2027-01-02
related:
  - computer/data-structure/complexity
  - javascript/values-functions/array-methods
  - javascript/values-functions/object-array
---

## ポイント

- 配列の `find` は、**先頭から順に**見る。Map の `get` は、ID から**場所を計算して直行**する
- ロッカーでいうと、名札を端から見ていくか、番号を知っているか
- ループの中に `find` があったら、**先に Map を作っておく**

## コード例

```js
// 遅い：注文1件ごとに、ユーザーを先頭から探す → O(n²)
orders.map((o) => users.find((u) => u.id === o.userId).name);

// 速い：先に「ID → ユーザー」の Map を作る → O(n)
const userById = new Map(users.map((u) => [u.id, u]));
orders.map((o) => userById.get(o.userId).name);

// どちらも1万件のとき（1台の Mac での例）：約280ミリ秒 → 約1ミリ秒
```

## 注意

> ⚠️ 配列の `map()`（全部を変換する関数）と、`Map`（名前で取り出す入れ物）は別のもの。
