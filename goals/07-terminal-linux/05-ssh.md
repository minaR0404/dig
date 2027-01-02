---
title: SSH
scene: 鍵を使ってサーバーに入る。入れないとき、どこが原因か見分ける。
check:
  - q: "SSH は何をするもの？"
    a: "離れたコンピューターのシェルを、暗号化した通信で使う。"
  - q: "公開鍵と秘密鍵は、それぞれどこに置く？"
    a: "公開鍵はサーバーや GitHub に登録する。秘密鍵は自分の PC から出さない。"
  - q: "秘密鍵を chmod 600 にするのはなぜ？"
    a: "ほかの人も読める鍵は、SSH が危ないと判断して使わないから。"
notes:
  - tools/terminal/ssh
  - web/network/key-pair
  - computer/linux/chmod
  - aws/network/security-group
---

## 案件ではこう使う

EC2 を作ったときにダウンロードした秘密鍵で、入ろうとしたら断られた。

```text
$ ssh -i my-key.pem ec2-user@203.0.113.10
WARNING: UNPROTECTED PRIVATE KEY FILE!
Permissions 0644 for 'my-key.pem' are too open.
This private key will be ignored.
```

`644` なので、ほかの人も読める。自分だけにする。

```bash
chmod 600 my-key.pem
ssh -i my-key.pem ec2-user@203.0.113.10
```

入れないときは、**文を見れば、どこまで届いたか**がわかる。

| 出た文 | 疑うもの |
| --- | --- |
| `Connection timed out` | サーバーまで**届いていない**。住所、セキュリティグループ（22番） |
| `Connection refused` | 届いたが、**SSH が待っていない** |
| `Permission denied (publickey)` | 届いて、**鍵で断られた**。鍵かユーザー名が違う |

AWS では、22番を開けずに入れる **Session Manager** を使うチームも多い。
