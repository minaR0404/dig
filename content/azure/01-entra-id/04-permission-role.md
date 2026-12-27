---
title: 権限とロール
description: アプリに何を許可するか（アクセス許可）と、ユーザーに何を許可するか（アプリロール）。
tags: [azure, auth]
created: 2026-12-27
updated: 2026-12-27
related:
  - web/auth/authorization
  - azure/entra-id/app-registration
  - web/auth/openid-connect
  - web/http/error-status
---

## ポイント

| 種類 | 何を決めるか | 例 |
| --- | --- | --- |
| 委任されたアクセス許可 | アプリが、**ログイン中のユーザーの代わりに**できること | 本人のメールを読む |
| アプリケーションの許可 | アプリが、**ユーザーなしで**できること | 夜間のバッチ処理 |
| アプリロール | ユーザーが、**アプリの中で**できること | 管理者だけ削除できる |

- 強い許可には、管理者の**同意**が必要

## コード例

```ts
// アプリロールは、トークンの roles に入ってくる
if (!claims.roles?.includes("Admin")) {
  return new Response(null, { status: 403 });
}
```

## 注意

> ⚠️ 許可は必要なものだけにする。特にアプリケーションの許可は、全員分のデータに届くことがある。
