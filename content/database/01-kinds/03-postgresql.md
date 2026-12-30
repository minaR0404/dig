---
title: PostgreSQL
fullName: ポストグレスキューエル（ポスグレ）
description: 無料で使える、代表的な RDB のソフト。
tags: [database]
created: 2026-12-30
updated: 2026-12-30
related:
  - database/kinds/database-types
  - database/kinds/rds
  - database/kinds/aurora
  - database/sql/how-sql-runs
---

## ポイント

- MySQL と並んで、Web の開発でよく使われる
- 表だけでなく、**JSON** も入れられる
- 自分の PC でも、クラウドでも動く。クラウドでは、管理を任せられるサービスを使うことが多い

| 動かす場所 | 例 |
| --- | --- |
| 自分の PC | 開発用に入れる |
| AWS | RDS for PostgreSQL、Aurora PostgreSQL |
| Azure | Azure Database for PostgreSQL |

## コード例

```text
psql という道具でつなぐと、中を直接見られる

app=> \dt                   ← テーブルの一覧
app=> \d users              ← users の列を見る
app=> SELECT * FROM users;  ← SQL も打てる
```

## 注意

> ⚠️ MySQL や SQL Server とは、細かい書き方が違う。調べるときは「PostgreSQL」も一緒に検索する。
