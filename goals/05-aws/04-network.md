---
title: VPCとネットワーク
scene: アプリが Aurora につながらないとき、ネットワークのどこを疑えばよいか説明する。
check:
  - q: DB をプライベートサブネットに置くのはなぜ？
    a: インターネットから直接触れないようにするため。
  - q: Aurora のセキュリティグループには、何を許可する？
    a: アプリのセキュリティグループから、5432番に来る通信だけ。
  - q: 時間切れとパスワードのエラーでは、疑う場所はどう違う？
    a: 時間切れは、届いていないのでネットワーク。パスワードのエラーは、届いているので設定した値。
notes:
  - aws/network/vpc
  - aws/network/subnet
  - aws/network/gateway
  - aws/network/security-group
  - aws/network/load-balancer
  - web/network/network
  - web/network/port
  - web/network/tcp
---

## 通り道

右は、それぞれのセキュリティグループが許可する通信。

![ブラウザから入口のロードバランサー、アプリ、Aurora の順に、許可された通信だけが通る図](/diagrams/aws-network.svg)

## 案件ではこう使う

まず、エラーの文を見る。**DB まで届いたか**がわかる。

| エラー | 届いた？ | 疑う場所 |
| --- | --- | --- |
| `timeout` | 届いていない | **セキュリティグループ**、VPC、サブネット |
| `ENOTFOUND` | 相手が見つからない | 接続先の名前の間違い |
| `ECONNREFUSED` | 届いたが、誰も待っていない | ポート番号、DB が動いているか |
| `password authentication failed` | **届いている** | ユーザー名、パスワード |

```text
timeout のとき、順に確かめる

1. アプリと Aurora は、同じ VPC にいる？
2. Aurora のセキュリティグループは、インバウンドで5432番を許可している？
3. 許可した相手は、本当にアプリのセキュリティグループ？
```
