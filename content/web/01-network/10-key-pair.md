---
title: 公開鍵と秘密鍵
fullName: Public Key / Private Key
description: 2つで1組の鍵。片方は配り、片方は自分だけが持つ。
tags: [web, network, security]
created: 2027-01-02
updated: 2027-01-02
related:
  - tools/terminal/ssh
  - web/network/tls
  - web/network/certificate
  - web/security/signature
---

## ポイント

- **公開鍵**は南京錠、**秘密鍵**はそれを開ける鍵。錠は誰に配ってもよいが、開けられるのは自分だけ
- 相手に公開鍵を渡しておけば、**秘密鍵を送らずに**「本人だ」と証明できる。パスワードと違い、途中で盗まれない
- **SSH** や **TLS**（HTTPS）で使われている

## コード例

```bash
ssh-keygen -t ed25519      # 鍵を1組作る

# ~/.ssh/ に、2つのファイルができる
# id_ed25519        秘密鍵。自分の PC から出さない
# id_ed25519.pub    公開鍵。サーバーや GitHub に登録する
```

## 注意

> ⚠️ **秘密鍵は、誰にも渡さない**。チャットや GitHub、AI にも貼らない。漏れたら、その鍵の登録を消して作り直す。
