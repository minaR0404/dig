---
title: シェルスクリプト
fullName: Shell Script
description: コマンドをファイルに並べて、まとめて動かすもの。
tags: [tools, terminal]
created: 2027-01-02
updated: 2027-01-02
related:
  - tools/terminal/shell
  - tools/terminal/pipe
  - computer/linux/permission
  - computer/linux/env-var
---

## ポイント

- 拡張子は `.sh`。上から順に動く。毎回同じ手順を打つときに使う
- 1行目の `#!/bin/bash` は、「bash で動かす」という印
- 何も書かないと、途中で**失敗しても次へ進む**。`set -euo pipefail` を書いて止める

| 書き方 | 意味 |
| --- | --- |
| `-e` | 失敗したら止まる |
| `-u` | 決めていない変数を使ったら止まる |
| `-o pipefail` | パイプの途中の失敗も、失敗とみなす |

## コード例

```bash
#!/bin/bash
set -euo pipefail

APP_NAME="my-app"          # 変数。= の前後に空白を入れない

npm ci
npm run build
echo "$APP_NAME のビルドが終わりました"
```

## 注意

> ⚠️ ネットで見つけた `curl ... | bash` は、**中身を見ずに実行する**書き方。公式のものか確かめ、先にファイルに保存して読む。
