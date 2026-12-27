---
title: アプリの登録
fullName: App registration
description: 自作のアプリを Entra ID に登録して、ログインを使えるようにする設定。
tags: [azure, auth]
created: 2026-12-27
updated: 2026-12-27
related:
  - azure/entra-id/entra-id
  - azure/entra-id/tenant
  - azure/entra-id/permission-role
  - web/auth/oauth
---

## ポイント

| 項目 | 意味 |
| --- | --- |
| クライアント ID | アプリを見分ける ID。秘密ではない |
| リダイレクト URI | ログイン後に戻ってくる URL。**登録した URL にしか戻れない** |
| シークレット / 証明書 | サーバー側のアプリが、本物だと示すためのもの |

- 場所は Microsoft Entra 管理センターの「アプリの登録」

## コード例

```bash
# .env.local（サーバー側で使う例）
TENANT_ID=会社のテナントID
CLIENT_ID=アプリのクライアントID
CLIENT_SECRET=シークレット  # Git に入れない
```

## 注意

> ⚠️ `AADSTS50011` は、リダイレクト URI が登録と違うというエラー。本番とローカルの URL、末尾の `/` まで見比べる。
