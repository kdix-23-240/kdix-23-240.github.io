# 設計原則（使いやすさ優先）

見た目より先に守る基準。迷ったらここに照らす。

1. **名前、顔、作品だけ** — トップに置くのはこの3つと、作品を探すための分類だけ。キャッチコピー、自己紹介文、強み、思想は載せない。実績は別ページの表にする。
2. **知らない人に分かる** — 作品の見出しは作品名ではなく「これは何か」（`what`）。作品名は小さく添える。絵はロゴより、遊んでいる画面や現物（`scene`）を使う。
3. **サイトは地味に、作品を目立たせる** — 地は白、文字は墨と灰色。色は作品の画像からだけ来る。飾り、背景色、作品ごとのテーマ色は使わない。
4. **揃えて並べる** — 一覧はどの作品も同じ大きさで、絵・これは何か・作品名と年・受賞数・担当を同じ順に置く。詳しいことは作品ページに置く。
5. **分類は軸で分け、言葉は平易に** — 「担当（自分は何を）」「分野（何を）」「作った場（どこで）」の3軸を混ぜない。担当は件数つきで常に見せ、残りは「条件を追加」の中。1作品しかない値も作ってよいが、0件の値は出さない。公開状況は表示だけ。
6. **すべての情報にURLがある** — 作品、実績、絞り込み結果のどれも固有のURLを持ち、そのまま人に送れる。
7. **数字は算出する** — 件数は `records.yaml` と作品データから計算する。手で書いた数字は置かない。
8. **1作品 = 1フォルダ** — `src/content/works/<id>/` に本文と画像をまとめ、追加はフォルダを1つ足すだけにする。
9. **JS が無くても読める** — 絞り込みだけJSで補助し、本文・一覧・リンクはHTMLのみで成立させる。
10. **スマホでも同じ情報** — 画面幅で情報を削らない。並び方だけ変える。

## 見た目

- 左の列に顔、名前、分類。右に作品。左の列は全ページ共通で、スクロールしても残る。
- 書体は IBM Plex Sans JP だけ。大きさは4つ（13 / 15 / 17 / 26px）、太さは2つ（400 / 600）。
- 選択中は太字と下線、受賞は太字で示す。色では示さない。

## 参考にしたポートフォリオ（2026-12 に実物を見て確認）

- Delilah Pavoni — ゲーム・VR・展示をまたぐ人。同じ形のカードに、絵・説明・担当を同じ順で置く。 https://delilah.github.io/projects.html
- 橋本麦 — 件数つきの分類ボタンを一覧の上に置く。 https://baku89.com/
- Brittany Chiang — 名前を左に固定し、中身だけが動く。全作品は静かな表。 https://brittanychiang.com/ https://brittanychiang.com/archive
- Kyle McDonald — 多くの作品を小さく揃えて密に並べる。 https://kylemcdonald.net/
- Colorlib「Game Developer Portfolio Examples」 — 26人の分析。担当・人数・エンジンを全作品に書く、遊んでいる画面を見せる。 https://colorlib.com/wp/game-developer-portfolios/

## 根拠にした外部資料

上の原則、特に 4〜6 は次の資料に基づいて決めた。

- NN/g「Defining Helpful Filter Categories and Values」 — フィルタの軸と値は「適切・予測できる・専門用語なし・優先順位つき」に。上に置いた軸ほど見られる。 https://www.nngroup.com/articles/filter-categories-values/
- NN/g「Applying Filters」 — 結果が1秒以内に返るなら選ぶたびに即反映でよい。画面が勝手にスクロールしない。 https://www.nngroup.com/articles/applying-filters/
- NN/g「Cards: UI-Component Definition」 — 同じ種類の項目を探す・比べるときは、位置が揃ったリストのほうがカードより読み取りやすい。 https://www.nngroup.com/articles/cards-component/
- NN/g「Visual Hierarchy in UX」 — 文字サイズは3段階まで。大きい要素は2つまで。コントラストの種類は3つまで。 https://www.nngroup.com/articles/visual-hierarchy-ux-definition/
- Baymard「Overcategorization」 — 似た属性のものは別カテゴリに分けず、1つの一覧＋フィルタにする（「すべて」で横断して見られる）。 https://baymard.com/blog/ecommerce-over-categorization
- Baymard「Promoting Product Filters」 — 多くの人が使う条件は常時見える位置に昇格させる。 https://baymard.com/research-articles/promoting-product-filters
- Baymard「Ecommerce Filter UI」 — 適用中の条件は結果の上に一覧で出す。スマホではフィルタの入口を固定し、「N件を表示」ボタンを置く。タップ領域は44pt以上。 https://baymard.com/blog/ecommerce-filter-ui
- Smashing Magazine「Frustrating Design Patterns: Broken Frozen Filters」 — 入力でレイアウトを動かさない。適用中の条件は結果の上。小さなスクロール領域に選択肢を押し込まない。 https://www.smashingmagazine.com/2021/07/frustrating-design-patterns-broken-frozen-filters/
- Laws of UX（Hick / Miller / Choice Overload / Fitts / Von Restorff） — 初期状態の選択肢は7個前後まで、残りは段階的に開示。代表作だけ見た目を変える。 https://lawsofux.com/
