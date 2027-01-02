---
title: JIT コンパイル
fullName: Just-In-Time Compilation（ジット）
description: 動かしながら、よく使うところだけ機械語に翻訳する仕組み。
tags: [computer]
created: 2027-01-02
updated: 2027-01-02
related:
  - computer/execution/interpreter
  - computer/execution/compile
  - javascript/runtime/engine
---

## ポイント

- 同時通訳をしながら、**何度も出てくる言い回しだけ、訳をメモしておく**イメージ
- すぐ動き出せて（インタプリタの良さ）、何度も通る所は速い（コンパイルの良さ）
- **JS のエンジン（V8）**がこの方式。Java も同じ考え方を使う

## コード例

```bash
# 足し算を1000万回くり返す JS（1台の Mac での例）
node loop.js             # 約 9 ミリ秒
node --jitless loop.js   # 約 320 ミリ秒（JIT を使わない場合）
```

## 注意

> ⚠️ JIT があっても、遅い書き方は遅いまま。1万件のループを二重に回せば、1億回の計算になる。
