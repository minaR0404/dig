---
title: パス
fullName: Path
description: ファイルやフォルダの場所を表す書き方。
tags: [computer, linux]
created: 2027-01-02
updated: 2027-01-02
related:
  - computer/linux/linux
  - tools/terminal/basic-commands
---

## ポイント

- **絶対パス**：一番上の `/` から書く。どこにいても同じ場所を指す
- **相対パス**：**今いる場所**から書く。いる場所が変わると、指す場所も変わる

| 記号 | 意味 |
| --- | --- |
| `/` | 一番上 |
| `~` | 自分のホームフォルダ |
| `.` | 今いる場所 |
| `..` | 1つ上 |

## コード例

```text
/home/taro/my-app/src/index.ts   ← 絶対パス

今いる場所が /home/taro/my-app なら
  src/index.ts     → /home/taro/my-app/src/index.ts
  ../other-app     → /home/taro/other-app
```

## 注意

> ⚠️ 「ファイルが見つからない」と出たら、まず `pwd` で今いる場所を確かめる。ファイルではなく、いる場所が違うことが多い。
