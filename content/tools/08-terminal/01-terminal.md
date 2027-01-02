---
title: ターミナル
fullName: Terminal
description: 文字を打って、結果を映す画面のアプリ。
tags: [tools, terminal]
created: 2027-01-02
updated: 2027-01-02
related:
  - tools/terminal/shell
  - computer/machine/os
---

## ポイント

- ターミナル自身は**映すだけ**。打った文字を読み取って動かすのは、中で動いている**シェル**
- Mac の「ターミナル」、VS Code の下に出る画面、iTerm2 など。見た目は違っても、中で動くシェルは同じ
- 困ったときのキー：**Ctrl + C** で止める、**↑** で前のコマンド、**Tab** で名前の続きを補う

## コード例

```text
taro@mac my-app % npm run dev
└ 名前   └ 場所  └ ここから後ろが、自分で打つ部分

% や $ は「打っていいよ」の印。記事のコマンドに付いていても、打たない
```

## 注意

> ⚠️ `npm run dev` のように動き続けるコマンドの間は、次を打てない。もう1つターミナルを開くか、Ctrl + C で止める。
