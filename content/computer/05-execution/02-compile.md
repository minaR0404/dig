---
title: コンパイル
fullName: Compile
description: 動かす前に、コード全体を翻訳しておくこと。
tags: [computer]
created: 2027-01-02
updated: 2027-01-02
related:
  - computer/execution/machine-code
  - computer/execution/interpreter
  - computer/execution/transpile
---

## ポイント

- 本でいうと**翻訳版を先に作る**。読むときは翻訳しなくてよいので速い
- 翻訳するプログラムが**コンパイラ**。C、Go、Rust は、機械語のファイルができる
- 全体を先に見るので、**間違いの多くが動かす前に見つかる**。代わりに、書き換えるたびに翻訳し直す

## コード例

```bash
cc hello.c -o hello   # hello.c を翻訳して、hello（機械語のファイル）を作る
./hello               # 翻訳済みなので、そのまま動く

# 間違いがあると、動かす前に止まる（ファイルはできない）
cc bad.c -o bad       # error: call to undeclared function 'foo'
```

## 注意

> ⚠️ 翻訳先は機械語とは限らない。Java は、**JVM**（Java を動かすプログラム）が読む中間の形にコンパイルする。
