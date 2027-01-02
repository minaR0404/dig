---
title: UNIX
fullName: ユニックス
description: 1969年に生まれた OS。Linux や macOS のお手本になった。
tags: [computer, linux]
created: 2027-01-02
updated: 2027-01-02
related:
  - computer/linux/wsl
  - computer/linux/linux
  - computer/machine/os
  - tools/terminal/shell
  - tools/terminal/pipe
---

## ポイント

- 今は、OS そのものより「**UNIX 系**」という仲間の呼び方でよく聞く。Linux と macOS が代表
- `ls` や `cd` などのコマンド、シェル、パイプ、`/` から始まるパスは、**UNIX から受け継いだもの**。だから Linux でも Mac でも通じる
- Windows は別の系統なので、コマンドもパスの書き方も違う（`C:\Users\taro`）

## コード例

```text
UNIX（1969年）
 ├ 受け継いで発展   → BSD → macOS
 └ まねて一から作る → Linux（1991年） → Ubuntu、Amazon Linux など

Windows は別の系統
 └ WSL を入れると、中で Linux を動かせる
```

## 注意

> ⚠️ UNIX 系どうしでも、**細かいオプションは違う**ことがある。Mac で動いたコマンドが Linux で失敗したら、まずここを疑う。
