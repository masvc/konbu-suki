# 分析（2026-12-09 夜・1枠目）

集計期間: Search Console 2026-11-08〜2026-12-06（28日。最新日が 12-05 → 12-06 に1日進んだ）。直近7日は 11-29〜12-06（前の7日 11-21〜11-28、`search-console.ts 7 pages --compare`）。
GA4 は 28daysAgo〜today と、記事内カードの位置の変更（12-04）の前後（11-25〜12-03 / 12-04〜12-09）。URL 検査は 2026-12-09 23:08 に取得（57本、API エラー0。最終クロールの時刻は UTC）。AI引用チェックは同じ夜に実行（55キーワード、1語2回、取得失敗1回）。
`docs/inbox.md` の「未処理」は **なし**。`.stop` は無し。

指示文の前提（「33ページすべてが未検出」）は古い。GSC には28日で表示6,164が出ている。GSC・GA4・AI 引用の3つを根拠にした。比べる相手は 12-08 夜の analysis.md。

AI引用チェックは Bash の背景実行で timeout を延ばして（60分）回し、1回で終わった（止められなかった）。

## 先に結論

- **本番（Amplify）は今夜 23:00 すぎの時点でも 12-09 01:02 以降のコミットを反映していない。** web-fetch で `/guide/sujime-kombu` が 404、`/guide/sushi-meshi-kombu` は「2026-12-08 更新」の版で「アニサキス」「なぜ」が0件。手元の `npm run build` は2回目で通る（1回目は Next のアップグレード推奨で止まる既知の動き）ので、コードがビルドできないことが原因とは言えない。**健康・安全の注意（アニサキス）が本番に出ていない状態が約22時間続いている** → 人の確認が最優先
- GSC（28日）は **表示 5,792 → 6,164（+372）、クリック 116 → 122（+6）**、平均 10.9位。直近7日（11-29〜12-06）は **表示2,784・クリック47・10.3位**（前の7日 1,891・39・10.3位）
- インデックス: **登録 42/57。検出 - インデックス未登録 5件・クロール済み - インデックス未登録 3件**・未認識 7件・API エラー 0件。
  クロール済み - 未登録は **5夜続けて同じ3本**（kizami-kombu-nimono・toshikoshi-soba-dashi・nanakusa-gayu-dashi、12-03 取得のまま）。
  **kobujime-hare が 11-07 以来はじめて再クロール（12-09 01:36 UTC）**。ほかに hirame（12-08 の FAQ の版）・kombu-water（12-05 の title の版）・shiokombu-guide・kombu-storage・tororo-oboro・how-to-choose-kombu・kombu-nutrition が再クロールされた
- AI引用は **毎回引用3・一部だけ4・引用なし48**（55語、1回目の引用 6/55、検索/回 1.25・引用元/回 6.7、取得失敗1回）。「引用なし → 毎回引用」は **0語**。打ち手の効果と言える語は0。
  **sushi-meshi-kombu がはじめて 1/2**。ただし Google が持っているのは 12-08 の版（「なぜ昆布」の直しの前）で、直しは本番にも出ていない → 揺れとして読む
- **oden-kombu は title の条件に3夜続けて当たった（7日 108表示・9.1位・CTR 0.9%）。title は変えない。** 見えるクエリは14表示だけで、いちばん多い「結び昆布 だし昆布 違い」（6表示・8.8位）に答える FAQ が無い → 改善枠で FAQ 1問
- 記事内カード（12-04 の位置の変更）の前後: 記事を入口にしたクリックは **前 2件（9日）・後 3件（6日）**。数が少なすぎて判断しない
- 今夜は数字の分析だけで、本文の健康・安全の記述は点検していない。新しく見つかった誤りは無い（本番に出ていない注意は上のとおり）

## 1. Search Console

`seo-opportunities.ts` / `search-console.ts queries` / `pages` / `7 pages --compare` / `7 queries --page` を oden-kombu・shiokombu-guide・kobujime-hirame で。

| 項目 | 今期（11-08〜12-06） | 12-08 夜の窓（11-07〜12-05） |
| --- | ---: | ---: |
| クリック | **122** | 116 |
| 表示 | **6,164** | 5,792 |
| CTR | 2.0% | 2.0% |
| 平均掲載順位 | 10.9 | 10.9 |
| 直近7日 | 11-29〜12-06: **表示2,784・クリック47・10.3位**（前の7日 1,891・39・10.3位） | 11-28〜12-05: 2,672・50・9.8位 |
| CTR課題ページ（imp50+ & CTR<5%） | 24 | 22 |
| 順位改善チャンス（8〜20位 & imp30+） | 14 | 12 |
| クエリ機会損失（imp20+ & CTR<5% & 20位以内） | 7 | 7 |
| GSC未検出ページ | 18/71 | 17/70 |

- クエリ機会損失: 六彩だし 182・7.1位・7、**塩昆布 塩分 157・4.2位・1**、塩ふき昆布 塩昆布 違い 71・9.0位・0、白板昆布 55・12.2位・2、利尻昆 37・18.1位・0、塩昆布 10g どれくらい 31・8.5位・1、おしゃぶり昆布 塩分 21・6.2位・0
- 白板昆布が機会損失に戻った（12-08 夜は外れていた。55表示・CTR 3.6%。境目の揺れ）
- コンテンツギャップは今夜も「六彩だし」1件だけ（182表示・7.1位・7クリック）
- 直近7日のクリックは 50 → 47。窓が1日動いただけなので、落ちたとは読まない

### ページ（28日・直近7日）

| ページ | 28日（11-08〜12-06） | 直近7日（11-29〜12-06）／前の7日 | 最終クロール |
| --- | --- | --- | --- |
| /guide/shiokombu-guide | **1,020・6.8位・6（CTR 0.6%）** | **439・7.6位・3（CTR 0.7%）／351・6.1位・3** | **12-09（新）** |
| /guide/kombu-storage | 495・8.2位・4（CTR 0.8%） | 7日の上位30に無し | **12-09（新）** |
| /product/259（六彩だし） | 403・7.0位・20 | 173・6.7位・9／116・5.3位・7 | - |
| /guide/kombu-water | 322・9.1位・2（CTR 0.6%） | 上位30に無し | **12-08（新。12-05 の title の版）** |
| /guide/kombu-oyatsu-guide | 299・7.5位・4（CTR 1.3%） | 上位30に無し | 12-07 |
| /guide/kobujime-hirame | 265・11.2位・2 | **136・7.8位・0（CTR 0%）** | **12-09（新。12-08 の FAQ の版）** |
| /guide/shiraita-kombu | 248・8.8位・9（CTR 3.6%） | 248・8.8位・9（前の7日は上位に無し） | 11-29 |
| /guide/how-to-make-dashi | 216・27.7位・0 | - | 12-05 |
| /category/shiokombu | 169・9.4位・3 | 75・9.8位・0／54・8.7位・2 | - |
| /guide/kombu-cha-uses | 169・7.3位・0 | - | 12-06 |
| **/guide/oden-kombu** | 159・9.1位・1（CTR 0.6%） | **108・9.1位・1（CTR 0.9%）／51・9.0位・0** | 12-06（12-07 の FAQ は未取得） |
| /guide/kombu-seaweed-types | 121・8.0位・2 | 86・6.7位・1（CTR 1.2%）／35・11.1位・0 | 11-26（12-08 の FAQ は未取得） |
| /origin/hidaka | 117・14.9位・1 | 45・11.7位・1／40・11.1位・0 | - |
| /guide/kombu-katsuo-dashi | 111・8.8位・0 | 上位30に無し | 12-01 |
| /guide/oshaburi-kombu | 94・5.8位・1 | 42・5.4位・1／42・6.2位・0 | 12-05（12-08 の FAQ は未取得） |
| /guide/kobujime-tips | 101・4.9位・7（CTR 6.9%） | 36・4.8位・1 | 12-05 |

### 7日のクエリ（見えるもの）

- **oden-kombu（7日 108表示）:** 見えるのは計14表示。**結び昆布 だし昆布 違い 6・8.8位**、結ばない 4＋結ば ない 1（8.8〜10.0位）、種類 1、そのまま 1、早煮昆布 おでん 1（46位）。
  FAQ は8問あるが「結び昆布とだし昆布の違い」を直接聞く問いは無い（本文には「だしを取る役と、結び昆布として具になる役を兼ねる」「沸騰直前に取り出して1cm幅に切って結ぶ」がある）。title の条件（7日100以上・10位以内・CTR 2%未満）には **12-07・12-08・12-09 の3夜続けて当たる**が、見えるクエリが表示の13%しか無く、title の向きは今夜も決められない。**title は変えず、いちばん多い問いに FAQ で答える**（既にある本文と協会のレシピの範囲）
- **shiokombu-guide（7日 439表示）:** 量を聞く問いが今夜も柱。5g・6g・10g・3g の「どれくらい」計約96表示（5グラム どれくらい 27・8.4位、10g どれくらい 25・8.4位・1、10gはどのくらい 14、5グラムどのくらい 9 ほか）。塩分の語は「塩昆布 塩分」49・5.1位・0、「塩分量」18・4.8位、「大さじ 1 塩分」8・3.0位、「ひとつまみ 塩分」6・4.5位。**塩ふき昆布との違い**は計21表示・8.8〜9.7位で、title と FAQ で答えている。
  かさ（10gが大さじ何杯か）は 12-03 に「資料が無い」として閉じたまま。12-09 08:10 UTC に再クロールされたので、取得後の7日を **12-16 夜**に見る
- **kobujime-hirame（7日 136表示・7.8位・0クリック）:** 日持ち 2＋の日持ち 3＋何日 3（計8表示）、時間 2＋1、昆布締め 5 ほか。**12-08 の FAQ（日持ち）の版が 12-09 01:48 UTC に取得された。** 取得後の7日がそろうのは GSC の最新日が 12-16 になってから → **12-19 夜ごろ**に title を決める

## 2. GA4

`ga4-report.ts` / `ai-quality.ts`（28日と、12-04 の前後の2つ）/ `ai-traffic.ts`。

| 項目 | 28日 | 12-08 夜 |
| --- | ---: | ---: |
| アクティブユーザー | 275 | 265 |
| セッション | 295 | 284 |
| PV | 374 | 363 |
| エンゲージセッション | 148 | 140 |
| Organic Search | 222セッション（google 130・yahoo 62・bing 20・openai 9） | 214 |
| Direct | 67（エンゲージ9） | 64 |
| **AI流入** | **11（openai 10・chatgpt.com 1）** | 11 |

- AI流入は 11 のまま。ランディング: kobujime-hirame 4（すべて0秒）・/category/kombucha・**kizami-kombu-nimono（3PV・1,139秒）**・kobujime-hare（0秒）・kobujime-tai（91秒）・kombu-production・matsumaezuke（80秒）・/product/7。CTA 0
- AI流入 vs 検索: PV/セッション 1.18 vs 1.24、平均滞在 126秒 vs 90秒（kizami の1件で引き上がった）、エンゲージ率 45.5% vs 61.8%
- 記事ページの PV は最大15（shiokombu-guide 15・46秒）。shiraita-kombu 13・kobujime-vegetables 11（116秒）・kobujime-hirame 10・kombu-diet-oyatsu 9・kombu-water 8（113秒）・kobujime-tips 7・kombu-oyatsu-guide 7・kombu-nutrition 6（142秒）・kombu-comparison 5（Google 未認識）・kubu-jushi 5（487秒）
- トップ / は 55PV・51ユーザー・滞在4秒・直帰90%（前夜と同じ傾向。判断しない）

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
| **rakuten_click** | **/product/182** | /product/182 | **1（新）** |
| rakuten_click | /product/66 | /product/66 | 1 |
| rakuten_click | /product/98 | /product/98 | 1 |
| **計（外部のアフィリ）** | | | **Amazon 9・楽天 12（21件）**（12-08 夜 20件） |
| article_product_click（記事内カード → 商品ページ） | /guide/shiokombu-guide | 同じ | 2 |
| article_product_click | /guide/kombu-diet-oyatsu | 同じ | 1 |
| article_product_click | /guide/oshaburi-kombu | 同じ | 1 |
| article_rakuten_search（記事末尾の楽天検索リンク） | /guide/shiraita-kombu | 同じ | 1 |

前期間比（[2d]。今期 28daysAgo〜today / 前期間 57daysAgo〜29daysAgo）: amazon_click 9（前0）・rakuten_click 12（前0）・article_product_click 4（前0）・article_rakuten_search 1（前0）。Amazon 計 9・楽天計 13（記事の検索リンクを含む）。

**12-04 のカード位置の変更（29978ff）の前後**（12-08 夜に決めた読み方）:

| 期間 | 日数 | 記事を入口にしたクリック | 内訳 | 外部アフィリ |
| --- | ---: | ---: | --- | --- |
| 11-25〜12-03（前） | 9 | 2 | diet-oyatsu のカード 1・shiraita の楽天検索 1 | Amazon 3・楽天 2 |
| 12-04〜12-09（後） | 6 | 3 | **shiokombu-guide のカード 2**・oshaburi のカード 1 | Amazon 0・楽天 4 |

- 後のほうが1日あたり多い（0.22 → 0.50件）が、件数が2と3で、同じ期間に検索の表示も伸びている。**位置の変更の効果とは言わない。** 次に読むのは件数が10を超えてから
- カードから商品ページへ進んだ後に外部クリックへ繋がったかは、このイベントの組み合わせでは追えない（前夜と同じ）
- 外部のアフィリ21件の入口は、今夜もすべて商品ページ

## 3. インデックス（URL 検査 API）

`index-status.ts` → [index-status.md](index-status.md)。57本（sujime-kombu が増えた）、API エラー0。

| 状態 | 今夜（12-09 23:08） | 12-08 夜 |
| --- | ---: | ---: |
| 送信して登録されました | **42** | 42 |
| **検出 - インデックス未登録** | **5** | 4 |
| **クロール済み - インデックス未登録** | **3** | 3 |
| URL が Google に認識されていません | 7 | 7 |
| 取得できず（API エラー） | 0 | 0 |
| 計 | 57 | 56 |

- **検出 - インデックス未登録 5件**（まだ取得されていない。待てば進む側）: asazuke-kombu・**kombu-kinpira・senmaizuke-kombu・matsumaezuke・miyako-kombu（4本とも未認識から）**。どれも最終クロールは「未」
- **クロール済み - インデックス未登録 3件**（中身を見たうえで見送られた。記事の強化が効く側）: **kizami-kombu-nimono・toshikoshi-soba-dashi・nanakusa-gayu-dashi**（3本とも 12-03 04:01〜04:02 UTC 取得のまま、**5夜同じ**）。12-04〜12-06 の強化はどれも未取得。取得されなければ本文を足しても評価されないので、**人の URL 検査がいちばん効く**（前夜と同じ判断）
- 未認識 7件: **sujime-kombu（12-09 公開。本番で 404）**・kubu-irichi（検出から）・kobujime-iwashi-katsuo（検出から）・otsumami-kombu（検出から）・kombu-life-cycle・kombu-processed-foods・kombu-comparison。検出 ↔ 未認識の行き来は今夜も7本（どれも未取得。揺れ）
- **新しく取得されたもの（前夜の index-status との差）:**
  - **kobujime-hare（11-07 → 12-09 01:36 UTC）**。正月の記事。1か月ぶり
  - kobujime-hirame（12-02 → 12-09 01:48 UTC）: 12-08 の FAQ（日持ち）の版
  - kombu-water（11-26 → 12-08 17:21 UTC）: 12-05 の title の版
  - shiokombu-guide（12-01 → 12-09 08:10 UTC）・kombu-storage（12-02 → 12-09 08:21 UTC）・tororo-oboro（11-07 → 12-08 19:29 UTC）・how-to-choose-kombu（11-07 → 12-08 20:44 UTC）・kombu-nutrition（11-07 → 12-09 02:55 UTC）
  - 本番が 12-09 01:02 JST（12-08 16:02 UTC）以降止まっているが、上の記事はその後に変えていないので、取得された版は今の版と同じ
- 最終クロールが 11-07 のまま: kobujime・kombu-types・kombu-recipes・kombu-history・kombu-production。yudofu-kombu は 11-13
- 優先5本（自動）: kombu-processed-foods・matsumaezuke・kombu-comparison・toshikoshi-soba-dashi・senmaizuke-kombu

## 4. AI引用チェック

`ai-citation-check.ts` → [ai-citation.md](ai-citation.md) / [ai-citation.json](ai-citation.json) / [ai-citation-diff.md](ai-citation-diff.md)。
「酢じめ 昆布」（sujime-kombu）が targetQuery から自動で入った（54 → 55語）。初回 0/2（本番で 404 なので当然）。取得失敗は「昆布だし 鰹だし 違い」の2回目の1回。

**毎回引用 3・一部だけ 4・引用なし 48。1回目の引用 6/55。検索/回 1.25・引用元/回 6.7・トークン 83,638（109回）。** 測り方の数字は 12-02 以後の基準と同じ水準なので、Gemini 側の変化は疑わない。

| 夜 | 毎回引用 | 一部だけ | 引用なし |
| --- | ---: | ---: | ---: |
| 12-06 | 4 | 2 | 46 |
| 12-07 | 2 | 6 | 45 |
| 12-08 | 4 | 6 | 44 |
| 12-09 | **3** | **4** | **48** |

### 前夜比（diff）

- 引用なし → 毎回引用: **0語**。2夜続けて毎回引用（新しく）: **クーブジューシー**（2/2 → 1/2 → 2/2 → 2/2。最終クロール 12-05。打ち手は入れていないので、効果ではない）
- 毎回引用 → 引用なし: **昆布 おやつ ダイエット 2/2 → 0/2**。AI の検索は「昆布 おやつ ダイエット 効果」。効果効能を書かない方針（CLAUDE.md）なので追わない
- 毎回引用が続く語: **野菜 昆布締め・サーモン 昆布締め（12-05 から5夜すべて 2/2）**
- 引用なし → 一部だけ（揺れ）: **酢飯 昆布 0/2 → 1/2（初）**。引かれたのは狙いの /guide/sushi-meshi-kombu。Google が持っているのは 12-08 の版で、「なぜ昆布」（1ed5705）は本番にも出ていないので、直しの効き目ではない。**都こんぶ 種類 0/2 → 1/2（別ページ: kombu-oyatsu-guide）**
- 一部だけ → 引用なし（揺れ）: ヒラメ 昆布締め 1/2 → 0/2、昆布だし 鰹だし 違い 1/2 → 0/1、牛肉 昆布締め 1/2 → 0/2、おつまみ昆布 1/2（別）→ 0/2
- 一部だけのまま: おでん 昆布 1/2・はりはり漬け 昆布 1/2（2夜）

### 引用されていない語のうち、競合の顔ぶれと AI が投げた検索クエリへの答え

範囲内（`src/lib/guides.ts` の各記事の行範囲）を grep で数えた。

| 狙う語 | 記事 | 引用元（今夜） | AI の検索クエリ | 記事が答えているか |
| --- | --- | --- | --- | --- |
| **おでん 昆布** | oden-kombu | 6: odendane・kobayashi-foods・kibun・taberutokurasuto・mainichigrillbu ＋自サイト（1/2） | 「種類 食べ方」 | 答えている（FAQ「向く昆布の種類」）。**GSC の見えるクエリ1位「結び昆布 だし昆布 違い」には直接の FAQ が無い** |
| **酢じめ 昆布** | sujime-kombu | 7: delishkitchen・mie.lg.jp・aktio・reload・genzoya・yutori・youtube | 「料理 調理法」「**酢締め 昆布巻き 違い**」 | 調理法は答えている。**範囲内（77〜206行）に「昆布巻き」0件**。昆布締めとの違いは本文に1文だけ（FAQ 無し）。ただし本番で 404 のまま |
| 酢飯 昆布 | sushi-meshi-kombu | 3: yahoo・sumeshiya・sushi-kaneki ＋自サイト（1/2） | 「理由 効果」 | 12-09 の版（未反映）で「理由」は答えた。「効果」は書かない |
| なます 昆布 | kohaku-namasu-kombu | 6: oishi-kenko・kurashiru・mayukitchen・youtube・kyounoryouri・tokyo-gas | 「なます 昆布」 | 12-09 の版（未反映）で理由・地域を足した。3夜 0/2 |
| 年越しそば だし | toshikoshi-soba-dashi | 10: in-the-life・soba-musashiya・mi-journey・ukiya・sobahonda・odashi.co.jp・mizkan ほか | 「基本 関東 関西」「出汁 作り方 コツ」 | 12-05 の版で答えている。**クロール済み - 未登録（12-03 の版）が5夜** |
| 七草がゆ だし | nanakusa-gayu-dashi | 10: yahoo・odashi.co.jp・kyuemon・odashi.com・rikenvitamin・ichibiki・ninben・yamasa・higashimaru・kuzefuku | 「おすすめ 昆布 鰹」「味付け だし」 | 12-06 の「どの昆布」で答えている。**クロール済み - 未登録が5夜**。引用元はだし・調味料メーカーが中心 |
| 刻み昆布 煮物 | kizami-kombu-nimono | 9: kurashiru・sirogohan・kikkoman・ajinomoto・delishkitchen ほか | 「コツ」「レシピ 定番」 | 12-05 のコツの版で答えている。**クロール済み - 未登録が5夜**。GA4 で openai 経由1（3PV・1,139秒） |
| 正月 昆布締め | kobujime-hare | 10: shaddy・tankuma・daily-yamazaki・maff・croissant-online ほか | 「**おせち 昆布締め 魚**」「意味 由来」 | FAQ で答えている。**12-09 に1か月ぶりに再クロール**。効き目を見るのは 12-10・12-11 夜 |
| 松前漬け 作り方 | matsumaezuke | 9: kyounoryouri・maff・kikkoman・seikatsuclub・ajinomoto ほか | 「作り方 基本」 | 答えている。**未認識 → 検出に進んだ**（未取得） |
| 白板昆布 | shiraita-kombu | 8: kyokonbu・sabasusi-asahiya・tsukiji・suisankai ほか | 「とは」 | title と FAQ1問目で答えている。2/2 → 1/2 → 0/2 → 0/2（最終クロール 11-29。〆鯖のアニサキスの注意は未反映） |
| とろろ昆布 おにぎり | tororo-kombu-onigiri | 6: maff・maikon・note・hosp・kyoudo-ryouri・orangepage | 「特徴 地域」 | 範囲内に「地域・県・富山・北陸」計20件。答えている |
| 昆布 佃煮 | kombu-tsukudani | 7: 7premium・nissui・kombu.co.jp・yamauchi-f・kurashiru・ninben・youtube | 「特徴 種類 作り方」 | 「種類」5件。答えている |
| 塩昆布 使い方 | shiokombu-guide | 6: mynavi・youtube・kurakon・delishkitchen・cookien・kurashiru | 「使い方 レシピ 定番」 | 答えている。12-09 再クロール。GSC の柱は量の問い（上記） |

全体で引かれたのは 毎回引用の3語と一部だけの4語で、今夜も **どれも Google に登録済みの記事**（都こんぶは別ページの oyatsu-guide）。未登録・未認識の15本は1回も引かれていない。**登録が AI 引用の前提**になっている傾向は変わらない。

## 5. 伸びしろのある記事トップ10

| # | 記事 | 打ち手 | 根拠の数字 |
| --- | --- | --- | --- |
| 1 | **oden-kombu** | **次の改善枠**: FAQ「結び昆布とだし昆布は違うものですか」1問。答えは本文にある協会のレシピの範囲（だしを取った昆布を沸騰直前に取り出して切って結ぶ例と、早煮昆布を戻して結ぶ例）だけ。**title は変えない** | **表示は多いが CTR が低い**: 7日 **108表示（前の7日 51）・9.1位・CTR 0.9%**、28日 159・CTR 0.6%。title の条件に **3夜続けて**当たる。**長い質問型クエリへの答えが無い**: 見えるクエリ1位「結び昆布 だし昆布 違い」6表示・8.8位に直接の FAQ が無い。AI「おでん 昆布」1/2 が2夜（引用元は odendane・kibun・kobayashi-foods などおでんの専門）。12月は季節の最中 |
| 2 | **toshikoshi-soba-dashi** | **人の URL 検査（最優先）**。本文は触らない | **クロール済み - インデックス未登録が5夜**（12-03 の版）。年越しそばの検索は12月中旬から31日に集中し、もう立ち上がりの時期。AI 0/2（引用元10、そば店・だしメーカー）。AI の検索「基本 関東 関西」には今の版で答えている |
| 3 | **nanakusa-gayu-dashi** | 人の URL 検査。本文は触らない | **クロール済み - インデックス未登録が5夜**。AI の検索「おすすめ 昆布 鰹」「味付け だし」に今の版で答えている。引用元10（だし・調味料メーカー）。七草（1月7日）の検索は12月末から |
| 4 | **kizami-kombu-nimono** | 人の URL 検査 | **クロール済み - インデックス未登録が5夜**。AI 0/2（引用元9）。**GA4 で openai 経由の流入1（3PV・1,139秒）**＝Google に無くても読まれている |
| 5 | **shiokombu-guide** | 本文は触らない（かさの資料は無い）。**実測して載せるかを人の判断に上げたまま**。12-09 の再クロール後の7日を **12-16 夜**に見る | **表示は多いが CTR が低い**: 28日 **1,020・6.8位・6（CTR 0.6%、CTR課題の先頭）**、7日 439・7.6位・3。**長い質問型クエリへの答えが無い**: 「5g・6g・10g どれくらい」が7日で計約96表示・7〜10位。「塩昆布 塩分」は 49表示・5.1位・0クリックで、塩分量は title と冒頭で答えている。記事内カードのクリック2件 |
| 6 | **sujime-kombu** | 本番の反映を待つ。反映された後に、FAQ「昆布締めとの違い」1問を足すか決める（本文の1文の範囲） | **AI で引用されていない・競合が引用されている**: 0/2（引用元7: delishkitchen・mie.lg.jp・yutori ほか）。AI の検索「**酢締め 昆布巻き 違い**」に範囲内「昆布巻き」0件・FAQ 無し。**本番で 404・未認識**なので、いまは何を足しても届かない |
| 7 | **sushi-meshi-kombu** | 本番の反映を待つ（「なぜ昆布」とアニサキスの注意が未反映）。反映後に再クロールの依頼 | AI「酢飯 昆布」**0/2 → 1/2（初）**。引用元3（yahoo・sumeshiya・sushi-kaneki）と少ない。AI の検索「理由 効果」に、反映されれば「理由」は答えられる（「効果」は書かない）。節分・ひな祭りのすし飯の受け皿 |
| 8 | **kobujime-hirame** | 触らない。12-08 の FAQ（日持ち）の版が **12-09 に取得**されたので、取得後の7日がそろう **12-19 夜ごろ**に title を決める | **表示は多いが CTR が低い**: 7日 **136表示・7.8位・クリック0**。「日持ち」「何日」計8表示。AI 1/2 → 0/2（揺れ）。AI 流入4セッションはすべて0秒 |
| 9 | **kombu-water** | 触らない。12-05 の title の版が **12-08 に取得**された。**12-16 夜**に取得後の数字を見る | **表示は多いが CTR が低い**: 28日 **322・9.1位・2（CTR 0.6%）**。順位8〜20位。AI 0/2（引用元7: taberutokurasuto・note・delishkitchen・odashi.co.jp ほか）。AI の検索「作り方 基本」には答えている |
| 10 | **matsumaezuke** | 人の URL 検査（季節） | **未認識 → 検出 - インデックス未登録に進んだ**（未取得）。正月の記事。AI 0/2（引用元9、maff・kyounoryouri・kikkoman ほか）。AI の検索「作り方 基本」に答えている。GA4 で openai 経由1（80秒）。内部リンク8本で、自動の優先5本の2番目 |

記事ではないが、**/product/259（六彩だし）** は 403表示・7.0位・20クリック、7日 173・6.7位・9、Amazon 3。説明文の取り込みは DB 書き込みなので人の判断（既出）。
**/origin/hidaka** は 117・14.9位・1、7日 45・11.7位（前の7日 40・11.1位）。動きは小さい。

### トップ10から外したもの

- kobujime-hare: **12-09 に1か月ぶりに再クロール**。人の URL 検査の依頼から外す。AI「正月 昆布締め」の効き目は 12-10・12-11 夜に見る
- kombu-storage: 28日 495・8.2位・CTR 0.8%。12-01 の title は 12-02 に取得済み、12-09 にも再取得。**12-12 夜**に比べる（既定）
- kombu-katsuo-dashi: 28日 111・8.8位・0クリック。**12-12 夜**（既定）
- kohaku-namasu-kombu: 12-09 の直しが本番に出ていない。反映後に再クロールの依頼に足す
- kombu-seaweed-types・oshaburi-kombu・yudofu-kombu・oden-kombu の 12-07〜12-08 の FAQ: 未取得
- kombu-diet-oyatsu: AI 2/2 → 0/2。AI の検索は「効果」。効果効能は書かない（CLAUDE.md）
- shiraita-kombu: AI の検索「とは」に title と FAQ で答えている。GSC は 248・8.8位・9クリックで CTR 3.6%
- kombu-kinpira・senmaizuke-kombu・miyako-kombu・asazuke-kombu ほか未取得の記事: 本文は答えている。取得待ち（人の URL 検査の並びに入れる）
- how-to-make-dashi: 216・27.7位・0。12-15 夜に頭の語の順位を見る（既定）
- kombu-nutrition・gagome-kombu・おやつ系の「効果」「効能」: CLAUDE.md の方針で書かない

## 6. 伸びしろの観点（CLAUDE.md の6つ）で今夜拾ったもの

| 観点 | 今夜の気づき | next-actions |
| --- | --- | --- |
| 信頼性 | **アニサキスの注意（白板昆布・すし飯の昆布）と sujime-kombu が本番に出ていない状態が約22時間**。手元のビルドは通る。ほかに新しい誤りは見つけていない | 人の最優先（前夜から継続）。夜間の各枠は「push した＝公開された」と数えない |
| 構造化データ | 新しい型の根拠は今夜も無い | 足さない（記録だけ） |
| 収益導線 | 外部アフィリ 20 → 21件（楽天 /product/182 が初）。記事を入口にしたクリックは5件のまま。12-04 のカード移動の前後は 2件（9日）→ 3件（6日）で判断できない | 件数が10を超えたら読み直す |
| 季節需要 | 年越し・七草・刻み昆布はクロール済み - 未登録が5夜。年越しの検索はもう立ち上がりの時期。kobujime-hare は再クロールされた。matsumaezuke は検出に進んだ。節分（恵方巻）は1月中旬、ひな祭り（ちらし寿司）は2月に検索が立ち上がる見込みで、どちらもすし飯が受け皿（sushi-meshi-kombu） | 人の URL 検査の先頭は年越し・七草。節分・ひな祭りの資料探しは **12-10 夜**の分析（既定。1月上旬までに公開するなら12月中に決める） |
| 技術SEO | **本番の反映が止まっている（最優先）**。URL 検査・GA4・AI 引用はエラーなし（AI の取得失敗1回）。登録 42/57 で横ばい。手元ビルドの1回目が Next のアップグレード推奨で止まる動きは今夜も同じ | 人。反映後に IndexNow（--all）と、すし飯・なます・sujime の URL 検査 |
| SNS | 年越しそば・七草がゆの投稿時期（12月中旬）に入った。どちらも Google に登録されていない。おでんは季節の最中（7日 51 → 108） | 仕上げ枠が報告に出す（既定）。投稿は人 |

## 7. 記録

- `docs/inbox.md` の未処理は無し
- 12-08 夜の改善・新規・点検の各枠の成果は、すべて本番に出ていない（上記）
- oden-kombu の title は今夜決める予定だった（12-08 夜の方針）。**変えない**と決めた。理由: 見えるクエリが表示の13%（14/108）しか無く、title の語を選ぶ根拠にならない。代わりにいちばん多い問いを FAQ で拾う
- 記事内カードのクリックは今夜読む予定だった（12-08 夜の方針）。読んだ結果は「件数が少なく判断しない」
- 今夜コミットするのは docs だけ（analysis.md・ai-citation.*・index-status.*・next-actions.md）。記事の変更は無いので `npm run links` は対象外
- 集計は grep で行った
