---
title: JOIN
description: 分けておいたテーブルを、id を手がかりにつなげて取り出す。
tags: [database, sql]
created: 2026-12-30
updated: 2026-12-30
related:
  - database/table/foreign-key
  - database/table/relation
  - database/sql/group-by
---

## ポイント

- `ON` に「どの列とどの列が同じなら、つなげるか」を書く
- **JOIN**：両方にある行だけ出す。部署が決まっていない人は**消える**
- **LEFT JOIN**：左（FROM の表）は全員出す。相手がいなければ空（NULL）になる

## コード例

```sql
SELECT users.name, departments.name AS department
FROM users
LEFT JOIN departments ON departments.id = users.department_id;

-- name   | department
-- Taro   | 営業
-- Hanako | 開発
-- Jiro   | （空）  ← JOIN だと、この行は出ない
```

## 注意

> ⚠️ 「一覧の人数が足りない」ときは、`LEFT JOIN` にすべきところが `JOIN` になっていないかを疑う。
