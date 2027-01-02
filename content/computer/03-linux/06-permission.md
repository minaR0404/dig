---
title: 権限（パーミッション）
fullName: Permission
description: ファイルごとに、誰が何をしてよいかを決める仕組み。
tags: [computer, linux]
created: 2027-01-02
updated: 2027-01-02
related:
  - computer/linux/user-group
  - computer/linux/root
  - computer/linux/sudo
  - computer/linux/chmod
  - computer/linux/linux
  - tools/terminal/basic-commands
  - tools/terminal/shell-script
---

## ポイント

- できることは3つ。**r**（Read：読む）、**w**（Write：書く）、**x**（eXecute：実行する）
- 管理者の **root** だけは、この権限に関係なく、ほぼ何でもできる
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

-   rw-     r--       r--
    持ち主  グループ  その他
    読み書き 読むだけ 読むだけ    ← x がないので、誰も実行できない

$ chmod +x deploy.sh    ← 実行できるようにする
-rwxr-xr-x
```

## 注意

> ⚠️ エラーが出たからと、とりあえず `sudo` を付けない。**誰に何が足りないか**を見て、そこだけ直す。
