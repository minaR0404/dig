---
title: 探す・つなぐ
scene: 長いログから、エラーの行だけを取り出して原因を探す。
check:
  - q: "パイプは何をする？"
    a: "左のコマンドの結果を、右のコマンドに渡す。"
  - q: "> と >> の違いは？"
    a: "> は上書き、>> は後ろに足す。"
  - q: "grep は何をする？"
    a: "その文字が入っている行だけを出す。"
notes:
  - tools/terminal/pipe
  - tools/terminal/basic-commands
---

## 案件ではこう使う

「さっきから画面がおかしい」と言われた。ログには、何千行もある。

```bash
grep ERROR app.log
```

```text
10:01:15 ERROR DB に接続できない
10:02:03 ERROR DB に接続できない
10:02:40 ERROR /users/42 が見つからない
```

もっと多いときは、**同じエラーをまとめて数える**。

```bash
grep ERROR app.log | cut -d' ' -f3- | sort | uniq -c
```

```text
   1 /users/42 が見つからない
   2 DB に接続できない
```

左から1つずつ読む：ERROR の行だけにする → 時刻を落とす → 並べる → 同じ行をまとめて数える。
