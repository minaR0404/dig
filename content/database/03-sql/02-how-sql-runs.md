---
title: SQLが動く仕組み
description: SQL はただの文字として DB に送られ、DB の中で動く。
tags: [database, sql]
created: 2026-12-30
updated: 2026-12-30
related:
  - database/sql/sql
  - javascript/runtime/engine
  - tools/node/nodejs
  - web/http/request-response
---

## ポイント

![ブラウザがサーバーに HTTP で頼み、サーバーが DB に SQL で頼み、DB が読んで探した結果がブラウザまで戻る図](/diagrams/how-sql-runs.svg)

- `SELECT` や `CREATE TABLE` は、ライブラリではなく**文法**。JS の `if` や `for` と同じ
- JS を動かすのは JS エンジン、SQL を動かすのは **DB のソフト**（PostgreSQL など）。起動したまま、頼まれるのを待っている
- 受け取った DB は「文法を確かめる → 速い探し方を考える → 探す」の順に進める

## コード例

```js
// この行は Node.js で動く。" " の中だけが DB に送られて、DB で動く
const result = await db.query("SELECT name FROM users WHERE id = 1");

console.log(result.rows); // [{ name: "Taro" }]
```

## 注意

> ⚠️ SQL は JS から見ると**ただの文字**。書き間違えてもエディタでは気づきにくく、動かしたときに DB がエラーを返す。
