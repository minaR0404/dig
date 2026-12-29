---
title: INSERT / UPDATE / DELETE
description: データを足す・直す・消す。
tags: [database, sql]
created: 2026-12-30
updated: 2026-12-30
related:
  - database/sql/select
  - web/http/method
---

## ポイント

- API の操作と対応している

| やること | SQL | API |
| --- | --- | --- |
| 足す | `INSERT` | POST |
| 直す | `UPDATE` | PATCH / PUT |
| 消す | `DELETE` | DELETE |

## コード例

```sql
INSERT INTO users (name, email) VALUES ('Jiro', 'jiro@example.com');

UPDATE users SET name = 'Jiro Sato' WHERE id = 3;

DELETE FROM users WHERE id = 3;
```

## 注意

> ⚠️ `UPDATE` と `DELETE` は、`WHERE` を忘れると**全員分**が変わる。先に同じ `WHERE` で `SELECT` して、対象を確かめる。
