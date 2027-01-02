---
title: 仮想サーバー
fullName: Virtual Machine（VM）
description: 1台の物理サーバーの中に、ソフトで作った「もう1台のコンピューター」。
tags: [computer]
created: 2026-12-30
updated: 2027-01-02
related:
  - web/network/server
  - computer/machine/os
  - computer/isolation/container
  - aws/compute/ec2
---

## ポイント

- **物理サーバー**（手で触れる、本物の1台）を分けて、何台もあるように見せる。分ける係のソフトが**ハイパーバイザー**
- 1台ごとに **OS が丸ごと入っている**。だから Windows と Linux も並べられる
- クラウドで「サーバーを借りる」と言うと、たいていこれを借りている。AWS では EC2

## コード例

```text
物理サーバー（AWS のデータセンターにある）
 ├ 仮想サーバー A  Linux    ← 自分が借りた1台
 ├ 仮想サーバー B  Windows  ← 別の人
 └ 仮想サーバー C  Linux    ← 別の人
```

## 注意

> ⚠️ OS ごと入っているので、重くて起動に時間がかかる。OS の更新も、1台ずつ必要になる。
