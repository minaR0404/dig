---
title: RDS
fullName: Relational Database Service（アールディーエス）
description: RDB の管理を任せられる、AWS のサービス。Aurora も、この中の選択肢の1つ。
tags: [database, aws]
created: 2026-12-30
updated: 2026-12-30
related:
  - database/kinds/aurora
  - database/kinds/postgresql
  - database/kinds/database-types
---

## ポイント

- どの DB を使うかを選ぶと、AWS が用意して管理してくれる
- 会話で「RDS」と言うと、**Aurora ではないほう**（RDS for PostgreSQL など）を指すことが多い
- 書く SQL は同じ。違うのは、データの保存のしかたと料金

| | RDS for PostgreSQL | Aurora PostgreSQL |
| --- | --- | --- |
| 中身 | **普通の PostgreSQL** | PostgreSQL と同じように使える、**AWS 独自の DB** |
| データの保存 | 普通のディスク | 3か所に、自動で6つコピー |
| 容量 | 上限を決めておく | 使った分だけ自動で増える |
| 料金 | 安めになりやすい | 高めになりやすい |
| 向くもの | 小さめのシステム | アクセスが多い、止まると困るシステム |

## コード例

```text
RDS（AWS の RDB サービス）
 ├ RDS for PostgreSQL
 ├ RDS for MySQL、SQL Server など
 └ Aurora
    ├ Aurora PostgreSQL
    └ Aurora MySQL
```

## 注意

> ⚠️ 「RDB」と「RDS」は別の言葉。RDB は表で持つ DB の種類、RDS は AWS のサービスの名前。
