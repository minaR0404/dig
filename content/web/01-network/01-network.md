---
title: ネットワーク
fullName: Network
description: コンピューター同士をつないで、データをやり取りできるようにしたもの。
tags: [web, network]
created: 2026-12-31
updated: 2027-01-02
related:
  - web/network/server
  - web/network/client
  - web/network/ip-address
  - web/network/port
  - aws/network/vpc
---

## ポイント

- 家の Wi-Fi につながった PC とスマホも、1つのネットワーク
- **インターネット**は、世界中のネットワーク同士をつないだもの
- 境目には**ルーター**などがいて、外とのやり取りを中継する

## コード例

```text
インターネット
 ├ 家のネットワーク      PC、スマホ
 ├ 会社のネットワーク    PC、プリンター
 └ AWS の VPC            アプリ、Aurora
```

## 注意

> ⚠️ 同じネットワークの中だからといって、安全とは限らない。中でも、必要な相手とだけ通信できるようにしておく。
