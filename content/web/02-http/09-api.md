---
title: API
fullName: Application Programming Interface
description: プログラム同士がやり取りするための窓口。
tags: [web, http, api]
created: 2026-12-29
updated: 2026-12-29
related:
  - web/http/request-response
  - web/http/rest
  - javascript/values-functions/json
  - javascript/async/fetch
---

## ポイント

- レストランの**注文窓口**と同じ。決まった頼み方をすれば、厨房（サーバーの中）を知らなくても料理が届く
- ページは人が見る HTML を返し、API はプログラムが使う**データ**を返す

| 開く先 | 返ってくるもの |
| --- | --- |
| `/users`（ページ） | HTML |
| `/api/users`（API） | JSON などのデータ |

## コード例

```js
const res = await fetch("/api/users"); // 窓口に「ユーザー一覧をください」と頼む
const users = await res.json(); // 届いたデータを、JS で使える形にする

console.log(users); // [{ id: 1, name: "Taro" }]
```

## 注意

> ⚠️ 通信しないものも API と呼ぶことがある。`document` など、ブラウザが JS に用意した機能は「ブラウザの API」。
