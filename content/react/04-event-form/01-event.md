---
title: イベント処理
description: クリックや入力に反応する。onClick や onChange に関数を渡す。
tags: [react]
created: 2026-12-16
updated: 2026-12-29
related:
  - javascript/values-functions/callback
  - react/state-render/render
  - javascript/values-functions/arrow-function
  - react/state-render/use-state
  - react/event-form/form
---

## ポイント

- `on〜` に**関数**を渡すと、「〜したとき」に動く

| 書き方 | いつ動くか | よく使う場面 |
| --- | --- | --- |
| `onClick` | クリックしたとき | ボタン |
| `onChange` | 入力や選択が変わるたび | 入力欄、チェックボックス |
| `onSubmit` | フォームを送信したとき | `<form>` |
| `onKeyDown` | キーを押したとき | Enter や Esc の操作 |
| `onFocus` | 入力欄を選んだとき | 入力のヒントを出す |
| `onBlur` | 入力欄から離れたとき | 入力チェック |

- 関数は引数でイベント（`e`）を受け取れる
- 入力値は `e.target.value`

## コード例

```tsx
<button onClick={() => alert("clicked")}>押す</button>
<input onChange={(e) => setKeyword(e.target.value)} />
```

## 注意

> ⚠️ `onClick={handle()}` と書くと描画時に実行される。`onClick={handle}` か `() => handle()`。
