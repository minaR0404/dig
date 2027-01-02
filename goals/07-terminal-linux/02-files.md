---
title: ファイルを見る・動かす
scene: 画面のないサーバーやコンテナに入って、設定ファイルやログを探す。
check:
  - q: "絶対パスと相対パスの違いは？"
    a: "絶対パスは一番上の / から書く。相対パスは、今いる場所から書く。"
  - q: "「ファイルが見つからない」と出たら、最初に何を確かめる？"
    a: "今いる場所。pwd で見る。"
  - q: "rm で消したファイルは、元に戻せる？"
    a: "戻せない。ゴミ箱に入らない。"
notes:
  - tools/terminal/basic-commands
  - computer/linux/path
  - tools/container/docker
---

## 案件ではこう使う

コンテナの中で、アプリのファイルが正しく入っているか確かめる。

```bash
docker exec -it my-app sh   # コンテナの中のシェルに入る

pwd             # 今どこにいる？
ls -la          # 何がある？
cd dist         # フォルダに入る
cat config.json # 中身を見る

exit            # コンテナから出る
```

**「今どこ？ → 何がある？ → 入る → 見る」** のくり返しで、どこへでもたどり着ける。
