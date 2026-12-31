---
title: サブネット
fullName: Subnet
description: VPC の中を、さらに区切った部屋。
tags: [aws]
created: 2026-12-31
updated: 2026-12-31
related:
  - web/network/network
  - aws/network/vpc
  - aws/network/gateway
  - aws/network/security-group
  - aws/overview/region
---

## ポイント

- インターネットと**直接やり取りできるか**で、2種類に分ける

| 種類 | インターネットと | 置くもの |
| --- | --- | --- |
| **パブリック** | 直接つながる | ロードバランサー |
| **プライベート** | 直接はつながらない | アプリ、DB |

- 大事なものを奥の部屋に置いて、外から直接触れないようにする

## コード例

```text
VPC
 ├ パブリックサブネット     ロードバランサー、NAT ゲートウェイ
 ├ プライベートサブネット   アプリ
 └ プライベートサブネット   Aurora
```

## 注意

> ⚠️ 名前に「public」と付けても、パブリックにはならない。インターネットゲートウェイへの道があるかどうかで決まる。
