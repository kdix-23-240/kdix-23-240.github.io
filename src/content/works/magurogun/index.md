---
title: マグロ大学ミュージアム
codename: TUNA UNIVERSITY MUSEUM
color: '#1f2b6c'
summary: マグロ型の銃で魚を捕まえるゲームと、予約から入場、記録までをまとめた架空のテーマパーク
what: マグロ型の銃で魚を捕まえる体験型ゲーム
did: 銃の回路とマイコンのプログラム、Unity のゲームを担当。電池で約9分に359回起きた再起動の原因を計測で突き止め、対策後は約6分で0回に。
period:
  start: 2026-11
  end: 2026-11
status: released
field:
  - game
  - hardware
  - installation
  - web
role:
  - client
  - hardware
context: hackathon
tech:
  - Unity
  - C#
  - ESP32
  - Arduino
  - ESP-NOW
team:
  size: 2
  mine: ハードウェア / ゲームクライアント
featured: 2
links:
  - kind: article
    url: https://topaz.dev/projects/5w6tgcs03z8kgvz8
    label: Topa'z
  - kind: repo
    url: https://github.com/orgs/tsuri-ito/repositories
    label: GitHub
cover: ./cover.png
scene: ./scene.jpg
shots:
  - ./shot1.png
  - ./shot2.jpg
  - ./shot3.png
---

## 作品の内容

架空のテーマパーク「マグロ大学ミュージアム」を、予約から入場、アトラクション、記録の確認まで通して作った。アトラクションは、3Dプリントしたマグロ型の銃を画面に向け、引き金を引いて網を撃ち、魚を捕まえるゲーム。1回30秒で、1人でも2人の対戦でも遊べる。

来場者はスマホで予約し、同じ QR コードで入場とアトラクションの受付をする。遊び終わると、得点と順位をスマホで確認できる。

## 担当と技術

2人チームで、銃のハードウェアとゲームを担当した。予約と受付のシステム（Cloudflare Workers、Hono、Astro）は、もう1人が担当した。

- 銃: マイコン（XIAO ESP32C3）と傾きセンサー（MPU-6050）で向きと引き金を読み取り、1秒に約100回送信する。
- 通信: マイコン同士が直接通信する ESP-NOW を使い、会場の Wi-Fi に頼らない構成にした。
- 照準: 銃の向きから狙っている位置を計算する。ゲームの最初に中央の的を撃ってもらい、センサーの左右のずれを直す。
- 銃ごとの調整: 銃を4方向に動かすと、センサーの取り付け向きを自動で判別する。
- 絵と音: 画像ファイルと音声ファイルを使わず、すべてプログラムで生成している。

## 開発の経過

銃を電池で動かすと、約9分間で359回の再起動が起きた。起動回数とリセットの理由を銃に記録させて調べたところ、無線で送る瞬間に電圧が下がることが原因だった。電波の出力とマイコンの処理速度を下げ、電池で約6分動かして再起動が0回になったことを確認した。
