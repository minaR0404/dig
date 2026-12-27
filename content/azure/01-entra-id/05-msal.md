---
title: MSAL
fullName: Microsoft Authentication Library
description: Entra ID のログインやトークンの取得を行う、Microsoft 公式のライブラリ。
tags: [azure, auth, react]
created: 2026-12-27
updated: 2026-12-27
related:
  - azure/entra-id/entra-id
  - azure/entra-id/app-registration
  - azure/entra-id/permission-role
  - web/auth/token
  - web/auth/openid-connect
---

## ポイント

- OAuth や OIDC の細かい手順を、代わりにやってくれる
- トークンの**保存**と、期限が切れる前の**取り直し**も任せられる
- 使う場所で選ぶ：React は `@azure/msal-react`、Node.js のサーバーは `@azure/msal-node`

## コード例

```tsx
"use client";
import { useMsal } from "@azure/msal-react";

// アプリ全体を MsalProvider で囲んでおく（クライアント ID などはそこで渡す）
export function LoginButton() {
  const { instance, accounts } = useMsal();
  if (accounts.length > 0) return <p>{accounts[0].name}</p>;

  return (
    <button onClick={() => instance.loginRedirect({ scopes: ["User.Read"] })}>
      ログイン
    </button>
  );
}
```

## 注意

> ⚠️ 古いライブラリの ADAL はサポートが終わっている。見つけたら MSAL への移行を考える。
