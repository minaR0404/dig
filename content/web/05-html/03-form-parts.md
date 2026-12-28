---
title: 入力欄とフォーム
description: 文字を入力する欄と、まとめて送るための枠。
tags: [web, html]
created: 2026-12-28
updated: 2026-12-28
related:
  - web/html/tag
  - web/html/attribute
  - react/event-form/form
  - web/http/method
---

## ポイント

| タグ | 役割 |
| --- | --- |
| `input` | 入力欄。`type` で種類が変わる（text / email / checkbox など） |
| `label` | 入力欄の名前。押すと入力欄が選ばれる |
| `button` | ボタン |
| `form` | 入力欄をまとめて、送信できるようにする枠 |

## コード例

```html
<form>
  <label for="name">名前</label>
  <input id="name" type="text" />
  <button type="submit">登録</button>
</form>
```

## 注意

> ⚠️ `form` の中の `button` は、何も書かないと**送信ボタン**になり、ページが読み込み直される。送信しないボタンには `type="button"` を付ける。
