---
title: Aurora
fullName: オーロラ
description: RDS の中で選べる、AWS 独自の RDB。PostgreSQL や MySQL と同じように使える。
tags: [database, aws]
created: 2026-12-30
updated: 2026-12-30
related:
  - database/kinds/rds
  - database/kinds/postgresql
  - database/kinds/database-types
---

## ポイント

- **Aurora PostgreSQL** なら、書く SQL もつなぎ方も PostgreSQL と同じ
- 違うのは、**面倒な管理を AWS がやってくれる**こと

| | 自分で動かす | Aurora |
| --- | --- | --- |
| バックアップ | 自分で設定する | 自動 |
| 容量が足りない | 自分で増やす | 自動で増える |
| 故障したとき | 自分で直す | 予備があれば、自動で切り替わる |

## コード例

```text
変わるのは、接続先だけ

手元    postgresql://app:パスワード@localhost:5432/app
Aurora  postgresql://app:パスワード@（AWS が発行した接続先）:5432/app
```

## 注意

> ⚠️ 接続先にはパスワードが入る。コードに直接書かず、環境変数で渡す。
