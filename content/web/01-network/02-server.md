---
title: サーバー
fullName: Server（提供する側）
description: 頼まれるのを待って、返事をする側。
tags: [web, network]
created: 2027-01-02
updated: 2027-01-02
related:
  - computer/machine/computer
  - web/network/client
  - web/network/port
  - computer/machine/process
  - computer/isolation/virtual-machine
  - aws/compute/ec2
---

## ポイント

- 頼む側は**クライアント**と呼ぶ。レストランでいうと、料理を出すのがサーバー、注文する客がクライアント
- 特別なコンピューターでなくてもよい。自分の PC も、`npm run dev` を動かしている間はサーバーになる
- 同じ「サーバー」でも、場面によって指すものが違う

| 指すもの | 例 |
| --- | --- |
| **役割** | 「サーバーにリクエストを送る」 |
| **プログラム** | Web サーバー、DB サーバー、開発用サーバー |
| **コンピューター** | 「サーバーを1台借りる」（EC2 など） |

## コード例

```js
// server.js（node server.js で動かす）
import http from "node:http";

const server = http.createServer((req, res) => {
  res.end("hello"); // 頼まれたら、返事をする
});

server.listen(8080); // 8080番で、頼まれるのを待つ
```

## 注意

> ⚠️ 「サーバーが落ちた」と聞いたら、**プログラムが止まった**のか、**コンピューターごと止まった**のかを確かめる。直し方が違う。
