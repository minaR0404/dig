---
title: 認証
fullName: Authentication
description: 相手が誰なのかを確認すること。ログインがその代表。
tags: [web, auth]
created: 2026-12-27
updated: 2027-01-02
related:
  - web/auth/authorization
  - web/auth/session
  - web/auth/token
  - web/http/error-status
  - web/security/hash
---

## ポイント

- パスワードや指紋などで「**本人かどうか**」を確かめる
- 一度確認したら、**セッション**や**トークン**でログイン状態を保つ
- 「何をしていいか」を決めるのは、次の段階の**認可**

## コード例

```ts
// ログイン：保存してあるパスワードのハッシュと比べる
const user = await findUserByEmail(email);
const ok = user && (await bcrypt.compare(password, user.passwordHash));
if (!ok) return new Response(null, { status: 401 }); // 本人と確認できない
```

## 注意

> ⚠️ 英語が似ていて紛らわしい。401 の名前は Unauthorized だが、意味は「認証できていない」。
