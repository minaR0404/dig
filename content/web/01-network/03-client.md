---
title: クライアント
fullName: Client（依頼する側）
description: サーバーに頼んで、返事を受け取る側。
tags: [web, network]
created: 2027-01-02
updated: 2027-01-02
related:
  - web/network/server
  - web/http/request-response
  - web/http/api
---

## ポイント

- 代表は**ブラウザ**。スマホのアプリや、ターミナルの `curl` もクライアント
- 「クライアント側で動く」は、ふつう**ブラウザの中で動く**という意味
- サーバーも、ほかのサーバーに頼むときはクライアントになる。API サーバーが DB に頼むときなど

## コード例

```bash
# 8080番で待つサーバーに頼む
curl http://localhost:8080
# hello

# ブラウザで http://localhost:8080 を開いても、同じ返事が届く
```

## 注意

> ⚠️ クライアントから届くデータは、**使う人が書き換えられる**。画面で入力をチェックしていても、サーバーでもう一度確かめる。
