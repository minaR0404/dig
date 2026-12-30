---
title: 遅い SQL の調べ方
fullName: EXPLAIN
description: DB がどうやって探したかを見せてもらう。
tags: [database, sql]
created: 2026-12-30
updated: 2026-12-30
related:
  - database/performance/index
  - database/sql/how-sql-runs
  - database/app/n-plus-one
---

## ポイント

- SQL の前に `EXPLAIN ANALYZE` を付けると、**探し方とかかった時間**が出る
- 見るのは、まずこの2つ

| 出てくる言葉 | 意味 |
| --- | --- |
| **Seq Scan** | 全部の行を順番に見た |
| **Index Scan** / Bitmap Index Scan | 索引を使った |

- 行が多いのに Seq Scan なら、インデックスを付けられないか考える

## コード例

```sql
EXPLAIN ANALYZE SELECT * FROM users WHERE department_id = 5;

-- 索引なし（20万行）
-- Seq Scan on users ... Rows Removed by Filter: 199800
-- Execution Time: 8.930 ms

-- 索引あり
-- Bitmap Index Scan on users_department_id_idx ...
-- Execution Time: 0.137 ms
```

## 注意

> ⚠️ `EXPLAIN ANALYZE` は、SQL を**本当に実行する**。`UPDATE` や `DELETE` に付けると、データも変わってしまう。
