---
title: WSL
fullName: Windows Subsystem for Linux
description: Windows の中で、Linux を動かす機能。
tags: [computer, linux, windows]
created: 2027-01-02
updated: 2027-01-02
related:
  - computer/linux/linux
  - computer/isolation/virtual-machine
  - tools/terminal/shell
  - tools/container/docker
---

## ポイント

- サーバーは Linux が多いので、**手元も Linux にそろえる**ために使う。記事やチームの手順の bash コマンドが、そのまま打てる
- 中身は、**軽い仮想サーバー**の上で動く本物の Linux（WSL 2）。Windows と同時に使える
- Windows の **Docker Desktop** も、ふつうは WSL を使ってコンテナを動かす

## コード例

```bash
# PowerShell（管理者として開く）で、最初に1回だけ
wsl --install        # WSL と Ubuntu が入る。終わったら再起動する

# 次からは、これで Linux に入る
wsl

# ここから Linux の中
cd ~                 # Linux 側の自分のフォルダ
ls /mnt/c            # Windows の C ドライブも見える
```

## 注意

> ⚠️ コードは **Linux 側**（`~` の下）に置く。`/mnt/c` の下に置くと、`npm install` などがとても遅くなる。
