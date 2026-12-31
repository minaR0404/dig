---
title: ECR
fullName: Elastic Container Registry（イーシーアール）
description: コンテナのイメージを置いておく、AWS の倉庫。
tags: [aws]
created: 2026-12-30
updated: 2026-12-30
related:
  - tools/container/docker
  - tools/ci-cd/cd
  - computer/isolation/container
  - aws/compute/ecs
  - aws/compute/fargate
---

## ポイント

- コードを GitHub に置くように、**イメージは ECR に置く**
- 自分の PC や CI で作ったイメージを**送り**（push）、ECS が**取り出して**（pull）動かす
- **タグ**で版を区別する。`my-app:v2` の `v2` の部分

| 名前 | 役割 |
| --- | --- |
| ECR | イメージを**置く** |
| ECS | コンテナを**管理する** |
| Fargate / EC2 | コンテナを**動かす場所** |

## コード例

```bash
# 1. イメージを作る
docker build -t my-app:v2 .

# 2. 送り先の名前を付ける（123456789012 は例の番号）
docker tag my-app:v2 123456789012.dkr.ecr.ap-northeast-1.amazonaws.com/my-app:v2

# 3. ECR に送る（先に docker login が必要）
docker push 123456789012.dkr.ecr.ap-northeast-1.amazonaws.com/my-app:v2
```

## 注意

> ⚠️ 古いイメージも、置いてある分だけ料金がかかる。古いものを自動で消す設定（ライフサイクルポリシー）を入れておく。
