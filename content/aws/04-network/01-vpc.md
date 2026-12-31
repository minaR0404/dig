---
title: VPC
fullName: Virtual Private Cloud（ブイピーシー）
description: AWS の中に作る、自分専用のネットワーク。
tags: [aws]
created: 2026-12-31
updated: 2026-12-31
related:
  - web/network/network
  - aws/network/subnet
  - aws/network/security-group
  - web/network/ip-address
  - aws/overview/region
---

## ポイント

- **他の人の AWS とは仕切られている**。自分のサーバーや DB は、この中に置く
- 中のもの同士は、専用の IP アドレスで通信する
- S3 のように、VPC の外にあるサービスもある

## コード例

```text
VPC（10.0.0.0/16 ← 中で使う IP アドレスの範囲）
 ├ サブネット 10.0.1.0/24  ← ロードバランサー
 ├ サブネット 10.0.2.0/24  ← アプリ
 └ サブネット 10.0.3.0/24  ← Aurora
```

## 注意

> ⚠️ 別の VPC にあるもの同士は、そのままではつながらない。「つながらない」ときは、同じ VPC にいるかも確かめる。
