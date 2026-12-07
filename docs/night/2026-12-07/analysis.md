# 分析（2026-12-07 夜・1枠目）

集計期間: Search Console 2026-11-06〜2026-12-04（28日。最新日が 12-03 → 12-04 に1日進んだ）。直近7日は 11-27〜12-04（前の7日 11-19〜11-26、`search-console.ts 7 pages --compare`）。
GA4 は 28daysAgo〜today。URL 検査は 2026-12-07 23:08 に取得（55本、API エラー0。最終クロールの時刻は UTC）。AI引用チェックは同じ夜に実行（53キーワード、1語2回、取得失敗0）。
`docs/inbox.md` の「未処理」は **なし**。`.stop` は無し。

指示文の前提（「33ページすべてが未検出」）は古い。GSC には28日で表示5,409が出ている。GSC・GA4・AI 引用の3つを根拠にした。比べる相手は 12-06 夜の analysis.md。

## 先に結論

- GSC（28日）は **表示 5,042 → 5,409（+367）、クリック 104 → 109（+5）**、平均 11.0位（横ばい）。直近7日は **表示2,567・クリック47・9.7位**（前の7日 1,606・32・11.1位）
- インデックス: **登録 40/55。検出 - インデックス未登録 5件・クロール済み - インデックス未登録 3件**・未認識 7件・API エラー 0件。
  クロール済み - 未登録は3夜続けて同じ3本（kizami-kombu-nimono・toshikoshi-soba-dashi・nanakusa-gayu-dashi、3本とも 12-03 取得のまま）。**kohaku-namasu-kombu（12-07 公開）は公開当日 12-07 12:13 UTC に取得・登録**。kombu-oyatsu-guide が 12-07 02:07 UTC に再クロール（12-06 の都こんぶと酢こんぶの節の後の版）
- AI引用は **毎回引用2・一部だけ6・引用なし45**（53語、1回目の引用 4/53、取得失敗0）。「引用なし → 毎回引用」は **0語**。打ち手の効果と言える語は0。クーブジューシー・白板昆布は 2/2 → 1/2（揺れ）。毎回引用は野菜 昆布締め（12-04 から4夜 2/2）とサーモン 昆布締め（3夜 2/2）
- **新しく見えたこと（1）: kobujime-hirame が title の条件（7日100以上・10位以内・CTR 2%未満）に当たった。7日 110表示（前の7日 74）・6.9位（前 10.7位）・CTR 0.9%**。12-02 の再クロールの後で順位が 3.8 上がった。見えるクエリで FAQ に無いのは **「日持ち」「何日」（計6表示・3〜11位）**。本文には「日持ちの目安を示した出典はありません」があるが FAQ の問いになっていない
- **新しく見えたこと（2）: kombu-seaweed-types も条件に当たった。7日 118表示（前の7日 3）・8.0位・CTR 1.7%**。見えるクエリの過半が **「わかめ のり（海苔）違い」の言い換え（昆布を含まないもの 計16表示・9.5〜22.7位）**。本文は「のりは紅藻類」を言っているが FAQ は「のりは昆布の仲間ですか」だけで、わかめとのりを直接比べる問いが無い
- GA4: 外部のアフィリクリックは28日で **Amazon 9・楽天 10（19件）**、3夜続けて同じ。記事を入口にしたクリックは **3件のまま**。AI流入は **9 → 10セッション**（openai 9・chatgpt.com 1。増えた1件は kobujime-hare・滞在0秒）。CTA 0
- 今夜は数字の分析だけで、本文の健康・安全の記述は点検していない。新しく見つかった誤りは無い

## 1. Search Console

`seo-opportunities.ts` / `search-console.ts queries` / `pages` / `28 pages --compare` / `7 pages --compare` / `7 queries --page` を /origin/hidaka・/guide/kobujime-hirame（以上 `--compare`）・/guide/oden-kombu・/guide/kombu-seaweed-types で。

| 項目 | 今期（11-06〜12-04） | 12-06 夜の窓（11-05〜12-03） |
| --- | ---: | ---: |
| クリック | **109** | 104 |
| 表示 | **5,409** | 5,042 |
| CTR | 2.0% | 2.1% |
| 平均掲載順位 | 11.0 | 11.1 |
| 直近7日 | 11-27〜12-04: **表示2,567・クリック47・9.7位**（前の7日 1,606・32・11.1位） | 11-26〜12-03: 2,468・46・9.7位 |
| CTR課題ページ（imp50+ & CTR<5%） | 21 | 19 |
| 順位改善チャンス（8〜20位 & imp30+） | 12 | 13 |
| クエリ機会損失（imp20+ & CTR<5% & 20位以内） | 8 | 8 |
| GSC未検出ページ | 18/69 | 17/68 |

- 28日の前期間（10-08〜11-05）は **表示6・クリック0**（`28 pages --compare`）。前期間比は「ほぼゼロからの立ち上がり」で、比率は意味を持たない
- クエリ機会損失: 六彩だし 170・7.0位・6、**塩昆布 塩分 147・4.2位・1**、塩ふき昆布 塩昆布 違い 64・9.0位・0、塩昆布 塩分量 49・6.8位・0、利尻昆 35・18.4位・0、塩昆布 10g どれくらい 23・8.5位・1、白板昆布 22・13.2位・1、おしゃぶり昆布 塩分 20・6.0位・0
  - 「塩昆布 塩分」系と「違い」は前夜までと同じ判断（title と FAQ で答えている。CTR の低さは「クリック不要の答え」と順位の問題）
  - **「おしゃぶり昆布 塩分」20・6.0位・0 が今夜初めて機会損失に入った**（前夜は8件に無し）。oshaburi-kombu の範囲は今夜は確かめていない → 中・低に置く
- GSC未検出18本: 前夜の17本から harihari-zuke が抜けず、kohaku-namasu-kombu（12-07 公開）が入った
- コンテンツギャップは今夜も「六彩だし」1件だけ（170表示・7.0位・6クリック）

### ページ（28日・直近7日）

| ページ | 28日（11-06〜12-04） | 直近7日（11-27〜12-04）／前の7日 | 最終クロール |
| --- | --- | --- | --- |
| /guide/shiokombu-guide | **899・6.6位・6（CTR 0.7%）** | **424・7.2位・4（CTR 0.9%）／284・5.9位・2** | 12-01 |
| /guide/kombu-storage | 454・8.3位・4（CTR 0.9%） | 7日の上位30に無し | 12-02 |
| /product/259（六彩だし） | 368・7.0位・18 | 183・6.4位・10／79・6.0位・4 | - |
| /guide/kombu-water | 282・9.5位・2（CTR 0.7%） | 上位30に無し | 11-26（12-05 の title は未取得） |
| /guide/kombu-oyatsu-guide | 277・7.6位・4（CTR 1.4%） | 上位30に無し | **12-07**（12-06 の都こんぶと酢こんぶの版） |
| **/guide/kobujime-hirame** | 221・11.5位・2 | **110・6.9位・1（CTR 0.9%）／74・10.7位・1** | 12-02 |
| /guide/how-to-make-dashi | 197・26.2位・0 | - | 12-05 |
| /category/shiokombu | 151・9.6位・3 | 70・10.0位・0／45・8.3位・2 | - |
| /guide/shiraita-kombu | 141・9.0位・6（CTR 4.3%） | 141・9.0位・6（新） | 11-29 |
| /guide/kombu-cha-uses | 138・7.2位・0 | - | 12-06 |
| /guide/oden-kombu | 135・9.1位・1（CTR 0.7%） | **111・9.2位・1（CTR 0.9%）／24・8.8位・0** | 12-06（12-07 の FAQ は未取得） |
| **/guide/kombu-seaweed-types** | 121・8.0位・2 | **118・8.0位・2（CTR 1.7%）／3・5.7位・0** | 11-26 |
| /origin/hidaka | 110・14.7位・1 | **59・10.1位・1／22・12.6位・0** | - |
| /product/314 | 104・4.3位・11 | 20・5.1位・2 | - |
| /guide/kobujime-tips | 92・5.1位・6（CTR 6.5%） | 34・5.0位・1 | 12-05 23:21 UTC |
| /guide/kombu-diet-oyatsu | 87・7.2位・4 | 47・7.9位・3 | 11-24 |
| /guide/oshaburi-kombu | 87・5.7位・1 | 48・5.1位・1 | 12-05 |
| /guide/kobujime-vegetables | 68・5.3位・4 | 33・4.5位・2 | 12-01 |

### 12-07 夜に比べる予定だったもの（既定）

- **kobujime-hirame（12-02 の再クロールの前後）:** 7日 74 → 110表示、10.7 → **6.9位**、クリック 1 → 1。順位は上がったがクリックは増えず CTR 1.4% → 0.9%。
  見えるクエリ（7日・計23表示）: 昆布締め 5・3.4位、**ヒラメ 昆布締め 日持ち 2・8.0位、ヒラメの昆布締め 日持ち 2・10.0位、ヒラメ 昆布締め 何日 1・3.0位、昆布締め 何 日 寝かせる 1・11.0位**、ヒラメの昆布締め 時間 2・9.5位 ほか。
  「時間」は FAQ「何時間挟めばよいですか」で答えている。**「日持ち」「何日」は本文（そぎ切りの節「日持ちの目安を示した出典はありません」・目的の節）にだけあり、FAQ の問いに無い**
- **/origin/hidaka（11-30 の ItemList の前後）:** 7日 22 → 59表示、12.6 → 10.1位、クリック 0 → 1。見えるクエリはほぼ「日高昆布」（34表示・9.2位・0クリック、前の7日 5・12.0位）。
  順位は上がり続けているが、ItemList の効き目かどうかは /origin の再クロール日が URL 検査の対象に無いため **言えない**（前夜と同じ）。記録だけ

### その他のクエリ

- oden-kombu の7日の見えるクエリは計10表示（結び昆布 だし昆布 違い 3・8.0位、入れるタイミング 2・10.0位、結び方 2・50.0位、結ばない 1・10.0位、種類 1、そのまま 1）。残り約100表示は匿名。12-07 の FAQ（af72f91）は未取得
- kombu-seaweed-types の7日の見えるクエリ（計43表示）: ひじきと昆布の違い 6・3.2位・1、**わかめとのりの違い 6・9.5位、ひじき こんぶ 違い 4・1.3位、海苔と昆布の違い 4・9.8位、昆布わかめ 4・24.8位、のり わかめ 違い 3・22.7位、海苔 わかめ 昆布 違い 3・9.3位**、わかめ 海苔 違い 2・11.0位、海苔 わかめ 違い 2・11.0位 ほか。
  **昆布を含まない「わかめ・のり」の比較が計16表示**（わかめとのりの違い 6・のり わかめ 違い 3・わかめ 海苔 違い 2・海苔 わかめ 違い 2・わかめ のり 違い 1・海苔とわかめの違い 1・ひじき わかめ 違い 1）。範囲内（1705行〜）に「のり」は24件あるが、FAQ は「のりは昆布の仲間ですか」だけ

## 2. GA4

`ga4-report.ts` / `ai-quality.ts` / `ai-traffic.ts`。

| 項目 | 28日 | 12-06 夜 |
| --- | ---: | ---: |
| アクティブユーザー | 256 | 248 |
| セッション | 274 | 268 |
| PV | 350 | 311 |
| エンゲージセッション | 137 | 129 |
| Organic Search | 201セッション（google 123・yahoo 59・bing 11・openai 8） | 192 |
| Direct | 65（エンゲージ9） | 66 |
| Referral | 6（af.moshimo.com 3・docomo 2・nifty 1） | 8 |
| **AI流入** | **10（openai 9・chatgpt.com 1）** | 9 |

- AI流入 9 → 10。増えた1件は **/guide/kobujime-hare（1セッション・滞在0秒）**。kobujime-hirame は4セッションのまま（エンゲージ0）
- AI流入のランディング: kobujime-hirame 4・/category/kombucha（22秒）・kobujime-hare（0秒）・kobujime-tai（91秒）・kombu-production（44秒）・matsumaezuke（80秒）・/product/7（7秒）。CTA 0
- AI流入 vs 検索: PV/セッション 1.00 vs 1.23、平均滞在 24秒 vs 89秒、エンゲージ率 40% vs 63%
- 記事ページの PV は最大13（shiraita-kombu 13・52秒）。kobujime-vegetables 11（126秒）・kobujime-hirame 9（74秒）・kombu-diet-oyatsu 9・shiokombu-guide 9・kobujime-tips 8・kombu-water 8（113秒）・kombu-oyatsu-guide 7・kombu-nutrition 6（142秒）・kubu-jushi 5（487秒）
- トップ / は 59PV・53ユーザー・滞在4秒・直帰89%（前夜は上位に出ていない値。Direct 65 と合わせて運営側の確認や bot の可能性があり、今夜は判断しない）

### アフィリリンクのクリック（CTA_EVENTS）

楽天と Amazon は別に取れた（`ai-quality.ts` の [2b]・[2d]。CTA_EVENTS は `scripts/lib/analytics-constants.ts`）。

| イベント | 押したページ | 入口ページ | 回数 |
| --- | --- | --- | ---: |
| amazon_click | /product/259 | /product/259 | 3 |
| rakuten_click | /product/131 | /product/131 | 3 |
| rakuten_click | /product/314 | /product/314 | 3 |
| amazon_click | /product/131 | /product/131 | 2 |
| amazon_click | /product/66 | /product/66 | 2 |
| rakuten_click | /product/133 | /product/133 | 2 |
| amazon_click | /product/314 | /product/314 | 1 |
| amazon_click | /product/74 | /product/74 | 1 |
| rakuten_click | /product/128 | /product/128 | 1 |
| rakuten_click | /product/66 | /product/66 | 1 |
| **計（外部のアフィリ）** | | | **Amazon 9・楽天 10（19件）**（12-06 夜と同じ） |
| article_product_click（記事内カード → 商品ページ） | /guide/kombu-diet-oyatsu | 同じ | 1 |
| article_product_click | /guide/oshaburi-kombu | 同じ | 1 |
| article_rakuten_search（記事末尾の楽天検索リンク） | /guide/shiraita-kombu | 同じ | 1 |

前期間比（[2d]。今期 28daysAgo〜today / 前期間 57daysAgo〜29daysAgo）: amazon_click 9（前0）・rakuten_click 10（前0）・article_product_click 2（前0）・article_rakuten_search 1（前0）。Amazon 計 9・楽天計 11（記事の検索リンクを含む）。

- 外部のアフィリ19件の入口はすべて商品ページ。3夜続けて増減0
- 記事を入口にしたクリックは3件のまま。12-09 夜に 12-04 のカード移動（29978ff）の前後で分けて読む（既定）

## 3. インデックス（URL 検査 API）

`index-status.ts` → [index-status.md](index-status.md)。55本、API エラー0。

| 状態 | 今夜（12-07 23:08） | 12-06 夜 |
| --- | ---: | ---: |
| 送信して登録されました | **40** | 39 |
| **検出 - インデックス未登録** | **5** | 6 |
| **クロール済み - インデックス未登録** | **3** | 3 |
| URL が Google に認識されていません | 7 | 6 |
| 取得できず（API エラー） | 0 | 0 |
| 計 | 55 | 54 |

- **検出 - インデックス未登録 5件**（まだ取得されていない。待てば進む側）: harihari-zuke（未認識から）・kombu-life-cycle（未認識から）・kombu-processed-foods（未認識から）・kombu-comparison・otsumami-kombu。どれも最終クロールは「未」
- **クロール済み - インデックス未登録 3件**（中身を見たうえで見送られた。記事の強化が効く側）: **kizami-kombu-nimono・toshikoshi-soba-dashi・nanakusa-gayu-dashi**（3本とも 12-03 04:01〜04:02 UTC 取得のまま、3夜同じ）。12-05・12-06 の直しはどれも未取得
- 未認識 7件: asazuke-kombu・**kombu-kinpira（検出から）**・senmaizuke-kombu・**kubu-irichi（検出から）**・matsumaezuke・**kobujime-iwashi-katsuo（検出から）**・**miyako-kombu（検出から）**。どれも最終クロールは「未」。検出 ↔ 未認識の行き来は 11-13 夜・12-06 夜にもあった揺れで、悪化とは読まない
- 新しく取得されたもの: **kohaku-namasu-kombu（12-07 12:13 UTC、公開当日に登録）**・**kombu-oyatsu-guide（12-07 02:07 UTC）**
- 最終クロールが動かないもの: kobujime-hare・kobujime・tororo-oboro・kobujime-tai・how-to-choose-kombu・kombu-types・kombu-nutrition・kombu-recipes・kombu-history・kombu-production 11-07、yudofu-kombu 11-13
- 優先5本（自動）: kombu-processed-foods・matsumaezuke・kombu-comparison・toshikoshi-soba-dashi・senmaizuke-kombu

## 4. AI引用チェック

`ai-citation-check.ts` → [ai-citation.md](ai-citation.md) / [ai-citation.json](ai-citation.json) / [ai-citation-diff.md](ai-citation-diff.md)。
「なます 昆布」（12-07 公開の kohaku-namasu-kombu）が targetQuery から自動で入った（52 → 53語）。初回 0/2。取得失敗0。
index-status は AI 引用チェックの実行中に取り終えたので、diff の最終クロールは今夜の値で入っている。

**毎回引用 2・一部だけ 6・引用なし 45。1回目の引用 4/53。トークン 84,198（106回）。**

| 夜 | 毎回引用 | 一部だけ | 引用なし |
| --- | ---: | ---: | ---: |
| 12-04 | 3 | 3 | 44 |
| 12-05 | 3 | 2 | 46 |
| 12-06 | 4 | 2 | 46 |
| 12-07 | **2** | **6** | **45** |

（検索/回・引用元/回は今夜は jq で出していない。diff.md の集計行にまだ無い＝next-actions の持ち越し項目）

### 前夜比（diff）

- 引用なし → 毎回引用: **0語**。毎回引用 → 引用なし: 0語
- 毎回引用 → 一部だけ: クーブジューシー（0/2 → 0/2 → 2/2 → 1/2）・白板昆布（1/2 → 1/2 → 2/2 → 1/2）。揺れ
- 引用なし → 一部だけ: 牛肉 昆布締め（0/2 → 1/2、12-05 にも 1/2）・おつまみ昆布 おすすめ（1/2、ただし引かれたのは kombu-oyatsu-guide＝別ページ）。揺れ
- 毎回引用が続く語: **野菜 昆布締め（12-04 から4夜すべて 2/2）**・**サーモン 昆布締め（12-05 から3夜 2/2）**。どちらも本文は最近変えていない
- **kobujime-tips（12-06 の「腐る・臭い」の版がクロール済み）は「昆布締め 失敗」0/2（判定の1夜目）。** AI の検索は今夜「失敗 塩辛い 臭い」「失敗 原因 対策」で、範囲内（3292〜3400行）に「しょっぱ」8・「臭」3・「におい」4件ある＝答えている。12-08 夜が2夜目
- **kohaku-namasu-kombu は登録済み（12-07）で初回 0/2。** AI の検索「昆布なます 郷土料理」には範囲内「郷土料理」11件で答えている。登録直後なので2夜目以降を見る

### 引用されていない語のうち、競合の顔ぶれと AI が投げた検索クエリへの答え

範囲内（`src/lib/guides.ts` の各記事の行範囲）を grep で数えた。

| 狙う語 | 記事 | 引用元（今夜） | AI の検索クエリ | 記事が答えているか |
| --- | --- | --- | --- | --- |
| ヒラメ 昆布締め | kobujime-hirame | 7: delishkitchen・serai・yutori・aomori-tourism・kyounoryouri・kazutoshimaru・youtube | 「特徴 作り方」 | 答えている。**GSC の「日持ち」「何日」は FAQ に無い**（本文だけ）。0/2 が5夜 |
| 昆布 わかめ ひじき 違い | kombu-seaweed-types | 6: kaneryo・hcts・tohkonn・agahairclinic・yahoo・kanehatsu | 「違い」 | 昆布との違いは答えている。**GSC の「わかめ のり 違い」は FAQ に無い**。0/2 が4夜 |
| おでん 昆布 | oden-kombu | 5: kurashiru・taberutokurasuto・fushitaka・mainichigrillbu・odendane | 「種類 食べ方」 | 答えている。12-07 の FAQ（結ばない）は未取得 |
| 年越しそば だし | toshikoshi-soba-dashi | 11: soba-musashiya・ukiya・sobahonda・tokiwa-an・sirogohan・nadia ほか | 「出汁 作り方 コツ」「基本 関東 関西」 | 12-05 の版で答えている。**クロール済み - 未登録（12-03 の版）** |
| 七草がゆ だし | nanakusa-gayu-dashi | 10: ninben・higashimaru・kubara・odashi.co.jp・odashi.com・kuzefuku ほか | 「味付け だし」「おすすめ 昆布 鰹」 | 12-06 の「どの昆布」で答えている。「おすすめ」は商品の問い（引用元はだしメーカー）。**クロール済み - 未登録** |
| 刻み昆布 煮物 | kizami-kombu-nimono | 3: youtube・sirogohan・kurakon | 「定番 レシピ コツ」 | 12-05 のコツの版で答えている。**クロール済み - 未登録（12-03 の版）** |
| 正月 昆布締め | kobujime-hare | 8: croissant-online・oisiso・japanpost・yokotayahonten ほか | 「**おせち 昆布締め 意味**」「正月 昆布締め」 | FAQ「昆布締めは正月料理ですか」「正月に昆布締めを作る意味や理由はありますか」で答えている。**最終クロール 11-07**（1か月動かない）。GA4 で openai 経由1（0秒） |
| 松前漬け 作り方 | matsumaezuke | 5: kyounoryouri・kagome・youtube・kikkoman・rfc | 「作り方 基本 簡単」 | 答えている。**一度も取得されていない（未認識）** |
| 湯豆腐 昆布 | yudofu-kombu | 9: olive-hitomawashi・osaka21・odashi.co.jp・kobumasa・sirogohan ほか | 「**役割 理由**」「出汁 水から」 | 範囲内「役割」2・「理由」1・「なぜ」2件。「水から」は0件（言い回しの差か要確認）。最終クロール 11-13 |
| 昆布 保存方法 | kombu-storage | 8: odashiya・kumiko-jp・kurakon・ogurakonbu ほか | 「常温 冷蔵 冷凍」 | 範囲内「常温」7・「冷蔵」21・「冷凍」21件で答えている |
| 昆布 きんぴら | kombu-kinpira | 8: pal-system・gyoren・marukome・kurakon ほか | 「レシピ 特徴」 | 12-07 に「とは」を足した（9534876）。未認識（未取得） |
| とろろ昆布 おにぎり | tororo-kombu-onigiri | 5: maff・reload・kyoudo-ryouri・hosp・yahoo | 「特徴 地域」 | 範囲内「郷土」15・「県」23・「地域」3件で答えている。最終クロール 12-01 |

全体の顔ぶれは youtube（24語）・kurakon.jp（14）・kombu.or.jp（11）・odashi.co.jp（10）・yahoo（9）・sirogohan（8）・delishkitchen（7）・rakuten（7）。
毎回引用の2語・一部だけの6語はどれも登録済みの記事（otsumami は別ページの oyatsu-guide が引かれた）。未登録の記事（検出・未認識・クロール済み - 未登録の15本）は1回も引かれていない。前夜までと同じく、**登録が AI 引用の前提**になっている。

## 5. 伸びしろのある記事トップ10

| # | 記事 | 打ち手 | 根拠の数字 |
| --- | --- | --- | --- |
| 1 | **kobujime-hirame** | **次の改善枠の先頭**: FAQ に「ヒラメの昆布締めは何日もちますか（日持ち）」を1問。答えは本文にある範囲だけ（日持ちの目安を示した出典は無い・生の魚なので冷蔵庫で早めに食べきる・刺身用を使う、厚労省のアニサキス・クドアの記述）。日数は書かない。title は変えない（下記） | **表示は多いが CTR が低い**: 7日 **110表示（前の7日 74）・6.9位（前 10.7位）・CTR 0.9%** で title の条件に当たった。**長い質問型クエリへの答えが FAQ に無い**: 「日持ち」「何日」計6表示・3〜11位。**AI 0/2 が5夜**（引用元7: delishkitchen・serai・yutori・kyounoryouri ほか）。AI 流入4セッションはすべて滞在0秒。title「ヒラメ・白身魚の昆布締め【塩5分・半日の目安】」は「時間」の問いに合っているので、FAQ の後の数字を見てから |
| 2 | **kombu-seaweed-types** | **次の改善枠（2番目）**: FAQ に「わかめとのりの違いは何ですか」を1問。答えは本文にある範囲（わかめは褐藻類・のりは紅藻類＝農林水産省、成分表の乾物の値）だけ。新しい数字は足さない | **表示は多いが CTR が低い**: 7日 **118表示（前の7日 3）・8.0位・CTR 1.7%** で title の条件に当たった。**長い質問型クエリへの答えが FAQ に無い**: 昆布を含まない「わかめ・のり 違い」の言い換え計16表示・9.5〜22.7位。AI「昆布 わかめ ひじき 違い」0/2 が4夜（引用元6: kaneryo・hcts・tohkonn ほか） |
| 3 | **toshikoshi-soba-dashi** | 人の URL 検査（登録のリクエスト）。本文は触らない | **クロール済み - インデックス未登録が3夜**（12-03 取得。12-05 の関東と関西は未取得）。12月中旬に検索が立ち上がる（残り約1週間）。AI 0/2（引用元11、そば店中心）。AI の検索「出汁 作り方 コツ」「基本 関東 関西」には今の版で答えている |
| 4 | **nanakusa-gayu-dashi** | 人の URL 検査。本文は触らない | **クロール済み - インデックス未登録が3夜**（12-03 取得。12-06 の「どの昆布」は未取得）。AI 0/2（引用元10、だしメーカー中心）。「味付け だし」は答えている |
| 5 | **kizami-kombu-nimono** | 人の URL 検査 | **クロール済み - インデックス未登録が3夜**（12-03 取得）。AI 0/2 が4夜（引用元3: youtube・sirogohan・kurakon）。AI の検索「定番 レシピ コツ」には 12-05 の版で答えている |
| 6 | **kobujime-hare** | 人の URL 検査（季節）。本文は触らない | **最終クロール 11-07 で1か月動かない**。正月の記事で、12月後半から需要が立ち上がる。AI「正月 昆布締め」0/2 が4夜（引用元8: croissant-online・oisiso・japanpost ほか）。AI の検索「おせち 昆布締め 意味」には FAQ 2問で答えている。GA4 で AI 流入1（0秒） |
| 7 | **matsumaezuke** | 人の URL 検査（季節） | **一度も取得されていない**（未認識）。AI 0/2 が4夜（引用元5: kyounoryouri・kagome・kikkoman ほか）。「作り方 基本 簡単」には答えている。GA4 で openai 経由1（80秒） |
| 8 | **oden-kombu** | 触らない。12-07 の FAQ（結ばない）の取得を待ち、**12-09 夜**に title の条件をもう一度見る（既定） | **表示は多いが CTR が低い**: 7日 **111表示（前の7日 24）・9.2位・CTR 0.9%**。AI「おでん 昆布」0/2 が5夜（引用元5）。見えるクエリは10表示だけで title の向きは決められない |
| 9 | **shiokombu-guide** | 触らない（違い・塩分は title と FAQ で答えている。かさの資料は無い） | **表示は多いが CTR が低い**: 28日 899・6.6位・6（CTR 0.7%、CTR課題の先頭）、7日 424・7.2位・4（CTR 0.9%）。AI「塩昆布 使い方」0/2（引用元5: kurakon・delishkitchen・rakuten ほか）。AI の検索「使い方 レシピ 定番」 |
| 10 | **yudofu-kombu** | 低。範囲内に「水から」の語が無い。次の改善枠で余力があれば、本文の手順が水から昆布を入れているかを確かめ、入っていれば FAQ の言い回しを合わせる（新しい出典は足さない）。無理なら記録だけ | **AI で引用されていない・競合が引用されている**: 0/2 が4夜（引用元9: osaka21・odashi.co.jp・kobumasa・sirogohan ほか）。AI の検索「湯豆腐 昆布 出汁 水から」に範囲内0件。**最終クロール 11-13** |

記事ではないが、**/product/259（六彩だし）** は 368表示・7.0位・18クリック、7日 183・6.4位・10、Amazon 3。説明文の取り込みは DB 書き込みなので人の判断（既出）。
**/origin/hidaka** は7日 22 → 59表示・12.6 → 10.1位（「日高昆布」34表示・9.2位・0クリック）。ItemList の効き目かは言えない。

### トップ10から外したもの

- kobujime-tips: 12-06 の「腐る・臭い」の版がクロール済み。AI の検索「塩辛い 臭い」に答えている。判定の1夜目で、12-08 夜まで触らない
- kombu-kinpira: 12-07 に直し済み（9534876）。未認識で取得待ち
- kohaku-namasu-kombu: 12-07 公開・当日に登録。AI 初回 0/2。2夜目以降を見る
- kombu-cha-uses: 12-06 再クロール。12-13 夜以降に CTR を見る（既定）
- kombu-storage / kombu-water: 12-12 夜に見る（既定）。storage は AI の検索「常温 冷蔵 冷凍」に答えている
- kombu-oyatsu-guide: 12-07 に 12-06 の版が取得された。12-10 夜以降に GSC で「都こんぶ 酢こんぶ 違い」の CTR を見る
- oshaburi-kombu: 「おしゃぶり昆布 塩分」20・6.0位・0 が今夜初めて機会損失に入った。範囲は未確認 → 中・低
- how-to-make-dashi: 197・26.2位・0。12-15 夜に頭の語の順位を見る（既定）
- kombu-nutrition・gagome-kombu・おやつ系の「効果」「効能」: CLAUDE.md の方針で書かない（AI の検索「昆布 栄養 効果」「がごめ昆布 特徴 効能」「昆布 おやつ ダイエット 効果」に寄せない）

## 6. 伸びしろの観点（CLAUDE.md の6つ）で今夜拾ったもの

| 観点 | 今夜の気づき | next-actions |
| --- | --- | --- |
| 信頼性 | kobujime-hirame の「日持ち」は本文で「出典が無い」と書いているが FAQ に無い。安全に関わる問い（生の魚）なので、検索で来た人に届く形にしたい。kobujime・tororo-oboro・hare・kobujime-tai の健康・安全の注意は 11-07 の版のまま未取得 | 高1番（hirame の FAQ）。人の URL 検査に hare・kobujime・tai を残す |
| 構造化データ | /origin/hidaka の7日 12.6 → 10.1位。効き目かは言えない（再クロール日が取れない）。新しい型の追加は根拠待ち | index-status.ts の対象に /origin を入れるか（中） |
| 収益導線 | 外部アフィリ 19件で3夜同じ。入口はすべて商品ページ。記事を入口にしたクリック 3件のまま | 12-09 夜に 12-04 のカード移動の前後で分けて読む（既定）。六彩だしの説明文は人の判断 |
| 季節需要 | 年越し・七草・刻み昆布はクロール済み - 未登録が3夜、松前漬けは未取得、kobujime-hare は 11-07 から未取得。12月中旬の立ち上がりまで約1週間。おでんは季節の最中で7日 24 → 111 | 人の URL 検査の先頭を年越し・七草・hare・松前漬けに。節分・ひな祭りの資料探しは 12-10 ごろ（既定） |
| 技術SEO | 登録 39 → 40/55（kohaku-namasu が当日登録）。検出 ↔ 未認識の行き来が今夜も7本（揺れ）。URL 検査・GA4・AI 引用とも今夜はエラー0 | ai-citation-check.ts の集計行（検索/回・引用元/回）は5夜目の持ち越し |
| SNS | 年越しそば・七草がゆの投稿時期（12月中旬）が近い。どちらも Google に登録されていない。おでんは季節の最中 | 仕上げ枠が報告に出す（既定）。投稿は人 |

## 7. 記録

- `docs/inbox.md` の未処理は無し
- 12-06 夜の改善枠: oden-kombu の FAQ（af72f91）・kombu-kinpira の「とは」（9534876）。新規枠: kohaku-namasu-kombu（2765f8e）・kombu-recipes（0d0770f）。点検枠: 松前漬けと昆布巻きからなますへの本文リンク（257dc81）。ai-citation-check.ts の集計行は未着手
- 今夜コミットするのは docs だけ（analysis.md・ai-citation.*・index-status.*・next-actions.md）。記事の変更は無いので `npm run links` は対象外
- 集計は grep / sed で行った
