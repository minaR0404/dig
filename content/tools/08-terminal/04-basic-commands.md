---
title: よく使うコマンド
description: ファイルを見る・探す・動かす・消すコマンド。
tags: [tools, terminal]
created: 2027-01-02
updated: 2027-01-02
related:
  - computer/machine/program
  - tools/terminal/shell
  - computer/linux/path
  - computer/linux/permission
---

## ポイント

- **コマンド**：シェルに打つ命令。`ls` のような名前で、決まったプログラムを動かす
- 覚えるのは名前より、**何ができるか**。使い方は `--help` を付けるか、AI に聞けばよい

| コマンド | すること |
| --- | --- |
| `pwd` | 今いる場所を出す |
| `ls` | 一覧を見る（`-l` 詳しく、`-a` 隠しファイルも） |
| `cd` | 移動する |
| `cat` | 中身を全部出す |
| `tail -f` | 最後の数行を出し、増えたら続けて出す（ログ向き） |
| `grep 文字 ファイル` | ファイルの中から、その文字がある**行**を丸ごと出す |
| `mkdir` | フォルダを作る |
| `cp` / `mv` | コピー / 移動・名前の変更 |
| `rm` | **消す**（`-r` フォルダごと、`-f` 確認なし） |

## コード例

```bash
pwd                          # /home/taro/my-app
ls -la                       # .env などの隠しファイルも見える
cat package.json             # 中身を見る
grep ERROR logs/app.log      # app.log の中から、ERROR がある行を出す
cp .env.example .env         # コピーして、自分用の設定を作る
tail -f logs/app.log         # ログを見張る（Ctrl + C で終わる）
```

## 注意

> ⚠️ `rm` で消すと、**ゴミ箱に入らず、元に戻せない**。`rm -rf` の前に、同じ場所を `ls` で見て確かめる。
