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

スマホのカメラに指をかざすと、2本の指がそのまま選手になるオンライン対戦サッカー。Three.js実装からUnityへフルリプレイスし、操作の手触りとパフォーマンスを立て直した。

## コンセプト ── 「手」を、誰もが持つコントローラーにする

対戦ゲームは専用のコントローラーやデバイスを持っている人しか楽しめない、という体験の壁から発想しました。スマホのカメラで「逆ピース（人差し指・中指）」をトラッキングし、机の上で指を動かせば走り、デコピンの要領で弾けばシュート。誰の手にもある2本の指をそのままコントローラーにすることで、ハードへの依存をなくし、その場ですぐ対戦できる手触りを目指しました。

## 技術 ── Unityへのフルリプレイスと60ms→16msのチューニング

当初はThree.jsで実装されていましたが、操作の手触りと拡張性を引き上げるためクライアントを丸ごとUnityへ作り直しました。クライアント担当は私一人。モーショントラッキング・ゲームへの反映・プレイヤー間の同期がボトルネックになっており、処理を計測しながら一つずつ潰して、フレームタイムを60msから16msまで改善。「指で動かす」感覚が破綻しない応答速度を確保しました。

## 結果 ── コアの面白さに集中させて5つの賞へ

「指でサッカーをする」という一点の面白さにチーム全員のリソースを集中させ、JPHACKS2025で審査員特別賞・Hack Day Audience Award・Innovator認定、技育博でサイバーエージェント賞、LINEヤフー MixLeapで特別賞をいただきました。
