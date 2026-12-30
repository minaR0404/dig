---
title: Fargate
fullName: ファーゲート
description: コンテナを動かす場所。サーバーの用意は AWS に任せる。
tags: [aws]
created: 2026-12-30
updated: 2026-12-30
related:
  - aws/compute/ecs
  - aws/compute/ec2
  - aws/compute/compute-types
---

## ポイント

- **ECS が指示し、Fargate の上で動く**。この組み合わせを「ECS on Fargate」と呼ぶ
- CPU とメモリの量だけ決めればよい。サーバーは自分からは見えない
- ECS で動かす場所を、EC2 にした場合と比べると

| | Fargate | EC2 |
| --- | --- | --- |
| サーバーの用意 | AWS | 自分 |
| OS の更新 | AWS | 自分 |
| サーバーの細かい設定 | できない | できる |

## コード例

タスク定義（ECS の設計図）の一部。256 は CPU 0.25個分、512 はメモリ 512MB。

```json
{
  "family": "my-app",
  "requiresCompatibilities": ["FARGATE"],
  "networkMode": "awsvpc",
  "cpu": "256",
  "memory": "512"
}
```

## 注意

> ⚠️ 動いている間は、アクセスがなくても料金がかかる。使った分だけの Lambda とは違う。
