---
title: プロセス
fullName: Process
description: 実行中のプログラム1つのこと。
tags: [computer]
created: 2026-12-30
updated: 2027-01-02
related:
  - computer/machine/program
  - web/network/server
  - web/network/port
  - tools/terminal/terminal
  - computer/machine/os
  - computer/machine/hardware
  - web/network/tcp
---

## ポイント

- ディスクにあるだけなら、ただのファイル。**起動するとプロセスになる**
- OS が1つずつ番号（**PID**）を付けて、メモリを分けて管理する
- **サーバーを立てる** = 待ち続けるプロセスを1つ起動すること

## コード例

```bash
npm run dev      # プロセスが起動し、3000番で待つ

# 別のターミナルで
lsof -i :3000    # 3000番を使っているプロセスと、PID を見る
ps -p 12345      # そのプロセスが何なのか確かめる
kill 12345       # 「終わって」と頼む
kill -9 12345    # 止まらないときだけ、強制的に止める
```

## 注意

> ⚠️ 「ポートが使用中」と出たら、前に起動したプロセスが残っていることが多い。何のプロセスか確かめてから終わらせる。
