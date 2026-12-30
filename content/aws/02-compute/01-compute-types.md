---
title: 動かし方の選び方
description: AWS でプログラムを動かすときの、よくある組み合わせ。
tags: [aws]
created: 2026-12-30
updated: 2026-12-30
related:
  - aws/compute/ecs
  - aws/compute/fargate
  - aws/compute/lambda
  - aws/compute/ec2
  - computer/isolation/container
  - computer/machine/os
---

## ポイント

- 迷ったら、ずっと動く API は **ECS + Fargate**、ときどき動く短い処理は **Lambda**

| 組み合わせ | 向くもの | OS の更新 | 料金 |
| --- | --- | --- | --- |
| **ECS + Fargate**（定番） | ずっと動く API | AWS | 動いている時間 |
| **Lambda** | ときどき動く、短い処理 | AWS | 実行した分だけ |
| **EC2 だけ** | OS ごと自由に設定したいもの | 自分 | 動いている時間 |
| **ECS + EC2** | コンテナを使い、サーバーも細かく選びたいもの | 自分 | 動いている時間 |

## コード例

```text
ユーザー管理画面の API        → ECS + Fargate（いつでもすぐ返事をしたい）
画像を置いたら縮小する        → Lambda（置かれたときだけ動けばよい）
古いソフトを OS ごと動かす    → EC2 だけ（自由に設定したい）
```

## 注意

> ⚠️ 「新しいから Lambda」では決めない。長い処理や、いつもアクセスがある API では、かえって使いにくいことがある。
