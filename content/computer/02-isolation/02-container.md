---
title: コンテナ
fullName: Container
description: アプリと、動かすのに必要なもの一式を、箱に入れて動かす仕組み。
tags: [computer]
created: 2026-12-30
updated: 2026-12-30
related:
  - computer/isolation/virtual-machine
  - computer/machine/os
  - computer/machine/process
  - tools/container/docker
  - tools/container/dockerfile
  - aws/compute/ecs
---

## ポイント

- 正体は、**他から仕切られたプロセス**。起動する係のソフトが**コンテナランタイム**（Docker など）
- 「自分の PC では動くのに、本番では動かない」を防ぐ。**必要なものごと運ぶ**ので、同じように動く
- 仮想サーバーとの違いは、**OS の中心部分を共有する**こと。その分、軽くてすぐ起動する

![仮想サーバーは1台ごとに OS が入り、コンテナは1つの OS を共有する、という比較図](/diagrams/vm-container.svg)

## コード例

```text
箱に入れるもの（Next.js のアプリの場合）

・自分のコード
・node_modules
・Node.js
・Linux の基本的なファイル
```

## 注意

> ⚠️ 箱は使い捨て。作り直すと、中に保存したファイルは消える。残したいデータは DB や S3 に置く。
