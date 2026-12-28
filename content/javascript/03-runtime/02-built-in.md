---
title: 最初から使えるもの
description: 定義しなくても使えるものは、誰が用意しているかで分けられる。
tags: [javascript, runtime]
created: 2026-12-28
updated: 2026-12-28
related:
  - javascript/runtime/engine
  - javascript/runtime/module
  - tools/node/nodejs
  - web/rendering/dom
---

## ポイント

| 用意している人 | 例 |
| --- | --- |
| JS という言語 | `for`、`const`、`JSON`、`Promise` |
| ブラウザ | `document`、`window`、`alert` |
| ライブラリ | `useState`（`import` が必要） |
| 自分 | `handleClick`、`UserRow` |

- 迷ったら「**これの意味を知っているのは誰か**」と考える

## コード例

```js
import { useState } from "react"; // ライブラリ：読み込んで使う

const title = document.querySelector("h1"); // ブラウザ：そのまま使える
const handleClick = () => {}; // 自分：定義してから使う
```

## 注意

> ⚠️ `document` はブラウザだけのもの。Node.js（サーバー側）で使うと `document is not defined` になる。
