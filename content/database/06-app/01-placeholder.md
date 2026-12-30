---
title: プレースホルダー
fullName: Placeholder
description: SQL の中に「あとで値が入る場所」を空けておく書き方。
tags: [database, sql]
created: 2026-12-30
updated: 2026-12-30
related:
  - web/security/sql-injection
  - database/sql/how-sql-runs
  - database/app/orm
---

## ポイント

- `$1` は「1番目の値が入る場所」。値は、後ろの `[ ]` に順番に書く
- 文と値を**別々に** DB へ送る。値は命令として動かず、ただの文字や数字として扱われる
- 記号は DB によって違う

| DB | 書き方 |
| --- | --- |
| PostgreSQL | `$1`、`$2` |
| MySQL | `?` |
| SQL Server | `@name` |

## コード例

```js
await db.query(
  "INSERT INTO users (name, email) VALUES ($1, $2)",
  ["Ken", "ken@example.com"], // $1 に "Ken"、$2 にメールが入る
);
```

## 注意

> ⚠️ JS の `${name}` とは別物。`${name}` は文に直接つなげてしまうので、SQL インジェクションの原因になる。
