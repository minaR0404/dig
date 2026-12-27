---
title: SSO
fullName: Single Sign-On
description: 1回のログインで、複数のサービスを使えるようにする仕組み。
tags: [web, auth]
created: 2026-12-27
updated: 2026-12-27
related:
  - web/auth/authentication
  - web/auth/openid-connect
  - web/auth/session
---

## ポイント

- ログインは1か所（**IdP**：Identity Provider）にまとめ、各アプリは IdP に確認する
- アプリごとにパスワードを持たなくてよい。退職者のアカウントも1か所で止められる
- アプリと IdP のやりとりには、**OIDC** か **SAML**（企業でよく使われる、XML の方式）を使う

## コード例

```text
1. アプリAを開く → IdP でログイン → アプリAに戻る
2. アプリBを開く → IdP へ移動
3. IdP：もうログイン済み → パスワードなしでアプリBに戻る
```

## 注意

> ⚠️ アプリからログアウトしても、IdP にはログインしたままのことがある。もう一度開くと、そのまま入れる。
