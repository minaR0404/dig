---
title: EC2・ECS・Lambda の使い分け
description: どこまで自分で面倒を見るかで選ぶ。
tags: [aws]
created: 2026-12-30
updated: 2026-12-30
related:
  - aws/compute/ec2
  - aws/compute/ecs
  - aws/compute/lambda
  - computer/isolation/container
  - computer/machine/os
---

## ポイント

- 迷ったら、**ずっと動く API は ECS（Fargate）**、**ときどき動く短い処理は Lambda**

| | EC2 | ECS（Fargate） | Lambda |
| --- | --- | --- | --- |
| 借りるもの | サーバー1台 | コンテナを動かす場所 | 関数を動かす場所 |
| OS の更新 | **自分** | AWS | AWS |
| 動き方 | ずっと動く | ずっと動く | **呼ばれたときだけ** |
| 料金 | 動いている時間 | 動いている時間 | 実行した分だけ |

## コード例

```text
ユーザー管理画面の API        → ECS（いつでもすぐ返事をしたい）
画像を置いたら縮小する        → Lambda（置かれたときだけ動けばよい）
古いソフトを OS ごと動かす    → EC2（自由に設定したい）
```

## 注意

> ⚠️ 「新しいから Lambda」では決めない。長い処理や、いつもアクセスがある API では、かえって使いにくいことがある。
