---
title: 属性
fullName: Attribute
description: タグに付ける設定。「名前=値」の形で書く。
tags: [web, html]
created: 2026-12-28
updated: 2026-12-28
related:
  - web/html/tag
  - react/component-jsx/jsx
  - react/component-jsx/props
  - react/event-form/event
---

## ポイント

- 開始タグの中に `名前="値"` で書く。使える名前はタグごとに決まっている
- JSX では、文字は `" "`、変数や関数は `{ }` で渡す
- React の **props** も同じ形。自分のコンポーネントなら、名前を自由に決められる

## コード例

```tsx
<a href="/users">一覧へ</a> // 文字を渡す
<input value={name} /> // 変数を渡す
<button onClick={handleClick}>保存</button> // 関数を渡す
<UserRow user={user} /> // 自分で決めた名前（props）
```

## 注意

> ⚠️ HTML と JSX で名前が違うものがある。`class` → `className`、`for` → `htmlFor`、`onclick` → `onClick`。
