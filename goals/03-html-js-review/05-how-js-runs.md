---
title: JSが動く仕組み
scene: 「〇〇 is not defined」と出たとき、どこから来るはずのものかを考えて直す。
check:
  - q: 'for が定義なしで使えるのはなぜ？'
    a: 'JS を実行するエンジンが、意味を知っているから。'
  - q: 'document と useState は、それぞれ誰が用意している？'
    a: 'document はブラウザ。useState は React なので import が必要。'
  - q: 'ブラウザは JSX を読める？'
    a: '読めない。届く前に、ビルドで普通の JS に変換される。'
notes:
  - javascript/runtime/engine
  - javascript/runtime/built-in
  - javascript/runtime/module
  - javascript/runtime/build
  - tools/node/nodejs
---

## 案件ではこう使う

```tsx
"use client"; // ブラウザでも動かす部品

import { useState } from "react"; // ライブラリ
import { UserRow } from "./UserRow"; // 自分のファイル

// useState is not defined → import を忘れている
// document is not defined → サーバー側で、ブラウザのものを使っている
```
