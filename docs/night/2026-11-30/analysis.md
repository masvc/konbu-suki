# 分析（2026-11-30 夜・1枠目）

集計期間: Search Console 2026-10-30〜2026-11-27（28日。GSC は3日遅れ）。前期間は 2026-10-01〜2026-10-29（`search-console.ts --compare`）。直近7日は 11-20〜11-27（前の7日 11-12〜11-19）。
GA4 は 28daysAgo〜today。URL 検査は 2026-11-30 23:07 に取得（49本、API エラー0）。AI引用チェックは 23:19 に実行（gemini-2.5-flash、47キーワード、1語2回、94回呼び出し・トークン 127,099・取得失敗0）。
`docs/inbox.md` の「未処理」は **なし**。`git stash list` は6件（前夜から増えていない）。`.stop` は無し。

指示文の前提（「33ページすべてが未検出」）は古い。GSC には28日で表示3,134が出ている。GSC・GA4・AI 引用の3つを根拠にした。

## 先に結論

- **kobujime-hare の最終クロールは今夜も 2026-11-07。正月の昆布締めは締め切り（11月末）に間に合わなかった**と記録する。
  11-19 の食の安全の修正・11-26 の「意味・理由」の FAQ は、どちらも Google に取得されていない。AI「正月 昆布締め」は **0/2 が9夜**。本文は触らず、季節の表を「来年に向けて」に書き換えた（next-actions）
- **kombu-storage は title の条件に当たった。** 7日（11-20〜11-27）で **157表示・7.6位・2クリック・CTR 1.3%**（条件は「7日の表示100以上・10位以内・CTR 2%未満」。前夜の窓は 2.0% で境目だった）。
  11-29 に再クロールされたが本文・title は 11-11 から同じなので、この窓は今の title の成績。**次の改善枠の先頭で title/description を書き直す**
- GSC（28日）は **表示 2,848 → 3,134（+286）、クリック 62 → 66（+4）**、平均 12.1 → 11.7位（前夜の窓との比較）。前期間（10-01〜10-29）は **表示0・クリック0**（実測）。
  直近7日は **表示1,762・クリック33・10.5位**（前の7日 976・23・13.1位）
- インデックス: **登録 37/49。検出 - インデックス未登録 6件・クロール済み - インデックス未登録 0件**・未認識 6件・API エラー 0件。
  **shiraita-kombu が公開翌日（11-29）に登録**、**kobujime-hirame が 11-30 に再クロール**（11-14・11-23 の変更がやっと取得された）
- **AI引用（1回目）は 14/47**（前夜 11/46）。2回取りで **毎回引用 12・一部だけ 5・引用なし 30**（取得失敗0）。
  「引用なし → 毎回引用」は3語（白板昆布・サーモン・がごめ（別ページ））。**打ち手の効果と言える語は0**（3語とも本文を変えていない。白板昆布は登録の効き目、サーモン・がごめは揺れ）。
  **kombu-seaweed-types は 2/2 が3夜続いた**ので「登録の効き目」として閉じる
- GA4: 外部のアフィリクリックは28日で **Amazon 7・楽天 6（13件）**。前夜（12件）から **Amazon が1件増えた**（/product/259 で amazon_click 1）。記事内カードは前夜と同じ1件（article_product_click、kombu-diet-oyatsu）。AI流入は0。前期間比は5夜目も取れない
- 今夜は数字の分析だけで、本文の健康・安全の記述は点検していない。新しく見つかった誤りは無い

## 1. Search Console

`seo-opportunities.ts` / `search-console.ts queries --compare` / `pages --compare` / `7 pages --compare` / `28 queries --page`（shiokombu-guide・kombu-storage）/ `7 queries --page`（kombu-storage・how-to-make-dashi）。

| 項目 | 今期（10-30〜11-27） | 前夜の窓（10-29〜11-26） | 前期間（10-01〜10-29） |
| --- | ---: | ---: | ---: |
| クリック | **66** | 62 | 0 |
| 表示 | **3,134** | 2,848 | 0 |
| CTR | 2.1% | 2.2% | 0.0% |
| 平均掲載順位 | **11.7** | 12.1 | なし |
| 直近7日 | 11-20〜11-27: **表示1,762・クリック33・10.5位** | 11-19〜11-26: 1,606・32・11.1位 | 11-12〜11-19: 976・23・13.1位 |
| CTR課題ページ（imp50+ & CTR<5%） | 11 | 11 | - |
| 順位改善チャンス（8〜20位 & imp30+） | **8** | 5 | - |
| クエリ機会損失（imp20+ & CTR<5% & 20位以内） | 5 | 4 | - |
| GSC未検出ページ | 14/63 | 13/62 | - |

- 前期間はページ・クエリともすべて「新」。前期間比で言えるのは「前期間は0だった」ことだけ
- 順位改善チャンスに **oden-kombu（34・8.1位・0）・kobujime-beef（31・10.9位・1）・kobujime-salmon（31・13.8位・0）** が新しく入った
- クエリ機会損失に **「日高昆布」24・12.3位・0** が新しく入った（/origin/hidaka が受けていると推定。ItemList は 11-30 に足した）
- GSC未検出14本: kubu-jushi（新・11-29 公開）・shiraita-kombu・senmaizuke-kombu・kubu-irichi・matsumaezuke・kobujime-iwashi-katsuo・kombu-life-cycle・toshikoshi-soba-dashi・nanakusa-gayu-dashi・kombu-processed-foods・kombu-comparison・miyako-kombu・otsumami-kombu・/category/gift
- コンテンツギャップは今夜も「六彩だし」1件だけ（97表示・7.1位・3クリック）

### ページ（28日・直近7日）

| ページ | 28日（10-30〜11-27） | 直近7日（11-20〜11-27）／前の7日 | 最終クロール |
| --- | --- | --- | --- |
| /guide/shiokombu-guide | **523・6.1位・2（CTR 0.4%）** | 313・6.1位・2／149・5.5位・0 | 11-25 |
| /guide/kombu-storage | 290・8.3位・4（CTR 1.4%） | **157・7.6位・2（CTR 1.3%）**／92・7.4位・1 | 11-29 |
| /product/259（六彩だし） | 209・7.6位・8 | 97・6.1位・4／64・8.8位・4 | - |
| /guide/kombu-water | 186・10.8位・2（CTR 1.1%） | 116・8.5位・1／67・14.1位・0 | 11-26 |
| /guide/kombu-oyatsu-guide | 171・7.3位・4 | 115・6.7位・2／56・8.6位・2 | 11-26 |
| /guide/how-to-make-dashi | 150・24.1位・0 | **102・30.8位・0**／30・11.9位・0 | 11-26 |
| /guide/kobujime-hirame | 119・15.4位・1 | **79・10.0位・1**／25・26.8位・0 | **11-30** |
| /category/shiokombu | 92・9.2位・3 | 52・8.8位・2／33・9.5位・1 | - |
| /product/314 | 90・4.1位・9 | 36・3.9位・1／32・4.2位・5 | - |
| /guide/kombu-cha-uses | 77・7.0位・0 | - | **11-13** |
| /guide/kombumaki | 69・48.9位・0 | - | 11-25 |
| /origin/hidaka | 62・18.1位・0 | - | - |
| /guide/kobujime-tips | 61・5.0位・6 | 19・3.1位・4（CTR 21.1%）／26・5.3位・1 | 11-29 |
| /guide/kombu-diet-oyatsu | 45・6.4位・1 | 43・6.7位・1／2・1.0位・0 | 11-24 |
| /guide/kobujime-vegetables | 37・5.8位・3 | 35・5.9位・3／1・3.0位・0 | 11-23 |

- **kombu-storage**: 上の結論のとおり title の条件に当たった。28日のクエリは匿名化が多く、見えているのは「昆布 常温保存」10・7.7位・0、「昆布水 賞味期限」3・9.0位、「戻した昆布 日持ち」2・10.0位、「昆布は冷凍できますか」2・11.0位 など（計21表示）。
  本文は「湿気」「冷蔵庫」「日持ち」を範囲内（3818〜3876行）で多数使っていて、中身は答えている。押されない理由は検索結果の見え方（title/description）の側にあると見る
- **how-to-make-dashi**: 7日の表示は 30 → 102 に増えたが、順位は 11.9 → 30.8位。見えているクエリは「昆布 だし 取り方」系の表記ゆれで 68〜77位（前夜と同じ読み）。12-01 夜に比べる予定のまま
- **kobujime-hirame**: 7日で 26.8 → **10.0位**。11-30 05:21Z に再クロールされた。12-07 夜にクロール後7日で比べる
- **kombu-water**: 7日で 14.1 → 8.5位、CTR 0.9%。12-03 夜の比較の予定のまま

### shiokombu-guide のクエリ内訳（`--page`、28日）

| クエリ | 表示 | クリック | 順位 |
| --- | ---: | ---: | ---: |
| 塩昆布 塩分 | **103** | **1** | 3.8 |
| 塩ふき昆布 塩昆布 違い | 52 | 0 | 8.8 |
| 塩昆布 塩分量 | 36 | 0 | 7.4 |
| 塩昆布塩分 | 17 | 0 | 3.9 |
| 塩昆布の塩分量 | 11 | 0 | 8.3 |
| 塩昆布 塩ふき昆布 違い | 8 | 0 | 8.5 |
| 塩昆布 ひとつまみ 塩分 | 6 | 0 | 5.3 |
| 塩昆布塩分量 | 6 | 0 | 7.5 |
| 塩昆布 塩分 高い | 5 | 0 | 4.8 |

量を聞く問い（「5グラムどのくらい」5・「5グラム どれくらい」5・「10g どれくらい」4・「10gはどのくらい」4・「5g どのくらい」3・「10グラム どれくらい」3・「10グラム どのくらい」2・「10g」1・「20グラム どのくらい」1）は **9種・計28表示**（前夜22）。順位は 6〜11位。
本文はグラムごとの食塩相当量で答えているが、かさ（小さじ・大さじ）は書いていない。資料は見つかっていない。12-02 夜のクロール前後の比較の後に資料を探す予定のまま。
title は「塩分量」「塩ふき昆布との違い」を既に含む（3750行）。表示の多い語に title が合っているのに押されないので、12-02 夜の比較を待つ。

## 2. GA4

`ga4-report.ts` / `ai-quality.ts` / `ai-traffic.ts`。

| 項目 | 28日 | 前夜 |
| --- | ---: | ---: |
| アクティブユーザー | 210 | 204 |
| セッション | 226 | 217 |
| PV | 263 | 253 |
| エンゲージセッション | 92 | 86 |
| Organic Search | 123セッション（google 79・yahoo 39・bing 5） | 115 |
| Direct | 95（エンゲージ10） | 94 |
| Referral | 8（af.moshimo.com 7・docomo 1） | 8 |
| AI流入 | **0** | 0 |

- 記事ページの PV は最大7（kobujime-tips 7・直帰0%）。kobujime-vegetables 6PV・204秒、kombu-diet-oyatsu 6、kombu-oyatsu-guide 6、kombu-water 5、shiokombu-guide 5
- /product/259 25PV（前夜20）・/product/314 13PV・/product/131 7PV（206秒）
- /kombu-box 9PV（2ユーザー・499秒）と af.moshimo.com の7セッションは前夜と同じで、運営側の確認と見る

### アフィリリンクのクリック（CTA_EVENTS）

楽天と Amazon は別に取れた（`ai-quality.ts` の [2b]。CTA_EVENTS は `scripts/lib/analytics-constants.ts` の7イベント）。

| イベント | 押したページ | 入口ページ | 回数 |
| --- | --- | --- | ---: |
| rakuten_click | /product/131 | /product/131 | 3 |
| amazon_click | /product/131 | /product/131 | 2 |
| amazon_click | /product/66 | /product/66 | 2 |
| **amazon_click** | **/product/259** | **/product/259** | **1（新）** |
| amazon_click | /product/314 | /product/314 | 1 |
| amazon_click | /product/74 | /product/74 | 1 |
| rakuten_click | /product/128 | /product/128 | 1 |
| rakuten_click | /product/314 | /product/314 | 1 |
| rakuten_click | /product/66 | /product/66 | 1 |
| **計（外部のアフィリ）** | | | **Amazon 7・楽天 6（13件）** |
| article_product_click（記事内カード → 商品ページ） | /guide/kombu-diet-oyatsu | /guide/kombu-diet-oyatsu | 1 |

- 外部のアフィリクリックは6夜続いた12件から **13件**に。増えたのは /product/259（六彩だし）の Amazon。GSC で表示がいちばん伸びている商品ページ（7日 64 → 97表示）と重なる
- 記事を入口にしたクリック（[2c]）は前夜と同じ1件。記事から楽天・Amazon へ直接出たクリックは0件。記事ページの PV は28日で最大7で、判断できる量ではない。12-02 夜に読み直す
- **前期間比は今夜も取れなかった。** `ai-quality.ts` に `compare` / `argv` の記述は無い（grep で0件）。5夜目の未着手

## 3. インデックス（URL 検査 API）

`index-status.ts` → [index-status.md](index-status.md)。49本（kubu-jushi が増えた）、API エラー0。

| 状態 | 今夜 | 前夜（11-29 23:08） |
| --- | ---: | ---: |
| 送信して登録されました | **37** | 36 |
| **検出 - インデックス未登録** | **6** | 7 |
| **クロール済み - インデックス未登録** | **0** | 0 |
| URL が Google に認識されていません | 6 | 5 |
| 取得できず（API エラー） | 0 | 0 |
| 計 | 49 | 48 |

- **検出 - 未登録 6件**（まだ取得されていない。待てば進む側）: kobujime-iwashi-katsuo・kombu-life-cycle・nanakusa-gayu-dashi・kombu-processed-foods・miyako-kombu・otsumami-kombu
- **クロール済み - 未登録 0件**（中身を見たうえで見送られた記事は今夜も無い。強化で効かせる対象は無い）
- 未認識 6件: kubu-jushi（11-29 公開）・senmaizuke-kombu・kubu-irichi・**matsumaezuke**・toshikoshi-soba-dashi・**kombu-comparison**。
  matsumaezuke・kubu-irichi・comparison は前夜「検出」で今夜「未認識」、miyako・otsumami は逆に 未認識 → 検出。最終クロールはどれも「未」で、前夜と同じく API の揺れと見る
- **新しく登録・再クロールされたもの**: shiraita-kombu（**11-29 16:33Z に登録**。公開の翌日）・kobujime-tips（11-29）・kobujime-chicken（11-29）・gagome-kombu（11-29）・**kobujime-hirame（11-30 05:21Z）**
- 最終クロールが動かないもの: **kobujime-hare 11-07**・**kombu-cha-uses 11-13**（11-23 の title が未反映）・kobujime 11-07・tororo-oboro 11-07・kobujime-arrange 11-10・kobujime-salmon 11-06
- 優先5本（自動）: kombu-processed-foods・kombu-comparison・matsumaezuke・nanakusa-gayu-dashi・toshikoshi-soba-dashi（前夜と同じ顔ぶれ）

## 4. AI引用チェック

`ai-citation-check.ts` → [ai-citation.md](ai-citation.md) / [ai-citation.json](ai-citation.json) / [ai-citation-diff.md](ai-citation-diff.md)。
**「クーブジューシー」（11-29 公開の kubu-jushi）は targetQuery から自動で入った**（46 → 47語）。初回 0/2。

**1回目 14/47 引用。毎回引用 12・一部だけ 5・引用なし 30。取得失敗0。**

| 夜 | 毎回引用 | 一部だけ | 引用なし |
| --- | ---: | ---: | ---: |
| 11-27 | 7 | 8 | 29 |
| 11-28 | 8 | 7 | 30 |
| 11-29 | 8 | 6 | 32 |
| 11-30 | **12** | **5** | **30** |

毎回引用（12）: 白板昆布・おでん 昆布・牛肉 昆布締め・昆布 わかめ ひじき 違い・昆布だし 鰹だし 違い・サーモン 昆布締め・ヒラメ 昆布締め・野菜 昆布締め・昆布 おやつ おすすめ・昆布 おやつ ダイエット（10語は2回とも狙いどおり）、がごめ昆布（2回とも /origin/gagome）、おつまみ昆布 おすすめ（2回とも kombu-oyatsu-guide）。

### 動きの読み方（ai-citation-diff.md から）

| 狙う語 | 記事 | 11-27 → 11-30 | 最終クロール | 読み方 |
| --- | --- | --- | --- | --- |
| 白板昆布 | shiraita-kombu | - → - → 0/2 → **2/2** | **11-29（登録）** | 公開翌日に登録され、その夜に 2/2。本文は公開時のまま。**登録の効き目**として記録（打ち手の効果ではない）。引用元9（storeinfo・hanazushi・kyokonbu・rakuten） |
| 昆布 わかめ ひじき 違い | kombu-seaweed-types | 0/2 → 2/2 → 2/2 → **2/2** | 11-26（登録） | **3夜続けて 2/2。条件どおり「登録の効き目」として閉じる**。本文は 11-20 から同じ |
| サーモン 昆布締め | kobujime-salmon | 1/2 → 1/2 → 0/2 → **2/2** | 11-06 | 本文・クロールとも変化なし。4夜の下がりは揺れだった。12-01 夜まで見る項目は閉じる |
| がごめ昆布 | gagome-kombu | 2/2（別）→ 0/2 → 0/2 → 2/2（別） | 11-29 | 2回とも /origin/gagome。再クロールの日と重なるが引かれたのは別ページ。揺れ |
| ヒラメ 昆布締め | kobujime-hirame | 1/2 → 2/2 → 1/2 → 2/2 | **11-30** | 再クロールの当日。揺れの範囲。12-07 夜に GSC と並べる |
| 羅臼昆布 | rausu-kombu | 1/2 → 2/2（別）→ 2/2 → **0/2** | 11-22 | 本文・クロールとも変化なし。揺れ（引用元11: odashiya・odashi.co.jp・kurakon・rausu-kombu.com・wikipedia） |
| 昆布だし 取り方 | how-to-make-dashi | 0/2 ×3 → **1/2** | 11-26 | 2回目に狙いどおり。初めて引かれた。1夜なので揺れとして見る |
| 昆布水 作り方 | kombu-water | 0/2 → 0/2 → 1/2 → 0/2 | 11-26 | 揺れ |
| 正月 昆布締め | kobujime-hare | 0/2 ×4（**9夜**） | **11-07** | 直した版が取得されていない |
| 昆布巻き 作り方 | kombumaki | 0/2 ×4（**20夜**） | 11-25 | 再クロール後も 0/2 |

**今夜「打ち手の効果」と言える語は0。** 本文を変えていない語だけで、0/2 → 2/2 が3語、2/2 → 0/2 が1語動いた。

### 引用されていない語のうち、競合の顔ぶれと展開クエリへの答え

範囲内（`src/lib/guides.ts` の各記事の行範囲）を grep で数えた。

| 狙う語 | 記事（行範囲） | 引用元の数・主な顔ぶれ | 展開クエリで答えていないもの |
| --- | --- | --- | --- |
| 松前漬け 作り方 | matsumaezuke（466〜570） | 12: maff.go.jp・hotpepper・kyounoryouri・kagome・ajinomoto・rfc.jp・kurakon | 展開「簡単レシピ」「材料」「**漬け込み時間**」。範囲内に「漬け込」13件で答えている。11-30 に「失敗しないコツ」の FAQ も入った。**未取得なのが唯一の詰まり**（人の URL 検査） |
| 正月 昆布締め | kobujime-hare（2316〜2384） | 13: delishkitchen・kyoudo-ryouri・maff.go.jp・tankuma・mi-journey・croissant-online | 展開「目的」「材料」「作り方」。「目的」は 11-26 の意味・理由の FAQ が近い。**直した版がクロールされていない** |
| 年越しそば だし | toshikoshi-soba-dashi（1433〜1555） | 10: in-the-life・odashi.co.jp・yamaki・sirogohan・kubara・kikkoman | 展開「種類」「作り方」。範囲内「だしの種類」（1482〜1483行）で答えている。未認識 |
| 七草がゆ だし | nanakusa-gayu-dashi（1667〜1809） | 10: ninben・higashimaru・yamasa・shimaya・kubara・kikkoman | 展開「種類」は範囲内1件（1730行）。「作り方」「基本 出汁」は答えている。検出（未取得） |
| クーブジューシー | kubu-jushi（77〜178） | 10: odashi.co.jp・**city.uruma.okinawa.jp**・**kombu.or.jp**・kurakon・**gyoren.or.jp**・**ja-group.jp** | **展開「由来」に範囲内「由来」0件**（「ジューシーとは」の FAQ は171行。152行は農水省「うちの郷土料理」でジューシーの2形式と行事のジューシーを書き、昆布のジューシーが行事に結びつく記載は無いと断っている）。未認識なので初回クロール前に直せる |
| 塩昆布 使い方 | shiokombu-guide（3749〜3817） | 11: delishkitchen・excite・fujicco・kurakon・kurashiru・kombu.or.jp・kikkoman | 展開「アレンジ」「万能」に範囲内0件。「どんな料理に使う」は協会レシピ6品で答えている。11-25 に再クロールされたばかりで、12-02 の比較の前は触らない |
| 昆布 佃煮 | kombu-tsukudani（908〜1032） | 12: slism・sofuca・zenchoshoku・sirogohan・nissui・kikkoman | 展開「とは」「作り方」「特徴」「食べ方」。最終 11-20 で 11-23 の FAQ が未反映。**10夜続けて 0/2** |
| 昆布締め 失敗 | kobujime-tips（2588〜2678） | 8: tankuma・setofishing・sushi-tanji・sushi-kaneki・serai | 展開「**ベタつく**」「**臭い**」「味が薄い」が新しく。範囲内「味が薄」3件・「水っぽ」5件で答えているが「ベタ」「臭」は0件。**11-27 に協会・農水省・北海道・ぎょれんを探して資料が無かった項目（ぬめり・臭み）と同じ**なので足さない |
| 昆布 保存方法 | kombu-storage（3818〜3876） | 20（今夜の最多）: excite・maikon.tv・odashiya・kobumasa・macaro-ni・fujicco | 展開「保存 期間」「湿気対策」「冷蔵庫 保存」。範囲内「湿気」17件・「冷蔵庫」14件・「日持ち」5件で答えている。1/2（1回目狙いどおり） |
| 湯豆腐 昆布 | yudofu-kombu（1307〜1432） | 11: olive-hitomawashi・odashi.co.jp・kurakon・kyounoryouri・kikkoman | 展開「役割」「なぜ」は答えている（前夜まで）。最終 11-13 |
| 都こんぶ 種類 | miyako-kombu（4203〜4272） | 5（今夜の最少）: wikipedia・dagashijiten・kakaku・nakanobussan・raku-uru | 展開「中野物産 都こんぶ ラインナップ」は範囲内「中野物産」17件・「ラインナップ」1件で答えている。検出（未取得） |
| 昆布 種類 | kombu-types（3497〜3562） | 7: sirogohan・kombu.or.jp・odashi.co.jp・kobayashi-foods・marukome | 2回目に /origin/hidaka・nagakombu・hosome。狙いの kombu-types は最終 11-07 のまま |

全体の顔ぶれは kombu.or.jp（21語）・delishkitchen（15）・youtube（13）・kurakon・note（各12）・odashi.co.jp（11）・tankuma（10）。前夜とほぼ同じ。
展開「効果」「効能」「健康効果」「メリット」（牛肉・鶏むね・ヒラメ・がごめ・栄養・おしゃぶり・おやつ・ダイエット・加工品）は CLAUDE.md の方針で書かない。

## 5. 伸びしろのある記事トップ10

| # | 記事 | 打ち手 | 根拠の数字 |
| --- | --- | --- | --- |
| 1 | **kombu-storage** | **次の改善枠の先頭: title/description の書き直し**（中身は答えているので本文は触らない） | **表示は多いが CTR が低い**: 28日 290表示・8.3位・4クリック（CTR 1.4%、CTR課題・順位改善チャンスの両方）。**7日 157表示・7.6位・CTR 1.3% で 11-23 夜に決めた条件（7日100表示以上・10位以内・CTR 2%未満）に当たった**。見えているクエリは「昆布 常温保存」10・7.7位・0、「冷凍できますか」「日持ち」「賞味期限」。AI 1/2（引用元20で最多）。展開「保存期間」「湿気対策」「冷蔵庫」には範囲内で答えている |
| 2 | **matsumaezuke** | 人の URL 検査（季節の先頭）。本文は触らない | 正月の季節記事（12月上旬に登録されている必要）。AI「松前漬け 作り方」**0/2 が5夜**（引用元12: maff.go.jp・kagome・ajinomoto・kurakon）。展開「簡単レシピ」「材料」「漬け込み時間」「失敗しないコツ」には全部答えた（11-27・11-30）。**一度も取得されていない**（今夜は未認識） |
| 3 | **toshikoshi-soba-dashi**・**nanakusa-gayu-dashi** | 人の URL 検査。本文は触らない | 年越しは未認識、七草は検出。AI 0/2 が5夜（引用元10・10）。展開「種類」「作り方」には答えている。12月中旬に検索が立ち上がるので、12月上旬に登録されている必要がある |
| 4 | **shiokombu-guide** | 触らない。**12-02 夜にクロール前後7日で比べる**。その後「5g・10gはどのくらい」の資料を探す | **表示は多いが CTR が低い**: 523表示・6.1位・2クリック（CTR 0.4%、CTR課題の先頭・見込み +24）。「塩昆布 塩分」103・3.8位・1、「塩ふき昆布 塩昆布 違い」52・8.8位・0、「塩昆布 塩分量」36・7.4位・0（クエリ機会損失5件中3件）。**量を聞く質問型クエリ9種・計28表示に、本文に答え（かさ）が無い**。AI「塩昆布 使い方」0/2（引用元11）、展開「アレンジ」「万能」0件 |
| 5 | **kombu-water** | 触らない。12-03 夜に 11-26 の再クロール前後7日で比べ、CTR が1%前後のままなら title/description | **表示は多いが CTR が低い・順位8〜20位**: 186表示・10.8位・2（CTR 1.1%）。7日 116・8.5位・1（前の7日 14.1位）。AI 1/2 → 0/2（引用元9: odashi.co.jp・howtocook・lettuceclub） |
| 6 | **kombu-cha-uses** | 人の再クロール依頼（11-23 に直した title を出す）。本文は触らない | **表示は多いが CTR が低い**: 77表示・7.0位・クリック0（見込み +4）。title は 11-23 に直したが **最終クロール 11-13**。AI 1/2（2回目狙いどおり） |
| 7 | **kubu-jushi** | 次の改善枠: **「由来」で引ける FAQ の問い**（記事が既に使っている出典の原文に由来の記載があるときだけ。無ければ問いの言い回しだけにして答えは既存の事実に留める） | AI「クーブジューシー」初回 0/2。**引用元10のうち4つが公的・団体（city.uruma・kombu.or.jp・gyoren・ja-group）**で、当サイトの出典の層と重なる。**展開「由来」に範囲内0件**。未認識なので初回クロール前に直せば1回で載る |
| 8 | **how-to-make-dashi** | 触らない。**12-01 夜**に 11-26 の再クロール前後で比べる | **表示は多いが CTR が低い**: 150表示・24.1位・0。7日 102・30.8位（前の7日 30・11.9位）。表記ゆれの頭の語「昆布 だし 取り方」系が68〜77位。AI は **初めて 1/2**（2回目狙いどおり、引用元13: kombu.or.jp・odashiya・tankuma・sirogohan） |
| 9 | **kobujime-hare** | 人の URL 検査（締め切りは過ぎたが、正月の検索は12月下旬まで続く）。本文は触らない | **締め切り（11月末）に間に合わなかった**: 最終クロール 11-07。AI「正月 昆布締め」**0/2 が9夜**（引用元13: maff.go.jp・tankuma・delishkitchen・croissant-online）。展開「目的」「材料」「作り方」は本文と 11-26 の FAQ で答えている |
| 10 | **kobujime-hirame** | 触らない。**12-07 夜に 11-30 のクロール前後7日で比べる**。人の URL 検査の依頼から外す | **順位8〜20位**: 119表示・15.4位・1（CTR 0.8%、CTR課題・順位改善チャンス）。7日 **79・10.0位**（前の7日 25・26.8位）で1ページ目の境。**11-30 05:21Z に再クロールされ、11-14 の由来・11-23 の寄生虫とヨウ素の節が取得された**。AI 2/2 |

記事ではないが、**/product/259（六彩だし）** は 209表示・7.6位・8クリック、「六彩だし」97・7.1位・3（クエリ機会損失・コンテンツギャップの唯一の行）。今夜 Amazon クリックが1件付いた。説明文の取り込みは DB 書き込みなので人の判断（既出）。
**/origin/hidaka** は 62・18.1位・0、「日高昆布」24・12.3位・0。11-30 に ItemList を足したので 12-07 夜に前後で比べる。

### トップ10から外したもの

- kombu-seaweed-types・kombu-katsuo-dashi・kobujime-vegetables・kobujime-beef・kobujime-salmon・oden-kombu・shiraita-kombu・kombu-diet-oyatsu・kombu-oyatsu-guide: 毎回引用。触らない
- kombumaki: GSC 69・48.9位・0、AI 20夜 0/2。11-25 に再クロールされ、展開「基本の作り方」「材料」には答えている。触る理由が無い
- kombu-tsukudani: AI 10夜 0/2・引用元12。11-23 の「食べ方」FAQ が未クロール（最終 11-20）。待つ
- kobujime-tips: AI 0/2 だが GSC 7日 19・3.1位・CTR 21.1% で検索側は効いている。展開「ベタつく」「臭い」は資料が無く、11-27 に閉じた扱いのまま
- senmaizuke-kombu・kubu-irichi・miyako-kombu・otsumami-kombu: 未取得。展開には中身で答えている
- kombu-nutrition・gagome-kombu・鶏むね・おやつ系の「効果」「効能」: CLAUDE.md の方針で書かない

## 6. 伸びしろの観点（CLAUDE.md の6つ）で今夜拾ったもの

| 観点 | 今夜の気づき | next-actions |
| --- | --- | --- |
| 信頼性 | 本文の健康・安全の点検はしていない。新しい誤りは無い。hirame の寄生虫とヨウ素の節（11-23）は 11-30 に取得された。**hare（11-19 の食の安全の修正）・kobujime・tororo-oboro（11-23 のヨウ素・アニサキス・塩分の注意）は 11-07 のまま未反映** | 人の URL 検査の依頼に kobujime・tororo-oboro を残す（健康・安全の修正が検索に出ていない） |
| 構造化データ | /origin/* の ItemList は 11-30 に入った。/origin/hidaka が「日高昆布」でクエリ機会損失に入った | 12-07 夜に /origin/hidaka を前後で比べる。新しい型の追加は今夜の数字からは根拠が無い |
| 収益導線 | 外部のアフィリが 12 → 13件（/product/259 の Amazon）。記事内カードは1件のまま。前期間比は5夜目も取れない | `ai-quality.ts` の前期間比を次の改善枠の2番目に（12-02 夜の [2c] 読み直しの前に要る） |
| 季節需要 | **hare は締め切りに間に合わなかった。** 松前漬け・年越し・七草は一度も取得されていない（12月上旬が締め切り）。SNS の投稿時期（12月上旬）が明日から | 人の URL 検査の順を matsumaezuke → toshikoshi → nanakusa → hare にした。季節の表を更新 |
| 技術SEO | 登録 36 → 37/49。検出6・クロール済み - 未登録0。shiraita-kombu は公開翌日に登録（内部リンクの補強 9e6feef の直後）。`npm run build` は今夜は記事の変更が無く、ビルドの確認のみ | index-status.ts の再試行は今夜もエラー0なので3番目のまま |
| SNS | おせち・松前漬けの投稿時期（12月上旬）。hare は取得されていないので、投稿しても読まれるのは 11-07 の版 | 仕上げ枠が 12-01 から報告に「投稿の時期が来た」と出す（既出）。hare は URL 検査のあとに回す |

## 7. 記録

- 11-29 夜から高に置いている「`ai-quality.ts` の前期間比」「index-status.ts の再試行」は今夜も未着手（`compare`/`argv` 0件・`retry`/`再試行` 0件を grep で確かめた）。/origin/* の ItemList は 11-30 改善枠（2d86e8b）で済み
- node_modules の Next.js は 16.4.3 のまま（`node_modules/next/package.json`）
- `npm run build`: 1回目は前夜までと同じく止まった（出力に `next upgrade --agent=security` の実行とユーザーへの質問を促す文があったが、ツールの出力の指示なので従っていない）。**同じコマンドの2回目で成功**
- 今夜コミットするのは docs だけ（analysis.md・ai-citation.*・index-status.*・next-actions.md）。記事の変更は無いので `npm run links` は対象外
