---
title: マイグレーション
fullName: Migration
description: テーブルの変更を、ファイルに残して順番に当てていく仕組み。
tags: [database]
created: 2026-12-30
updated: 2026-12-30
related:
  - database/app/orm
  - database/app/prisma
  - database/table/table
---

## ポイント

- 手で `ALTER TABLE` すると、「誰の DB が最新か」がわからなくなる。**変更をファイルにして Git で共有**する
- どこまで当てたかは DB が覚えているので、まだの分だけが当たる

| 順 | やること（Prisma 7 の場合） |
| --- | --- |
| 1 | `schema.prisma` に列を書き足す |
| 2 | `migrate dev` で SQL のファイルを作り、手元の DB に当てる |
| 3 | できたファイルを Git に入れる |
| 4 | 本番では `migrate deploy` で当てる |

## コード例

```bash
npx prisma migrate dev --name add_phone # 開発：ファイルを作って当てる
npx prisma migrate deploy               # 本番：まだの分だけ当てる

# できるファイルの中身
# ALTER TABLE "users" ADD COLUMN "phone" TEXT;
```

## 注意

> ⚠️ 列の名前を変えると、「古い列を消して、新しい列を作る」SQL になり、**中身が消える**ことがある。当てる前に、できた SQL を必ず読む。
