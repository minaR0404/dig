---
title: データ構造
fullName: Data Structure
description: データの並べ方。やりたいことに合わせて選ぶ。
tags: [computer]
created: 2027-01-02
updated: 2027-01-02
related:
  - computer/data-structure/complexity
  - computer/data-structure/array-map
  - computer/data-structure/stack-queue
  - computer/data-structure/tree
  - javascript/values-functions/object-array
---

## ポイント

- 本を**積む**か、**棚に並べる**か、**索引を付ける**か。同じ本でも、探しやすさが変わる
- 並べ方を変えるだけで、同じ処理が何百倍も速くなることがある

| 種類 | 得意なこと |
| --- | --- |
| **配列** | 順番に並べる、全部を見る |
| **Map**（連想配列） | 名前や ID から、すぐ取り出す |
| **Set** | 重複をなくす、あるかどうか調べる |
| **スタック / キュー** | 入れた順番に意味がある |
| **木** | 親子関係を表す |

## コード例

```js
const list = ["a", "b", "a"];                  // 配列：順番どおり、重複もあり
const ages = new Map([["taro", 20]]);          // Map：名前から取り出す
const tags = new Set(["a", "b", "a"]);         // Set：{ "a", "b" } になる

ages.get("taro"); // 20
tags.has("a");    // true
```

## 注意

> ⚠️ 迷ったら配列でよい。遅くなったときに、ほかの並べ方を考える。
