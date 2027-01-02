---
title: シェルの設定ファイル
description: ターミナルを開くたびに、シェルが最初に読むファイル。
tags: [tools, terminal]
created: 2027-01-02
updated: 2027-01-02
related:
  - tools/terminal/shell
  - computer/linux/env-var
  - computer/linux/path
---

## ポイント

- `export` で作った環境変数は、ターミナルを閉じると消える。ここに書けば、**毎回自動で設定される**
- 使っているシェルによって、ファイルが違う

| シェル | 設定ファイル |
| --- | --- |
| **bash** | `~/.bashrc` |
| **zsh** | `~/.zshrc` |

- よく書くもの：PATH の追加、環境変数、**エイリアス**（長いコマンドに付けるあだ名）

## コード例

```bash
# ~/.bashrc

# PATH の先頭に、フォルダを1つ足す
export PATH="$HOME/.local/bin:$PATH"

# エイリアス：gs と打てば、git status が動く
alias gs="git status"
```

## 注意

> ⚠️ 書き換えただけでは効かない。ターミナルを開き直すか、`source ~/.bashrc` で読み直す。
