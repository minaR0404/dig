---
title: 開発者ツールの使い分け
fullName: DevTools
description: ブラウザに最初から入っている、ページの中身を調べる道具。
tags: [tools, browser]
created: 2026-12-29
updated: 2026-12-29
related:
  - tools/devtools/network
  - tools/devtools/console
  - web/rendering/dom
  - web/http/cookie
---

## ポイント

- Chrome では、Mac は `Cmd + Option + I`、Windows は `F12` で開く
- **知りたいことでタブを選ぶ**

| 知りたいこと | タブ |
| --- | --- |
| API は成功した？何が返ってきた？ | **Network**（ネットワーク） |
| JS のエラーは出ている？ | **Console**（コンソール） |
| HTML や CSS はどうなっている？ | **Elements**（要素） |
| Cookie や localStorage の中身は？ | **Application**（アプリケーション） |

## コード例

```text
ボタンや文字の上で右クリック → 「検証」
→ その部分の HTML が、Elements で選ばれた状態で開く
```

## 注意

> ⚠️ Elements で書き換えても、変わるのは自分の画面だけ。再読み込みすると元に戻る。
