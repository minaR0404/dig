---
title: 動いているものを調べる
scene: 「ポートが使用中」で起動できないとき、何が使っているか見つけて止める。
check:
  - q: "「ポートが使用中」とは、どういう状態？"
    a: "別のプロセスが、その番号ですでに待っている。"
  - q: "PID とは？"
    a: "OS がプロセスに付ける番号。kill で止める相手を指定するときに使う。"
  - q: "kill と kill -9 の違いは？"
    a: "kill は「終わって」と頼むので、後片付けができる。kill -9 はその場で強制的に止める。"
notes:
  - computer/machine/process
  - web/network/port
  - tools/terminal/terminal
---

## 案件ではこう使う

API を起動したら、すぐに落ちた。

```text
Error: listen EADDRINUSE: address already in use :::8080
```

**1. 誰が使っているか見る**

```text
$ lsof -i :8080
COMMAND   PID  USER  ...  NAME
node    14567  taro  ...  TCP *:http-alt (LISTEN)
```

**2. 何なのか確かめる**：名前だけでは、止めてよいかわからない

```text
$ ps -p 14567
  PID  TTY      TIME  CMD
14567  ??    0:00.02  node server.js
```

**3. 止める**：前に自分で起動したものだとわかったら、止める

```bash
kill 14567      # 止まらないときだけ kill -9 14567
```
