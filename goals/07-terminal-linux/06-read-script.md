---
title: スクリプトを読む
scene: AI が書いたシェルスクリプトを読んで、動かす前に危ない行に気づく。
check:
  - q: "set -euo pipefail は何のために書く？"
    a: "失敗したときや、決めていない変数を使ったときに、そこで止めるため。"
  - q: "rm -rf を見つけたら、何を確かめる？"
    a: "消す場所。変数が入っているなら、空のときにどこを指すか。"
  - q: "動かす前に、安全に確かめる方法は？"
    a: "危ないコマンドの先頭に echo を付ける（echo rm -rf ...）。その行は実行されず、何が消えるのかが文字で出る。"
notes:
  - tools/terminal/shell-script
  - tools/terminal/basic-commands
  - computer/linux/env-var
  - computer/linux/permission
---

## 案件ではこう使う

AI が「ビルドの前に、古いファイルを消すスクリプト」を書いた。どこが危ない？

```bash
#!/bin/bash
rm -rf "$BUILD_DIR/"*
npm run build
```

`BUILD_DIR` を決め忘れると、空になる。すると **`rm -rf /*`**、つまり**コンピューターの中身を全部消す**命令になってしまう。

```bash
#!/bin/bash
set -euo pipefail          # 決めていない変数を使ったら、そこで止まる

BUILD_DIR="./dist"         # 場所をはっきり書く
rm -rf "$BUILD_DIR"
npm run build
```

動かす前に見るのは、この4つ。

| 見つけたら | 確かめること |
| --- | --- |
| `rm -rf` | どこを消す？ 変数が空だったら？ |
| `sudo` | 管理者でないとできないこと？ |
| `curl ... \| bash` | 誰が配っているもの？ 中身は見た？ |
| `>` | 上書きして困るファイルではない？ |
