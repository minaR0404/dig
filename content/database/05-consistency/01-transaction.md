---
title: トランザクション
fullName: Transaction
description: いくつかの操作を1セットにして、全部成功か、全部なしのどちらかにする。
tags: [database]
created: 2026-12-30
updated: 2027-01-02
related:
  - database/sql/write
  - database/table/foreign-key
  - computer/execution/race-condition
---

## ポイント

- 銀行の振込と同じ。「引く」だけ成功して「足す」が失敗したら困る
- `BEGIN` で始め、全部うまくいったら `COMMIT` で確定する
- 途中で失敗したら `ROLLBACK`。**始める前の状態に戻る**

## コード例

```sql
BEGIN;
UPDATE accounts SET balance = balance - 1000 WHERE id = 1; -- 引く
UPDATE accounts SET balance = balance + 1000 WHERE id = 2; -- 足す
COMMIT; -- ここで初めて、2つとも確定する
```

## 注意

> ⚠️ 戻せるのは DB の中だけ。送ったメールや、外部の API に頼んだことは戻らない。確定した後に行う。
