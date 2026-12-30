---
title: GROUP BY（集計）
description: 同じ値の行をまとめて、数や合計を出す。
tags: [database, sql]
created: 2026-12-30
updated: 2026-12-30
related:
  - database/sql/join
  - database/sql/select
---

## ポイント

- 「**部署ごとに**」のような「〜ごと」が `GROUP BY`
- まとめた行に対して `COUNT`（数）、`SUM`（合計）、`AVG`（平均）を使う
- 集計した結果でしぼるときは、`WHERE` ではなく `HAVING`

## コード例

```sql
SELECT department_id, COUNT(*) AS members
FROM users
GROUP BY department_id   -- 部署ごとにまとめる
HAVING COUNT(*) >= 2;    -- 2人以上の部署だけ
```

## 注意

> ⚠️ `COUNT(*)` は行の数、`COUNT(列)` は空でない数。`LEFT JOIN` の後に `COUNT(*)` すると、0人の部署も1と数えてしまう。
