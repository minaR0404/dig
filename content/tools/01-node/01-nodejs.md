---
title: Node.js
description: JavaScriptを、ブラウザの外（PCやサーバー）で動かすためのソフト。
tags: [node, ツール]
created: 2026-12-26
updated: 2026-12-28
related:
  - javascript/runtime/engine
  - javascript/runtime/built-in
  - tools/node/nvm
  - tools/node/npm
---

## ポイント

- ブラウザの**JSエンジン**を取り出して、単体で使えるようにしたもの
- `npm run dev` では、自分のPCの中で Node.js が**サーバー**として動いている

| | ブラウザのJS | Node.jsのJS |
| --- | --- | --- |
| 動く場所 | 見ている人のPCやスマホ | サーバーや自分のPC |
| 使う場面 | クリックへの反応、画面の書き換え | データベースの操作、ファイルの読み書き、HTMLを作る |

## コード例

```bash
node -v        # バージョンを確認
node hello.js  # JSファイルを実行
```

## 注意

> ⚠️ ブラウザの機能（`window` や `document`）は、Node.jsでは使えない。
