---
title: イベント周遊促進アプリ
codename: EVENT APP
color: '#0d9488'
summary: 展示型イベント（200〜500名規模）の回遊を促す、推薦 × リアルタイム運営支援アプリ
what: 展示イベントで、次に行くブースを薦めるWebアプリ
did: フロント、API、推薦エンジン、インフラを1人で設計。引き継いだ756行の単一ファイルを、MySQL の正規化と責務分割で作り直した。
period:
  start: 2025-04
status: wip
field:
  - web
  - research
role:
  - planner
  - frontend
  - backend
context: lab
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

展示イベントで「次に行くべきブース」を3択で薦め、新しい出会いを生む推薦アプリ。フロント・バックエンド・推薦エンジン・インフラを一人で設計し、引き継ぎコードも作り直した。

## プロダクト ── QRチェックイン × ダンジョン型3択推薦

QRチェックインのたびに「次に行くべきブース」を推薦枠・準推薦枠・ディスカバリー枠のダンジョン型3択でリアルタイム提示。参加者200〜500名規模の展示型イベントで、運営にはリアルタイム回遊状況ダッシュボードも提供します。

## アーキテクチャ ── フロントからインフラまで一人で設計

React + TypeScript + Vite + Zustand（フロント）、Node.js + Fastify（REST + WebSocket）、Python + FastAPIによる推薦エンジン（algorithmパラメータで切替可能なマイクロサービス）、MySQL。インフラはFirebase Hosting + Cloud Run + さくらMySQLの2サーバ構成。先輩から引き継いだFirestore＋Vue.js＋Flask単一ファイル756行のコードをMySQL正規化・責務分割・プロバイダーパターンへ大規模リファクタリングしました。

## 推薦アルゴリズム ── コールドスタートから段階的に強化

ラフ集合理論によるユーザー属性クラスタリング × GuideBootで初期化したWarm-Starting Contextual Banditを採用。データゼロのコールドスタート期は知識ベース推薦でフォールバックし、序盤→中盤→終盤で段階的にアルゴリズムを切り替える設計です。

## 最大の障壁 ── CD構築後に発覚したDBアクセス遮断

Cloud RunでCDまで構築した後、教授所有のさくらDBが外部サーバからのアクセスを完全遮断していることが判明。先輩に頼らず毎週のゼミ発表で教授に共有しながら自力で解決策を検討し、Cloud Run + さくらサーバの2サーバ連携構成に落ち着きました。
