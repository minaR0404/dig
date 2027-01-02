---
title: JSエンジン
description: JS のコードを読み取って実行するプログラム。ブラウザや Node.js の中に入っている。
tags: [javascript, runtime]
created: 2026-12-28
updated: 2027-01-02
related:
  - javascript/runtime/built-in
  - javascript/values-functions/parse
  - tools/node/nodejs
  - javascript/runtime/build
  - computer/execution/jit
---

## ポイント

- コードは、書いただけではただの文字。**エンジンが読み取って実行する**（Chrome と Node.js は **V8**）
- `for` や `const` が使えるのは、エンジンが意味を知っているから
- ブラウザに入っているので、JS はインストールなしで動く

## コード例

```text
1. ブラウザが HTML を読み、<script> を見つける
2. JS のファイルを受け取る（まだただの文字）
3. エンジンがパースする（文法の間違いはここで SyntaxError）
4. 上から順に実行する
```

## 注意

> ⚠️ SyntaxError は、動かす前の「読めない」というエラー。そのファイルのコードは1行も動かない。
