---
title: ポート
fullName: Port
description: 1台のコンピューターの中で、どのアプリ宛ての通信かを見分ける番号。
tags: [web, network]
created: 2026-12-31
updated: 2027-01-02
related:
  - web/network/server
  - web/network/ip-address
  - web/network/tcp
  - computer/machine/process
  - aws/network/security-group
---

## ポイント

- IP アドレスが**建物の住所**なら、ポートは**部屋番号**
- サーバーのアプリは、決めた番号で**待っている**。「3000番で待つ」はこのこと
- よく使う番号は決まっている

| 番号 | 使うもの |
| --- | --- |
| 80 | HTTP |
| 443 | HTTPS |
| 3000 | 開発中の画面（Next.js など） |
| 5432 | PostgreSQL |
| 6379 | Redis |

## コード例

```text
http://localhost:3000  → 自分の PC の、3000番で待つ画面
http://localhost:8080  → 自分の PC の、8080番で待つ API

https://example.com    → 443番（https なら省略できる）
```

## 注意

> ⚠️ 1つの番号で待てるのは、ふつう1つのアプリだけ。「ポートが使用中」と出たら、別のアプリがその番号を使っている。
