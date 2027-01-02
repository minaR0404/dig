---
title: Linux
fullName: リナックス
description: サーバー用のコンピューターでよく使われる OS。無料で、誰でも中身を見て使える。
tags: [computer, linux]
created: 2027-01-02
updated: 2027-01-02
related:
  - computer/linux/unix
  - web/network/server
  - computer/machine/os
  - tools/terminal/shell
  - computer/isolation/container
  - aws/compute/ec2
---

## ポイント

- EC2、Docker のコンテナ、GitHub Actions の `ubuntu-latest` など、**開発で触る環境の多くが Linux**
- **ディストリビューション**：Linux に道具を足して、配りやすくまとめたもの。Ubuntu、Debian、Amazon Linux など
- macOS は Linux ではないが、どちらも **UNIX** の流れをくむ。`ls` や `cd` など、基本のコマンドはほぼ同じ

## コード例

```bash
uname    # OS の種類を見る。Linux なら Linux、Mac なら Darwin と出る

# 道具を入れるコマンドは、種類によって違う
apt install curl    # Ubuntu、Debian
dnf install curl    # Amazon Linux
brew install curl   # Mac（Homebrew を入れた場合）
```

## 注意

> ⚠️ Linux は、ファイル名の**大文字と小文字を区別する**。Mac はふつう区別しないので、「Mac では動くのに、サーバーでは見つからない」が起きる。
