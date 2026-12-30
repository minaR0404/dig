---
title: DBの種類
description: 表で持つ RDB と、それ以外の形で持つ NoSQL がある。
tags: [database]
created: 2026-12-30
updated: 2026-12-30
related:
  - database/kinds/database
  - database/sql/sql
  - database/kinds/postgresql
  - database/kinds/rds
  - database/kinds/aurora
  - database/kinds/redis
  - database/kinds/dynamodb
  - database/table/table
  - web/auth/session
---

## ポイント

- 業務システムの中心は **RDB**。迷ったらこれ
- RDB は **SQL** で操作する。製品が違っても、書き方はほぼ同じ

| 種類 | 持ち方 | 製品 | 向くもの |
| --- | --- | --- | --- |
| **RDB** | 表 | PostgreSQL、MySQL、SQL Server | ユーザー、注文など業務データ全般 |
| ドキュメント | JSON のような形 | MongoDB、Cosmos DB | 項目がバラバラなデータ |
| キーバリュー | 名前と値の組 | Redis、DynamoDB | セッション、キャッシュ |

## コード例

```text
RDB（表）
  id | name | email
  1  | Taro | taro@example.com

ドキュメント
  { "id": 1, "name": "Taro", "tags": ["admin"] }

キーバリュー
  session:a8f3 → ユーザー1
```

## 注意

> ⚠️ どれか1つに決めるものではない。データは RDB、セッションは Redis、のように組み合わせて使う。
