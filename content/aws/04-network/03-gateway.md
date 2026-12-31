---
title: インターネットへの出入口
fullName: Internet Gateway / NAT Gateway（ナット）
description: VPC とインターネットをつなぐ、2種類のゲートウェイ。
tags: [aws]
created: 2026-12-31
updated: 2026-12-31
related:
  - aws/network/subnet
  - aws/network/vpc
  - web/network/ip-address
  - aws/compute/ecr
  - aws/monitoring/budget
---

## ポイント

- **インターネットゲートウェイ**は正面玄関。**NAT ゲートウェイ**は、出る専用の出口

| | インターネットゲートウェイ | NAT ゲートウェイ |
| --- | --- | --- |
| 使う人 | パブリックサブネットの中 | **プライベートサブネットの中** |
| 中から外へ | 出られる | 出られる |
| 外から中へ | 入れる | **入れない** |
| 料金 | 置くだけなら無料 | **置いてあるだけでかかる** |

- **NAT**（Network Address Translation）は「アドレスの変換」。中だけで使う IP アドレスを、外で使えるものに置き換えて送り出す
- NAT が必要なのは、プライベートに置いたアプリが、外の API を呼ぶときなど

## コード例

```text
プライベートのアプリが、外の API を呼ぶ

アプリ                      プライベートサブネット
 ↓
NAT ゲートウェイ            パブリックサブネットに置く
 ↓
インターネットゲートウェイ  VPC の出入口
 ↓
外の API
```

## 注意

> ⚠️ プライベートに置いた ECS が ECR からイメージを取るときも、外への道が必要。NAT か、AWS のサービスに直接つなぐ **VPC エンドポイント**を用意する。
