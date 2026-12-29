---
title: ゆびサッカー
codename: YUBI SOCCER
color: '#2a9d5c'
summary: スマホ一台で、自分の指が選手になる ── 専用機材のいらないオンライン対戦サッカー
what: 指で操作する、オンライン対戦サッカー
did: Three.js 版を Unity で作り直し、クライアントを1人で実装。処理を計測して詰め、フレームタイムを60msから16msに短縮。
period:
  start: 2025-08
  end: 2025-12
status: playable
field:
  - game
role:
  - planner
  - director
  - client
context: hackathon
tech:
  - Unity
  - C#
  - モーショントラッキング
team:
  size: 5
  mine: 企画 / ディレクター / ゲームクライアントエンジニア
featured: 3
links:
  - kind: video
    url: https://www.youtube.com/watch?v=S0n7tT2ixuc&t=1s
    label: 動画
  - kind: play
    url: https://yubi-soccer-ver2.netlify.app/
    label: Play
  - kind: article
    url: https://yubi-soccer.notion.site/2a546d565ab680118f8cfa41bd1269d7?source=copy_link
    label: Notionで詳細を見る
  - kind: repo
    url: https://github.com/naka6ryo/Yubi-Soccer-ver.2.0
    label: GitHub
cover: ./cover.png
scene: ./scene.jpg
shots:
  - ./shot1.png
---

## 作品の内容

スマホのカメラに逆ピースの形で指をかざすと、人差し指と中指が選手になる対戦サッカー。机の上で指を動かすと走り、デコピンのように弾くとシュートになる。専用のコントローラーは使わない。

## 担当と技術

Three.js で作られていた版を、Unity で全面的に作り直した。クライアントの担当は1人。

指の読み取り、ゲームへの反映、プレイヤー間の同期の3つに時間がかかっていたため、処理を計測しながら1つずつ改善し、フレームタイムを60msから16msに短縮した。
