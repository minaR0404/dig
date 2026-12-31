---
title: ポリシー
fullName: Policy
description: 「何を」「どれに」してよいかを書いた、許可のリスト。
tags: [aws]
created: 2026-12-31
updated: 2026-12-31
related:
  - aws/iam/iam
  - aws/iam/role
  - aws/storage/s3
---

## ポイント

- 読むのは3か所

| 項目 | 意味 |
| --- | --- |
| `Effect` | 許可（Allow）か、拒否（Deny）か |
| `Action` | **何を**するか。`サービス名:操作` の形 |
| `Resource` | **どれに**対してか。ARN（AWS の中の住所）で書く |

- 許可と拒否の両方があれば、**拒否が勝つ**

## コード例

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": ["s3:GetObject", "s3:PutObject"],
      "Resource": "arn:aws:s3:::example-app-images/*"
    }
  ]
}
```

## 注意

> ⚠️ `Action` や `Resource` を `*`（全部）にしない。必要な分だけ許可する。これを**最小権限**と呼ぶ。
