---
title: ロードバランサー
fullName: Load Balancer（ALB）
description: アクセスを最初に受けて、複数のアプリに振り分ける入口。
tags: [aws]
created: 2026-12-31
updated: 2026-12-31
related:
  - aws/network/subnet
  - aws/compute/ecs
  - web/network/https
  - web/http/status-code
---

## ポイント

- アプリが2つ動いていれば、交互に送るなどして**負担を分ける**
- ときどき様子を見て（**ヘルスチェック**）、返事がないアプリには送らない
- HTTPS の証明書も、ここに置くことが多い

## コード例

```text
ブラウザ → ロードバランサー ┬→ アプリ 1
                            └→ アプリ 2

/health に「200」が返るか、定期的に確かめる
```

## 注意

> ⚠️ 502 や 503、504 が出たら、ロードバランサーまでは届いている。その奥のアプリが、動いているか・返事をしているかを疑う。
