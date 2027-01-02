---
title: 権限（パーミッション）
fullName: Permission
description: ファイルごとに、誰が何をしてよいかを決める仕組み。
tags: [computer, linux]
created: 2027-01-02
updated: 2027-01-02
related:
  - computer/linux/linux
  - tools/terminal/basic-commands
  - tools/terminal/shell-script
---

## ポイント

- できることは3つ。**r**（読む）、**w**（書く）、**x**（実行する）
- これを **持ち主・グループ・その他** の順に、3文字ずつ並べる
- **root** は何でもできる管理者。`sudo` を付けると、そのコマンドだけ管理者として動かす

## コード例

```text
$ ls -l deploy.sh
-rw-r--r--  1 taro  staff  41  deploy.sh

-   rw-     r--       r--
    持ち主  グループ  その他
    読み書き 読むだけ 読むだけ    ← x がないので、誰も実行できない

$ chmod +x deploy.sh    ← 実行できるようにする
-rwxr-xr-x
```

## 注意

> ⚠️ エラーが出たからと、とりあえず `sudo` や `chmod 777`（誰でも何でもできる）にしない。**誰に何が足りないか**を見て、そこだけ直す。
