---
title: JSX
fullName: JavaScript XML
description: JSの中にHTMLっぽくUIを書ける構文。
tags: [react]
created: 2026-12-14
updated: 2026-12-28
related:
  - javascript/runtime/build
  - web/rendering/dom
  - web/html/tag
  - web/html/attribute
  - react/component-jsx/component
  - react/display/conditional
  - react/event-form/event
---

## ポイント

- 書くのは**全部 JS**。最後は React や Next.js が HTML や DOM にして、画面に出す
- `{}` の中にJSの**式**を書ける
- JSX は、数値や文字と同じ**値**。変数に入れる、`return` で返す、`map` で並べることができる

## コード例

```tsx
function Hello() {
  const name = "Taro";
  const title = <h1>ようこそ</h1>; // JSX を変数に入れる

  return (
    <div>
      {title}
      <p>Hello, {name}</p>
    </div>
  );
}
```

## 注意

> ⚠️ `{}` に `if` 文は書けない。三項演算子か `&&` を使う。
