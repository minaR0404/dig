---
title: パイプとリダイレクト
fullName: Pipe / Redirect
description: コマンドの結果を、次のコマンドやファイルに渡す書き方。
tags: [tools, terminal]
created: 2027-01-02
updated: 2027-01-02
related:
  - tools/terminal/shell
  - tools/terminal/basic-commands
---

## ポイント

- **パイプ**（`|`）：左の結果を、右のコマンドに渡す。小さなコマンドを、工場のラインのようにつなぐ
- **リダイレクト**：結果を、画面ではなくファイルに書く。`>` は上書き、`>>` は後ろに足す
- よくつなぐ相手：`grep`（その文字がある行だけ）、`tail`（最後の数行）、`wc -l`（行数を数える）

## コード例

```bash
# grep 探す文字 ファイル：ファイルの中から、その文字がある行を出す
grep ERROR app.log

# パイプ（ | ）：ERROR の行だけにして → そのうち最後の5行だけ出す
grep ERROR app.log | tail -n 5

# パイプ（ | ）：ERROR の行だけにして → 何行あるか数える
grep ERROR app.log | wc -l

# リダイレクト（ > ）：結果を、画面ではなくファイルに書く
grep ERROR app.log > errors.txt
```

## 注意

> ⚠️ `>` は、元の中身を**確認なしで消して**上書きする。足したいだけなら `>>` を使う。
