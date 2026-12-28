---
title: 関数を渡す
scene: 一覧の「削除」ボタンを押したとき、その行のユーザーだけを削除する。
check:
  - q: 'handle と handle() の違いは？'
    a: 'handle は関数そのもの。handle() は今すぐ実行した結果。'
  - q: 'onClick={handle()} と書くとどうなる？'
    a: 'クリックを待たずに、画面を描くときに実行されてしまう。'
  - q: '() => deleteUser(id) と包むのはなぜ？'
    a: '引数を渡したいが、今は実行したくないから。クリックされたら実行する関数を作って渡す。'
notes:
  - javascript/values-functions/callback
  - javascript/values-functions/arrow-function
  - react/event-form/event
---

## 案件ではこう使う

```tsx
{users.map((u) => (
  <li key={u.id}>
    {u.name}
    {/* 押されたら、この行の id で実行する */}
    <button onClick={() => deleteUser(u.id)}>削除</button>
  </li>
))}
```
