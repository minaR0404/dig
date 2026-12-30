---
title: N+1 問題
description: 一覧を出すだけで、SQL が件数の分だけ飛んで遅くなる。
tags: [database, typescript]
created: 2026-12-30
updated: 2026-12-30
related:
  - database/app/orm
  - database/app/prisma
  - database/sql/join
  - database/performance/explain
---

## ポイント

- 一覧を取るのに**1回**、各行の関連データを取るのに**N回**。100人なら101回になる
- 1回ずつは速いので、データが少ない開発中は気づきにくい
- 直し方は、**まとめて取る**こと。Prisma なら `include` を使う

## コード例

```ts
// Prisma 7 の場合
// × 人数の分だけ SQL が飛ぶ
const users = await prisma.user.findMany(); // 1回
for (const user of users) {
  await prisma.userRole.findMany({ where: { userId: user.id } }); // N回
}

// ○ まとめて取る
const usersWithRoles = await prisma.user.findMany({ include: { roles: true } });
```

## 注意

> ⚠️ `for` や `map` の中に、DB を呼ぶ `await` があったら疑う。
