---
title: シェル
fullName: Shell
description: 打ったコマンドを読み取って、OS に頼むプログラム。
tags: [tools, terminal]
created: 2027-01-02
updated: 2027-01-02
related:
  - tools/terminal/terminal
  - computer/machine/os
  - computer/linux/linux
  - computer/linux/env-var
---

## ポイント

- OS を包む「殻（shell）」が名前の由来。人と OS の間に立つ
- いくつか種類があり、基本の使い方はほぼ同じ

| シェル | よく使われる場所 |
| --- | --- |
| **zsh** | Mac の標準 |
| **bash** | 多くの Linux の標準 |
| **sh** | 小さなコンテナなど。機能は少なめ |
| **PowerShell** | Windows。書き方がかなり違う |

## コード例

```text
「ls -l src」と打つと

1. シェルが、空白で区切って読む   ls（コマンド） -l（オプション） src（相手）
2. ls というプログラムを探して、OS に起動してもらう
3. ls の結果が、ターミナルに出る
```

## 注意

> ⚠️ 空白は区切りになる。空白の入った名前は `cd "my app"` のように `"` で囲む。
