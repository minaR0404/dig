---
title: データベースとは
scene: ユーザー管理画面で登録した人の情報が、どこに保存され、どう取り出されているかを説明する。
check:
  - q: state ではなく、DB に保存するのはなぜ？
    a: state は再読み込みで消えるから。DB に入れたものは残り、ほかの人の画面からも見られる。
  - q: DB と SQL の関係は？
    a: DB はデータを管理するソフト。SQL は、その DB に頼むための言葉。
  - q: ブラウザから DB へ直接つながないのはなぜ？
    a: 接続用のパスワードが見えてしまうから。必ずサーバーを通す。
notes:
  - database/kinds/database
  - database/kinds/database-types
  - database/kinds/postgresql
  - database/kinds/rds
  - database/kinds/aurora
  - database/kinds/redis
  - database/kinds/dynamodb
  - database/sql/sql
  - database/sql/how-sql-runs
  - react/state-render/state
---

## 全体の地図

番号は、このゴールの項目の番号。

![アプリの ORM がコードを SQL に変えて DB のソフトに送り、ソフトがテーブルから探して結果を返す。データはディスクに残る、という全体の図](/diagrams/database-map.svg)

## 案件ではこう使う

```text
「登録」ボタンを押したとき

1. ブラウザ → サーバー  POST /api/users（HTTP で頼む）
2. サーバー → DB        INSERT INTO users ...（SQL で頼む）
3. DB の中              users テーブルに1行増え、ディスクに残る
4. DB → サーバー → ブラウザ  「登録できました」
```
