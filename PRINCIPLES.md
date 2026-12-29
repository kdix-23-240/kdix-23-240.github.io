# 設計原則（使いやすさ優先）

見た目より先に守る基準。迷ったらここに照らす。

1. **3秒で分かる** — トップを開いて3秒で「誰か・何を作ってきたか・どれだけの実績か」が読める。説明文より一覧と数字。
2. **すべての情報にURLがある** — 作品、実績、絞り込み結果のどれも固有のURLを持ち、そのまま人に送れる。
3. **主要なものは隠さず、細かいものは一段奥に** — 作品一覧と「分野」の切り替えは常に見える。担当・場・公開状況・キーワードは「さらに絞り込む」の中。カルーセルやホバーでしか出ない情報は作らない。
4. **読むより見比べる** — 一覧は行ごとに同じ位置へ同じ情報（名前・一言・分野/場/期間/人数・担当・結果・主リンク1つ）。技術や全リンクは詳細ページに置く。
5. **分類は軸で分け、言葉は平易に** — 「分野（何を）」「担当（自分は何を）」「作った場（どこで）」「公開状況」を混ぜない。軸ごとに8個以内。軸名・値は内輪の言葉（文脈、ディレクション等）を避ける。
6. **数字は算出する** — 件数は `records.yaml` から計算する。手で書いた数字は置かない。
7. **1作品 = 1フォルダ** — `src/content/works/<id>/` に本文と画像をまとめ、追加はフォルダを1つ足すだけにする。
8. **JS が無くても読める** — 絞り込みだけJSで補助し、本文・一覧・リンクはHTMLのみで成立させる。
9. **スマホでも同じ情報** — 画面幅で情報を削らない。並び方だけ変える。
10. **個性は「層」として足す** — 演出（背景・色・フォント・動き）は情報を一切持たない別レイヤーに置き、消しても全情報が残るようにする。作品ごとの色・コードネームは作品データの1項目にして、作品が増えても手間が増えないようにする。動きを抑える設定（prefers-reduced-motion）では演出を止める。

## 根拠にした外部資料

上の原則、特に 3〜5 は次の資料に基づいて決めた。

- NN/g「Defining Helpful Filter Categories and Values」 — フィルタの軸と値は「適切・予測できる・専門用語なし・優先順位つき」に。上に置いた軸ほど見られる。 https://www.nngroup.com/articles/filter-categories-values/
- NN/g「Applying Filters」 — 結果が1秒以内に返るなら選ぶたびに即反映でよい。画面が勝手にスクロールしない。 https://www.nngroup.com/articles/applying-filters/
- NN/g「Cards: UI-Component Definition」 — 同じ種類の項目を探す・比べるときは、位置が揃ったリストのほうがカードより読み取りやすい。 https://www.nngroup.com/articles/cards-component/
- NN/g「Visual Hierarchy in UX」 — 文字サイズは3段階まで。大きい要素は2つまで。コントラストの種類は3つまで。 https://www.nngroup.com/articles/visual-hierarchy-ux-definition/
- Baymard「Overcategorization」 — 似た属性のものは別カテゴリに分けず、1つの一覧＋フィルタにする（「すべて」で横断して見られる）。 https://baymard.com/blog/ecommerce-over-categorization
- Baymard「Promoting Product Filters」 — 多くの人が使う条件は常時見える位置に昇格させる。 https://baymard.com/research-articles/promoting-product-filters
- Baymard「Ecommerce Filter UI」 — 適用中の条件は結果の上に一覧で出す。スマホではフィルタの入口を固定し、「N件を表示」ボタンを置く。タップ領域は44pt以上。 https://baymard.com/blog/ecommerce-filter-ui
- Smashing Magazine「Frustrating Design Patterns: Broken Frozen Filters」 — 入力でレイアウトを動かさない。適用中の条件は結果の上。小さなスクロール領域に選択肢を押し込まない。 https://www.smashingmagazine.com/2021/07/frustrating-design-patterns-broken-frozen-filters/
- Laws of UX（Hick / Miller / Choice Overload / Fitts / Von Restorff） — 初期状態の選択肢は7個前後まで、残りは段階的に開示。代表作だけ見た目を変える。 https://lawsofux.com/
