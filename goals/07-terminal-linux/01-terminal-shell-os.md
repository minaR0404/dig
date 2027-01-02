---
title: ターミナル・シェル・OS
scene: 「ターミナルで打って」と言われたとき、裏で何が起きているか説明する。
check:
  - q: "ターミナルとシェルの違いは？"
    a: "ターミナルは文字を打って結果を映す画面。シェルは、打った文字を読み取って OS に頼むプログラム。"
  - q: "シェルと OS の違いは？"
    a: "シェルは頼む側、OS は実際に動かす側。シェルは zsh や bash、OS は Linux や macOS。"
  - q: "Mac で覚えたコマンドが、Linux のサーバーでも使えるのはなぜ？"
    a: "どちらも UNIX の流れをくみ、基本のコマンドとシェルがほぼ同じだから。"
notes:
  - tools/terminal/terminal
  - tools/terminal/shell
  - computer/machine/os
  - computer/linux/linux
  - computer/linux/unix
---

## 流れ

![ターミナルで ls と打つと、シェルが読み取って OS に頼み、結果がターミナルに出る図](/diagrams/terminal.svg)

## 案件ではこう使う

エラーの文を見れば、**誰が言っているか**がわかる。

```text
zsh: command not found: foo
└ シェルが言っている。foo というコマンドが見つからない

npm error Missing script: "foo"
└ npm が言っている。npm は動いたが、foo が登録されていない
```
