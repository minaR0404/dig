---
title: シェル
fullName: Shell
description: 打ったコマンドを読み取って、OS に頼むプログラム。
tags: [tools, terminal]
created: 2027-01-02
updated: 2027-01-02
related:
  - computer/linux/wsl
  - tools/terminal/terminal
  - computer/machine/os
  - computer/linux/linux
  - computer/linux/env-var
---

## ポイント

- OS を包む「殻（shell）」が名前の由来。人と OS の間に立つ
- いくつか種類があり、OS によって標準が違う

| シェル | よく使われる場所 |
| --- | --- |
| **bash** | 多くの Linux の標準。サーバーでよく使う |
| **sh** | Linux の小さなコンテナなど。機能は少なめ |
| **PowerShell** | Windows の標準。書き方がかなり違う（WSL を入れれば、Windows でも bash が使える） |
| **zsh** | Mac の標準。bash とほぼ同じ |

## コード例

```text
「ls -l src」と打つと

1. シェルが、空白で区切って読む   ls（コマンド） -l（オプション） src（相手）
2. ls というプログラムを探して、OS に起動してもらう
3. ls の結果が、ターミナルに出る
```

## 注意

> ⚠️ 空白は区切りになる。空白の入った名前は `cd "my app"` のように `"` で囲む。
