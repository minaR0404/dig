---
title: chmod
fullName: Change Mode（チェンジモード）
description: ファイルの権限を変えるコマンド。
tags: [computer, linux]
created: 2027-01-02
updated: 2027-01-02
related:
  - web/network/key-pair
  - computer/linux/permission
  - tools/terminal/shell-script
---

## ポイント

- **足す・引く**：`+x` は実行を足す、`-w` は書くを引く。誰にか書かなければ、ふつうは**3つ全部**に足す
- **数字で決める**：r = 4、w = 2、x = 1 を足した数を、**持ち主・グループ・その他**の順に並べる

| 数字 | 権限 | 意味 | 使う場面 |
| --- | --- | --- | --- |
| `600` | `rw-------` | 持ち主だけ読み書き | SSH の鍵など、秘密のもの |
| `644` | `rw-r--r--` | 持ち主は読み書き、ほかは読むだけ | ふつうのファイル |
| `755` | `rwxr-xr-x` | 持ち主は全部、ほかは読む・実行 | スクリプト |
| `777` | `rwxrwxrwx` | **全員が何でもできる** | 使わない |

## コード例

```text
数字で決める
$ chmod 755 deploy.sh      → rwx r-x r-x
$ chmod 600 secret.pem     → rw- --- ---

755 の読み方
7 = 4 + 2 + 1 → rwx   持ち主
5 = 4     + 1 → r-x   グループ
5 = 4     + 1 → r-x   その他

足す（前が rw- r-- r-- のとき）
$ chmod +x deploy.sh       → rwx r-x r-x   3か所とも x が付く
$ chmod u+x deploy.sh      → rwx r-- r--   持ち主（user）だけに付く
```

## 注意

> ⚠️ 動かないからと `777` にしない。誰でも中身を書き換えられるので、悪いコードを入れられても防げない。
