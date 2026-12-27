---
title: Entra ID
description: 会社のアカウントを管理し、ログインを受け持つ Microsoft のサービス。旧名は Azure AD。
tags: [azure, auth]
created: 2026-12-27
updated: 2026-12-27
related:
  - web/auth/sso
  - web/auth/openid-connect
  - azure/entra-id/tenant
  - azure/entra-id/app-registration
---

## ポイント

- 社員のアカウントやグループを管理し、アプリの代わりに**ログインを確認する**（SSO の IdP）
- Microsoft 365 や Azure を使っている会社は、すでに Entra ID を使っている
- 自作のアプリも、**OIDC** でつなげば会社のアカウントでログインできる

## コード例

```text
1. 社内アプリを開く → login.microsoftonline.com へ移動
2. 会社のアカウントでログイン
3. Entra ID がトークンを発行 → アプリに戻る
```

## 注意

> ⚠️ 古い記事や設定の「Azure AD」「AAD」は Entra ID のこと。社内サーバーで動く「Active Directory」とは別物。
