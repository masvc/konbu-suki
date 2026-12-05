# 分析（2026-12-05 夜・1枠目）

集計期間: Search Console 2026-11-04〜2026-12-02（28日。GSC は3日遅れ、最新日が 12-01 → 12-02 に1日進んだ）。直近7日は 11-25〜12-02（前の7日 11-17〜11-24、`search-console.ts 7 pages --compare`）。
GA4 は 28daysAgo〜today。URL 検査は 2026-12-05 23:07 に取得（53本、API エラー0）。AI引用チェックは同じ夜に実行（51キーワード、1語2回）。
`docs/inbox.md` の「未処理」は **なし**。`.stop` は無し。

指示文の前提（「33ページすべてが未検出」）は古い。GSC には28日で表示4,673が出ている。GSC・GA4・AI 引用の3つを根拠にした。比べる相手は 12-04 夜の analysis.md。

## 先に結論

- GSC（28日）は **表示 4,335 → 4,673（+338）、クリック 87 → 92（+5）**、平均 11.1位（横ばい）。直近7日は **表示2,342・クリック41・9.7位**（前の7日 1,360・26・11.7位）
- インデックス: **登録 39/53。検出 - インデックス未登録 10件・クロール済み - インデックス未登録 3件**・未認識 1件・API エラー 0件。
  **kubu-jushi が 12-05 03:49 に再取得されて登録された**（クロール済み - 未登録 → 登録）。残るクロール済み - 未登録は kizami-kombu-nimono・toshikoshi-soba-dashi・nanakusa-gayu-dashi（3本とも 12-03 取得のまま。12-05 の直しは未取得）。
  検出が 6 → 10 に増えたのは、未認識だった kombu-kinpira・kubu-irichi・kombu-life-cycle が検出に進み、asazuke-kombu（12-05 公開）が加わったため。悪化ではない
- AI引用は **引用 5/51、毎回引用3・一部だけ2・引用なし46**（取得失敗1回: ヒラメ 昆布締めの1回目）。検索/回 **1.25**・引用元/回 **6.5**・トークン/回 776 で、12-02 以後の新しい基準の3夜目（12-02 1.30・6.8、12-04 1.31・6.6）。
  「引用なし → 毎回引用」はサーモン 昆布締め（本文は変えていない＝揺れ）だけ。打ち手の効果と言える語は0
- **新しく見えたこと:** kombu-oyatsu-guide の見えるクエリ（96表示）のうち **「都こんぶ 酢こんぶ 違い」の言い換え5種・計55表示（4.5〜7.8位・3クリック）**。答えの節は miyako-kombu（4679行）にあるが、miyako-kombu は検出（一度も取得されていない）。おやつガイドの本文に「都こんぶと酢こんぶの違い」の答えが無い
- **asazuke-kombu（12-05 公開・検出）**: AI の検索「浅漬け 昆布 なぜ美味しい」「使い方 コツ」に、範囲内（77〜175行）の「なぜ」「理由」「使い方」「コツ」「うま味」が **0件**。未取得のうちに直せば初回クロールで載る
- GA4: 外部のアフィリクリックは28日で **Amazon 9・楽天 10（19件）**、12-04 夜の17件から楽天 +2（/product/133）。記事を入口にしたクリックは **3件のまま**。AI流入は **5 → 7セッション**（openai 6・chatgpt.com 1。kobujime-hirame に2・滞在0秒）、CTA 0
- 今夜は数字の分析だけで、本文の健康・安全の記述は点検していない。新しく見つかった誤りは無い。ただし AI の検索「昆布締め 失敗 しょっぱい **腐る**」「水っぽい **臭い**」に kobujime-tips の範囲内「腐」「臭」「におい」0件で、安全に関わる問いに答えていない（トップ10の3番）

## 1. Search Console

`seo-opportunities.ts` / `search-console.ts queries` / `pages` / `7 pages --compare` / `28 queries --page /guide/kombu-oyatsu-guide`。

| 項目 | 今期（11-04〜12-02） | 12-04 夜の窓（11-03〜12-01） |
| --- | ---: | ---: |
| クリック | **92** | 87 |
| 表示 | **4,673** | 4,335 |
| CTR | 2.0% | 2.0% |
| 平均掲載順位 | 11.1 | 11.1 |
| 直近7日 | 11-25〜12-02: **表示2,342・クリック41・9.7位**（前の7日 1,360・26・11.7位） | 11-24〜12-01: 2,245・42・9.5位 |
| CTR課題ページ（imp50+ & CTR<5%） | **19** | 18 |
| 順位改善チャンス（8〜20位 & imp30+） | **13** | 12 |
| クエリ機会損失（imp20+ & CTR<5% & 20位以内） | **8** | 7 |
| GSC未検出ページ | 16/67 | 15/66 |

- 前期間（10-07〜11-03）は前夜までの実測と同じく表示0・クリック0の期間に当たる（今夜は `--compare` の28日は回していない）
- クエリ機会損失: 六彩だし 147・6.7位・5、**塩昆布 塩分 136・4.1位・1**、塩ふき昆布 塩昆布 違い 60・8.9位・0、日高昆布 47・10.3位・0、塩昆布 塩分量 46・6.9位・0、利尻昆 28・17.9位・0、塩昆布塩分 21・4.1位・0、**塩昆布5グラム どれくらい 20・9.3位・0（新）**
  - 「塩昆布 塩分」系は shiokombu-guide の title に既に「100gで食塩相当量18.0g」と「塩ふき昆布との違い」がある。答えが検索結果の時点で見えていてクリックが要らない形と見る。title を変えても伸びる根拠が無い
  - 「5グラム どれくらい」は 12-03 夜に資料を探して「資料に無い」で閉じた問い。量は推測で書かない
- GSC未検出16本: asazuke-kombu（新・12-05 公開）・kombu-kinpira・kizami-kombu-nimono・kubu-jushi・senmaizuke-kombu・kubu-irichi・matsumaezuke・kobujime-iwashi-katsuo・kombu-life-cycle・toshikoshi-soba-dashi・nanakusa-gayu-dashi・kombu-processed-foods・kombu-comparison・miyako-kombu・otsumami-kombu・/category/gift
- コンテンツギャップは今夜も「六彩だし」1件だけ（147表示・6.7位・5クリック）

### ページ（28日・直近7日）

| ページ | 28日（11-04〜12-02） | 直近7日（11-25〜12-02）／前の7日 | 最終クロール |
| --- | --- | --- | --- |
| /guide/shiokombu-guide | **790・6.6位・4（CTR 0.5%）** | 453・7.0位・4（CTR 0.9%）／191・5.9位・0 | 11-25 |
| /guide/kombu-storage | 392・8.5位・4（CTR 1.0%） | 169・8.5位・1（CTR 0.6%）／128・7.4位・2 | 12-02（12-01 の title） |
| /product/259（六彩だし） | 316・6.9位・15 | 151・5.6位・8／79・6.9位・3 | - |
| /guide/kombu-water | 257・9.6位・2（CTR 0.8%） | 113・7.1位・1／101・9.1位・0 | 11-26（12-05 の title は未取得） |
| /guide/kombu-oyatsu-guide | 250・7.7位・4（CTR 1.6%） | 7日の上位30に無し | 11-26 |
| /guide/how-to-make-dashi | 185・25.8位・0 | - | **12-05** |
| /guide/kobujime-hirame | 180・12.5位・2 | 84・8.4位・1／60・9.8位・0 | 12-02 |
| /category/shiokombu | 134・9.3位・3 | 64・9.3位・0／44・8.8位・2 | - |
| /guide/kombu-cha-uses | 119・6.8位・0 | - | **11-13**（11-23 の title 未反映） |
| /guide/kombu-seaweed-types | 118・8.1位・2 | 118・8.1位・2（前の7日は無し） | 11-26 |
| /product/314 | 106・4.3位・11 | 27・4.7位・2 | - |
| /guide/oden-kombu | 103・9.2位・0 | - | 11-25 |
| /origin/hidaka | 103・14.3位・0 | - | - |
| /guide/kobujime-tips | 85・5.0位・6（CTR 7.1%） | 34・4.4位・3 | 11-29 |
| /guide/kombumaki | 80・45.6位・0 | - | 12-04 |
| /guide/oshaburi-kombu | 78・5.8位・1 | 55・5.3位・1 | **12-05** |
| /guide/shiraita-kombu | 74・9.2位・5（CTR 6.8%） | 74・9.2位・5（新） | 11-29 |
| /guide/kombu-diet-oyatsu | 71・7.1位・3 | 43・7.4位・2 | 11-24 |
| /guide/kobujime-vegetables | 62・5.1位・4 | 39・4.1位・3 | 12-01 |

### kombu-oyatsu-guide のクエリ内訳（12-07 夜の予定を前倒しで見た）

28日 250・7.7位・4。見えるクエリは約96表示。

- **都こんぶと酢こんぶの違いを聞く問い 5種・計55表示・3クリック**: 都こんぶ 酢こんぶ 違い 26・4.7位・2、酢昆布 都こんぶ 違い 10・5.5位・0、酢こんぶ都 こんぶ違い 6・7.8位・1、酢 こんぶ 都 こんぶ 違い 5・6.0位・0、ほか 酢昆布 6・2.8位・0
- 都こんぶとおしゃぶり昆布の違い 3種・12表示・0（FAQ 4586行で答えている）
- おしゃぶり昆布 単体 10・13.1位・0、おしゃぶり昆布 効果 3（効果は CLAUDE.md の方針で書かない）
- **おやつガイド（4539〜4589行）の FAQ に「都こんぶと酢こんぶの違い」は無い。** 答えの節と FAQ は miyako-kombu（4679・4706行、日本昆布協会「昆布の種類」と中野物産の公式サイト）にあるが、miyako-kombu は検出（一度も取得されていない）
- 判断: title は変えない（見えるクエリの過半が「違い」で、CTR は違いの問いで約5%と記事全体より高い）。**おやつガイドの本文に「都こんぶと酢こんぶの違い」の短い答え（miyako-kombu と同じ出典）と miyako-kombu への本文リンクを足す**。答えを置くのと、未取得の miyako-kombu への入口を増やすのを1回で済ませる

## 2. GA4

`ga4-report.ts` / `ai-quality.ts` / `ai-traffic.ts`。

| 項目 | 28日 | 12-04 夜 |
| --- | ---: | ---: |
| アクティブユーザー | 232 | 227 |
| セッション | 251 | 243 |
| PV | 295 | 283 |
| エンゲージセッション | 122 | 116 |
| Organic Search | 176セッション（google 108・yahoo 53・bing 10・openai 5） | 166 |
| Direct | 66（エンゲージ6） | 68 |
| Referral | 7（af.moshimo.com 5・nifty 1・docomo 1） | 7 |
| **AI流入** | **7（openai 6・chatgpt.com 1）** | 5 |

- AI流入 5 → 7。増えた2件は **/guide/kobujime-hirame に2セッション（1ユーザー・滞在0秒・直帰100%）**。中身を読んだ形跡が無いので、数として以上の意味は付けない。12-05 に2件
- AI流入のランディング: kobujime-hirame 2・/category/kombucha・kobujime-tai（91秒）・kombu-production（44秒）・matsumaezuke（80秒）・/product/7。CTA 0
- 記事ページの PV は最大10（shiraita-kombu 10・56秒）。kobujime-vegetables 9（150秒）・kombu-diet-oyatsu 9・shiokombu-guide 9・kombu-water 8（113秒）・kobujime-tips 7・kombu-nutrition 6（142秒）・**kubu-jushi 5（2ユーザー・487秒）**
- /kombu-box 6PV（1ユーザー・744秒）と af.moshimo.com の5セッションは運営側の確認と見る（前夜と同じ）

### アフィリリンクのクリック（CTA_EVENTS）

楽天と Amazon は別に取れた（`ai-quality.ts` の [2b]・[2d]。CTA_EVENTS は `scripts/lib/analytics-constants.ts`）。

| イベント | 押したページ | 入口ページ | 回数 |
| --- | --- | --- | ---: |
| amazon_click | /product/259 | /product/259 | 3 |
| rakuten_click | /product/131 | /product/131 | 3 |
| rakuten_click | /product/314 | /product/314 | 3 |
| amazon_click | /product/131 | /product/131 | 2 |
| amazon_click | /product/66 | /product/66 | 2 |
| rakuten_click | **/product/133** | /product/133 | **2（新）** |
| amazon_click | /product/314 | /product/314 | 1 |
| amazon_click | /product/74 | /product/74 | 1 |
| rakuten_click | /product/128 | /product/128 | 1 |
| rakuten_click | /product/66 | /product/66 | 1 |
| **計（外部のアフィリ）** | | | **Amazon 9・楽天 10（19件）**（12-04 夜 17件） |
| article_product_click（記事内カード → 商品ページ） | /guide/kombu-diet-oyatsu | 同じ | 1 |
| article_product_click | /guide/oshaburi-kombu | 同じ | 1 |
| article_rakuten_search（記事末尾の楽天検索リンク） | /guide/shiraita-kombu | 同じ | 1 |

前期間比（[2d]。今期 28daysAgo〜today / 前期間 57daysAgo〜29daysAgo）: amazon_click 9（前0）・rakuten_click 10（前0）・article_product_click 2（前0）・article_rakuten_search 1（前0）。Amazon 計 9・楽天計 11（記事の検索リンクを含む）。

- 外部のアフィリ19件の入口はすべて商品ページ。/product/133（GA4 で 3PV・529秒）が楽天2
- 記事を入口にしたクリックは3件のまま。12-04 22:15 にカードの位置を FAQ の後へ動かした（29978ff）ので、12-09 夜に前後で分けて読む（既定）。カードは夜間では触らない

## 3. インデックス（URL 検査 API）

`index-status.ts` → [index-status.md](index-status.md)。53本、API エラー0。

| 状態 | 今夜（12-05 23:07） | 12-04 夜 |
| --- | ---: | ---: |
| 送信して登録されました | **39** | 38 |
| **検出 - インデックス未登録** | **10** | 6 |
| **クロール済み - インデックス未登録** | **3** | 4 |
| URL が Google に認識されていません | 1 | 4 |
| 取得できず（API エラー） | 0 | 0 |
| 計 | 53 | 52 |

- **検出 - インデックス未登録 10件**（まだ取得されていない。待てば進む側）: asazuke-kombu（新）・kombu-kinpira（未認識から）・senmaizuke-kombu・kubu-irichi（未認識から）・**matsumaezuke**・kombu-life-cycle（未認識から）・kombu-processed-foods・kombu-comparison・miyako-kombu・otsumami-kombu。どれも最終クロールは「未」
- **クロール済み - インデックス未登録 3件**（中身を見たうえで見送られた。記事の強化が効く側）: **kizami-kombu-nimono・toshikoshi-soba-dashi・nanakusa-gayu-dashi**（3本とも 12-03 04:01〜04:02 取得のまま）。kizami（6242ad5 のコツ）と toshikoshi（25a47f7 の関東と関西）の 12-05 の直しは未取得
- **kubu-jushi が登録**（12-05 03:49 再取得）。12-03 の内部リンク（a3b231e）の後の再取得で通った。本文は 11-30 の由来（b8c1327）から変えていない
- 未認識 1件: kobujime-iwashi-katsuo
- 新しく再クロールされたもの: how-to-make-dashi（12-05）・oshaburi-kombu（12-05）・kombumaki（12-04）
- 最終クロールが動かないもの: kobujime-hare・kobujime・tororo-oboro・**kobujime-tai** 11-07、kombu-cha-uses 11-13、how-to-choose-kombu・kombu-types・kombu-nutrition・kombu-recipes・kombu-history・kombu-production 11-07
- 優先5本（自動）: kombu-processed-foods・kombu-comparison・toshikoshi-soba-dashi・nanakusa-gayu-dashi・matsumaezuke

## 4. AI引用チェック

`ai-citation-check.ts` → [ai-citation.md](ai-citation.md) / [ai-citation.json](ai-citation.json) / [ai-citation-diff.md](ai-citation-diff.md)。
「浅漬け 昆布」（12-05 公開の asazuke-kombu）は targetQuery から自動で入った（50 → 51語）。初回 0/2。取得失敗は「ヒラメ 昆布締め」の1回目だけ（2回目は取れて引用なし）。
index-status を同じ夜に先に取り終えていたので、diff の最終クロールは今夜の値で入っている。

**引用 5/51。毎回引用 3・一部だけ 2・引用なし 46。トークン 79,134。**

| 夜 | 毎回引用 | 一部だけ | 引用なし | トークン | 検索/回 | 引用元/回 | トークン/回 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 12-01 | 10 | 5 | 33 | 136,747 | 3.83 | 10.9 | 1,424 |
| 12-02 | 4 | 4 | 41 | 75,991 | 1.30 | 6.8 | 775 |
| 12-04 | 3 | 3 | 44 | 78,456 | 1.31 | 6.6 | 785 |
| 12-05 | **3** | **2** | **46** | 79,134 | **1.25** | **6.5** | 776 |

検索/回・引用元/回・トークン/回は ai-citation.json の runs（102回）を jq で平均した。**新しい基準（12-02 以後）の3夜目で、水準は揃っている。**

### 前夜比（diff）

- 引用なし → 毎回引用: **サーモン 昆布締め**（0/2 ×3 → 2/2）。12-04 に再クロールされたが、本文は最近変えていない。打ち手の効果には数えない（揺れ、または再クロールの効き目の候補）
- 毎回引用 → 引用なし: おしゃぶり昆布 おすすめ（12-04 の 2/2 は2回とも別ページ）。揺れ
- 2夜続けて毎回引用: **昆布 おやつ ダイエット**（kombu-diet-oyatsu、12-04・12-05 とも 2/2）。最終クロール 11-24 で、本文の変更は無い。**打ち手の効果ではない**（新しい基準の下でも残る語として記録）
- 毎回引用で続く語: **野菜 昆布締め（12-01 から4夜すべて 2/2。新しい基準の3夜とも 2/2）**
- 一部だけ: 白板昆布 1/2・牛肉 昆布締め 1/2
- kubu-jushi は今夜登録されたが、AI「クーブジューシー」は 0/2 が2夜。登録で引用が戻るかは 12-06 夜以降に見る

### 引用されていない語のうち、競合の顔ぶれと AI が投げた検索クエリへの答え

範囲内（`src/lib/guides.ts` の各記事の行範囲）を grep で数えた。

| 狙う語 | 記事（行範囲） | 引用元（今夜） | AI の検索クエリ | 記事が答えているか |
| --- | --- | --- | --- | --- |
| 浅漬け 昆布 | asazuke-kombu（77〜175） | 8: umamiinfo・maikon.tv・kagome・da-shi.jp・kurakon・ebarafoods・youtube・tomoechan | 「浅漬け 昆布 **なぜ美味しい**」「使い方 **コツ**」 | **範囲内「なぜ」「理由」「使い方」「コツ」「うま味」「グルタミン酸」すべて0件**。検出（未取得） |
| 昆布締め 失敗 | kobujime-tips（3031〜3121） | 9: tankuma・chyz.ca・ymca-fg・rakuten・denverformen・serai・yahoo・youtube・houkon | 「失敗 しょっぱい **腐る**」「原因 対策」「水っぽい **臭い**」 | 「しょっぱ」8・「原因」4・「水っぽ」5件で答えている。**「腐」「臭」「におい」0件**（「冷蔵」7・「保存」3はある） |
| 都こんぶ 種類 | miyako-kombu（4646〜4715） | 7: wikipedia・ohirashop・dagashijiten・rakuten・yodobashi・kakaku・raku-uru | 「中野物産 都こんぶ ラインナップ」「種類」 | FAQ「種類はいくつ」で答えている。**検出（未取得）** |
| 昆布 おやつ おすすめ | kombu-oyatsu-guide（4539〜4589） | 5〜8: monotaro・shinyusha・dcmiyoshi・rakuten・took | 「おすすめ 人気」「ヘルシー ランキング」 | 種類と選び方で答えている。ランキングはしない方針（順位・評価ではないと明記） |
| 年越しそば だし | toshikoshi-soba-dashi（1859〜1997） | 5〜6: soba-musashiya・youtube・ukiya・sobahonda・yahoo | 「基本 関東 関西」「作り方 黄金比」 | 「関東」10・「関西」9・「割合」5件。12-05 に関東と関西を足したが未取得。**クロール済み - 未登録** |
| 七草がゆ だし | nanakusa-gayu-dashi（2109〜2251） | 9: yahoo・kuzefuku・odashi.com・recipe-blog・rikenvitamin・ninben・kubara・marutomo・rcc | 「何を使う」「おすすめ」「だし昆布 和風だし」 | FAQ「何のだしで炊きますか」で答えている。「おすすめ」は商品の問い（引用元はだしメーカー）。**クロール済み - 未登録** |
| 刻み昆布 煮物 | kizami-kombu-nimono（266〜385） | 5: youtube・sirogohan・kyounoryouri・yutori・kurakon | 「定番 レシピ 作り方 ポイント」 | 12-05 に「コツ・ポイント」の節と FAQ を足した（6242ad5）。**未取得（クロール済み - 未登録は 12-03 の版）** |
| 松前漬け 作り方 | matsumaezuke（892〜996） | 3: youtube・kurashiru・kyounoryouri | 「作り方 基本 簡単」 | 答えている。**検出（未取得）** |
| 千枚漬け 作り方 | senmaizuke-kombu（675〜788） | 9: mizkan・maff・youtube・fujishokuhin・otafuku ほか | 「要点」「簡単 レシピ 黄金比」 | FAQ「甘酢の黄金比」（783行）で答えている。検出（未取得） |
| 昆布 きんぴら | kombu-kinpira（176〜265） | 7〜8: pal-system・gyoren・youtube・kurakon・konbu.jp ほか | 「レシピ 炒め煮」 | 答えている。検出（未取得） |
| 昆布 佃煮 | kombu-tsukudani（1334〜1458） | 6: ninben・7premium・kombu.co.jp・konbu.jp・nissui・kurashiru | 「特徴 種類 作り方」 | 「種類」10・「作り方」8・「特徴」1件で答えている |
| 湯豆腐 昆布 | yudofu-kombu（1733〜1858） | 8〜10: yahoo・olive-hitomawashi・ameblo・nadia・quora ほか | 「役割 理由」「水から 煮立てる」 | 答えている（前夜確認） |
| 昆布水 作り方 | kombu-water（3721〜3803） | 8: youtube・odashi.co.jp・lettucclub・taberutokurasuto・note・delishkitchen ほか | 「作り方 基本」 | 答えている。12-05 の title は未取得 |
| 塩昆布 使い方 | shiokombu-guide（4192〜4260） | 4〜7: delishkitchen・kurakon・youtube・kurashiru | 「アレンジ レシピ」「活用法 簡単」 | 協会レシピ6品で答えている |
| 昆布 保存方法 | kombu-storage（4261〜4319） | 5〜6: asahi-kasei・kurakon・ogurakonbu・rausu.com・youtube | 「保存方法 要点」 | 答えている |
| 昆布巻き 作り方 | kombumaki（2545〜2668） | 5〜6: kikkoman・yokotayahonten・kurakon・a-aji・kyounoryouri | 「作り方 基本」 | 答えている |

全体の顔ぶれは youtube・kurakon.jp・kurashiru・delishkitchen・kyounoryouri・rakuten・yahoo が多い。引用元が1回あたり約6.5ドメインに絞られているので、未登録の記事（検出・クロール済み - 未登録）はまず入らない。

## 5. 伸びしろのある記事トップ10

| # | 記事 | 打ち手 | 根拠の数字 |
| --- | --- | --- | --- |
| 1 | **asazuke-kombu** | **次の改善枠**: 「なぜ昆布を入れるのか」「昆布の使い方のコツ」を、開いて確かめた出典（日本昆布協会・農林水産省のうま味の記述など）の範囲で節か FAQ に足す。味の断定はしない。**未取得のうちに直す** | **AI で引用されていない・競合が引用されている**: 0/2（初回、引用元8: umamiinfo・kagome・kurakon・ebarafoods・da-shi.jp ほか）。**AI の検索「なぜ美味しい」「使い方 コツ」に範囲内「なぜ」「理由」「使い方」「コツ」「うま味」0件**。検出（未取得）なので、直した版が初回クロールで載る |
| 2 | **kombu-oyatsu-guide** | **次の改善枠**: 本文に「都こんぶと酢こんぶの違い」の短い答え（miyako-kombu と同じ出典を開き直して）と miyako-kombu への本文リンク。title は変えない | **長い質問型クエリで表示されているのに答えが記事に無い**: 「都こんぶ 酢こんぶ 違い」の言い換え5種・**計55表示・4.5〜7.8位**（28日の見えるクエリ約96表示の過半）。答えは未取得の miyako-kombu にしか無い。記事全体は 250・7.7位・4（CTR 1.6%）。AI「昆布 おやつ おすすめ」0/2 が2夜 |
| 3 | **kobujime-tips** | **次の改善枠**: 「腐る」「臭い」の問いに、記事や昆布締めの他記事が既に使っている公的な出典（衛生・冷蔵）の範囲で FAQ 1問。日数・可否の断定は出典にあるものだけ。資料が無ければ記録だけ | **AI で引用されていない・競合が引用されている**: 0/2 が続く（引用元9: tankuma・serai・houkon・rakuten・yahoo ほか）。**AI の検索「失敗 しょっぱい 腐る」「水っぽい 臭い」に範囲内「腐」「臭」「におい」0件**。安全に関わる問いなので信頼性の観点で先に置く。GSC は 85・5.0位・6（CTR 7.1%）で title は触らない |
| 4 | **toshikoshi-soba-dashi** | 人の URL 検査（登録のリクエスト）。本文は触らない（12-05 に関東と関西を足し済み） | **クロール済み - インデックス未登録**（12-03 取得。12-05 の版は未取得）。12月中旬に検索が立ち上がる。AI 0/2（引用元5〜6、そば店）。AI の検索「関東 関西」「黄金比」には今の版で答えている |
| 5 | **nanakusa-gayu-dashi** | 人の URL 検査。本文は触らない | **クロール済み - インデックス未登録**（12-03 取得）。AI 0/2（引用元9、だしメーカー中心）。「何を使う」は FAQ で答えている |
| 6 | **kizami-kombu-nimono** | 人の URL 検査（12-05 のコツの版を取らせる） | **クロール済み - インデックス未登録**（12-03 取得）。AI 0/2 が3夜（引用元5: youtube・sirogohan・kyounoryouri ほか）。AI の検索「作り方 ポイント」には 12-05 の版で答えている |
| 7 | **matsumaezuke** | 人の URL 検査（季節の先頭のまま） | **検出（一度も取得されていない）**。AI 0/2（引用元3: youtube・kurashiru・kyounoryouri）。展開には答えている。GA4 で openai 経由の流入1（80秒） |
| 8 | **shiokombu-guide** | 触らない（かさの資料が無い・title は既に答えを出している） | **表示は多いが CTR が低い**: 790・6.6位・4（CTR 0.5%、CTR課題の先頭）。7日 453・7.0位・4。「塩昆布 塩分」136・4.1位・1 は title に 18.0g が出ていてクリック不要の形と見る。「5グラム どれくらい」20表示は資料なし（12-03 夜） |
| 9 | **kombu-cha-uses** | 人の再クロール依頼（11-23 の title を出す） | **表示は多いが CTR が低い**: 119・6.8位・クリック0。最終クロール 11-13 のまま3週間 |
| 10 | **kombu-storage / kombu-water** | 触らない。**12-12 夜**に kombu-storage の title（12-02 取得）の後7日と kombu-water の title（12-05 変更）の取得状況を見る | **順位8〜20位・CTR が低い**: storage 392・8.5位・4（7日 169・8.5位・CTR 0.6%）、water 257・9.6位・2（7日 113・7.1位・CTR 0.9%）。どちらも直したばかりで、比べる日を待つ |

記事ではないが、**/product/259（六彩だし）** は 316表示・6.9位・15クリック、7日 151・5.6位・8、Amazon 3。説明文の取り込みは DB 書き込みなので人の判断（既出）。

### トップ10から外したもの

- kubu-jushi: 今夜登録された。AI は 0/2 が2夜。登録の後の動きを見る段階で、足す問いも無い
- kobujime-hirame: 180・12.5位・2、7日 84・8.4位・1。12-07 夜に比べる（既定）。AI 流入2件は滞在0秒
- /origin/hidaka: 103・14.3位・0。12-07 夜に 11-30 の ItemList の前後で比べる（既定）
- how-to-make-dashi: 185・25.8位・0。12-05 に再クロール。12-15 夜に頭の語の順位を見る（既定）
- oden-kombu: 103・9.2位・0。展開には答えている。7日の表示が title の条件に届かない
- kobujime-tai: 12-02 の FAQ が未取得（最終 11-07）。人の URL 検査の依頼に入っている
- miyako-kombu: 検出（未取得）。2番で入口を増やす。本文は答えている
- senmaizuke-kombu・kombu-kinpira・kubu-irichi: 検出（未取得）。展開には答えている
- kombu-nutrition・gagome-kombu・おやつ系の「効果」「効能」: CLAUDE.md の方針で書かない

## 6. 伸びしろの観点（CLAUDE.md の6つ）で今夜拾ったもの

| 観点 | 今夜の気づき | next-actions |
| --- | --- | --- |
| 信頼性 | AI の検索「昆布締め 失敗 腐る」「臭い」に答えていない（安全に関わる問い）。kobujime・tororo-oboro・hare・kobujime-tai の健康・安全の注意と FAQ は 11-07 の版のまま未取得 | kobujime-tips の FAQ を「高」3番。人の URL 検査の依頼に残す |
| 構造化データ | 新しい型を足す根拠になる数字は無い。/origin/hidaka は 103・14.3位（12-04 夜 99・14.5位） | 12-07 夜に比べる（既定） |
| 収益導線 | 外部のアフィリ 17 → 19件（楽天 /product/133 +2）。入口はすべて商品ページ。記事を入口にしたクリック 3件のまま | 12-09 夜に 12-04 のカード移動の前後で分けて読む（既定）。六彩だしの説明文は人の判断 |
| 季節需要 | 年越し・七草はクロール済み - 未登録、松前漬けは検出のまま。12月中旬の立ち上がりまで約1週間 | 人の URL 検査の先頭を年越し・七草・松前漬けに。節分・ひな祭りの資料探しは 12-10 ごろ（既定） |
| 技術SEO | 登録 38 → 39/53（kubu-jushi）。未認識 4 → 1（3本が検出に進んだ）。URL 検査・GA4 とも今夜はエラー0。AI 引用の測り方は新しい基準で3夜揃った | ai-citation-check.ts の集計行（検索/回・引用元/回）は持ち越し |
| SNS | 年越しそば・七草がゆの投稿時期（12月中旬）が近い。どちらも Google に登録されていない | 仕上げ枠が報告に出す（既定）。投稿は人 |

## 7. 記録

- `docs/inbox.md` の未処理は無し
- 12-04 夜の改善枠: kombu-water の title（80e6717）・kizami-kombu-nimono のコツ（6242ad5）は済み、kobujime-tips の「苦い」「ねっとり」は資料なしで閉じた。新規枠: asazuke-kombu（6d98767）・toshikoshi の関東と関西（25a47f7）
- 今夜コミットするのは docs だけ（analysis.md・ai-citation.*・index-status.*・next-actions.md）。記事の変更は無いので `npm run links` は対象外
- 集計は jq と grep / sed で行った（awk の複合条件は権限で止まった）
