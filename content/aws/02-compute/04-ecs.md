---
title: ECS
fullName: Elastic Container Service（イーシーエス）
description: コンテナを管理するサービス。決めた数だけ動かし続ける。
tags: [aws]
created: 2026-12-30
updated: 2026-12-30
related:
  - computer/isolation/container
  - aws/compute/fargate
  - aws/compute/ec2
  - aws/compute/ecr
  - aws/compute/compute-types
---

## ポイント

- **管理役**。「このコンテナを2つ動かして」と決めると、落ちても自動で立て直す
- ECS だけでは動かす場所がない。**場所は Fargate か EC2 から選ぶ**のが基本
- 出てくる言葉は3つ

| 言葉 | 意味 |
| --- | --- |
| タスク定義 | どのコンテナを、どの大きさで動かすかの**設計図** |
| タスク | 設計図から作られ、**実際に動いているもの** |
| サービス | タスクを**何個動かし続けるか**を見張る |

## コード例

```text
新しい版を公開するとき

1. イメージを作り、ECR（イメージの置き場所）に送る
2. 新しいタスク定義を作る
3. サービスが、古いタスクを新しいタスクに入れ替える
```

## 注意

> ⚠️ コンテナの中に保存したファイルは、入れ替わると消える。残したいものは S3 や DB に置く。
