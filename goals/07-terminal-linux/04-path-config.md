---
title: PATH と設定ファイル
scene: 道具を入れたのに「command not found」と出たとき、原因を見つけて直す。
check:
  - q: "PATH とは？"
    a: "シェルがコマンドを探す、フォルダのリスト。"
  - q: "「command not found」と出たら、何を疑う？"
    a: "まだ入れていないか、入れた場所が PATH に入っていないか。"
  - q: "設定ファイルに書くのはなぜ？"
    a: "export だけだと、ターミナルを閉じると消えるから。設定ファイルは、開くたびに読まれる。"
notes:
  - computer/linux/env-var
  - tools/terminal/shell-config
  - tools/terminal/shell
---

## 案件ではこう使う

手順書どおりに道具を入れたのに、動かない。

```text
$ my-tool
bash: my-tool: command not found
```

**1. 入っているか見る**：手順書に書いてある場所を見る

```text
$ ls ~/.local/bin
my-tool            ← ファイルはある
```

**2. PATH に入っているか見る**

```text
$ echo $PATH
/usr/bin:/bin      ← ~/.local/bin がない。これが原因
```

**3. 設定ファイルに足す**：`~/.bashrc`（zsh なら `~/.zshrc`）の最後に1行書く

```bash
export PATH="$HOME/.local/bin:$PATH"
```

**4. 読み直す**

```text
$ source ~/.bashrc
$ my-tool
動いた
```

`export PATH=` は上書き。`:$PATH` と書くと元のリストが自動で入るので、足す分だけ書けばよい。忘れると、`ls` なども見つからなくなる。そうなったら、ターミナルを閉じる前に直す。
