---
title: OpenID Connect（OIDC）
description: OAuth に本人確認を足した仕組み。「〇〇でログイン」で使われる。
tags: [web, auth]
created: 2026-12-27
updated: 2026-12-27
related:
  - web/auth/oauth
  - web/auth/authentication
  - web/auth/authorization
  - web/auth/token
  - web/auth/sso
---

## ポイント

- OAuth は**認可**（権限を貸す）の仕組み。OIDC はそこに**認証**（誰か）を足したもの
- ログインすると、本人の情報が入った **ID トークン**（JWT）がもらえる

| | ID トークン | アクセストークン |
| --- | --- | --- |
| 分かること | 誰がログインしたか | 何をしていいか |
| 使う場所 | ログインしたアプリ | API を呼ぶとき |

## コード例

```text
# ID トークンの中身（例）
{
  "iss": "https://login.example.com",  ← 発行した人
  "aud": "my-app",                     ← どのアプリ向けか
  "sub": "abc123",                     ← ユーザーの ID
  "name": "Hanako",
  "exp": 1798340400                    ← 期限
}
```

## 注意

> ⚠️ API に送るのはアクセストークン。ID トークンは、アプリが「誰か」を知るためのもの。
