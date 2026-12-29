---
title: イベント周遊促進アプリ
codename: EVENT APP
color: '#0d9488'
summary: 展示型イベント（200〜500名規模）の回遊を促す、推薦 × リアルタイム運営支援アプリ
what: 展示会で次に行くブースを薦めるWebアプリ
did: フロント、API、推薦エンジン、インフラを1人で設計。引き継いだ756行の単一ファイルを、MySQL の正規化と責務分割で作り直した。
period:
  start: 2025-04
status: wip
field:
  - web
role:
  - planner
  - frontend
  - backend
context: research
tech:
  - React
  - Fastify
  - FastAPI
  - GCP
team:
  size: 1
  mine: フルスタック設計・開発（クライアント〜インフラを単独担当）
featured: 1
links: []
---

## 作品の内容

参加者200〜500名規模の展示型イベント向けのアプリ。参加者がブースで QR コードを読み取るたびに、次に行くブースの候補を3つ表示する。運営側には、来場者の回遊状況をリアルタイムで見られるダッシュボードがある。

## 担当と技術

画面、API、推薦エンジン、インフラを1人で設計し、開発している。

- 画面: React、TypeScript、Vite、Zustand
- API: Node.js、Fastify（REST と WebSocket）
- 推薦エンジン: Python、FastAPI。使うアルゴリズムを切り替えられる独立したサービス
- データベースとインフラ: MySQL、Firebase Hosting、Cloud Run、さくらのサーバー

先輩から引き継いだコードは Firestore、Vue.js と、Flask の756行の単一ファイルで書かれていた。データを MySQL に正規化して移し、役割ごとに分割して作り直した。

## 推薦の仕組み

ラフ集合理論で参加者を属性ごとに分け、GuideBoot で初期化した Contextual Bandit で推薦する。データが無い開始直後は知識ベースの推薦を使い、データが増えるにつれてアルゴリズムを切り替える。

## 開発の経過

Cloud Run への自動デプロイを作った後で、使用するデータベースが外部サーバーからの接続を受け付けないことが分かった。Cloud Run とさくらのサーバーを連携させる2サーバー構成に変えて解決した。
