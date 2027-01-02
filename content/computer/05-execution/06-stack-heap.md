---
title: スタックとヒープ
fullName: Stack / Heap
description: プログラムが使うメモリの、2つの置き場所。
tags: [computer]
created: 2027-01-02
updated: 2027-01-02
related:
  - computer/machine/hardware
  - computer/machine/process
  - computer/execution/reference
  - computer/execution/garbage-collection
  - computer/data-structure/stack-queue
---

## ポイント

| 置き場所 | たとえると | 入るもの | いつ消える？ |
| --- | --- | --- | --- |
| **スタック** | 手元のメモ | 呼んだ関数と、その中の変数 | 関数が終わったら |
| **ヒープ** | 倉庫 | オブジェクト、配列 | 誰も使わなくなったら |

- 関数を呼ぶたびに、スタックに**メモが1枚積まれ**、終わると上から外れる
- エラーに出る「at 〇〇」の並び（**スタックトレース**）は、このメモの一覧。上が、いちばん最後に呼ばれた関数

## コード例

```js
function total(n) {
  return n + total(n - 1); // 止まる条件がないので、自分を呼び続ける
}

total(3);
// RangeError: Maximum call stack size exceeded（メモを積みすぎた）
```

## 注意

> ⚠️ 「スタックがあふれた」は**関数の呼びすぎ**、`heap out of memory` は**データの持ちすぎ**。直す所が違う。
