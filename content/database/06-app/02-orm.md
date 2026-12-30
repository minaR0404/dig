---
title: ORM
fullName: Object-Relational Mapping（オーアールエム）
description: SQL の代わりに、JS や TypeScript の書き方で DB を操作する道具。
tags: [database, typescript]
created: 2026-12-30
updated: 2026-12-30
related:
  - database/sql/how-sql-runs
  - database/app/prisma
  - database/app/n-plus-one
  - database/app/migration
  - web/security/sql-injection
---

## ポイント

- 書いたコードを、ORM が **SQL に変えて** DB に送る。DB で動くのは、結局 SQL
- 結果に**型**が付くので、列名の間違いをエディタで気づける
- TypeScript では **Prisma** や Drizzle がよく使われる

## コード例

```ts
// Prisma 7 で書く
const user = await prisma.user.findUnique({ where: { id: 1 } });

// DB に送られる SQL（イメージ）
// SELECT id, name, email FROM users WHERE id = 1
```

## 注意

> ⚠️ SQL を知らなくてよくなるわけではない。遅いときや結果がおかしいときは、どんな SQL が送られているかを見る。
