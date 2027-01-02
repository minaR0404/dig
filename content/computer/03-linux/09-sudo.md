---
title: sudo
fullName: スードゥー
description: そのコマンドだけ、root（管理者）として動かすコマンド。
tags: [computer, linux]
created: 2027-01-02
updated: 2027-01-02
related:
  - computer/linux/root
  - computer/linux/permission
  - computer/linux/user-group
---

## ポイント

- 管理人の鍵を、**1回だけ借りる**イメージ。root でログインし続けるより安全
- 使えるのは、**許可されたユーザーだけ**。聞かれるのは root ではなく、**自分のパスワード**
- Windows の「管理者として実行」に近い

## コード例

```bash
apt install curl         # Permission denied（OS に入れる権限がない）
sudo apt install curl    # 管理者として動かすので、入る
```

## 注意

> ⚠️ `sudo npm install` はしない。できたファイルの持ち主が root になり、次から自分で書き換えられなくなる。
