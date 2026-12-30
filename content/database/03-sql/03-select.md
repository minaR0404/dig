---
title: SELECT
description: テーブルからデータを取り出す。
tags: [database, sql]
created: 2026-12-30
updated: 2026-12-30
related:
  - database/sql/sql
  - database/table/table
  - database/sql/write
  - database/sql/join
---

## ポイント

- 「**どの列を**（SELECT）、**どの表から**（FROM）、**どの行だけ**（WHERE）」と読む
- `ORDER BY` で並べ替え、`LIMIT` で件数をしぼる
- `LIKE '%tar%'` は「tar を含む」。`ILIKE` なら大文字と小文字を区別しない（PostgreSQL の書き方）

## コード例

```sql
SELECT id, name          -- どの列を
FROM users               -- どの表から
WHERE name ILIKE '%tar%' -- どの行だけ
ORDER BY id DESC         -- 新しい順に
LIMIT 20;                -- 20件まで
```

## 注意

> ⚠️ 空（NULL）を探すときは `= NULL` ではなく `IS NULL`。`= NULL` だと1件も見つからない。
