---
title: 関数を渡す（コールバック）
fullName: Callback
description: 関数を値として渡し、あとで相手に実行してもらうこと。
tags: [javascript]
created: 2026-12-28
updated: 2026-12-28
related:
  - javascript/values-functions/arrow-function
  - javascript/values-functions/array-methods
  - react/event-form/event
  - javascript/page-control/dom-event
---

## ポイント

- 関数は、数値や文字と同じ**値**。変数に入れたり、渡したりできる
- `handle` は関数そのもの、`handle()` は**今すぐ実行**した結果
- 引数を付けて渡したいときは `() => handle(id)` と包む

## コード例

```js
const hello = () => console.log("こんにちは");

setTimeout(hello, 1000); // ○ 関数を渡す。1秒後に実行される
setTimeout(hello(), 1000); // ✕ 今すぐ実行されてしまう
setTimeout(() => console.log("1秒後"), 1000); // その場で作って渡す
```

## 注意

> ⚠️ `() =>` は「実行する」ではなく「関数を作る」。書いただけでは、まだ動かない。
