---
title: イベント
fullName: Event
description: クリックや入力などの出来事。起きたときに動かす関数を登録しておく。
tags: [javascript, browser]
created: 2026-12-28
updated: 2026-12-28
related:
  - javascript/values-functions/callback
  - web/rendering/dom
  - react/event-form/event
  - react/state-render/state
---

## ポイント

- `addEventListener("click", 関数)` で「クリックされたら実行して」と**ブラウザに頼む**
- 画面を変えるには、要素を探して自分で書き換える
- React の `onClick` は、この登録を代わりにやってくれる

## コード例

```html
<p id="count">0</p>
<button id="add">+1</button>

<script>
  let count = 0;
  document.querySelector("#add").addEventListener("click", () => {
    count = count + 1;
    document.querySelector("#count").textContent = count; // 自分で画面を直す
  });
</script>
```

## 注意

> ⚠️ 値を変えただけでは画面は変わらない。書き換えを忘れるとズレる。React の state は、これを自動でやる仕組み。
