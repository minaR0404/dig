---
title: デジタル署名
fullName: Digital Signature
description: 本人が作ったもので、途中で書き換えられていないと確かめる印。
tags: [web, security]
created: 2027-01-02
updated: 2027-01-02
related:
  - web/network/key-pair
  - web/security/hash
  - web/security/encryption
  - web/auth/token
  - web/network/certificate
---

## ポイント

- 隠すためではなく、**確かめるため**のもの。中身は誰でも読める
- **秘密鍵で印を作り、公開鍵で確かめる**。中身が1文字でも変わると、印が合わなくなる
- 使われている所：**証明書**（HTTPS）、**JWT**、アプリの配布

## コード例

```text
送る側    「100円」 + 秘密鍵  →  署名を作って、一緒に送る

受け取る側（公開鍵で確かめる）
  「100円」 + 署名   →  OK
  「900円」 + 署名   →  NG（途中で書き換えられた）
```

## 注意

> ⚠️ JWT を受け取ったら、**必ず署名を確かめてから**中身を信じる。読み取るだけの関数では、偽物に気づけない。
