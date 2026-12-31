---
title: ログを探す
fullName: CloudWatch Logs Insights
description: たくさんのログから、必要な行だけを取り出す。
tags: [aws]
created: 2026-12-31
updated: 2026-12-31
related:
  - aws/monitoring/cloudwatch
  - database/sql/select
---

## ポイント

- ログは**ロググループ**（アプリごとの入れ物）に分かれている。まず、どれを見るか選ぶ
- 次に、**時間**を絞る。障害が起きた時刻の前後だけにすると、速くて安い
- 探すための文は SQL に似ていて、上から順に絞り込む

## コード例

```text
fields @timestamp, @message      ← 時刻と本文を出す
| filter @message like /ERROR/   ← ERROR を含む行だけ
| sort @timestamp desc           ← 新しい順
| limit 20                       ← 20件
```

## 注意

> ⚠️ ログは、何も設定しないと**ずっと残り**、料金がかかり続ける。保存する期間を決めておく。パスワードや個人情報は、ログに出さない。
