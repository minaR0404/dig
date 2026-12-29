---
title: PostgreSQL と Aurora
description: PostgreSQL は DB の製品。Aurora は、それと同じように使える AWS のサービス。
tags: [database, aws]
created: 2026-12-30
updated: 2026-12-30
related:
  - database/kinds/database-types
  - web/network/domain
---

## ポイント

- **PostgreSQL** は無料で使える RDB。「ポスグレ」と呼ばれる
- **Aurora PostgreSQL** は、バックアップや故障時の切り替えを AWS に任せられる
- 書く SQL は同じ。手元の開発では、普通の PostgreSQL を使うことが多い

## コード例

```text
変わるのは、接続先だけ

手元    postgresql://app:パスワード@localhost:5432/app
Aurora  postgresql://app:パスワード@（AWS が発行した接続先）:5432/app
```

## 注意

> ⚠️ 接続先にはパスワードが入る。コードに直接書かず、環境変数で渡す。
