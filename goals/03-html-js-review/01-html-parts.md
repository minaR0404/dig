---
title: HTMLの部品と属性
scene: ユーザー登録の画面に、入力欄とボタンを置く。
check:
  - q: 'button は誰が定義している？'
    a: 'ブラウザ。最初から意味を知っているので、自分で定義しなくてよい。'
  - q: '属性とは？'
    a: 'タグに付ける設定。「名前=値」の形で書く。'
  - q: 'JSX で { } を使うのはどんなとき？'
    a: '変数や計算、関数など、JS の値を渡すとき。文字だけなら " " でよい。'
notes:
  - web/html/tag
  - web/html/attribute
  - web/html/form-parts
  - react/component-jsx/jsx
---

## 案件ではこう使う

```tsx
<form onSubmit={handleSubmit}>
  <label htmlFor="name">名前</label>
  <input id="name" type="text" value={name} onChange={handleChange} />
  <button type="submit">登録</button>
</form>
```
