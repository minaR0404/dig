---
title: SQL インジェクション
fullName: SQL Injection
description: 入力欄に SQL を紛れ込ませて、DB を勝手に操作する攻撃。
tags: [web, security, database]
created: 2026-12-30
updated: 2026-12-30
related:
  - web/security/xss
  - database/sql/how-sql-runs
  - database/app/placeholder
  - database/app/orm
---

## ポイント

- 入力された文字を、**SQL の文にそのままつなげる**と起きる
- XSS と原因は同じ。「ただの文字」のはずが、命令として動いてしまう
- 防ぐには、SQL と値を**別々に渡す**。ORM の普通の書き方なら、自動でそうなる

## コード例

```ts
const name = "' OR '1'='1"; // 悪意のある入力

// × 条件が書き換わり、全員分が返る
await db.query(`SELECT * FROM users WHERE name = '${name}'`);

// ○ $1 に入る「ただの文字」として扱われる。0件
await db.query("SELECT * FROM users WHERE name = $1", [name]);
```

## 注意

> ⚠️ ORM でも、SQL を直接書く機能（Prisma の `$queryRawUnsafe` など）に入力をつなげると起きる。
