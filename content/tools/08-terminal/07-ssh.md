---
title: SSH
fullName: Secure Shell（エスエスエイチ）
description: 離れたコンピューターのシェルを、安全に使う仕組み。
tags: [tools, terminal, network]
created: 2027-01-02
updated: 2027-01-02
related:
  - web/network/key-pair
  - tools/terminal/shell
  - computer/linux/chmod
  - web/network/port
  - aws/compute/ec2
---

## ポイント

- 打った文字が、手元ではなく**向こうのシェル**に届く。通信は暗号化される
- パスワードの代わりに、**鍵**で本人だと確かめるのが基本。サーバーに公開鍵、手元に秘密鍵を置く
- GitHub に push するときにも使える（`git@github.com:...` の形の URL）

## コード例

```bash
ssh -i ~/.ssh/my-key.pem ec2-user@203.0.113.10
#      └ 秘密鍵           └ ユーザー名 └ サーバーの住所

ls      # ここからは、サーバーの中で動く
exit    # 手元に戻る
```

## 注意

> ⚠️ 今**どちらのコンピューターにいるか**を、打つ前に確かめる。手元のつもりで、本番のファイルを消す事故が起きる。
