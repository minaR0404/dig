---
title: 計算量
fullName: Computational Complexity
description: データが増えたとき、手間がどれくらい増えるか。
tags: [computer]
created: 2027-01-02
updated: 2027-01-02
related:
  - computer/data-structure/data-structure
  - computer/data-structure/array-map
  - database/performance/index
  - database/app/n-plus-one
---

## ポイント

- `O(n)` は「オーダー n」と読む。n はデータの数で、**秒数ではなく、増え方**を表す

| 書き方 | 1万件のときの手間 | 例 |
| --- | --- | --- |
| **O(1)** | 1回 | Map から取り出す |
| **O(log n)** | 約14回 | 辞書のように、半分ずつ絞って探す |
| **O(n)** | 1万回 | 先頭から順に探す |
| **O(n²)** | **1億回** | ループの中で、またループ |

- 見分け方は、**ループの中にループがあるか**。`find` や `includes` も、中身はループ

## コード例

```js
// O(n)：1回ずつ見る
for (const user of users) console.log(user.name);

// O(n²)：全員について、また全員を見る
for (const a of users) {
  for (const b of users) console.log(a.name, b.name);
}
```

## 注意

> ⚠️ 10件で試すと、どの書き方も速い。**本番の件数で考える**。逆に、ずっと数十件なら気にしなくてよい。
