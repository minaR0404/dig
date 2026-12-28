---
title: タグ
description: ページに何を置くかを、< > で囲んで示す書き方。
tags: [web, html]
created: 2026-12-28
updated: 2026-12-28
related:
  - web/html/attribute
  - web/rendering/dom
  - react/component-jsx/jsx
  - react/component-jsx/component
---

## ポイント

- `<button>` から `</button>` までが1つの部品（**要素**）。間に中身を書く
- 部品の中に部品を入れて、ページを組み立てる
- タグの意味は**ブラウザが最初から知っている**。自分で定義しなくてよい

## コード例

```html
<div>
  <h1>ユーザー一覧</h1>
  <ul>
    <li>Hanako</li>
    <li>Taro</li>
  </ul>
  <button>追加</button>
</div>
```

## 注意

> ⚠️ JSX では、小文字の `<button>` は HTML の部品、大文字の `<UserRow />` は自分で作ったコンポーネント。
