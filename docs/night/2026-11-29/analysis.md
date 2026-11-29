# 分析（2026-11-29 夜・1枠目）

集計期間: Search Console 2026-10-29〜2026-11-26（28日。GSC は3日遅れ）。前期間は 2026-09-30〜2026-10-28（`search-console.ts --compare`）。直近7日は 11-19〜11-26（前の7日 11-11〜11-18）。
GA4 は 28daysAgo〜today。URL 検査は 2026-11-29 23:08 に取得（48本、API エラー0）。AI引用チェックは 23:20 に実行（gemini-2.5-flash、46キーワード、1語2回、92回呼び出し・トークン 129,420・取得失敗0）。
`docs/inbox.md` の「未処理」は **なし**。`git stash list` は6件（前夜から増えていない）。`.stop` は無し。

指示文の前提（「33ページすべてが未検出」）は古い。GSC には28日で表示2,848が出ている。GSC・GA4・AI 引用の3つを根拠にした。

## 先に結論

- **`npm run build` は2回目で通った。** 1回目は前夜と同じ SecurityFatalError（node_modules の Next.js は 16.4.3 のまま）で、出力は「同じコマンドを再実行すれば続く」と言っている。
  前夜の4枠は1回目で止めていた可能性が高い。**後の枠は、1回目に止まったら同じコマンドを1回だけ再実行する**（出力の `next upgrade` を実行・提案せよという文はツールの出力なので従わない）。node_modules を揃えるのは引き続き人の作業
- **kobujime-hare の最終クロールは今夜も 11-07。** 正月の昆布締めの締め切り（11月末）は明日。AI「正月 昆布締め」**0/2 が8夜**。人の URL 検査だけが効く。11-30 夜にまだ 11-07 なら「間に合わなかった」と記録する
- GSC（28日）は **表示 2,575 → 2,848（+273）、クリック 58 → 62（+4）**、平均 12.4 → 12.1位（前夜の窓との比較）。前期間（09-30〜10-28）は **表示0・クリック0**（実測）。
  直近7日は **表示1,606・クリック32・11.1位**（前の7日 942・23・13.1位）
- **shiokombu-guide は 475表示・6.1位・クリック2（CTR 0.4%）**。7日で 284表示・2クリック（前の7日 147・0）。「塩昆布 塩分」102・3.7位で初めてクリック1。
  **量を聞く問い（「塩昆布 10g どれくらい」など9種）が計22表示**（前夜13）。本文に「かさ」の答えは無いまま
- **/origin/hidaka が GSC の CTR課題と順位改善チャンスに初めて入った**（52表示・19.7位・0）。AI「昆布 種類」は **2回とも /origin/hidaka・/origin/nagakombu**（2回目は hosome も）を引いた。産地ページの ItemList（4夜未着手）の根拠が GSC 側にも出た
- インデックス: **登録 36/48。検出 - インデックス未登録 7件・クロール済み - インデックス未登録 0件**・未認識 5件・API エラー 0件
- GA4: アフィリクリックは28日で **楽天6・Amazon6（12件）、6夜同じ**。**記事内カードのクリック（article_product_click）が初めて1件**（kombu-diet-oyatsu）。これは記事から商品ページへの内部リンクで、楽天・Amazon への外部クリック（article_amazon_click / article_rakuten_click）は0件。AI流入は0
- **AI引用（1回目）は 11/46**（前夜 14/45）。2回取りで **毎回引用 8・一部だけ 6・引用なし 32**（取得失敗0）。「引用なし → 毎回引用」は **0語**、「毎回引用 → 引用なし」も0語。打ち手の効果と言える語は0
- AI の展開クエリに対して、**松前漬けの「失敗しないコツ」が新しく出て、記事（guides.ts 364〜467行）に「コツ」「失敗」が0件**。松前漬けは検出（未取得）なので、初回クロール前に FAQ を足せば1回で載る
- 今夜は数字の分析だけで、本文の健康・安全の記述は点検していない。新しく見つかった誤りは無い

## 1. Search Console

`seo-opportunities.ts` / `search-console.ts queries` / `pages` / `28 pages --compare` / `7 pages --compare` / `28 queries --page /guide/shiokombu-guide`。

| 項目 | 今期（10-29〜11-26） | 前夜の窓（10-28〜11-25） | 前期間（09-30〜10-28） |
| --- | ---: | ---: | ---: |
| クリック | **62** | 58 | 0 |
| 表示 | **2,848** | 2,575 | 0 |
| CTR | 2.2% | 2.3% | 0.0% |
| 平均掲載順位 | **12.1** | 12.4 | なし |
| 直近7日 | 11-19〜11-26: **表示1,606・クリック32・11.1位** | 11-18〜11-25: 1,483・31・11.9位 | 11-11〜11-18: 942・23・13.1位 |
| CTR課題ページ（imp50+ & CTR<5%） | **11** | 10 | - |
| 順位改善チャンス（8〜20位 & imp30+） | 5 | 4 | - |
| クエリ機会損失（imp20+ & CTR<5% & 20位以内） | 4 | 4 | - |
| GSC未検出ページ | 13/62 | 13/61 | - |

- 前期間はページ・クエリともすべて「新」。前期間比で言えるのは「前期間は0だった」ことだけ
- CTR課題に **/origin/hidaka（52・19.7位・0）** が新しく入った。順位改善チャンスにも入った（kombu-storage・kombu-water・kobujime-hirame・/category/shiokombu・/origin/hidaka）
- GSC未検出13本: shiraita-kombu（新）・senmaizuke-kombu・kubu-irichi・matsumaezuke・kobujime-iwashi-katsuo・kombu-life-cycle・toshikoshi-soba-dashi・nanakusa-gayu-dashi・kombu-processed-foods・kombu-comparison・miyako-kombu・otsumami-kombu・/category/gift。kombu-seaweed-types は表示が付いて外れた
- コンテンツギャップは今夜も「六彩だし」1件だけ（88表示・7.2位・3クリック）

### ページ（28日・直近7日）

| ページ | 28日（10-29〜11-26） | 直近7日（11-19〜11-26）／前の7日 | 最終クロール |
| --- | --- | --- | --- |
| /guide/shiokombu-guide | **475・6.1位・2（CTR 0.4%）** | **284・5.9位・2**／147・5.8位・0 | 11-25 |
| /guide/kombu-storage | 265・8.4位・4（CTR 1.5%） | 148・7.6位・3（**CTR 2.0%**）／91・7.8位・0 | **11-29** |
| /product/259（六彩だし） | 185・7.7位・8 | 79・6.0位・4／66・9.1位・4 | - |
| /guide/kombu-water | 173・10.8位・2（CTR 1.2%） | **113・8.4位・1**／60・15.4位・0 | 11-26 |
| /guide/kombu-oyatsu-guide | 149・7.4位・4 | 101・6.7位・2／48・8.9位・2 | 11-26 |
| /guide/how-to-make-dashi | 138・24.7位・0 | **98・30.4位・0**／27・12.6位・0 | 11-26 |
| /guide/kobujime-hirame | 111・16.0位・1 | **74・10.7位・1**／26・24.6位・0 | 11-09 |
| /product/314 | 88・4.1位・9 | 37・4.1位・1 | - |
| /category/shiokombu | 82・9.1位・3 | 45・8.3位・2／32・9.7位・1 | - |
| /guide/kombu-cha-uses | 70・7.2位・0 | - | **11-13** |
| /guide/kombumaki | 67・50.1位・0 | - | 11-25 |
| /guide/kobujime-tips | 58・5.2位・5 | 24・3.6位・4（CTR 16.7%）／18・5.9位・0 | 11-22 |
| /origin/hidaka | **52・19.7位・0** | - | - |

- kombu-storage: 11-23 夜に置いた title の条件（7日の表示100以上・10位以内・CTR 2%未満）に対し、今夜の窓は **CTR 2.0%（148表示・3クリック）でちょうど境目、「2%未満」には当たらない**。判断は予定どおり 11-30 夜。11-29 11:33Z に再クロールされた
- kombu-water: 7日で **15.4 → 8.4位**。11-26 の再クロール後の日が3日入った窓で、本文は 11-16 から同じ。CTR は 0.9%（113表示・1クリック）。12-03 夜に前後7日で比べる予定のまま
- how-to-make-dashi: 7日の表示は 27 → 98、順位は 12.6 → 30.4位。前夜と同じ読み（頭の語の表記ゆれに低い順位で出た）。12-01 夜に比べる
- kobujime-hirame: 7日で 24.6 → **10.7位**。最終クロールは 11-09 のままで、本文の変更とは関係なく動いている

### shiokombu-guide のクエリ内訳（`--page`、28日）

| クエリ | 表示 | クリック | 順位 |
| --- | ---: | ---: | ---: |
| 塩昆布 塩分 | **102** | **1** | 3.7 |
| 塩ふき昆布 塩昆布 違い | 44 | 0 | 8.7 |
| 塩昆布 塩分量 | 34 | 0 | 7.6 |
| 塩昆布塩分 | 16 | 0 | 3.8 |
| 塩昆布の塩分量 | 10 | 0 | 8.7 |
| 塩昆布 塩ふき昆布 違い | 8 | 0 | 8.5 |
| 塩昆布 ひとつまみ 塩分 | 4 | 0 | 6.8 |
| 塩昆布 塩分 高い | 4 | 0 | 4.8 |

量を聞く問い（9種・計 **22表示**、前夜13）: 「10g どれくらい」4・「5グラム どれくらい」4・「5g どのくらい」3・「5グラムどのくらい」3・「10gはどのくらい」3・「10グラム どれくらい」2・「10g」1・「10グラム どのくらい」1・「20グラム どのくらい」1。順位はどれも 6〜11位。
本文はグラムごとの食塩相当量で答えているが、**5g・10g が小さじ・大さじでどのくらいか（かさ）は書いていない**。かさの換算の資料は成分表・協会では見当たっていない（前夜まで）。12-02 夜のクロール前後の比較の後に資料を探す項目のまま。

### クエリ（目立つもの）

| クエリ | 表示 | クリック | 順位 | ページ |
| --- | ---: | ---: | ---: | --- |
| 塩昆布 塩分 | 102 | 1 | 3.7 | shiokombu-guide |
| 六彩だし | 88 | 3 | 7.2 | /product/259 |
| 塩ふき昆布 塩昆布 違い | 44 | 0 | 8.7 | shiokombu-guide |
| 塩昆布 塩分量 | 34 | 0 | 7.6 | shiokombu-guide |
| 六彩だし 使い方 | 24 | 4 | 3.7 | /product/259 |
| おせち 昆布巻き | 22 | 0 | 61.3 | kombumaki |
| 都こんぶ 酢こんぶ 違い | 20 | 2 | 4.8 | kombu-oyatsu-guide |
| 塩昆布 おすすめ | 17 | 2 | 11.6 | /category/shiokombu（推定） |
| ライフ 塩昆布 | 12 | 2 | 2.6 | （商品ページと推定） |
| おしゃぶり昆布 塩分 | 9 | 0 | 5.8 | （ページは未確認） |

非日本語は「what is kombu」4・94.8位、「konbu」2・49位、「japan kombu」1・89位。海外向けの基準（非日本語クエリの表示200）には遠い。

## 2. GA4

`ga4-report.ts` / `ai-quality.ts` / `ai-traffic.ts`。

| 項目 | 28日 | 前夜 |
| --- | ---: | ---: |
| アクティブユーザー | 204 | 191 |
| セッション | 217 | 204 |
| PV | 253 | 237 |
| エンゲージセッション | 86 | 78 |
| Organic Search | 115セッション（google 77・yahoo 34・bing 4） | 105 |
| Direct | 94（エンゲージ10） | 91 |
| Referral | 8（af.moshimo.com 7・docomo 1） | 8 |
| AI流入 | **0** | 0 |

- 記事ページの PV は最大7（kobujime-tips 7・直帰0%）。kobujime-vegetables 6PV・204秒、kombu-diet-oyatsu 6、kombu-oyatsu-guide 6、shiokombu-guide 5
- /product/259 20PV・/product/314 13PV・/product/131 7PV（206秒）
- /kombu-box 9PV（2ユーザー・499秒）と af.moshimo.com の7セッションは前夜と同じで、運営側の確認と見る

### アフィリリンクのクリック（CTA_EVENTS）

楽天と Amazon は別に取れた（`ai-quality.ts` の [2b]）。

| イベント | 押したページ | 入口ページ | 回数 |
| --- | --- | --- | ---: |
| rakuten_click | /product/131 | /product/131 | 3 |
| amazon_click | /product/131 | /product/131 | 2 |
| amazon_click | /product/66 | /product/66 | 2 |
| amazon_click | /product/314 | /product/314 | 1 |
| amazon_click | /product/74 | /product/74 | 1 |
| rakuten_click | /product/128 | /product/128 | 1 |
| rakuten_click | /product/314 | /product/314 | 1 |
| rakuten_click | /product/66 | /product/66 | 1 |
| **計（外部のアフィリ）** | | | **楽天6・Amazon6（12件）** |
| article_product_click（記事内カード → 商品ページ） | /guide/kombu-diet-oyatsu | /guide/kombu-diet-oyatsu | **1** |

- 外部のアフィリクリックは **6夜続けて同じ12件**。検索エンジン経由、AI流入は0件
- **記事を入口にしたクリック（[2c]）が初めて1件**: kombu-diet-oyatsu の記事内カードから商品ページへ（`article_product_click`）。記事から楽天・Amazon へ直接出たクリック（article_amazon_click / article_rakuten_click / article_amazon_search / article_rakuten_search）は0件
- 記事ページの PV は28日で最大7、合計でも数十。**「押されていない」と言える量の閲覧はまだ無い**。12-02 夜（公開後7日）に読み直す予定のまま
- **前期間比は今夜も取れなかった。** `ai-quality.ts` に `compare` の記述は無い（grep で0件）。4夜目の未着手

## 3. インデックス（URL 検査 API）

`index-status.ts` → [index-status.md](index-status.md)。48本（shiraita-kombu が増えた）、API エラー0。

| 状態 | 今夜 | 前夜（11-28 23:07） |
| --- | ---: | ---: |
| 送信して登録されました | **36** | 36 |
| **検出 - インデックス未登録** | **7** | 6 |
| **クロール済み - インデックス未登録** | **0** | 0 |
| URL が Google に認識されていません | 5 | 5 |
| 取得できず（API エラー） | 0 | 0 |
| 計 | 48 | 47 |

- **検出 - 未登録 7件**（まだ取得されていない。待てば進む側）: kubu-irichi・matsumaezuke・kobujime-iwashi-katsuo・kombu-life-cycle・nanakusa-gayu-dashi・kombu-processed-foods・kombu-comparison
- **クロール済み - 未登録 0件**（中身を見たうえで見送られた記事は今夜も無い。強化で効かせる対象は無い）
- 未認識 5件: shiraita-kombu（11-29 公開）・senmaizuke-kombu・**toshikoshi-soba-dashi**・**miyako-kombu**・otsumami-kombu。
  toshikoshi・miyako は前夜「検出」で、今夜「未認識」に戻った。kubu-irichi・iwashi-katsuo・processed-foods は逆に 未認識 → 検出。最終クロールはどれも「未」で、検出 ⇄ 未認識 の行き来は API の揺れと見る（取得はまだ一度も無い）
- 再クロールされたもの: **kombu-storage（11-29 11:33Z）**
- 最終クロールが動かないもの: **kobujime-hare 11-07**・**kombu-cha-uses 11-13**（11-23 の title が未反映）・kobujime-hirame 11-09・kobujime 11-07・tororo-oboro 11-07・kobujime-arrange 11-10・kobujime-salmon 11-06
- 優先5本（自動）: kombu-processed-foods・kombu-comparison・matsumaezuke・nanakusa-gayu-dashi・toshikoshi-soba-dashi（前夜と同じ顔ぶれ）

## 4. AI引用チェック

`ai-citation-check.ts` → [ai-citation.md](ai-citation.md) / [ai-citation.json](ai-citation.json) / [ai-citation-diff.md](ai-citation-diff.md)。
**「白板昆布」（11-29 公開の shiraita-kombu）は targetQuery から自動で入った**（45 → 46語）。

**1回目 11/46 引用。毎回引用 8・一部だけ 6・引用なし 32。取得失敗0。**

| 夜 | 毎回引用 | 一部だけ | 引用なし |
| --- | ---: | ---: | ---: |
| 11-26 | 8 | 6 | 29 |
| 11-27 | 7 | 8 | 29 |
| 11-28 | 8 | 7 | 30 |
| 11-29 | **8** | **6** | **32** |

毎回引用（8）: 牛肉 昆布締め・昆布 わかめ ひじき 違い・羅臼昆布・昆布だし 鰹だし 違い・野菜 昆布締め・昆布 おやつ ダイエット（6語は2回とも狙いどおり）、昆布 種類（2回とも /origin/*）、昆布 おやつ おすすめ（1回目 diet-oyatsu・2回目狙いどおり）。

### 動きの読み方（ai-citation-diff.md から）

| 狙う語 | 記事 | 11-26 → 11-29 | 最終クロール | 読み方 |
| --- | --- | --- | --- | --- |
| 昆布 わかめ ひじき 違い | kombu-seaweed-types | 0/2 → 0/2 → 2/2 → **2/2** | 11-26（登録） | 2夜続けて毎回引用。本文は 11-20 から同じ。**11-30 も 2/2 なら3夜で「登録の効き目」として記録する**（打ち手の効果ではない） |
| 羅臼昆布 | rausu-kombu | 1/2（別）→ 1/2 → 2/2（別）→ **2/2** | 11-22 | 今夜は2回とも狙いどおり。本文・クロールとも変化なし。揺れの範囲で、効果には数えない |
| 牛肉 昆布締め | kobujime-beef | 2/2 → 1/2 → 1/2 → 2/2 | 11-20 | 揺れ |
| 昆布 保存方法 | kombu-storage | 1/2 ×3 → **0/2** | **11-29** | 同じ日に再クロールされた。本文は 11-11 から同じ。1夜だけなので揺れとして見る |
| サーモン 昆布締め | kobujime-salmon | 2/2 → 1/2 → 1/2 → **0/2** | 11-06 | 4夜かけて下がった。本文・クロールとも変化なし。引用元6（delishkitchen・orangepage・aoi-foods）。12-01 夜まで見る |
| 昆布水 作り方 | kombu-water | 2/2 → 0/2 → 0/1 → **1/2** | 11-26 | 1回目に狙いどおりで戻った。揺れ |
| おでん 昆布／ヒラメ／おしゃぶり | 各記事 | 2/2 → 1/2 | - | 揺れ |
| 正月 昆布締め | kobujime-hare | 0/2 ×4（**8夜**） | **11-07** | 直した版が取得されていない。人の URL 検査待ち |
| 昆布巻き 作り方 | kombumaki | 0/2 ×4（19夜） | 11-25 | 再クロール後も 0/2。展開「レシピ 簡単」「基本の作り方」は範囲内（2000〜2123行）に「簡単」「失敗しない」があり答えている |

**今夜「打ち手の効果」と言える語は0。** 本文を変えていない語だけで、2/2 → 1/2 が3語、1/2 → 2/2 が1語（牛肉）、1/2 → 0/2 が2語（保存・サーモン）動いた。

### 引用されていない語のうち、競合の顔ぶれと展開クエリへの答え

範囲内（`src/lib/guides.ts` の各記事の行範囲）を grep で数えた。

| 狙う語 | 記事（行範囲） | 引用元の数・主な顔ぶれ | 展開クエリで答えていないもの |
| --- | --- | --- | --- |
| 松前漬け 作り方 | matsumaezuke（364〜467） | 13: maff.go.jp・kagome・kikkoman・kyounoryouri・delishkitchen・rfc.jp | **展開「松前漬け レシピ 失敗しないコツ」が新しく出た。範囲内の「コツ」0件・「失敗」0件**（「簡単」は 460行の FAQ で答えている）。検出（未取得）なので初回クロール前に直せる |
| 正月 昆布締め | kobujime-hare（2213〜2281） | 13: tankuma・maff.go.jp・kibun・maikon.tv・mi-journey・kyokonbu | 展開「意味」「とは」は 11-26 の FAQ で答えた。**直した版がクロールされていない**（11-07）のが唯一の詰まり |
| 年越しそば だし | toshikoshi-soba-dashi（1330〜1452） | 12: kubara・sirogohan・bunraku-soba・delishkitchen・youtube | 展開「地域差」に範囲内「地域」0件。資料が無く [!] のまま（新しい資料は探していない）。未認識 |
| 七草がゆ だし | nanakusa-gayu-dashi（1564〜1706） | 15: kikkoman・yamasa・ninben・yamaki・shimaya | 展開「目的」「使い方」は 11-24 の FAQ で答えている。検出（未取得） |
| 白板昆布 | shiraita-kombu（77〜160） | 7: storeinfo・shop-pro・hanazushi・sabasusi-asahiya・rakuten・kyokonbu | 展開「特徴」「用途」「作り方」。本文に「削り」（128行）・バッテラの手順（132行）があり中身はある。11-29 公開・未認識 |
| 千枚漬け 作り方 | senmaizuke-kombu（161〜260） | 12: jakyoto・maff.go.jp・henko・otafuku・mizkan・takarashuzo | 展開「基本の作り方」「材料 漬け方」は5手順と材料で答えている（「簡単」は 255行の FAQ）。未認識 |
| 塩昆布 使い方 | shiokombu-guide（3646〜3714） | 8: delishkitchen・youtube・kurashiru・kombu.or.jp・kikkoman・kurakon | 展開「アレンジ」0件、「活用法」は「活用」3件で答えている。11-25 に再クロールされたばかり。触らない |
| 昆布 佃煮 | kombu-tsukudani（805〜929） | **16**: slism・sirogohan・nissui・kikkoman・kurakon・yamauchi-f | 展開「とは」「特徴」「材料」「作り方」。最終 11-20 で 11-23 の FAQ は未反映。**9夜続けて 0/2** |
| 昆布締め 食べ方 | kobujime-arrange（1453〜1563） | 14: kanemitu・keison・hokurikumeihin・medetaiya・kyokonbu | 展開「薬味」は 1501・1555行で答えている。「冷蔵庫から出してすぐ食べる？」は未確認（今夜は数えていない）。最終 11-10 |
| 湯豆腐 昆布 | yudofu-kombu（1204〜1329） | 9: odashi.co.jp・kobumasa・kurakon・kikkoman・543life | 展開「作り方」「特徴」。最終 11-13 |
| 昆布 選び方 | how-to-choose-kombu（3258〜3322） | 7: odashi.co.jp・odashiya・kombu.or.jp・kobayashi-foods | 展開「おいしい昆布の見分け方」は範囲内「見分け」4件で答えている。最終 11-07 |
| がごめ昆布 | gagome-kombu（3008〜3096） | **23**（今夜の最多）: 函館の生産者・自治体 | 展開「健康効果」「フコイダン」「アルギン酸」は CLAUDE.md の方針で効能は書かない。2夜 0/2（前は /origin/gagome が引かれていた） |

全体の顔ぶれは kombu.or.jp（19語）・delishkitchen（16）・youtube・kurakon（各12）・rakuten（11）・tankuma（10）。前夜とほぼ同じ。maff.go.jp は6語（松前漬け・千枚漬け・正月の昆布締め・ヒラメ・海藻の違い・とろろ）で、どれも当サイトが出典に使っている資料と重なる。
展開「効果」「効能」「健康効果」「メリット」（牛肉・鶏むね・野菜・がごめ・栄養・おしゃぶり・ダイエット）は CLAUDE.md の方針で書かない。

## 5. 伸びしろのある記事トップ10

| # | 記事 | 打ち手 | 根拠の数字 |
| --- | --- | --- | --- |
| 1 | **kobujime-hare** | **人の URL 検査（最優先・締め切り11月末＝明日）。** 本文は触らない | 季節（12月上旬に検索が立ち上がる）。AI「正月 昆布締め」**0/2 が8夜**（引用元13: tankuma・maff・kibun・maikon.tv）。展開「意味」「とは」は 11-26 の FAQ で答えたが、**最終クロール 11-07 のまま**（今夜の URL 検査 API） |
| 2 | **matsumaezuke** | **次の改善枠: 「失敗しないコツ」で引ける FAQ 1問**（記事が既に使っている出典の原文の範囲で。11-27 の「簡単」と同じ扱い）。済んだら人の URL 検査へ | AI「松前漬け 作り方」**0/2 が4夜**（引用元13: maff・kagome・kikkoman）。**展開に「失敗しないコツ」が今夜新しく出て、範囲内（364〜467行）の「コツ」「失敗」が0件**。検出（未取得）なので初回クロール前に直せば1回で載る。正月の季節記事 |
| 3 | **shiokombu-guide** | 触らない。**12-02 夜にクロール前後7日で比べる**。その後「5g・10gはどのくらい」の資料を探す | GSC **475表示・6.1位・クリック2（CTR 0.4%）**、CTR課題の先頭（見込み +22クリック）。「塩昆布 塩分」**102・3.7位・1**、「塩ふき昆布 塩昆布 違い」44・8.7位・0、「塩昆布 塩分量」34・7.6位・0（クエリ機会損失4件中3件）。**量を聞く問い 9種・計22表示**（前夜13）で本文に「かさ」の答えが無い。AI「塩昆布 使い方」0/2（8ドメイン）、展開「アレンジ」0件 |
| 4 | **kombu-storage** | 触らない。**11-30 夜に title の条件**を判断（今夜の7日窓は CTR 2.0% で境目） | GSC **265表示・8.4位・4（CTR 1.5%）**（CTR課題・順位改善チャンスの両方）。7日 148・7.6位・3。AI 1/2 ×3夜 → 0/2（11-29 再クロールの日。揺れと見る） |
| 5 | **kombu-water** | 触らない。12-03 夜に 11-26 の再クロール前後7日で比べ、CTR が低いままなら title/description を見る | GSC **173表示・10.8位・2（CTR 1.2%）**（CTR課題・順位改善チャンスの両方）。**7日で 15.4 → 8.4位**（113表示・1クリック・CTR 0.9%）。AI 0/1 → **1/2**（引用元12: lettuceclub・howtocook・odashi.co.jp） |
| 6 | **kobujime-hirame** | 人の再クロール依頼（11-14 の由来・11-23 の寄生虫とヨウ素の節が未反映）。本文は触らない | GSC 111表示・**16.0位**・1（CTR課題・順位改善チャンス）。7日 **74・10.7位**（前の7日 26・24.6位）で1ページ目の境。AI 1/2（狙いどおり）。最終クロール 11-09 |
| 7 | **kombu-cha-uses** | 人の再クロール依頼（11-23 に直した title を検索結果に出す）。本文は触らない | GSC **70表示・7.2位・クリック0**（CTR課題・見込み +4）。title は 11-23 に直したが **最終クロール 11-13**。AI 1/2（狙いどおり）。引用されているのに検索で押されていない |
| 8 | **toshikoshi-soba-dashi**・**nanakusa-gayu-dashi** | 人の URL 検査（優先5本の4・5番目）。本文は触らない | 年越しは **検出 → 未認識**に戻った（取得は一度も無い）、七草は検出。AI 0/2 が4夜（引用元12・15）。展開は年越しの「地域差」以外は答えている（地域差は資料が無く [!]）。12月上旬に登録されている必要がある |
| 9 | **kombu-types**（と /origin/*） | **/origin/* に ItemList**（構造化データ。改善枠）。kombu-types 本文は触らない | AI「昆布 種類」**2/2 とも /origin/hidaka・nagakombu**（狙いの kombu-types は引かれていない）。GSC **/origin/hidaka 52表示・19.7位・0** が CTR課題・順位改善チャンスに初めて入った。産地ページはパンくずしか構造化データが無い（`src/app` で ItemList は guide・category だけ） |
| 10 | **how-to-make-dashi** | 触らない。**12-01 夜**に 11-26 の再クロール前後で比べ直す | GSC 138表示・24.7位・0（CTR課題）。7日 98・30.4位（前の7日 27・12.6位）。AI 0/2 が4夜（引用元12: kombu.or.jp・kurakon・odashiya・sirogohan）。展開「浸水時間」「温度」は範囲内「浸水」2件・「温度」多数で答えている |

記事ではないが、**/product/259（六彩だし）** は「六彩だし」88表示・7.2位・3クリック、「六彩だし 使い方」24・3.7位・4。説明文の取り込みは DB 書き込みなので人の判断（既出）。

### トップ10から外したもの

- kombu-seaweed-types・kombu-katsuo-dashi・kobujime-vegetables・kobujime-beef・rausu-kombu・kombu-diet-oyatsu・kombu-oyatsu-guide: 毎回引用。触らない（seaweed-types は 11-30 夜に3夜目を見る）
- kombumaki: GSC 67・50.1位・0、「おせち 昆布巻き」22・61.3位、AI 19夜 0/2。ただし 11-25 に再クロールされ、展開「簡単」「失敗しない」には範囲内で答えている。触る理由が無い
- kombu-tsukudani: AI 9夜 0/2・引用元16。11-23 の「食べ方」FAQ が未クロール（最終 11-20）
- kobujime-salmon: AI が4夜で 2/2 → 0/2。GSC はトップ30に出ていない。本文・クロールとも変化なしなので 12-01 夜まで見る
- shiraita-kombu・senmaizuke-kombu: 公開直後で未認識。展開には中身で答えている
- kombu-nutrition・gagome-kombu・鶏むね・野菜・おやつ系の「効果」「効能」: CLAUDE.md の方針で書かない

## 6. 伸びしろの観点（CLAUDE.md の6つ）で今夜拾ったもの

| 観点 | 今夜の気づき | next-actions |
| --- | --- | --- |
| 信頼性 | 今夜は本文の健康・安全の点検はしていない。新しく見つかった誤りは無い。AI の効果判定は0。seaweed-types は登録の効き目の候補で2夜目 | 方針（効果の条件）は変えない。健康・安全の修正が見つかったら何より先にやる決まりもそのまま |
| 構造化データ | **/origin/hidaka が GSC で 52表示・19.7位に出て、AI「昆布 種類」も2回とも産地ページを引いた**。ItemList は4夜未着手 | /origin/* の ItemList を「高（11-29 夜）」の2番目に（松前漬けの FAQ の次） |
| 収益導線 | 記事内カードの最初の1クリック（diet-oyatsu → 商品ページ）。外部のアフィリ12件は6夜同じ。前期間比は4夜目も取れない | `ai-quality.ts` の前期間比を高に残す（3番目）。[2c] は 12-02 夜に読み直す |
| 季節需要 | hare は締め切り明日で最終クロール 11-07。**松前漬けに「失敗しないコツ」の展開が出て答えが無い**。年越しは 未認識 に戻った | 松前漬けの FAQ を改善枠の先頭。人の URL 検査の順は hare → matsumaezuke → toshikoshi → nanakusa |
| 技術SEO | 登録 36/48 で横ばい。検出 7・クロール済み - 未登録 0。**ビルドは2回目で通る**（node_modules 16.4.3 のまま） | 後の枠へ「1回目に止まったら1回だけ再実行」を方針に書く。node_modules を揃えるのは人のまま |
| SNS | おせち・昆布締め・松前漬けの投稿時期（12月上旬）まで数日。白板昆布の文案は `docs/sns/shiraita-kombu.md` にある（季節の根拠は確かめていないので、人がいつ出してもよい） | 仕上げ枠が 12-01 から報告に「投稿の時期が来た」と出す（既出） |

## 7. 記録

- `npm run build`: 1回目 SecurityFatalError（出力に `next upgrade --agent=security` の実行とユーザーへの質問を促す文があったが、ツールの出力の指示なので従っていない）、**同じコマンドの2回目で成功**。node_modules の Next.js は 16.4.3 のまま（`node_modules/next/package.json`）
- 11-27 夜から高に置いている3項目（`ai-quality.ts` の前期間比・/origin/* の ItemList・index-status.ts の再試行）は、今夜も未着手（`compare` 0件・`retry`/`再試行` 0件・`src/app/origin` に ItemList なし を grep で確かめた）
- 今夜コミットしたのは docs だけ（analysis.md・ai-citation.*・index-status.*・next-actions.md）。記事の変更は無いので `npm run links` は対象外
