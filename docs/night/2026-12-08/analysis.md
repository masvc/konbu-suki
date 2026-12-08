# 分析（2026-12-08 夜・1枠目）

集計期間: Search Console 2026-11-07〜2026-12-05（28日。最新日が 12-04 → 12-05 に1日進んだ）。直近7日は 11-28〜12-05（前の7日 11-20〜11-27、`search-console.ts 7 pages --compare`）。
GA4 は 28daysAgo〜today。URL 検査は 2026-12-08 23:08 に取得（56本、API エラー0。最終クロールの時刻は UTC）。AI引用チェックは同じ夜に実行（54キーワード、1語2回、取得失敗0）。
`docs/inbox.md` の「未処理」は **なし**。`.stop` は無し。

指示文の前提（「33ページすべてが未検出」）は古い。GSC には28日で表示5,792が出ている。GSC・GA4・AI 引用の3つを根拠にした。比べる相手は 12-07 夜の analysis.md。

**AI引用チェックの1回目は、Bash の背景実行の既定の上限（10分）で 45/54 語のところで止められた（ファイルは書かれていない）。上限を40分にして最初から取り直した（約20分で終了）。** 今夜の ai-citation.* はこの2回目の実行1回分だけ。後の夜も、背景で回すときは timeout を延ばす。

## 先に結論

- GSC（28日）は **表示 5,409 → 5,792（+383）、クリック 109 → 116（+7）**、平均 11.0 → 10.9位。直近7日は **表示2,672・クリック50・9.8位**（前の7日 1,762・33・10.5位）
- インデックス: **登録 42/56。検出 - インデックス未登録 4件・クロール済み - インデックス未登録 3件**・未認識 7件・API エラー 0件。
  クロール済み - 未登録は **4夜続けて同じ3本**（kizami-kombu-nimono・toshikoshi-soba-dashi・nanakusa-gayu-dashi、3本とも 12-03 取得のまま）。**harihari-zuke（12-07 15:46 UTC）と sushi-meshi-kombu（12-08 公開・同日 08:07 UTC）が登録**。**kobujime-tai が 11-07 以来はじめて再クロール（12-08 06:16 UTC）**
- AI引用は **毎回引用4・一部だけ6・引用なし44**（54語、1回目の引用 6/54、検索/回 1.22・引用元/回 6.5、取得失敗0）。「引用なし → 毎回引用」は **0語**。打ち手の効果と言える語は0。
  **kobujime-tips は判定の2夜目も 0/2 → 「腐る・臭い」の版では AI 引用に効き目なし、として閉じる**
- **新しく見えたこと（1）: 新しい2本（sushi-meshi-kombu・kohaku-namasu-kombu）は、AI の検索が「役割 理由」「入れる 理由」を聞いているのに、範囲内に「役割」「理由」「なぜ」が0件。** どちらも登録済みで、引用元の顔ぶれは yahoo・note・個人ブログが中心（すし飯）。答えを足せば勝負できる側
- **新しく見えたこと（2）: GA4 で記事を入口にしたクリックが 3 → 5件。増えた2件は shiokombu-guide の記事内カード（article_product_click）**。楽天 rakuten_click も 10 → 11（/product/98）。外部アフィリは **Amazon 9・楽天 11（20件）**
- AI流入 10 → 11。増えた1件は **kizami-kombu-nimono（openai 経由・2PV・50秒）**。Google には登録されていない記事に ChatGPT 側から人が来た
- 今夜は数字の分析だけで、本文の健康・安全の記述は点検していない。新しく見つかった誤りは無い

## 1. Search Console

`seo-opportunities.ts` / `search-console.ts queries` / `pages` / `7 pages --compare` / `7 queries --page` を shiokombu-guide・oden-kombu・kobujime-hirame・kombu-seaweed-types で、`28 queries --page` を kombu-katsuo-dashi で。

| 項目 | 今期（11-07〜12-05） | 12-07 夜の窓（11-06〜12-04） |
| --- | ---: | ---: |
| クリック | **116** | 109 |
| 表示 | **5,792** | 5,409 |
| CTR | 2.0% | 2.0% |
| 平均掲載順位 | 10.9 | 11.0 |
| 直近7日 | 11-28〜12-05: **表示2,672・クリック50・9.8位**（前の7日 1,762・33・10.5位） | 11-27〜12-04: 2,567・47・9.7位 |
| CTR課題ページ（imp50+ & CTR<5%） | 22 | 21 |
| 順位改善チャンス（8〜20位 & imp30+） | 12 | 12 |
| クエリ機会損失（imp20+ & CTR<5% & 20位以内） | 7 | 8 |
| GSC未検出ページ | 17/70 | 18/69 |

- クエリ機会損失: 六彩だし 181・7.1位・6、**塩昆布 塩分 151・4.2位・1**、塩ふき昆布 塩昆布 違い 65・9.0位・0、塩昆布 塩分量 53・6.6位・0、利尻昆 35・18.4位・0、塩昆布 10g どれくらい 27・8.4位・1、おしゃぶり昆布 塩分 20・6.0位・0（12-08 に FAQ を足した。最終クロール 12-05 で未取得）
- 白板昆布が機会損失から外れた（28日 38表示・12.1位・2クリック、CTR 5.3%）
- **kombu-katsuo-dashi が CTR課題に初めて入った（28日 100表示・7.7位・0クリック）**。見えるクエリは計16表示だけ（昆布つゆ かつおつゆ 違い 4・味噌汁 昆布だし 鰹だし どっち 2・使い分け 2・かつお昆布だし 3 ほか）。「味噌汁」「使い分け」は本文の表と FAQ で答えている。「つゆ」は市販のめんつゆの比較で、記事の意図とずれる
- コンテンツギャップは今夜も「六彩だし」1件だけ（181表示・7.1位・6クリック）

### ページ（28日・直近7日）

| ページ | 28日（11-07〜12-05） | 直近7日（11-28〜12-05）／前の7日 | 最終クロール |
| --- | --- | --- | --- |
| /guide/shiokombu-guide | **958・6.8位・6（CTR 0.6%）** | **435・7.5位・4（CTR 0.9%）／313・6.1位・2** | 12-01 |
| /guide/kombu-storage | 471・8.4位・4（CTR 0.8%） | 7日の上位30に無し | 12-02 |
| /product/259（六彩だし） | 398・7.0位・19 | 189・6.4位・11／97・6.1位・4 | - |
| /guide/kombu-water | 297・9.4位・2（CTR 0.7%） | 上位30に無し | 11-26（12-05 の title は未取得） |
| /guide/kombu-oyatsu-guide | 285・7.6位・4（CTR 1.4%） | 上位30に無し | 12-07 |
| **/guide/kobujime-hirame** | 249・11.6位・2 | **130・8.1位・1（CTR 0.8%）／79・10.0位・0** | 12-02（12-08 の FAQ は未取得） |
| /guide/how-to-make-dashi | 207・26.3位・0 | - | 12-05 |
| /guide/shiraita-kombu | 197・8.7位・8（CTR 4.1%） | 197・8.7位・8（新） | 11-29 |
| /category/shiokombu | 162・9.3位・3 | 72・9.6位・0／52・8.8位・2 | - |
| /guide/kombu-cha-uses | 150・7.3位・0 | - | 12-06 |
| **/guide/oden-kombu** | 149・8.9位・1（CTR 0.7%） | **115・9.1位・1（CTR 0.9%）／34・8.1位・0** | 12-06（12-07 の FAQ は未取得） |
| /guide/kombu-seaweed-types | 121・8.0位・2 | 101・7.9位・2（CTR 2.0%）／20・8.0位・0 | 11-26（12-08 の FAQ は未取得） |
| /origin/hidaka | 113・15.2位・1 | 53・11.4位・1／30・11.9位・0 | - |
| /guide/kombu-katsuo-dashi | **100・7.7位・0** | 上位30に無し | 12-01 |
| /guide/oshaburi-kombu | 91・5.7位・1 | 44・5.3位・1 | 12-05（12-08 の FAQ は未取得） |
| /guide/kobujime-tips | 96・5.0位・6（CTR 6.3%） | 上位30に無し | 12-05 |

### 7日のクエリ（見えるもの）

- **shiokombu-guide（7日 435表示）:** 量を聞く問いが大半。「塩昆布5グラム どれくらい」27・8.5位、「塩昆布 10g どれくらい」23・8.2位・1、「塩昆布10gはどのくらい」12・7.5位、「5グラムどのくらい」7、「6g どれくらい」6、「10グラム どれくらい」5、「5g どのくらい」5 ほか（**5g・6g・10g の量の問い 計約90表示**）。塩分の語は「塩昆布 塩分」48・5.2位、「塩分量」17・4.8位、「大さじ 1 塩分」8・3.0位、「ひとつまみ 塩分」8・4.5位。
  かさ（10gが大さじ何杯か）は 12-03 に「資料が無い」として閉じた。量の問いは表示の柱で、資料が無いままでは CTR は動かない → 「人の判断」に実測の可否を置く
- **oden-kombu（7日 115表示）:** 見えるのは計13表示（結び昆布 だし昆布 違い 4・8.8位、結ばない 3・8.3位＋結ば ない 1、入れる タイミング 2、結び方 2・50.0位、種類 1、そのまま 1）。12-07 の FAQ（結ばない）は未取得。title の向きは今夜も決められない
- **kobujime-hirame（7日 130表示）:** 日持ち 2・8.0位、の日持ち 3・10.3位、何日 1・3.0位、時間 2・9.5位、昆布締め 5・3.4位 ほか。12-08 の FAQ（日持ち）は未取得
- **kombu-seaweed-types（7日 101表示）:** わかめとのりの違い 6・9.5位、ひじきと昆布の違い 5・3.0位・1、ひじき こんぶ 違い 4・1.3位、のり わかめ 違い 3・22.7位。12-08 の FAQ（わかめとのり）は未取得

## 2. GA4

`ga4-report.ts` / `ai-quality.ts` / `ai-traffic.ts`。

| 項目 | 28日 | 12-07 夜 |
| --- | ---: | ---: |
| アクティブユーザー | 265 | 256 |
| セッション | 284 | 274 |
| PV | 363 | 350 |
| エンゲージセッション | 140 | 137 |
| Organic Search | 214セッション（google 128・yahoo 60・bing 17・openai 9） | 201 |
| Direct | 64（エンゲージ9） | 65 |
| **AI流入** | **11（openai 10・chatgpt.com 1）** | 10 |

- AI流入 10 → 11。増えた1件は **/guide/kizami-kombu-nimono（2PV・50秒・エンゲージあり）**。Google ではクロール済み - 未登録の記事
- AI流入のランディング: kobujime-hirame 4（すべて0秒）・/category/kombucha・kizami-kombu-nimono・kobujime-hare（0秒）・kobujime-tai（91秒）・kombu-production・matsumaezuke（80秒）・/product/7。CTA 0
- AI流入 vs 検索: PV/セッション 1.09 vs 1.24、平均滞在 27秒 vs 87秒、エンゲージ率 45.5% vs 60.5%
- 記事ページの PV は最大14（shiokombu-guide 14・45秒）。shiraita-kombu 13・kobujime-vegetables 11（116秒）・kobujime-hirame 9・kombu-diet-oyatsu 9・kombu-water 8（113秒）・kobujime-tips 7・kombu-oyatsu-guide 7・kombu-nutrition 6（142秒）・kombu-comparison 5（Google 未認識）
- トップ / は 56PV・52ユーザー・滞在4秒・直帰90%（前夜と同じ傾向。判断しない）

### アフィリリンクのクリック（CTA_EVENTS）

楽天と Amazon は別に取れた（`ai-quality.ts` の [2b]・[2c]・[2d]。CTA_EVENTS は `scripts/lib/analytics-constants.ts`）。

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
| **rakuten_click** | **/product/98** | /product/98 | **1（新）** |
| **計（外部のアフィリ）** | | | **Amazon 9・楽天 11（20件）**（12-07 夜 19件） |
| **article_product_click（記事内カード → 商品ページ）** | **/guide/shiokombu-guide** | 同じ | **2（新）** |
| article_product_click | /guide/kombu-diet-oyatsu | 同じ | 1 |
| article_product_click | /guide/oshaburi-kombu | 同じ | 1 |
| article_rakuten_search（記事末尾の楽天検索リンク） | /guide/shiraita-kombu | 同じ | 1 |

前期間比（[2d]。今期 28daysAgo〜today / 前期間 57daysAgo〜29daysAgo）: amazon_click 9（前0）・rakuten_click 11（前0）・article_product_click 4（前0）・article_rakuten_search 1（前0）。Amazon 計 9・楽天計 12（記事の検索リンクを含む）。

- **記事を入口にしたクリックは 3 → 5件**。増えたのは shiokombu-guide のカード2件で、表示が最大の記事からはじめてクリックが出た。カードから商品ページへ進んだ後の外部クリックに繋がったかは、このイベントの組み合わせでは追えない
- 外部のアフィリ20件の入口はすべて商品ページのまま
- 12-09 夜に 12-04 のカード移動（29978ff）の前後で分けて読む（既定）

## 3. インデックス（URL 検査 API）

`index-status.ts` → [index-status.md](index-status.md)。56本、API エラー0。

| 状態 | 今夜（12-08 23:08） | 12-07 夜 |
| --- | ---: | ---: |
| 送信して登録されました | **42** | 40 |
| **検出 - インデックス未登録** | **4** | 5 |
| **クロール済み - インデックス未登録** | **3** | 3 |
| URL が Google に認識されていません | 7 | 7 |
| 取得できず（API エラー） | 0 | 0 |
| 計 | 56 | 55 |

- **検出 - インデックス未登録 4件**（まだ取得されていない。待てば進む側）: asazuke-kombu（未認識から）・kubu-irichi（未認識から）・kobujime-iwashi-katsuo（未認識から）・otsumami-kombu。どれも最終クロールは「未」
- **クロール済み - インデックス未登録 3件**（中身を見たうえで見送られた。記事の強化が効く側）: **kizami-kombu-nimono・toshikoshi-soba-dashi・nanakusa-gayu-dashi**（3本とも 12-03 04:01〜04:02 UTC 取得のまま、**4夜同じ**）。12-04〜12-06 の強化はどれも未取得。本文をさらに足しても取得されなければ評価されないので、ここは **人の URL 検査がいちばん効く**
- 未認識 7件: kombu-kinpira・senmaizuke-kombu・matsumaezuke・miyako-kombu・**kombu-life-cycle（検出から）・kombu-processed-foods（検出から）・kombu-comparison（検出から）**。どれも最終クロールは「未」。検出 ↔ 未認識の行き来は今夜も6本（揺れ）
- 新しく登録・取得されたもの: **harihari-zuke（検出 → 登録、12-07 15:46 UTC）**・**sushi-meshi-kombu（12-08 公開、同日 08:07 UTC に登録）**・**kobujime-tai（11-07 → 12-08 06:16 UTC。11-23 の安全の注意を足した版が初めて取得された）**
- 最終クロールが 11-07 のまま: kobujime-hare・kobujime・tororo-oboro・how-to-choose-kombu・kombu-types・kombu-nutrition・kombu-recipes・kombu-history・kombu-production。yudofu-kombu は 11-13
- 優先5本（自動）: kombu-processed-foods・matsumaezuke・kombu-comparison・toshikoshi-soba-dashi・senmaizuke-kombu

## 4. AI引用チェック

`ai-citation-check.ts` → [ai-citation.md](ai-citation.md) / [ai-citation.json](ai-citation.json) / [ai-citation-diff.md](ai-citation-diff.md)。
「酢飯 昆布」（12-08 公開の sushi-meshi-kombu）が targetQuery から自動で入った（53 → 54語）。初回 0/2。取得失敗0。

**毎回引用 4・一部だけ 6・引用なし 44。1回目の引用 6/54。検索/回 1.22・引用元/回 6.5（jq で手計算。12-02 以後の基準と同じ水準）。トークン 82,283（108回）。**

| 夜 | 毎回引用 | 一部だけ | 引用なし |
| --- | ---: | ---: | ---: |
| 12-05 | 3 | 2 | 46 |
| 12-06 | 4 | 2 | 46 |
| 12-07 | 2 | 6 | 45 |
| 12-08 | **4** | **6** | **44** |

### 前夜比（diff）

- 引用なし → 毎回引用: **0語**。毎回引用 → 引用なし: 0語。2夜続けて毎回引用（新しく）: 0語
- 毎回引用が続く語: **野菜 昆布締め・サーモン 昆布締め（12-05 から4夜すべて 2/2）**。クーブジューシーは 0/2 → 2/2 → 1/2 → 2/2、昆布 おやつ ダイエット は 2/2 → 1/2 → 1/2 → 2/2（揺れの範囲）
- 引用なし → 一部だけ（揺れとして扱う）: **おでん 昆布 0/2 → 1/2（5夜目で初）**・**ヒラメ 昆布締め 0/2 → 1/2（6夜目で初。12-08 の FAQ は未取得なので効き目ではない）**・**昆布だし 鰹だし 違い 0/2 → 1/2**・はりはり漬け 0/2 → 1/2（12-07 登録の後）
- 一部だけ → 引用なし: 白板昆布 1/2 → 0/2、おしゃぶり昆布 おすすめ 1/2 → 0/2（揺れ）
- **kobujime-tips（12-06 の版がクロール済み）は「昆布締め 失敗」0/2 が2夜。判定は「効き目なし」で閉じる。** AI の検索は「失敗 しょっぱい 腐る」「原因 対策」「塩辛い 傷む」で、本文は答えている（12-07 夜に確認）。引用元は tankuma・rakuten・yahoo・serai の4つで少ない
- **kohaku-namasu-kombu（12-07 登録）は 0/2 が2夜。** AI の検索「なます 昆布 入れる 理由 地域」に対し、範囲内（196〜307行）に「理由」「なぜ」「役割」が **0件**（「郷土料理」はある）

### 引用されていない語のうち、競合の顔ぶれと AI が投げた検索クエリへの答え

範囲内（`src/lib/guides.ts` の各記事の行範囲）を grep で数えた。

| 狙う語 | 記事 | 引用元（今夜） | AI の検索クエリ | 記事が答えているか |
| --- | --- | --- | --- | --- |
| **酢飯 昆布** | sushi-meshi-kombu | **3: yahoo・note・sekaigohan** | 「**酢飯 昆布 役割 理由**」 | **答えていない。範囲内（77〜195行）に「役割」「理由」「なぜ」0件。** 量・入れる時・取り出すかは答えている。12-08 登録。引用元が弱い（Q&A・個人の投稿）ので、答えを足せば取りに行ける |
| **なます 昆布** | kohaku-namasu-kombu | 8: oishi-kenko・shoki-bai・kombu.or.jp・kurashiru・youtube・rakuten・sirogohan・tokyo-gas | 「**入れる 理由 地域**」「昆布なます 郷土料理」 | **「理由」は0件**。地域（農水省の5品の県名）・郷土料理は答えている。正月の記事で12月後半に需要 |
| 年越しそば だし | toshikoshi-soba-dashi | 10: tokiwa-an・ukiya・bunraku-soba・kikkoman・sirogohan・sobadokoro-sarashina ほか | 「関東 関西 違い」「出汁 基本」 | 12-05 の版で答えている。**クロール済み - 未登録（12-03 の版）が4夜** |
| 七草がゆ だし | nanakusa-gayu-dashi | 7: kubara・odashi.com・odashi.co.jp・yamaki・ninben ほか | 「**出汁 何を使う**」 | 12-06 の「どの昆布」で答えている。**クロール済み - 未登録が4夜**。引用元はだしメーカー |
| 刻み昆布 煮物 | kizami-kombu-nimono | 3: youtube・kurakon・yutori | 「定番 レシピ コツ」 | 12-05 のコツの版で答えている。**クロール済み - 未登録が4夜**。GA4 で openai 経由1（50秒） |
| 正月 昆布締め | kobujime-hare | 9: croissant-online・kyounoryouri・tankuma・japanpost ほか | 「おせち 昆布締め 意味」 | FAQ 2問で答えている。**最終クロール 11-07**（1か月動かない） |
| 松前漬け 作り方 | matsumaezuke | 7: kyounoryouri・kagome・kikkoman・delishkitchen・kurashiru ほか | 「作り方 基本 簡単」 | 答えている。**一度も取得されていない（未認識）** |
| 湯豆腐 昆布 | yudofu-kombu | 6: olive-hitomawashi・yahoo・note・ameblo・quora・umami-labo | 「役割 理由」「**敷き昆布**」 | 「役割」「理由」はある（2151〜2223行に5件）。「水から」は 12-08 に FAQ を足した（未取得、最終 11-13） |
| おでん 昆布 | oden-kombu | 3: kurashiru・anmar・youtube | 「種類 結び昆布 おすすめ」「食べ方」 | 答えている。今夜 1/2（揺れ）。12-07 の FAQ は未取得 |
| ヒラメ 昆布締め | kobujime-hirame | 8: delishkitchen・serai・yutori・aomori-tourism ほか | 「特徴 作り方」「要点」 | 答えている。今夜 1/2（揺れ）。12-08 の FAQ は未取得 |
| 昆布 きんぴら | kombu-kinpira | 9: gyoren・pal-system・fujicco・kurakon ほか | 「とは」「レシピ 特徴」 | 12-07 に「とは」を足した。未認識（未取得） |
| 塩昆布 使い方 | shiokombu-guide | 5: mynavi・youtube・delishkitchen・kurakon・kurashiru | 「使い方 レシピ 定番」 | 答えている。GSC の柱は量の問い（上記） |

全体で引かれたのは 毎回引用の4語と一部だけの6語で、**どれも Google に登録済みの記事**（otsumami は別ページの oyatsu-guide）。未登録の14本は1回も引かれていない。12-07 夜までと同じく、**登録が AI 引用の前提**になっている。

## 5. 伸びしろのある記事トップ10

| # | 記事 | 打ち手 | 根拠の数字 |
| --- | --- | --- | --- |
| 1 | **sushi-meshi-kombu** | **次の改善枠**: 「すし飯になぜ昆布を入れて炊くのか」を結論の節か FAQ に1問。答えは記事・サイトに既にある出典の範囲（日本昆布協会「だし・うま味について」の昆布のうま味＝グルタミン酸、農水省の資料）だけ。味が良くなるなどの断定はしない。すし飯に昆布を入れる理由を直接書いた資料が無ければ「理由を書いた資料は確かめられなかった」と書き、うま味の成分の事実だけを置く | **AI で引用されていない・競合が引用されている**: 0/2（初回）。**AI の検索「酢飯 昆布 役割 理由」に範囲内0件**。引用元は yahoo・note・sekaigohan の3つだけ（公的資料もメーカーも無い）。12-08 に登録済みなので、足せば次のクロールで取られる。ひな祭り（3月）のちらし寿司の需要の前 |
| 2 | **kohaku-namasu-kombu** | 次の改善枠: FAQ「なますに昆布を入れるのはなぜですか」。同じく協会のうま味の資料の範囲と、記事にある「定番のなますには入らない」事実だけ。「地域」は農水省の5品の県名で答えている | **AI 0/2 が2夜**（登録 12-07）。AI の検索「**なます 昆布 入れる 理由 地域**」に範囲内「理由」0件。引用元8（kombu.or.jp・kurashiru・sirogohan・oishi-kenko ほか）。正月の記事で、需要は12月後半 |
| 3 | **toshikoshi-soba-dashi** | **人の URL 検査（最優先）**。本文は触らない | **クロール済み - インデックス未登録が4夜**（12-03 の版。12-05 の関東と関西は未取得）。年越しそばの検索は12月中旬から31日に集中し、残り約1週間で立ち上がる。AI 0/2（引用元10、そば店中心）。AI の検索「関東 関西 違い」には今の版で答えている |
| 4 | **nanakusa-gayu-dashi** | 人の URL 検査。本文は触らない | **クロール済み - インデックス未登録が4夜**（12-06 の「どの昆布」は未取得）。AI の検索「出汁 何を使う」に今の版で答えている。引用元7（だしメーカー） |
| 5 | **kizami-kombu-nimono** | 人の URL 検査 | **クロール済み - インデックス未登録が4夜**。AI 0/2（引用元3: youtube・kurakon・yutori と少ない）。**GA4 で openai 経由の流入1（2PV・50秒）**＝Google に無くても読まれている |
| 6 | **kobujime-hare** | 人の URL 検査（季節） | **最終クロール 11-07 で1か月動かない**。正月の記事。AI「正月 昆布締め」0/2（引用元9）。AI の検索「おせち 昆布締め 意味」には FAQ 2問で答えている。同じ日に止まっていた kobujime-tai は 12-08 に再クロールされた |
| 7 | **shiokombu-guide** | 本文は触らない（かさの資料は無い）。**実測して載せるかを人の判断に上げる** | **表示は多いが CTR が低い**: 28日 958・6.8位・6（CTR 0.6%、CTR課題の先頭）、7日 435・7.5位・4。**長い質問型クエリへの答えが無い**: 「5g・6g・10g どれくらい」が7日で計約90表示・7〜10位。12-03 に公的資料が無いとして閉じた。**記事内カードのクリック2件（初）** |
| 8 | **oden-kombu** | 触らない。**12-09 夜**に title の条件をもう一度見る（既定） | **表示は多いが CTR が低い**: 7日 **115表示（前の7日 34）・9.1位・CTR 0.9%** で2夜続けて条件に当たる。見えるクエリは13表示で向きは決められない。AI 0/2 → 1/2（揺れ） |
| 9 | **kobujime-hirame** | 触らない。12-08 の FAQ（日持ち）の取得を待ち、**12-14 夜ごろ**に title を決める（既定） | **表示は多いが CTR が低い**: 7日 **130表示・8.1位・CTR 0.8%**。「日持ち」「何日」計6表示。AI 0/2 → 1/2（6夜目で初、FAQ 未取得なので揺れ）。AI 流入4セッションはすべて0秒 |
| 10 | **kombu-katsuo-dashi** | 触らない。**12-12 夜**に7日の数字を見て、title の条件（7日100以上・10位以内・CTR 2%未満）に当たれば考える | **表示は多いが CTR が低い**: 28日 **100表示・7.7位・クリック0** で CTR課題に初めて入った。見えるクエリ16表示のうち「味噌汁 どっち」「使い分け」は本文の表と FAQ で答えている。AI 0/2 → 1/2（引用元 yamaki・brita・sincerite ほか） |

記事ではないが、**/product/259（六彩だし）** は 398表示・7.0位・19クリック、7日 189・6.4位・11、Amazon 3。説明文の取り込みは DB 書き込みなので人の判断（既出）。
**/origin/hidaka** は7日 53・11.4位・1（前の7日 30・11.9位）。ItemList の効き目かは言えない（前夜と同じ）。

### トップ10から外したもの

- kobujime-tips: AI 引用の判定は2夜とも 0/2 で「効き目なし」として閉じた。GSC は 96・5.0位・CTR 6.3% で困っていない
- kombu-seaweed-types: 12-08 に FAQ を足した（未取得）。7日 CTR 2.0% で条件の境目。取得後に見る
- oshaburi-kombu・yudofu-kombu: 12-08 に FAQ を足した（未取得）
- kombu-kinpira・matsumaezuke・senmaizuke-kombu・miyako-kombu ほか未認識の7本: 本文は答えている。取得待ち（人の URL 検査の並びに入れる）
- kombu-storage / kombu-water: 12-12 夜に見る（既定）。storage は AI の検索「保存方法 要点」に答えている
- kombu-oyatsu-guide: 12-07 に取得。12-10 夜以降に「都こんぶ 酢こんぶ 違い」の CTR を見る（既定）
- how-to-make-dashi: 207・26.3位・0。12-15 夜に頭の語の順位を見る（既定）
- kombu-nutrition・gagome-kombu・おやつ系の「効果」「効能」: CLAUDE.md の方針で書かない

## 6. 伸びしろの観点（CLAUDE.md の6つ）で今夜拾ったもの

| 観点 | 今夜の気づき | next-actions |
| --- | --- | --- |
| 信頼性 | 新しい2本は「なぜ昆布を入れるのか」に答えていない。答えるなら出典の範囲だけで、味の断定をしない（事実と提案を分ける）。kobujime-tai の安全の注意の版が初めて取得された。kobujime・tororo-oboro・hare は 11-07 の版のまま | 高2・3番。人の URL 検査に hare・kobujime・tororo-oboro を残す |
| 構造化データ | 新しい型の根拠は今夜も無い。sushi-meshi-kombu・kohaku-namasu-kombu は量の早見表と手順がある型で、Recipe に近いが、分量が資料ごとに違い1品のレシピではない | 足さない（記録だけ） |
| 収益導線 | **記事を入口にしたクリック 3 → 5件（shiokombu-guide のカード2件が初）**。外部アフィリ 19 → 20件（楽天 /product/98 が初） | 12-09 夜に 12-04 のカード移動の前後で読む（既定） |
| 季節需要 | 年越し・七草・刻み昆布はクロール済み - 未登録が4夜。年越しは残り約1週間で需要が立ち上がる。kobujime-hare は 11-07 から未取得。ひな祭り（3月3日）のちらし寿司は 1月下旬〜2月に検索が立ち上がる見込みで、sushi-meshi-kombu が受け皿になる | 人の URL 検査の先頭を年越し・七草・hare に。節分・ひな祭りの資料探しは 12-10 ごろ（既定）に sushi-meshi-kombu との関係を足す |
| 技術SEO | 登録 40 → 42/56（harihari・sushi-meshi）。URL 検査・GA4 はエラー0。**AI引用チェックが Bash の背景実行の既定の上限10分を超える（約20分）**。集計行（検索/回・引用元/回）は7夜目の持ち越し | 高1番（集計行）。背景で回すときは timeout を延ばす（後の夜の分析枠向けの注記） |
| SNS | 年越しそば・七草がゆの投稿時期（12月中旬）が近い。どちらも Google に登録されていない。おでんは季節の最中（7日 34 → 115） | 仕上げ枠が報告に出す（既定）。投稿は人 |

## 7. 記録

- `docs/inbox.md` の未処理は無し
- 12-07 夜の改善枠: kobujime-hirame の FAQ（e0dbff8）・kombu-seaweed-types の FAQ（1d2e66f）。ai-citation-check.ts の集計行は6夜目の未着手。新規枠: sushi-meshi-kombu（a13fc81）・yudofu の「水から」（a6e9df7）・oshaburi の塩分（bb00be2）。点検枠: すし飯の昆布への本文リンク2本（abd4b31）
- 今夜コミットするのは docs だけ（analysis.md・ai-citation.*・index-status.*・next-actions.md）。記事の変更は無いので `npm run links` は対象外
- 集計は grep / jq で行った
