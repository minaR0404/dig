---
title: コンテナとDockerfile
scene: 「自分の PC では動くのに」を、なぜコンテナが解決するのか説明する。既存の Dockerfile を読む。
check:
  - q: コンテナと仮想サーバーの違いは？
    a: 仮想サーバーは OS ごと入る。コンテナは OS の中心部分を共有するので、軽くて速い。
  - q: RUN と CMD の違いは？
    a: RUN はイメージを作るとき、CMD はコンテナを動かすときに実行する。
  - q: package.json を先に COPY するのはなぜ？
    a: コードを直しただけなら、ライブラリを入れる層を使い回せて速いから。
notes:
  - computer/isolation/container
  - computer/isolation/virtual-machine
  - tools/container/docker
  - tools/container/dockerfile
  - tools/container/multi-stage
---

## 案件ではこう使う

「自分の PC では動くのに、ほかの人の PC では動かない」。原因は、Node.js のバージョンの違いだった。Dockerfile に書いておけば、**全員が同じ環境**になる。

```dockerfile
# 作る場所
FROM node:24 AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# 動かす場所
FROM node:24-slim
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY --from=build /app/dist ./dist
CMD ["node", "dist/index.js"]
```

**読む順番**

1. `FROM` を見る：何が元か。2つあるので、マルチステージ
2. 最後の `CMD` を見る：何が動くか
3. 間を見る：動かすために、何を入れているか
