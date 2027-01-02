---
title: 権限
scene: 「Permission denied」と出たとき、原因を見つけて必要な分だけ直す。
check:
  - q: "r・w・x は、それぞれ何？"
    a: "Read（読む）、Write（書く）、eXecute（実行する）。"
  - q: "sudo は何をする？"
    a: "そのコマンドだけ、何でもできる管理者（root）として動かす。"
  - q: "chmod 777 がよくないのはなぜ？"
    a: "誰でも読み書き・実行できるようになるから。足りない権限だけを足す。"
notes:
  - computer/linux/permission
  - computer/linux/chmod
  - computer/linux/user-group
  - computer/linux/root
  - computer/linux/sudo
  - tools/terminal/shell-script
---

## 案件ではこう使う

もらったスクリプトが動かない。

```text
$ ./deploy.sh
bash: ./deploy.sh: Permission denied

$ ls -l deploy.sh
-rw-r--r--  1 taro  staff  41  deploy.sh
```

どこにも `x`（実行）がない。足りないのは、これだけ。

```bash
chmod +x deploy.sh   # 実行（x）を足す。rwxr-xr-x になる
./deploy.sh
```

| 出たとき | 疑うもの |
| --- | --- |
| スクリプトを動かした | `x` がない |
| ファイルに書こうとした | 持ち主が自分ではない、`w` がない |
| SSH の鍵を使った | 逆に、**ほかの人も読める**ので断られた（`chmod 600` で自分だけにする） |
