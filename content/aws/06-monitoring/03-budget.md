---
title: 請求アラート
fullName: AWS Budgets（バジェット）
description: 料金が予算を超えそうなときに、知らせてもらう設定。
tags: [aws]
created: 2026-12-31
updated: 2026-12-31
related:
  - aws/overview/aws
  - aws/monitoring/cloudwatch
  - aws/network/gateway
---

## ポイント

- 月の予算を決めて、「80%に達したら」「超えそうと**予測**されたら」メールを受け取る
- 何にかかっているかは、**Cost Explorer** でサービスごとに見られる
- 思ったより高くなる原因は、だいたい**消し忘れ**

## コード例

```text
消し忘れやすいもの

・EC2、Aurora              使わなくても、動いている間はかかる
・NAT ゲートウェイ         置いてあるだけでかかる
・ディスク（EBS）          EC2 を停止しても残る
・ログ、古いイメージ       たまり続ける
```

## 注意

> ⚠️ 知らせるだけで、使用を止めてはくれない。金額の反映も数時間以上遅れるので、低めの金額から知らせてもらう。
