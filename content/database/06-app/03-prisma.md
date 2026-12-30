---
title: Prisma
description: TypeScript でよく使われる ORM。表の形を1つのファイルに書くと、型つきで操作できる。
tags: [database, typescript]
created: 2026-12-30
updated: 2026-12-30
related:
  - database/app/orm
  - database/app/migration
  - database/app/n-plus-one
  - database/table/table
---

## ポイント

- `schema.prisma` に**表の形**を書く。操作するときの型も、テーブルを作る SQL も、ここから作られる
- 操作は `prisma.表.やること()` の形で書く

| やること | 書き方 |
| --- | --- |
| 1件探す | `prisma.user.findUnique({ where: { id: 1 } })` |
| 一覧を取る | `prisma.user.findMany()` |
| 足す | `prisma.user.create({ data: { name, email } })` |
| 直す | `prisma.user.update({ where: { id: 1 }, data: { name } })` |
| 消す | `prisma.user.delete({ where: { id: 1 } })` |

## コード例

```prisma
// schema.prisma
model User {
  id    Int     @id @default(autoincrement()) // 主キー。番号は自動
  name  String
  email String  @unique                       // 重複は禁止
  phone String?                               // ? は、空でもよい
}
```

## 注意

> ⚠️ ここの例は **Prisma 7**。8 で書き方もコマンドも大きく変わったので、まず `package.json` で版を確かめる。
