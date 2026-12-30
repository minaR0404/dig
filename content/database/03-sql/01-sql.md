---
title: SQL
fullName: Structured Query Language
description: データベースに「何がほしいか」「どう変えたいか」を頼むための言葉。
tags: [database, sql]
created: 2026-12-30
updated: 2026-12-30
related:
  - database/kinds/database
  - database/kinds/database-types
  - database/table/table
  - database/sql/how-sql-runs
  - database/sql/select
  - database/sql/write
---

## ポイント

- 書くのは「**何がほしいか**」だけ。どう探すかは DB が考える（JS のように `for` で回さなくていい）
- 画面から直接は送らない。**サーバーのプログラム**が DB に送り、結果を受け取る
- できることは、大きく3つ

| やること | 主な命令 |
| --- | --- |
| 取り出す | `SELECT` |
| 足す・直す・消す | `INSERT` / `UPDATE` / `DELETE` |
| テーブルを作る・変える | `CREATE TABLE` / `ALTER TABLE` |

## コード例

```sql
-- 「users から、id が 1 の人の、名前をください」
SELECT name FROM users WHERE id = 1;

-- 結果
-- name
-- Taro
```

## 注意

> ⚠️ 文字は `'Taro'` のように**シングルクォート**で囲む。`"Taro"` だと列の名前だと思われて、エラーになる（PostgreSQL の場合）。
