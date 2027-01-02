---
title: ユーザーとグループ
fullName: User / Group
description: OS が「誰が使っているか」を見分けるための名前と、そのまとまり。
tags: [computer, linux]
created: 2027-01-02
updated: 2027-01-02
related:
  - computer/linux/permission
  - computer/linux/root
  - computer/linux/sudo
---

## ポイント

- **ユーザー**：ファイルの持ち主や、プログラムを動かしている人を表す
- 人だけでなく、**プログラム用のユーザー**もある。DB を動かす `postgres` など
- **グループ**：ユーザーのまとまり。1人ずつではなく、まとめて権限を渡せる

## コード例

```bash
whoami    # 自分のユーザー名
groups    # 自分が入っているグループ

# グループを作って、ファイルに付ける（Linux の場合）
sudo groupadd dev            # 1. dev というグループを作る
sudo usermod -aG dev taro    # 2. taro を dev に入れる
sudo chgrp dev app.log       # 3. app.log のグループを dev にする
```

## 注意

> ⚠️ `usermod` の `-a` を忘れると、**今まで入っていたほかのグループから外れる**。入れた後は、ログインし直すと効く。
