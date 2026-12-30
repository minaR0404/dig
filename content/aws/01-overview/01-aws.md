---
title: AWS
fullName: Amazon Web Services
description: サーバーや DB を自分で買わずに、必要な分だけ借りられるサービス。
tags: [aws]
created: 2026-12-30
updated: 2026-12-30
related:
  - aws/overview/region
  - aws/overview/azure-mapping
  - aws/compute/compute-types
  - database/kinds/rds
---

## ポイント

- サーバーを買って置く代わりに、**使った分だけ払って借りる**。これがクラウド
- 部品が200以上あり、必要なものを組み合わせて使う。全部は覚えなくてよい
- **どこまで AWS に任せるか**を選べる。任せるほど手間は減り、細かい調整はしにくくなる

## コード例

```text
よくある Web アプリの組み合わせ

動かす   ECS や Lambda       ← プログラム
置く     Aurora              ← 業務データ
         S3                  ← 画像などのファイル
見張る   CloudWatch          ← ログ
```

## 注意

> ⚠️ 使わなくなったものも、消すまで料金がかかることがある。試した後は必ず消す。
