---
title: 開発者ツールで原因を探す
scene: 「ユーザー一覧が表示されない」と言われたとき、どこで止まっているかを自分で突き止める。
check:
  - q: API が成功したかどうかは、どこを見ればわかる？
    a: Network タブのステータスコード。
  - q: 4xx と 5xx では、次に見る場所がどう違う？
    a: 4xx は頼み方の問題なので、URL や Payload。5xx はサーバーの中のエラーなので、サーバーのログ。
  - q: 200 で正しいデータも届いているのに、表示されない。どこを疑う？
    a: 画面側のコード。Console のエラーや、データを表示しているところを見る。
notes:
  - tools/devtools/devtools
  - tools/devtools/network
  - tools/devtools/console
  - web/http/status-code
  - web/http/error-status
  - web/http/request-response
  - web/security/cors
  - web/rendering/dom
  - nextjs/server-client/server-client-components
---

## 流れ

Network タブを開いてページを再読み込みし、上から順に確かめる。

Server Component の `fetch` はサーバーで動くので、ここには出ない。ターミナルのログを見る。

![Network タブで、API の行があるか、返事が来たか、ステータス、データの中身を順に確かめ、止まった場所から原因を絞る図](/diagrams/devtools.svg)

## 案件ではこう使う

```text
「ユーザー一覧が表示されない」

1. Network を開いて再読み込み → users の行はある
2. Status を見る → 401
3. 401 = ログインしていない扱い
4. Application で Cookie を見る → session_id がない
→ 原因：ログインが切れていた
```
