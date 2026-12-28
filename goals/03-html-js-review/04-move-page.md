---
title: JSだけで画面を動かす
scene: React が何を代わりにやっているのかを、React なしで書いて確かめる。
check:
  - q: 'addEventListener は何をする？'
    a: '出来事が起きたときに実行する関数を、ブラウザに登録する。'
  - q: 'count を変えただけで、画面は変わる？'
    a: '変わらない。要素を探して、自分で書き換える必要がある。'
  - q: 'React の state は何を楽にしている？'
    a: '値を変えれば画面も描き直されるので、画面の書き換えを自分で書かなくてよい。'
notes:
  - javascript/page-control/dom-event
  - web/rendering/dom
  - react/state-render/state
  - react/state-render/re-render
---

## 案件ではこう使う

`count.html` という名前で保存して、ブラウザで開くと動く。

```html
<!doctype html>
<meta charset="utf-8" />
<p id="count">0</p>
<button id="add">+1</button>

<script>
  let count = 0;
  document.querySelector("#add").addEventListener("click", () => {
    count = count + 1; // 値を変える
    document.querySelector("#count").textContent = count; // 画面も自分で直す
  });
</script>
```

React で書くと、画面を直す行がいらなくなる。

```tsx
const [count, setCount] = useState(0);
<button onClick={() => setCount((prev) => prev + 1)}>{count}</button>;
```
