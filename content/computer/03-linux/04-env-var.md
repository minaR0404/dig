---
title: 環境変数と PATH
fullName: Environment Variables
description: プロセスに渡す、名前つきの設定。
tags: [computer, linux]
created: 2027-01-02
updated: 2027-01-02
related:
  - computer/machine/process
  - tools/terminal/shell
  - tools/container/secrets
---

## ポイント

- 起動したプロセスに**引き継がれる**。コードを変えずに、設定だけ変えられる
- **PATH** は特別な環境変数。シェルは、ここに書かれたフォルダからコマンドを探す
- `command not found` は、「PATH の中に見つからない」という意味。**入れていない**か、**PATH に入っていない**か

## コード例

```bash
export NAME=dig    # 環境変数を作る
echo $NAME         # dig（$ を付けると中身になる）

echo $PATH         # コマンドを探すフォルダの一覧（: 区切り）
which node         # node がどこで見つかったか
```

## 注意

> ⚠️ `export` は、そのターミナルを閉じると消える。ずっと使うものは、シェルの設定ファイル（zsh なら `~/.zshrc`）に書く。
