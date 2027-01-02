---
title: ハッシュ化
fullName: Hash
description: データを、元に戻せない決まった長さの文字に変えること。
tags: [web, security]
created: 2027-01-02
updated: 2027-01-02
related:
  - web/auth/authentication
  - web/security/encryption
  - web/security/signature
---

## ポイント

- **ミキサー**と同じ。ジュースから、元の果物には戻せない
- 同じものを入れれば、**必ず同じ結果**。1文字でも違えば、まったく違う結果になる
- 使いみち：パスワードの保存、ファイルが変わっていないかの確認（Git のコミットの番号もこれ）

## コード例

```text
SHA-256 というハッシュ化の方法で変えると

  hello  →  2cf24dba5fb0a30e...（64文字）
  hellp  →  fdd7585e08c4e2af...（1文字違うだけで、別物になる）

ログインのとき
  入力されたパスワードをハッシュ化して、保存してあるハッシュと比べる
```

## 注意

> ⚠️ パスワードに SHA-256 をそのまま使わない。速すぎて、総当たりで当てられる。わざと遅く作られた **bcrypt** や **Argon2** を使う。
