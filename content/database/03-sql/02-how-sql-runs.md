---
title: SQLが動く仕組み
description: SQL はただの文字として DB に送られ、DB の中で動く。
tags: [database, sql]
created: 2026-12-30
updated: 2026-12-30
related:
  - database/sql/sql
  - javascript/values-functions/parse
  - javascript/runtime/engine
  - tools/node/nodejs
  - web/http/request-response
---

## ポイント

- `SELECT` や `CREATE TABLE` は、ライブラリではなく**文法**。JS の `if` や `for` と同じ
- SQL を動かすのは **DB のソフト**（PostgreSQL など）。その正体は、**ずっと起動して待っているサーバーのプログラム**。Web サーバーと同じで、頼まれたら動いて結果を返す
- SQL を受け取ると、中ではこう進む

| 順 | DB がすること |
| --- | --- |
| 1 | 文を読んで、文法が正しいか確かめる（**パース**） |
| 2 | どう探すと速いかを考える |
| 3 | ディスクやメモリのデータから探す |
| 4 | 結果を返す |

## コード例

```js
// この行は Node.js で動く。" " の中だけが DB に送られて、DB で動く
const result = await db.query("SELECT name FROM users WHERE id = 1");

console.log(result.rows); // [{ name: "Taro" }]
```

## 注意

> ⚠️ SQL は JS から見ると**ただの文字**。書き間違えてもエディタでは気づきにくく、動かしたときに DB がエラーを返す。
