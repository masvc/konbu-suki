# 分析（2026-12-06 夜・1枠目）

集計期間: Search Console 2026-11-05〜2026-12-03（28日。最新日が 12-02 → 12-03 に1日進んだ）。直近7日は 11-26〜12-03（前の7日 11-18〜11-25、`search-console.ts 7 pages --compare`）。
GA4 は 28daysAgo〜today。URL 検査は 2026-12-06 23:08 に取得（54本、API エラー0。最終クロールの時刻は UTC）。AI引用チェックは同じ夜に実行（52キーワード、1語2回、取得失敗0）。
`docs/inbox.md` の「未処理」は **なし**。`.stop` は無し。

指示文の前提（「33ページすべてが未検出」）は古い。GSC には28日で表示5,042が出ている。GSC・GA4・AI 引用の3つを根拠にした。比べる相手は 12-05 夜の analysis.md。

## 先に結論

- GSC（28日）は **表示 4,673 → 5,042（+369）、クリック 92 → 104（+12）**、平均 11.1位（横ばい）。直近7日は **表示2,468・クリック46・9.7位**（前の7日 1,483・31・11.9位）
- インデックス: **登録 39/54。検出 - インデックス未登録 6件・クロール済み - インデックス未登録 3件**・未認識 6件・API エラー 0件。
  クロール済み - 未登録は前夜と同じ3本（kizami-kombu-nimono・toshikoshi-soba-dashi・nanakusa-gayu-dashi、3本とも 12-03 取得のまま。12-05・12-06 の直しは未取得）。
  検出 10 → 6・未認識 1 → 6 は、一度も取得されていない5本（asazuke・senmaizuke・matsumaezuke・life-cycle・processed-foods）が検出 → 未認識に戻ったのと、harihari-zuke（12-06 公開）が未認識で入ったため。**最終クロールはどれも「未」で、状態の揺れ（11-13 夜にも同じ戻りがあった）。悪化とは読まない**
- **再クロール: kombu-cha-uses が 12-06 に取得された（最終 11-13 から3週間ぶり。11-23 の title がやっと取られた）。kobujime-tips も 12-05 23:21 UTC（12-06 08:21 JST）に取得**され、12-06 03:06 の「腐っていないか・臭い」の節（52d1c9b）の後の版になった。ほかに oden-kombu・kobujime-arrange が 12-06
- AI引用は **引用 5/52、毎回引用4・一部だけ2・引用なし46**（取得失敗0）。検索/回 **1.30**・引用元/回 **6.6**・トークン/回 772 で、12-02 以後の新しい基準の4夜目（水準は揃っている）。
  「引用なし → 毎回引用」は **クーブジューシー（kubu-jushi）**: 0/2 ×2 → 2/2。12-05 に登録され、本文は 11-30 から変えていない → **登録の効き目**として記録し、打ち手の効果には数えない。サーモン 昆布締めは2夜続けて 2/2（本文は変えていない。再クロール 12-04 の効き目の候補）。打ち手の効果と言える語は0
- **新しく見えたこと:** **oden-kombu が title の条件（7日100以上・10位以内・CTR 2%未満）に当たった。7日 109表示（前の7日 12）・9.4位・CTR 0.9%**。ただし見えるクエリは10表示だけで、title の向きを決める根拠が無い。見えるクエリで FAQ に無いのは「おでん 昆布 結ばない」（7日 3・15.0位）。本文の表と節には「結ばない」レシピがあるが、FAQ の問いになっていない
- GA4: 外部のアフィリクリックは28日で **Amazon 9・楽天 10（19件）**、前夜と同じ。記事を入口にしたクリックは **3件のまま**。AI流入は **7 → 9セッション**（openai 8・chatgpt.com 1）。増えたのは kobujime-hirame（2 → 4セッション、滞在0秒）。CTA 0
- 今夜は数字の分析だけで、本文の健康・安全の記述は点検していない。新しく見つかった誤りは無い

## 1. Search Console

`seo-opportunities.ts` / `search-console.ts queries` / `pages` / `7 pages --compare` / `28 queries --page /guide/oden-kombu`・`/guide/kombu-cha-uses` / `7 queries --page /guide/oden-kombu`。

| 項目 | 今期（11-05〜12-03） | 12-05 夜の窓（11-04〜12-02） |
| --- | ---: | ---: |
| クリック | **104** | 92 |
| 表示 | **5,042** | 4,673 |
| CTR | 2.1% | 2.0% |
| 平均掲載順位 | 11.1 | 11.1 |
| 直近7日 | 11-26〜12-03: **表示2,468・クリック46・9.7位**（前の7日 1,483・31・11.9位） | 11-25〜12-02: 2,342・41・9.7位 |
| CTR課題ページ（imp50+ & CTR<5%） | 19 | 19 |
| 順位改善チャンス（8〜20位 & imp30+） | 13 | 13 |
| クエリ機会損失（imp20+ & CTR<5% & 20位以内） | 8 | 8 |
| GSC未検出ページ | 17/68 | 16/67 |

- 前期間（10-08〜11-04）は前夜までの実測と同じく表示0・クリック0の期間に当たる（今夜は `--compare` の28日は回していない）
- クエリ機会損失: 六彩だし 158・6.8位・5、**塩昆布 塩分 141・4.2位・1**、塩ふき昆布 塩昆布 違い 61・8.9位・0、塩昆布 塩分量 49・6.8位・0、利尻昆 31・18.0位・0、塩昆布5グラム どれくらい 23・9.3位・0、塩昆布塩分 22・4.1位・0、塩昆布 10g どれくらい 21・8.4位・1
  - 「塩ふき昆布 塩昆布 違い」は shiokombu-guide の title・結論の見出し・FAQ（「塩昆布と塩ふき昆布（塩吹き昆布）の違いは何ですか」）で答えている。順位（8.9位）の問題で、本文に足すものは無い
  - 「塩昆布 塩分」系は title に「100gで食塩相当量18.0g」が出ていてクリックが要らない形（前夜と同じ判断）。「5g・10g どのくらい」は 12-03 夜に「資料に無い」で閉じた
- GSC未検出17本: harihari-zuke（新・12-06 公開）・asazuke-kombu・kombu-kinpira・kizami-kombu-nimono・kubu-jushi・senmaizuke-kombu・kubu-irichi・matsumaezuke・kobujime-iwashi-katsuo・kombu-life-cycle・toshikoshi-soba-dashi・nanakusa-gayu-dashi・kombu-processed-foods・kombu-comparison・miyako-kombu・otsumami-kombu・/category/gift
- コンテンツギャップは今夜も「六彩だし」1件だけ（158表示・6.8位・5クリック）

### ページ（28日・直近7日）

| ページ | 28日（11-05〜12-03） | 直近7日（11-26〜12-03）／前の7日 | 最終クロール |
| --- | --- | --- | --- |
| /guide/shiokombu-guide | **842・6.6位・6（CTR 0.7%）** | 450・7.0位・5（CTR 1.1%）／221・6.0位・1 | 11-25 |
| /guide/kombu-storage | 420・8.4位・4（CTR 1.0%） | 7日の上位30に無し | 12-02（12-01 の title） |
| /product/259（六彩だし） | 340・7.0位・17 | 164・6.0位・9／79・6.6位・4 | - |
| /guide/kombu-water | 272・9.6位・2（CTR 0.7%） | 113・7.3位・1／108・8.9位・0 | 11-26（12-05 の title は未取得） |
| /guide/kombu-oyatsu-guide | 267・7.6位・4（CTR 1.5%） | 7日の上位30に無し | 11-26（12-06 の都こんぶと酢こんぶは未取得） |
| /guide/kobujime-hirame | 199・12.1位・2 | 94・8.3位・1／68・9.5位・0 | 12-02 |
| /guide/how-to-make-dashi | 189・26.7位・0 | - | 12-05 |
| /category/shiokombu | 145・9.5位・3 | 70・9.9位・0／43・8.4位・2 | - |
| /guide/kombu-cha-uses | 128・7.3位・0 | - | **12-06**（11-23 の title がやっと取られた） |
| **/guide/oden-kombu** | **121・9.3位・1（CTR 0.8%）** | **109・9.4位・1（CTR 0.9%）／12・8.5位・0** | **12-06** |
| /guide/kombu-seaweed-types | 120・8.0位・2 | 120・8.0位・2（前の7日は無し） | 11-26 |
| /origin/hidaka | 108・14.1位・1 | **64・9.1位・1／24・25.0位・0** | - |
| /guide/shiraita-kombu | 105・9.0位・6（CTR 5.7%） | 105・9.0位・6（新） | 11-29 |
| /product/314 | 105・4.2位・11 | 19・4.9位・2 | - |
| /guide/kobujime-tips | 88・5.0位・6（CTR 6.8%） | 33・4.5位・2 | 12-05 23:21 UTC |
| /guide/oshaburi-kombu | 83・5.7位・1 | 51・5.0位・1 | 12-05 |
| /guide/kombumaki | 83・45.8位・0 | - | 12-04 |
| /guide/kombu-katsuo-dashi | 81・7.2位・0 | - | 12-01 |
| /guide/kombu-diet-oyatsu | 78・7.5位・3 | 45・8.4位・2 | 11-24 |
| /guide/kobujime-vegetables | 67・5.2位・4 | 40・4.7位・2 | 12-01 |

- **/origin/hidaka の7日が 25.0 → 9.1位（表示 24 → 64、クリック1）。** 11-30 の ItemList（2d86e8b）の後の期間に当たる。12-07 夜に比べる予定の項目で、今夜は数字だけ記録する（ItemList の効き目かどうかは、/origin の再クロール日が URL 検査の対象に無いため言えない）
- **oden-kombu の7日が 12 → 109表示**（11-25 登録の後、季節で表示が立ち上がった形）。7日の見えるクエリは計10表示（結ばない 3・15.0位、入れるタイミング 2・10.0位、結び方 2・50.0位、だし昆布との違い 1、種類 1、そのまま 1）。残り約99表示は匿名
- kombu-cha-uses の見えるクエリは計4表示（塩分・塩分量・単体・「昆布茶は？」）。12-06 の再クロールの後の数字は、GSC の3日遅れで 12-09 以降に入る

## 2. GA4

`ga4-report.ts` / `ai-quality.ts` / `ai-traffic.ts`。

| 項目 | 28日 | 12-05 夜 |
| --- | ---: | ---: |
| アクティブユーザー | 248 | 232 |
| セッション | 268 | 251 |
| PV | 311 | 295 |
| エンゲージセッション | 129 | 122 |
| Organic Search | 192セッション（google 120・yahoo 55・bing 10・openai 7） | 176 |
| Direct | 66（エンゲージ6） | 66 |
| Referral | 8（af.moshimo.com 5・docomo 2・nifty 1） | 7 |
| **AI流入** | **9（openai 8・chatgpt.com 1）** | 7 |

- AI流入 7 → 9。増えた2件は **/guide/kobujime-hirame（4セッション・3ユーザー・エンゲージ0・滞在0秒）**。12-05 夜と同じく中身を読んだ形跡が無い
- AI流入のランディング: kobujime-hirame 4・/category/kombucha・kobujime-tai（91秒）・kombu-production（44秒）・matsumaezuke（80秒）・/product/7。CTA 0
- 記事ページの PV は最大13（shiraita-kombu 13・52秒）。kobujime-tips 9・kobujime-vegetables 9（150秒）・kombu-diet-oyatsu 9・shiokombu-guide 9・kombu-water 8（113秒）・kobujime-hirame 7・kombu-nutrition 6（142秒）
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
| rakuten_click | /product/133 | /product/133 | 2 |
| amazon_click | /product/314 | /product/314 | 1 |
| amazon_click | /product/74 | /product/74 | 1 |
| rakuten_click | /product/128 | /product/128 | 1 |
| rakuten_click | /product/66 | /product/66 | 1 |
| **計（外部のアフィリ）** | | | **Amazon 9・楽天 10（19件）**（12-05 夜と同じ） |
| article_product_click（記事内カード → 商品ページ） | /guide/kombu-diet-oyatsu | 同じ | 1 |
| article_product_click | /guide/oshaburi-kombu | 同じ | 1 |
| article_rakuten_search（記事末尾の楽天検索リンク） | /guide/shiraita-kombu | 同じ | 1 |

前期間比（[2d]。今期 28daysAgo〜today / 前期間 57daysAgo〜29daysAgo）: amazon_click 9（前0）・rakuten_click 10（前0）・article_product_click 2（前0）・article_rakuten_search 1（前0）。Amazon 計 9・楽天計 11（記事の検索リンクを含む）。

- 外部のアフィリ19件の入口はすべて商品ページ。今夜の増減は0
- 記事を入口にしたクリックは3件のまま。12-09 夜に 12-04 のカード移動（29978ff）の前後で分けて読む（既定）

## 3. インデックス（URL 検査 API）

`index-status.ts` → [index-status.md](index-status.md)。54本、API エラー0。

| 状態 | 今夜（12-06 23:08） | 12-05 夜 |
| --- | ---: | ---: |
| 送信して登録されました | **39** | 39 |
| **検出 - インデックス未登録** | **6** | 10 |
| **クロール済み - インデックス未登録** | **3** | 3 |
| URL が Google に認識されていません | 6 | 1 |
| 取得できず（API エラー） | 0 | 0 |
| 計 | 54 | 53 |

- **検出 - インデックス未登録 6件**（まだ取得されていない。待てば進む側）: kombu-kinpira・kubu-irichi・kobujime-iwashi-katsuo（未認識から）・kombu-comparison・miyako-kombu・otsumami-kombu。どれも最終クロールは「未」
- **クロール済み - インデックス未登録 3件**（中身を見たうえで見送られた。記事の強化が効く側）: **kizami-kombu-nimono・toshikoshi-soba-dashi・nanakusa-gayu-dashi**（3本とも 12-03 04:01〜04:02 UTC 取得のまま）。kizami（12-05 のコツ）・toshikoshi（12-05 の関東と関西）・nanakusa（12-06 のどの昆布を使うか）の直しはどれも未取得
- 未認識 6件: harihari-zuke（新）・asazuke-kombu・senmaizuke-kombu・**matsumaezuke**・kombu-life-cycle・kombu-processed-foods。harihari 以外は検出 → 未認識の戻りで、最終クロールはどれも「未」（揺れ）
- 新しく再クロールされたもの: **kombu-cha-uses（12-06 11:06 UTC）**・**kobujime-tips（12-05 23:21 UTC）**・oden-kombu（12-06）・kobujime-arrange（12-06）
- 最終クロールが動かないもの: kobujime-hare・kobujime・tororo-oboro・kobujime-tai・how-to-choose-kombu・kombu-types・kombu-nutrition・kombu-recipes・kombu-history・kombu-production 11-07、yudofu-kombu 11-13
- 優先5本（自動）: kombu-processed-foods・kombu-comparison・toshikoshi-soba-dashi・matsumaezuke・kizami-kombu-nimono

## 4. AI引用チェック

`ai-citation-check.ts` → [ai-citation.md](ai-citation.md) / [ai-citation.json](ai-citation.json) / [ai-citation-diff.md](ai-citation-diff.md)。
「はりはり漬け 昆布」（12-06 公開の harihari-zuke）は targetQuery から自動で入った（51 → 52語）。初回 0/2。取得失敗0。
index-status は AI 引用チェックの実行中に取り終えたので、diff の最終クロールは今夜の値で入っている。

**引用 5/52。毎回引用 4・一部だけ 2・引用なし 46。トークン 80,290。**

| 夜 | 毎回引用 | 一部だけ | 引用なし | トークン | 検索/回 | 引用元/回 | トークン/回 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 12-02 | 4 | 4 | 41 | 75,991 | 1.30 | 6.8 | 775 |
| 12-04 | 3 | 3 | 44 | 78,456 | 1.31 | 6.6 | 785 |
| 12-05 | 3 | 2 | 46 | 79,134 | 1.25 | 6.5 | 776 |
| 12-06 | **4** | **2** | **46** | 80,290 | **1.30** | **6.6** | 772 |

検索/回・引用元/回・トークン/回は ai-citation.json の runs（104回）を jq で平均した。新しい基準（12-02 以後）の4夜目で、水準は揃っている。

### 前夜比（diff）

- 引用なし → 毎回引用: **クーブジューシー**（2/2 → 0/2 → 0/2 → 2/2）。12-05 03:49 UTC に登録、本文は 11-30（b8c1327）から変えていない → **登録の効き目**。打ち手の効果には数えない
- 2夜続けて毎回引用: **サーモン 昆布締め**（12-05・12-06 とも 2/2）。最終クロール 12-04、本文は最近変えていない → 再クロールの効き目の候補。打ち手の効果ではない
- 毎回引用 → 一部だけ: 昆布 おやつ ダイエット（2/2 ×2 → 1/2）。揺れ
- 毎回引用で続く語: **野菜 昆布締め（12-01 から5夜すべて 2/2）**。白板昆布は 1/2 ×2 → 2/2
- **kobujime-tips（12-06 の「腐る・臭い」の版がクロール済み）は「昆布締め 失敗」0/2。** AI の検索は今夜「失敗 原因 対策」だけで、腐る・臭いの語は出なかった。効果の判定は 12-07・12-08 夜の2夜を見て（既定の条件）
- **kombu-cha-uses（12-06 再クロール）は「昆布茶 使い方」0/2。** 検索「使い方 レシピ 調味料」には範囲内「使い方」10・「レシピ」19・「調味料」6件で答えている

### 引用されていない語のうち、競合の顔ぶれと AI が投げた検索クエリへの答え

範囲内（`src/lib/guides.ts` の各記事の行範囲）を grep で数えた。

| 狙う語 | 記事（行範囲） | 引用元（今夜） | AI の検索クエリ | 記事が答えているか |
| --- | --- | --- | --- | --- |
| おでん 昆布 | oden-kombu（1128〜1239） | 4: odendane・anmar・kombu.co.jp・youtube | 「種類 結び昆布 食べ方」 | 「種類」8・「食べる」7・「食べ方」1件で答えている。12-06 再クロール。GSC の「結ばない」は表・本文にあるが FAQ の問いには無い |
| 年越しそば だし | toshikoshi-soba-dashi（1990〜2128） | 8: soba-musashiya・ukiya・tokiwa-an・sobahonda・youtube・yahoo・nadia・ameblo | 「基本 関東 関西」 | 12-05 に関東と関西を足した版で答えている。**クロール済み - 未登録（12-03 の版）** |
| 七草がゆ だし | nanakusa-gayu-dashi（2240〜2397） | 6: yahoo・odashi.co.jp・ninben・rikenvitamin・youtube・kuzefuku | 「おすすめ」「何を使う」 | 「何を使う」は FAQ と 12-06 の「どの昆布を使うか」で答えている。「おすすめ」は商品の問い（引用元はだしメーカー）。**クロール済み - 未登録** |
| 刻み昆布 煮物 | kizami-kombu-nimono（397〜516） | 7: kikkoman・sirogohan・croissant-online・niigata.lg.jp・youtube・kurakon・delishkitchen | 「定番 レシピ 作り方 ポイント」 | 12-05 のコツの版で答えている。**クロール済み - 未登録（12-03 の版）** |
| 昆布 きんぴら | kombu-kinpira（307〜396） | 9: youtube・pal-system・kurakon・fujicco・gyoren・takumi-shokutaku・belluna・konbu.jp・note | 「レシピ 要点」「**とは**」 | 作り方は答えている。**「とは」は範囲内1件（FAQ「刻み昆布の煮物とは何が違いますか」の中だけ）で、昆布のきんぴらがどんな料理かを言う文が無い**。検出（未取得） |
| 浅漬け 昆布 | asazuke-kombu（188〜306） | 7: kurakon・kombu.or.jp・kagome・shokusai-foods・youtube・tomoechan・da-shi.jp | 「使い方 コツ」「旨味 出し方」 | 12-06 に「なぜ」「コツ」を足した（85f82b6）。未認識（未取得） |
| はりはり漬け 昆布 | harihari-zuke（77〜187） | 8: kurashiru・ukatama・tuberecipe・kurakon・kikkoman・delishkitchen・youtube・kombu.or.jp | 「はりはり漬け 昆布」 | 12-06 公開。未認識 |
| 昆布締め 失敗 | kobujime-tips（3177〜3272） | 5: tankuma・yahoo・serai・rakuten・setofishing | 「失敗 原因 対策」 | 答えている。12-06 の版がクロール済み |
| ヒラメ 昆布締め | kobujime-hirame（3393〜3496） | 8: delishkitchen・serai・yutori・aomori-tourism・kyounoryouri・kazutoshimaru・youtube・ameblo | 「特徴 作り方」 | 答えている。GSC 7日 94・8.3位。AI 流入4セッションはすべて滞在0秒 |
| 鶏むね肉 昆布締め | kobujime-chicken（3273〜3392） | 5: nichinichi-magazine・zakkokuya・togetter・kombu.or.jp・youtube | 「作り方 **メリット**」 | 範囲内「メリット」「利点」0件（「何が変わる」は1件）。言い回しの差で、低 |
| 昆布茶 使い方 | kombu-cha-uses（1771〜1863） | 8: tokyogas・youtube・macaro-ni・fujishokuhin・orangepage・itoen・kurashiru・rakuten | 「使い方 レシピ 調味料」 | 答えている。12-06 再クロール |
| 昆布 育ち方 | kombu-life-cycle（1680〜1770） | 9: ogurayayamamoto・kai-hokkaido・kurakon・suisan-navi・marine-hakodate ほか | 「ライフサイクル」「養殖 方法 流れ」 | 「養殖」23・「流れ」3件で答えている。未認識（未取得） |
| 昆布 産地 | kombu-production（4601〜4689） | 6: kombu.or.jp・hyponex・suisan-navi・kurakon・tsubokawa・konbumura | 「特徴 日本」「生産地 シェア 日本」 | 「%」84・「生産量」9・「割合」2件で答えている（「シェア」の語は0）。最終クロール 11-07 |
| 昆布 わかめ ひじき 違い | kombu-seaweed-types（1590〜1679） | 5: kaneryo・tohkonn・agahairclinic・hcts・kanehatsu | 「違い」 | 答えている。12-02 の 2/2 から3夜 0/2（本文は変えていない＝揺れ） |

全体の顔ぶれは youtube・kurakon.jp・kombu.or.jp・delishkitchen・kikkoman・rakuten・yahoo が多い。引用元が1回あたり約6.6ドメインに絞られているので、未登録の記事（検出・未認識・クロール済み - 未登録）はまず入らない。今夜の 2/2 の4語（クーブジューシー・白板昆布・サーモン・野菜）はどれも登録済みの記事。

## 5. 伸びしろのある記事トップ10

| # | 記事 | 打ち手 | 根拠の数字 |
| --- | --- | --- | --- |
| 1 | **oden-kombu** | **次の改善枠**: FAQ に「おでんの昆布は結ばなくてもよいか」を1問。答えは本文にある協会レシピ（7620「そのまま煮て結び昆布代わり」・2461 は具に入らない）の範囲だけ。title は変えない（見えるクエリが少なく向きを決められない）。12-09 夜に7日の数字をもう一度見て、条件が続き見えるクエリに向きが出たら title | **表示は多いが CTR が低い**: 7日 **109表示（前の7日 12）・9.4位・CTR 0.9%** で title の条件（7日100以上・10位以内・CTR 2%未満）に当たる。**長い質問型クエリへの答えが FAQ に無い**: 「おでん 昆布 結ば ない」7日 3・15.0位（28日 4・18.0位）。AI「おでん 昆布」0/2 が4夜（引用元4: odendane・anmar・kombu.co.jp・youtube）。季節の最中（11〜12月） |
| 2 | **toshikoshi-soba-dashi** | 人の URL 検査（登録のリクエスト）。本文は触らない | **クロール済み - インデックス未登録**（12-03 取得。12-05 の関東と関西は未取得）。12月中旬に検索が立ち上がる（残り約1週間）。AI 0/2（引用元8、そば店中心）。AI の検索「基本 関東 関西」には今の版で答えている |
| 3 | **nanakusa-gayu-dashi** | 人の URL 検査。本文は触らない | **クロール済み - インデックス未登録**（12-03 取得。12-06 の「どの昆布を使うか」は未取得）。AI 0/2（引用元6、だしメーカー中心）。「何を使う」は答えている |
| 4 | **kizami-kombu-nimono** | 人の URL 検査（12-05 のコツの版を取らせる） | **クロール済み - インデックス未登録**（12-03 取得）。AI 0/2 が4夜（引用元7: kikkoman・sirogohan・niigata.lg.jp ほか）。AI の検索「作り方 ポイント」には 12-05 の版で答えている |
| 5 | **kombu-kinpira** | **次の改善枠（2番目）**: 「昆布のきんぴらとは」を結論の節か FAQ に1〜2文。本文にある協会3品の手順（野菜と油で炒め、調味料を汁気がなくなるまでからめる）の範囲で言い、言葉の由来など資料の無いことは書かない。検出（未取得）のうちに | **AI で引用されていない・競合が引用されている**: 0/2 が3夜（引用元9: pal-system・fujicco・gyoren・kurakon・konbu.jp ほか）。**AI の検索「昆布 きんぴら とは」に、料理を言い表す文が範囲内に無い**（「とは」1件は別の問いの中） |
| 6 | **shiokombu-guide** | 触らない（違い・塩分は title と FAQ で答えている。かさの資料は無い） | **表示は多いが CTR が低い**: 842・6.6位・6（CTR 0.7%、CTR課題の先頭）。7日 450・7.0位・5（CTR 1.1%、前の7日 221・6.0位・1）。「塩ふき昆布 塩昆布 違い」61・8.9位・0 は FAQ で答えていて順位の問題 |
| 7 | **kombu-cha-uses** | 触らない。**12-13 夜以降**に 12-06 の再クロール（11-23 の title）の後の数字を見る | **表示は多いが CTR が低い**: 128・7.3位・クリック0（28日）。**12-06 に3週間ぶりに再クロール**。AI 0/2（引用元8）、検索「使い方 レシピ 調味料」には答えている |
| 8 | **kombu-storage / kombu-water** | 触らない。**12-12 夜**に kombu-storage の title（12-02 取得）の後7日と kombu-water の title（12-05 変更・未取得）の取得状況を見る | **順位8〜20位・CTR が低い**: storage 420・8.4位・4（CTR 1.0%）、water 272・9.6位・2（7日 113・7.3位・CTR 0.9%） |
| 9 | **kobujime-hirame** | 触らない。**12-07 夜**に 12-02 の再クロールの前後で比べる（既定） | **順位8〜20位**: 199・12.1位・2、7日 94・8.3位・1（前の7日 68・9.5位）。AI 0/2 が4夜（引用元8: delishkitchen・serai・yutori・kyounoryouri ほか）。AI 流入4セッションはすべて滞在0秒 |
| 10 | **matsumaezuke** | 人の URL 検査（季節） | **一度も取得されていない**（検出 → 未認識に戻った）。AI 0/2（引用元7: kyounoryouri・kikkoman・ajinomoto・kagome ほか）。展開「作り方 基本」には答えている。GA4 で openai 経由の流入1（80秒） |

記事ではないが、**/product/259（六彩だし）** は 340表示・7.0位・17クリック、7日 164・6.0位・9、Amazon 3。説明文の取り込みは DB 書き込みなので人の判断（既出）。
**/origin/hidaka** は7日 25.0 → 9.1位（12-07 夜に比べる）。

### トップ10から外したもの

- kobujime-tips: 12-06 の「腐る・臭い」の版がクロール済み。2夜の AI 引用を見るまで触らない
- kubu-jushi: 登録後に AI 2/2。登録の効き目として記録。触らない
- kombu-oyatsu-guide: 12-06 に都こんぶと酢こんぶの節を足した版が未取得（最終 11-26）。取得を待つ
- asazuke-kombu・harihari-zuke・senmaizuke-kombu: 未認識（未取得）。asazuke は 12-06 に直し済み、harihari は公開したばかり、senmaizuke は展開に答えている
- kobujime-chicken: AI の検索「メリット」に範囲内0件だが「何が変わる」の節がある。言い回しの差で低
- how-to-make-dashi: 189・26.7位・0。12-15 夜に頭の語の順位を見る（既定）
- kombu-seaweed-types: 120・8.0位・2。AI は 2/2 → 0/2 が3夜だが本文は変えていない（揺れ）
- kombu-nutrition・gagome-kombu・おやつ系の「効果」「効能」: CLAUDE.md の方針で書かない

## 6. 伸びしろの観点（CLAUDE.md の6つ）で今夜拾ったもの

| 観点 | 今夜の気づき | next-actions |
| --- | --- | --- |
| 信頼性 | kobujime-tips の安全の節（12-06）がクロールされた。kobujime・tororo-oboro・hare・kobujime-tai の健康・安全の注意と FAQ は 11-07 の版のまま未取得 | 人の URL 検査の依頼に残す |
| 構造化データ | /origin/hidaka の7日が 25.0 → 9.1位（11-30 の ItemList の後）。効き目かは未確定 | 12-07 夜に比べる（既定）。新しい型の追加は根拠待ち |
| 収益導線 | 外部のアフィリ 19件で前夜と同じ。入口はすべて商品ページ。記事を入口にしたクリック 3件のまま | 12-09 夜に 12-04 のカード移動の前後で分けて読む（既定）。六彩だしの説明文は人の判断 |
| 季節需要 | 年越し・七草・刻み昆布の煮物はクロール済み - 未登録のまま、松前漬けは未取得。年越しそば・七草の立ち上がり（12月中旬）まで約1週間。oden-kombu は季節の最中で7日表示が 12 → 109 | oden の FAQ を「高」1番。人の URL 検査の先頭を年越し・七草・松前漬けに。節分・ひな祭りの資料探しは 12-10 ごろ（既定） |
| 技術SEO | 登録 39/54（変わらず）。検出 → 未認識の戻りが5本（揺れ）。kombu-cha-uses が3週間ぶりに再クロール。URL 検査・GA4・AI 引用とも今夜はエラー0 | ai-citation-check.ts の集計行（検索/回・引用元/回）は3夜目の持ち越し |
| SNS | 年越しそば・七草がゆの投稿時期（12月中旬）が近い。どちらも Google に登録されていない。おでんは季節の最中 | 仕上げ枠が報告に出す（既定）。投稿は人 |

## 7. 記録

- `docs/inbox.md` の未処理は無し
- 12-05 夜の改善枠: asazuke の「なぜ」「コツ」（85f82b6）・oyatsu の都こんぶと酢こんぶ（dd65668）・nanakusa の「どの昆布」（f85fe6d）。新規枠: harihari-zuke（f0c90f4）・kobujime-tips の腐る・臭い（52d1c9b）。ai-citation-check.ts の集計行は未着手
- 今夜コミットするのは docs だけ（analysis.md・ai-citation.*・index-status.*・next-actions.md）。記事の変更は無いので `npm run links` は対象外
- 集計は jq と grep / sed で行った
