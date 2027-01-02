---
title: サーバーとクライアント
fullName: Server / Client
description: 頼まれて返す側がサーバー、頼む側がクライアント。
tags: [web, network]
created: 2027-01-02
updated: 2027-01-02
related:
  - web/http/request-response
  - web/network/port
  - computer/machine/process
  - computer/isolation/virtual-machine
  - aws/compute/ec2
---

## ポイント

- レストランでいうと、料理を出す側がサーバー、注文する客がクライアント。ブラウザは、代表的なクライアント
- 特別なコンピューターでなくてもよい。自分の PC も、`npm run dev` を動かしている間はサーバーになる
- 同じ「サーバー」でも、場面によって指すものが違う

| 指すもの | 例 |
| --- | --- |
| **役割** | 「サーバーにリクエストを送る」 |
| **プログラム** | Web サーバー、DB サーバー、開発用サーバー |
| **コンピューター** | 「サーバーを1台借りる」（EC2 など） |

## コード例

```text
ユーザー一覧の画面を開くと

ブラウザ  →  API サーバー   「ユーザー一覧をください」
             API サーバー  →  DB サーバー   「users の行をください」
             API サーバー  ←  DB サーバー   行を返す
ブラウザ  ←  API サーバー   JSON を返す

API サーバーは、ブラウザから見ればサーバー、DB から見ればクライアント
```

## 注意

> ⚠️ 「サーバーが落ちた」と聞いたら、**プログラムが止まった**のか、**コンピューターごと止まった**のかを確かめる。直し方が違う。
