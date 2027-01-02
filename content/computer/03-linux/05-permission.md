---
title: 権限（パーミッション）
fullName: Permission
description: ファイルごとに、誰が何をしてよいかを決める仕組み。
tags: [computer, linux]
created: 2027-01-02
updated: 2027-01-02
related:
  - computer/linux/chmod
  - computer/linux/linux
  - tools/terminal/basic-commands
  - tools/terminal/shell-script
---

## ポイント

- できることは3つ。**r**（Read：読む）、**w**（Write：書く）、**x**（eXecute：実行する）
- **root** は何でもできる管理者。`sudo` を付けると、そのコマンドだけ管理者として動かす
- 「誰が」は、そのコンピューターを使う人を3つに分ける

| 誰が | 意味 |
| --- | --- |
| **持ち主** | そのファイルの所有者。ふつうは作った人 |
| **グループ** | 決めておいた仲間。開発チームなど |
| **その他** | 上の2つに入らない、残り全員 |

## コード例

```text
$ ls -l deploy.sh
-rw-r--r--  1 taro  staff  41  deploy.sh
              │     └ グループ
              └ 持ち主

先頭の - はファイルの印（フォルダなら d）。残りを3文字ずつに区切る

rw-   持ち主（taro）       読む・書く
r--   グループ（staff）    読むだけ
r--   その他               読むだけ     ← どこにも x がないので、実行できない
```

## 注意

> ⚠️ エラーが出たからと、とりあえず `sudo` を付けない。**誰に何が足りないか**を見て、そこだけ直す。
