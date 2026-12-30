---
title: Console タブ
description: JS のエラーと、console.log の結果が出る場所。
tags: [tools, browser, javascript]
created: 2026-12-29
updated: 2026-12-29
related:
  - tools/devtools/network
  - javascript/runtime/engine
  - nextjs/server-client/server-client-components
---

## ポイント

- 赤い文字がエラー。**1行目**に、何が起きたかが書いてある
- 右端のファイル名と行番号から、起きた場所を開ける
- `console.log` で、その時点の値を確かめられる

## コード例

```js
const user = undefined;

console.log(user); // undefined ← 先に値を確かめる
console.log(user.name);
// TypeError: Cannot read properties of undefined (reading 'name')
// → 「undefined から name は読めない」= user が空だった
```

## 注意

> ⚠️ サーバーで動くコード（Server Component など）の `console.log` は、`npm run dev` を実行しているターミナルに出る。
