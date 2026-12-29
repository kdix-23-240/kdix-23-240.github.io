# 引き継ぎプロンプト（ポートフォリオ作り直し）

以下をそのまま新しいセッションの最初のメッセージとして貼ってください。

---

リポジトリ `kdix-23-240/kdix-23-240.github.io` のポートフォリオ作り直しを引き継いでください。作業ブランチは `claude/jolly-curie-2vwpcc`（main は未変更、PR 未作成）。最初に `README.md` と `PRINCIPLES.md` を読み、`npm install && npm run build` が通ることを確認してから始めてください。

## 私（サイトの主）について
三上晃英（Akihide Mikami）。Unity/C# のゲームクライアントを軸に Web・ハードウェアも作る。27卒就活用に作った旧サイトは `/2026/` に保存済みで、院進が決まったので「名前・作品・実績だけ」の新サイトをルートに作り直している。思想や哲学の文章は載せない。

## 現在の状態（完了していること）
- Astro 7 の静的サイト。`src/content/works/<id>/index.md`（作品、1作品1フォルダ、画像同梱）、`src/content/records.yaml`（出場・受賞の正本、`work: <id>` で作品に紐づく）、`src/content/taxonomy.yaml`（分類語彙。未知の値はビルドが落ちる）。トップの数字はすべて records から算出。
- ページ: `/`（作品一覧）、`/works/<id>/`、`/works/by/<軸>/<値>/`（絞り込みの固定URL）、`/records/`（年ごとの表）、`/2026/`（旧サイトそのまま）。
- 一覧のUX（NN/g・Baymard・Smashing・Laws of UX を読んで設計。根拠は PRINCIPLES.md 末尾）: 「分野」だけ常時見えるタブ（すべて付き）、担当・作った場・公開状況・キーワードは「さらに絞り込む」の中。同じ軸はOR、軸をまたぐとAND、状態はURLクエリに同期（`?field=game&role=director&sort=awards`）。行は「番号・コードネーム・名前・一言・分野/場/期間/人数・担当・結果・主リンク1つ・詳細」を同じ位置に。JS無しでも全件表示。
- 見た目は 2026 年版の個性を別レイヤーとして移植済み: 紙色+赤、DotGothic16 / IBM Plex Mono / Zen Kaku Gothic New（Google Fonts 3ファミリー）、HUD 風ラベル（PLAYER FILE / 01 QUEST LOG / 02 TROPHIES）、角ブラケット、背景演出（にじみ・浮遊する×・粒子・マウス追従、`prefers-reduced-motion` で停止）。トップは写真つき PLAYER FILE カード（数字カウントアップ）。作品ごとに frontmatter の `color` / `codename` を持ち、行にマウスを乗せるとページ全体の色味（CSS変数 `--theme`）がその作品色に変わる。詳細ページはその作品色。
- Playwright で確認済み: 37ページビルド、JSエラー0、絞り込み/URL同期/空状態/JS無効、スマホ横はみ出し無し、タップ領域44px、バー固定表示、ホバーで色変化。
- GitHub Actions でのデプロイ用 `.github/workflows/deploy.yml` を作成済み（まだ main に入っていない）。
- 共有用プレビューは `npm run build:preview` で `dist-preview/` を作り（`_astro/`→`assets/`、相対リンク化）、Claude artifact（slug `4a545865-f380-404a-a50e-96859d305177`、URL https://claude.ai/artifact/ABMYTRhbJGcNzy8rkJtYo8）に `publish_files` の mode=replace で上げている。

## 分類の考え方（4つの軸）
「ゲーム・Webフロント・ハードウェア・モデル・マネジメント・ハッカソン・卒業研究」のように種類の違う分類を1本のタグ列にすると検索が濁るので、軸を分けている。語彙は `src/content/taxonomy.yaml` が正本。同じ軸内は OR、軸をまたぐと AND。1作品しか使わない値は作らず `tech`（自由タグ、キーワード検索のみ）に落とす。

| 軸 | 問い | 値 |
|---|---|---|
| field 分野 | 何を作ったか | game / web / hardware / installation / cg / research |
| role 担当 | 自分は何をしたか | planner / director / client / frontend / backend / hardware / modeler |
| context 作った場 | どこで作ったか | hackathon / exhibition / lab / club / personal / work |
| status 公開状況 | いま触れるか | playable / released / wip / archived |

一覧では field だけを常時見えるタブにし、残り3軸は「さらに絞り込む」に入れている。

## 主要ファイル
- `src/lib/data.ts` … 取得・集計・ラベル・`SITE`（名前/肩書き/タグライン/SNS）・`workColor`/`codename`/`primaryLink`
- `src/components/Filter.astro` … タブ+詳細パネル+並び替え+URL同期の一式（`[data-row]`, `[data-group]`, `[data-sortable]` 規約）
- `src/components/WorkList.astro` … 一覧の行
- `src/layouts/Base.astro` … head/フォント/背景演出/ヘッダー/演出JS（parallax, reveal, ホバーで `--theme` 差し替え）
- `src/styles/base.css` … 全スタイル（CSS変数で色、`color-mix` 多用）
- `src/pages/index.astro`, `records.astro`, `works/[id].astro`, `works/by/[axis]/[value].astro`
- `scripts/build-preview.mjs` … プレビュー変換
- `public/2026/` … 旧サイト（触らない）

## 私がまだ判断していないこと（聞かれたら答えます／自分で直すかも）
1. 作品の分類（field/role/context/status/featured/period）は Claude の推測。要レビュー。
2. タグライン `SITE.tagline`、肩書き `SITE.title`（PLAYING DIRECTOR / GAME CLIENT）、`SITE.alias`（KASHU）、PLAYER FILE 下部の「FOUNDER OF KITBUCKET」を院進後の内容に直すか。
3. records.yaml に日付不明の TODO 2件（Mirativ インターン、kitbucket 設立）。
4. 写真は旧サイトの `src/assets/me.png` を流用中。差し替えるか。
5. 分類ラベルの最終版（例: 役割「リーダー」「ゲーム実装」「Web画面」）。
6. マージ前に GitHub Pages の Source を「GitHub Actions」に切り替える必要がある（切り替え後に main へマージ）。

## 作業ルール
- 見た目の判断は PRINCIPLES.md の10原則に照らす。情報を持つ要素を演出で隠さない。数字は手書きしない。
- 変更したら `npm run build` → Playwright で確認 → `npm run build:preview` → artifact を更新（base_version は直前の publish 結果の version） → `claude/jolly-curie-2vwpcc` にコミット・push。
- `_astro/` は artifact 側で予約名なので preview ビルドで `assets/` に改名している（既に対応済み、気にしなくてよい）。
- コミットメッセージは日本語。PR は私が頼むまで作らない。

## 次にやりたいこと（優先順）
（ここに次の依頼を書く。例: 「分類を見直したい」「実績ページをもっと面白く」「スマホの見え方を詰める」「Lighthouse を測って改善」「main にマージしてデプロイ」）
