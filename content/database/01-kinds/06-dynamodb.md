---
title: DynamoDB
fullName: ダイナモディービー
description: AWS の NoSQL。データがどれだけ増えても、キーを指定すれば速く取り出せる。
tags: [database, aws]
created: 2026-12-30
updated: 2026-12-30
related:
  - database/kinds/database-types
  - database/kinds/redis
  - database/sql/join
  - database/performance/index
---

## ポイント

- **キー**（`userId` など）を決めて保存し、キーを指定して取り出す
- キー以外の項目は、1件ごとに違ってもよい
- RDB と、得意なことが逆

| | RDB | DynamoDB |
| --- | --- | --- |
| キーで1件取る | 速い | 速い。件数が増えても変わりにくい |
| いろいろな条件で探す | 得意 | 苦手 |
| `JOIN` | できる | **できない** |

## コード例

```js
// userId が "1" の人を取り出す
const { Item } = await db.send(
  new GetCommand({ TableName: "users", Key: { userId: "1" } }),
);

console.log(Item); // { userId: "1", name: "Taro" }
```

## 注意

> ⚠️ 「どう探すか」を先に決めてから、キーを設計する。キーを使わない検索（Scan）は全部を読むので、遅くて料金もかかる。
