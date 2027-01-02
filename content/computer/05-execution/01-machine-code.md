---
title: 機械語
fullName: Machine Code
description: CPU がそのまま実行できる、0と1の命令。
tags: [computer]
created: 2027-01-02
updated: 2027-01-02
related:
  - computer/machine/program
  - computer/machine/hardware
  - computer/execution/compile
  - tools/container/docker
---

## ポイント

- CPU がわかるのは**これだけ**。どの言語で書いても、最後は機械語になって動く
- 1つの命令は「足す」「メモリから読む」のような**小さな動作**。それを大量に並べて動かす
- **CPU の種類によって違う**。主に2つあり、片方の機械語は、もう片方ではそのまま動かない

| 種類 | 使われている所 |
| --- | --- |
| **x86-64**（amd64） | 多くの Windows パソコン、サーバー |
| **ARM64** | スマホ、最近の Mac、AWS の Graviton |

## コード例

```text
a + b を計算する命令（ARM64 の場合）

  機械語   00001011 00000000 00000000 00100000
  意味     add w0, w1, w0   ← 2つの数を足す
```

## 注意

> ⚠️ 最近の Mac で作った Docker イメージを、x86-64 のサーバーで動かすと `exec format error` になることがある。CPU の種類が合っていない。
