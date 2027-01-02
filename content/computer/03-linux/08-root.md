---
title: root（管理者）
fullName: ルート
description: ほぼ何でもできる、特別なユーザー。
tags: [computer, linux]
created: 2027-01-02
updated: 2027-01-02
related:
  - computer/linux/sudo
  - computer/linux/user-group
  - computer/linux/permission
---

## ポイント

- マンションでいうと、一般ユーザーは**住人**、root は全部の部屋に入れる**管理人**
- 一般ユーザーとの違い

| | 一般ユーザー | root |
| --- | --- | --- |
| ファイル | 権限がある分だけ | **権限に関係なく**、ほぼ何でも |
| OS にソフトを入れる | できない | できる |
| ほかの人のプロセスを止める | できない | できる |
| 間違えたとき | 被害は主に自分の範囲 | **OS ごと壊せる** |

## コード例

```text
ターミナルの印で見分けられることが多い

taro@server:~$     $ なら、一般ユーザー
root@server:~#     # なら、root
```

## 注意

> ⚠️ 普段の作業も、アプリを動かすのも、root でやらない。打ち間違いや乗っ取りの被害が、コンピューター全体に広がる。
