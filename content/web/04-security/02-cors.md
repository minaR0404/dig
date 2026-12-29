---
title: CORS
fullName: Cross-Origin Resource Sharing（コルス）
description: 別オリジンの API を呼んでいいか、サーバーが許可する仕組み。エラーの正体はブラウザのブロック。
tags: [web, security]
created: 2026-12-24
updated: 2026-12-29
related:
  - web/security/origin
  - web/http/header
  - web/http/method
  - javascript/async/fetch
  - web/security/csrf
---

## ポイント

![API が返したデータを、許可の印があればブラウザが画面の JS に渡し、なければ捨てる図](/diagrams/cors.svg)

- 別オリジンへの fetch は、サーバーが**許可のヘッダー**を返さないとブラウザが結果を捨てる
- 許可するのは**サーバー側**（フロントのコードでは直せない）
- POST + JSON などは、本番の前に OPTIONS で「送っていい？」と確認が飛ぶ（プリフライト）

## コード例

```bash
# サーバーのレスポンスにこれがあれば、localhost:3000 から呼べる
Access-Control-Allow-Origin: http://localhost:3000
```

## 注意

> ⚠️ ブロックするのはブラウザだけ。curl やサーバー同士の通信では CORS エラーは出ない。
