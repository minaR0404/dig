---
title: Azure との対応
description: AWS と Azure は、名前が違うだけで似た部品がそろっている。
tags: [aws, azure]
created: 2026-12-30
updated: 2026-12-31
related:
  - aws/overview/aws
  - aws/iam/iam
  - aws/network/vpc
  - aws/monitoring/cloudwatch
  - azure/entra-id/entra-id
  - database/kinds/dynamodb
---

## ポイント

- 片方を知っていれば、もう片方は「あれのことか」と読み替えられる

| やること | AWS | Azure |
| --- | --- | --- |
| 仮想サーバー | EC2 | Virtual Machines |
| コンテナを動かす | ECS + Fargate | Container Apps |
| 関数だけ動かす | Lambda | Functions |
| ファイルを置く | S3 | Blob Storage |
| RDB | RDS、Aurora | Azure SQL、Azure Database for PostgreSQL |
| NoSQL | DynamoDB | Cosmos DB |
| ネットワーク | VPC | Virtual Network |
| 監視 | CloudWatch | Azure Monitor |

## コード例

```text
「S3 に置いて」 → Azure なら「Blob Storage に置いて」
「Lambda で」   → Azure なら「Functions で」
```

## 注意

> ⚠️ IAM と Entra ID は、きれいには対応しない。Entra ID は**社員のログイン**が中心、IAM は **AWS の操作の許可**が中心。
