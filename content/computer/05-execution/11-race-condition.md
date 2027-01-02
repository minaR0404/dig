---
title: 競合
fullName: Race Condition（競合状態）
description: 同時に同じものを触って、順番しだいで結果が変わること。
tags: [computer]
created: 2027-01-02
updated: 2027-01-02
related:
  - computer/execution/thread
  - computer/execution/concurrency
  - database/consistency/transaction
  - database/table/table
---

## ポイント

- 典型は「**読む → 確かめる → 書く**」の間に、別の人が割り込むとき
- タイミングが重なったときだけ起きる。1人で試しても出ないので、**テストで見つけにくい**
- 直し方は、間を空けないこと。確認と書き込みを**1回の操作にまとめて**、DB に任せる

## コード例

```js
// 危ない：2人が同時に「残り1」を読むと、1個しかないのに2人に売れる
const item = await getItem(1);
if (item.stock > 0) await setStock(1, item.stock - 1);

// 安全：確認と書き込みを、1つの SQL にする
await db.query("UPDATE items SET stock = stock - 1 WHERE id = 1 AND stock > 0");
// 変わった行が 0 なら、売り切れ
```

## 注意

> ⚠️ JS は1人の店員でも起きる。`await` で待っている間に、別のリクエストの処理が進むから。
