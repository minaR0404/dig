---
title: プログラム
fullName: Program
description: コンピューターにやってほしいことを、順番に書いた指示書。
tags: [computer]
created: 2027-01-02
updated: 2027-01-02
related:
  - computer/machine/computer
  - computer/machine/process
  - computer/machine/hardware
  - computer/machine/os
  - javascript/runtime/engine
  - computer/execution/machine-code
---

## ポイント

- 料理でいうと**レシピ**。置いてあるだけでは何も起きず、動かすと**プロセス**になる
- OS、シェル、ブラウザ、`ls` も、全部プログラム。役割が違うだけ
- 似た言葉との違い

| 言葉 | 意味 |
| --- | --- |
| **コード** | プログラムを書いた文字 |
| **アプリ** | 人が目的を持って使うプログラム。ブラウザ、エディタなど |
| **ソフトウェア** | プログラム全般の呼び方。ハードウェア（手で触れる部品）の反対 |

## コード例

```text
hello.js に、こう書いて保存する      ← プログラム（まだ何も起きない）
  console.log("hello");

node hello.js で動かす               ← プロセスになる
  1. Node.js が、ファイルを読む
  2. CPU がわかる命令に翻訳する
  3. CPU が実行して、hello と出る
```

## 注意

> ⚠️ CPU がわかるのは、0と1の命令（**機械語**）だけ。人が書いたコードは、動かす前か、動かしながら、必ず翻訳される。
