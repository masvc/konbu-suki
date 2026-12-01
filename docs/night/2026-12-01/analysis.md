# 分析（2026-12-01 夜・1枠目）

集計期間: Search Console 2026-10-31〜2026-11-28（28日。GSC は3日遅れ）。前期間は 2026-10-02〜2026-10-30（`search-console.ts --compare`）。直近7日は 11-21〜11-28（前の7日 11-13〜11-20）。
GA4 は 28daysAgo〜today（1回目は API が 502 を返し、同じコマンドの2回目で取れた）。URL 検査は 2026-12-01 23:07 に取得（50本、API エラー0）。AI引用チェックは同じ夜に実行（48キーワード、1語2回、取得失敗0、トークン 136,747）。
`docs/inbox.md` の「未処理」は **なし**。`git stash list` は6件（前夜から増えていない）。`.stop` は無し。

指示文の前提（「33ページすべてが未検出」）は古い。GSC には28日で表示3,426が出ている。GSC・GA4・AI 引用の3つを根拠にした。

## 先に結論

- GSC（28日）は **表示 3,134 → 3,426（+292）、クリック 66 → 75（+9）**、平均 11.7 → 11.6位（前夜の窓との比較）。前期間（10-02〜10-30）は **表示0・クリック0**（実測）。
  直近7日は **表示1,891・クリック39・10.3位**（前の7日 1,062・24・12.9位）
- インデックス: **登録 38/50。検出 - インデックス未登録 8件・クロール済み - インデックス未登録 0件**・未認識 4件・API エラー 0件。
  **tororo-kombu-onigiri が公開翌日（12-01）に登録**、kombu-katsuo-dashi が 12-01 に再クロール。kobujime-hare は今夜も最終クロール 11-07
- **AI引用（1回目）は 15/48**（前夜 14/47）。2回取りで **毎回引用 10・一部だけ 5・引用なし 33**（取得失敗0）。
  「引用なし → 毎回引用」は2語（クーブジューシー・羅臼昆布）。**打ち手の効果と言える語は0**（クーブジューシーは 12-01 01:00 に「由来」を足したが、URL 検査では未取得＝変更後の版がクロール済みという条件を満たさない。羅臼は本文を変えていない揺れ）
- GA4: 外部のアフィリクリックは28日で **Amazon 7・楽天 6（13件）**、前夜と同じ。**記事を入口にしたクリックが 1 → 2件**（新しく shiraita-kombu の article_rakuten_search 1）。
  **`ai-quality.ts` の前期間比 [2d] が初めて出た**（前期間 57〜29日前はすべて0）。AI流入は0
- how-to-make-dashi を予定どおり 11-26 の再クロール前後7日で比べた。表示 41 → 102 に増えたが順位は 18.2 → 32.4位。増えたのは頭の語（「昆布だし 取り方」の表記ゆれ）で 49〜103位。**title は既に答えを含んでいて、押されない理由は順位の側。title の書き直しはしない**
- 今夜は数字の分析だけで、本文の健康・安全の記述は点検していない。新しく見つかった誤りは無い

## 1. Search Console

`seo-opportunities.ts` / `search-console.ts queries` / `pages` / `--compare` / `7 pages --compare` / `7 queries --page /guide/how-to-make-dashi --compare` / `28 queries --page`（shiokombu-guide・oden-kombu）。

| 項目 | 今期（10-31〜11-28） | 前夜の窓（10-30〜11-27） | 前期間（10-02〜10-30） |
| --- | ---: | ---: | ---: |
| クリック | **75** | 66 | 0 |
| 表示 | **3,426** | 3,134 | 0 |
| CTR | 2.2% | 2.1% | 0.0% |
| 平均掲載順位 | **11.6** | 11.7 | なし |
| 直近7日 | 11-21〜11-28: **表示1,891・クリック39・10.3位** | 11-20〜11-27: 1,762・33・10.5位 | 11-13〜11-20: 1,062・24・12.9位 |
| CTR課題ページ（imp50+ & CTR<5%） | **13** | 11 | - |
| 順位改善チャンス（8〜20位 & imp30+） | **10** | 8 | - |
| クエリ機会損失（imp20+ & CTR<5% & 20位以内） | **6** | 5 | - |
| GSC未検出ページ | 15/64 | 14/63 | - |

- 前期間はページ・クエリともすべて「新」。前期間比で言えるのは「前期間は0だった」ことだけ
- CTR課題に **oshaburi-kombu（52・6.1位・0）・oden-kombu（51・9.0位・0）** が新しく入った
- 順位改善チャンスに **kombu-nutrition（31・11.7位・0）** が新しく入った。/origin/hidaka は 74・16.6位・0
- クエリ機会損失に **「利尻昆」21・17.4位・0**（打ち間違いと見られる）が新しく入った。「日高昆布」33・11.3位・0
- GSC未検出15本: tororo-kombu-onigiri（新・11-30 公開）・kubu-jushi・shiraita-kombu・senmaizuke-kombu・kubu-irichi・matsumaezuke・kobujime-iwashi-katsuo・kombu-life-cycle・toshikoshi-soba-dashi・nanakusa-gayu-dashi・kombu-processed-foods・kombu-comparison・miyako-kombu・otsumami-kombu・/category/gift
- コンテンツギャップは今夜も「六彩だし」1件だけ（109表示・6.9位・5クリック）

### ページ（28日・直近7日）

| ページ | 28日（10-31〜11-28） | 直近7日（11-21〜11-28）／前の7日 | 最終クロール |
| --- | --- | --- | --- |
| /guide/shiokombu-guide | **581・6.2位・3（CTR 0.5%）** | 351・6.1位・3／153・5.5位・0 | 11-25 |
| /guide/kombu-storage | 310・8.5位・4（CTR 1.3%） | 160・8.1位・1（CTR 0.6%）／100・7.5位・2 | 11-29（12-01 の title は未取得） |
| /product/259（六彩だし） | 235・7.3位・11 | 116・5.3位・7／67・9.6位・4 | - |
| /guide/kombu-water | 206・10.4位・2（CTR 1.0%） | 127・8.3位・1／69・13.9位・1 | 11-26 |
| /guide/kombu-oyatsu-guide | 182・7.5位・4 | 111・6.8位・2／70・8.8位・2 | 11-26 |
| /guide/how-to-make-dashi | 162・25.8位・0 | **102・32.4位・0／41・18.2位・0** | 11-26 |
| /guide/kobujime-hirame | 130・14.8位・2 | **80・9.9位・1**／34・21.9位・0 | 11-30 |
| /category/shiokombu | 97・9.2位・3 | 54・8.7位・2／34・9.4位・1 | - |
| /product/314 | 92・4.1位・9 | - | - |
| /guide/kombu-cha-uses | 85・6.8位・0 | - | **11-13** |
| /origin/hidaka | 74・16.6位・0 | - | - |
| /guide/kombumaki | 70・48.4位・0 | - | 11-25 |
| /guide/kobujime-tips | 66・5.1位・6 | 23・3.7位・4（CTR 17.4%）／25・5.1位・1 | 11-29 |
| /guide/kombu-diet-oyatsu | 53・7.2位・3 | 46・7.2位・3／7・7.0位・0 | 11-24 |
| /guide/oshaburi-kombu | 52・6.1位・0 | - | 11-14 |
| /guide/oden-kombu | 51・9.0位・0 | - | 11-25 |
| /guide/kobujime-vegetables | 42・5.8位・4 | 35・5.7位・4／6・6.0位・0 | 11-23 |

- **how-to-make-dashi（12-01 夜に比べる予定だったもの）**: 11-26 の再クロール後7日（11-21〜11-28 は再クロールの5日前から入るが、表示の大半はクロール後）で表示 41 → 102、順位 18.2 → 32.4位、クリックは前後とも0。
  見えているクエリは「昆布だし 取り方」「昆布 だし の 取り 方」「昆布出汁の取り方」など表記ゆれの頭の語が **49〜103位**、「昆布だし 水から」7・**1.0位**、「出汁 取り方 昆布」1・6.0位、「湯豆腐 昆布 水から」1・3.0位。
  title（3665行）は「水1Lに昆布10〜20g・30分浸けて沸騰直前に取り出す」と答えを含む。AI の展開「温度 時間」にも範囲内で「温度」9件で答えている。**押されない理由は検索結果の見え方ではなく、頭の語で上位に入っていないこと**。title は触らず、頭の語の順位を 12-15 夜ごろまで見る
- **kombu-storage**: 7日の CTR は 0.6%（160表示・1クリック）。12-01 01:00 に直した title（e3a6f61）はまだ取得されていない（最終クロール 11-29）。12-08 夜ごろの比較の予定のまま
- **kobujime-hirame**: 7日で 21.9 → **9.9位**、80表示・1クリック。11-30 の再クロール後の窓に入りかけている。12-07 夜に比べる予定のまま
- **kombu-water**: 7日で 13.9 → 8.3位、CTR 0.8%。12-03 夜の比較の予定のまま
- **oden-kombu**: 28日 51・9.0位・0。見えているクエリは「おでん 昆布 結ば ない」3・20.7位、「おでん 結び昆布 入れる タイミング」2・10.0位、「結び昆布 だし昆布 違い」1・11.0位。
  本文は範囲内（672〜783行）で「結ばない」2件・「入れる時」4件と答えている。表示が少なく、title の条件（7日100表示以上）には遠い。季節の最中なので見続ける

### shiokombu-guide のクエリ内訳（`--page`、28日）

| クエリ | 表示 | クリック | 順位 |
| --- | ---: | ---: | ---: |
| 塩昆布 塩分 | **108** | **1** | 3.8 |
| 塩ふき昆布 塩昆布 違い | 56 | 0 | 8.8 |
| 塩昆布 塩分量 | 36 | 0 | 7.4 |
| 塩昆布塩分 | 18 | 0 | 3.9 |
| 塩昆布の塩分量 | 12 | 0 | 8.0 |
| 塩昆布 ひとつまみ 塩分 | 8 | 0 | 5.1 |
| 塩昆布 塩ふき昆布 違い | 8 | 0 | 8.5 |
| 塩昆布塩分量 | 8 | 0 | 6.9 |
| 塩昆布 塩分 高い | 7 | 0 | 4.9 |

量を聞く質問型クエリ（「5グラム どれくらい」8・「5グラムどのくらい」6・「10g どれくらい」6・「10gはどのくらい」6・「10グラム どれくらい」5・「5g どのくらい」4・「10グラム どのくらい」2・「6g どれくらい」1・「10g」1・「20グラム どのくらい」1・「何グラム」1）は **11種・計41表示**（前夜 9種・28表示）。順位は 6.5〜11位で、クリックは0。
本文はグラムごとの食塩相当量で答えているが、**かさ（小さじ・大さじ・ひとつまみ）は書いていない**。資料は見つかっていない。12-02 夜のクロール前後の比較のあと、資料を探す予定のまま。

## 2. GA4

`ga4-report.ts`（1回目 502・2回目で取得）/ `ai-quality.ts` / `ai-traffic.ts`。

| 項目 | 28日 | 前夜 |
| --- | ---: | ---: |
| アクティブユーザー | 219 | 210 |
| セッション | 236 | 226 |
| PV | 273 | 263 |
| エンゲージセッション | 94 | 92 |
| Organic Search | 131セッション（google 86・yahoo 39・bing 6） | 123 |
| Direct | 97（エンゲージ10） | 95 |
| Referral | 8（af.moshimo.com 7・docomo 1） | 8 |
| AI流入 | **0** | 0 |

- 記事ページの PV は最大7（kobujime-tips 7・kombu-water 7）。kobujime-vegetables 6PV・204秒、kombu-diet-oyatsu 6、kombu-oyatsu-guide 6、shiokombu-guide 6、kombu-nutrition 5
- /product/259 26PV・/product/314 13PV・/product/131 8PV（156秒）
- /kombu-box 9PV（2ユーザー・499秒）と af.moshimo.com の7セッションは前夜と同じで、運営側の確認と見る

### アフィリリンクのクリック（CTA_EVENTS）

楽天と Amazon は別に取れた（`ai-quality.ts` の [2b]。CTA_EVENTS は `scripts/lib/analytics-constants.ts`）。

| イベント | 押したページ | 入口ページ | 回数 |
| --- | --- | --- | ---: |
| rakuten_click | /product/131 | /product/131 | 3 |
| amazon_click | /product/131 | /product/131 | 2 |
| amazon_click | /product/66 | /product/66 | 2 |
| amazon_click | /product/259 | /product/259 | 1 |
| amazon_click | /product/314 | /product/314 | 1 |
| amazon_click | /product/74 | /product/74 | 1 |
| rakuten_click | /product/128 | /product/128 | 1 |
| rakuten_click | /product/314 | /product/314 | 1 |
| rakuten_click | /product/66 | /product/66 | 1 |
| **計（外部のアフィリ）** | | | **Amazon 7・楽天 6（13件）** |
| article_product_click（記事内カード → 商品ページ） | /guide/kombu-diet-oyatsu | /guide/kombu-diet-oyatsu | 1 |
| **article_rakuten_search（記事末尾の楽天検索リンク）** | **/guide/shiraita-kombu** | **/guide/shiraita-kombu** | **1（新）** |

前期間比（`ai-quality.ts` [2d]。今期 28daysAgo〜today / 前期間 57daysAgo〜29daysAgo）:

| 区分 | 今期 | 前期間 | 差 |
| --- | ---: | ---: | ---: |
| amazon_click | 7 | 0 | +7 |
| rakuten_click | 6 | 0 | +6 |
| article_product_click | 1 | 0 | +1 |
| article_rakuten_search | 1 | 0 | +1 |
| Amazon（amazon を含む） | 7 | 0 | +7 |
| 楽天（rakuten を含む。記事の検索リンクを含む） | 7 | 0 | +7 |

- 外部のアフィリクリックは前夜と同じ13件。記事を入口にしたクリックは 1 → **2件**（shiraita-kombu は 11-29 登録・AI 2/2 → 1/2 の記事）。
  記事から楽天へ出たクリックはこれが初めて。量は判断できる段階ではない。**12-02 夜に予定どおり読み直す**（前期間比が出るようになったので「前期間0 → 今期2」と言える）

## 3. インデックス（URL 検査 API）

`index-status.ts` → [index-status.md](index-status.md)。50本（tororo-kombu-onigiri が増えた）、API エラー0。

| 状態 | 今夜 | 前夜（11-30 23:07） |
| --- | ---: | ---: |
| 送信して登録されました | **38** | 37 |
| **検出 - インデックス未登録** | **8** | 6 |
| **クロール済み - インデックス未登録** | **0** | 0 |
| URL が Google に認識されていません | 4 | 6 |
| 取得できず（API エラー） | 0 | 0 |
| 計 | 50 | 49 |

- **検出 - 未登録 8件**（まだ取得されていない。待てば進む側）: kubu-jushi・senmaizuke-kombu・**matsumaezuke**・kobujime-iwashi-katsuo・kombu-life-cycle・**toshikoshi-soba-dashi**・kombu-processed-foods・otsumami-kombu
- **クロール済み - 未登録 0件**（中身を見たうえで見送られた記事は今夜も無い。強化で効かせる対象は無い）
- 未認識 4件: kubu-irichi・**nanakusa-gayu-dashi**・kombu-comparison・miyako-kombu。
  kubu-jushi・senmaizuke・matsumaezuke・toshikoshi は 未認識 → 検出、nanakusa・miyako は 検出 → 未認識。最終クロールはどれも「未」で、前夜までと同じく API の揺れと見る
- **新しく登録・再クロールされたもの**: **tororo-kombu-onigiri（12-01 11:13Z に登録。公開の翌日）**・kombu-katsuo-dashi（12-01 再クロール）
- 最終クロールが動かないもの: **kobujime-hare 11-07**・**kombu-cha-uses 11-13**（11-23 の title が未反映）・kobujime 11-07・tororo-oboro 11-07・kobujime-tai 11-07・kobujime-arrange 11-10・kobujime-salmon 11-06
- 優先5本（自動）: kombu-processed-foods・kombu-comparison・matsumaezuke・nanakusa-gayu-dashi・toshikoshi-soba-dashi（前夜と同じ顔ぶれ）

## 4. AI引用チェック

`ai-citation-check.ts` → [ai-citation.md](ai-citation.md) / [ai-citation.json](ai-citation.json) / [ai-citation-diff.md](ai-citation-diff.md)。
**「とろろ昆布 おにぎり」（11-30 公開の tororo-kombu-onigiri）は targetQuery から自動で入った**（47 → 48語）。初回 0/2。

**1回目 15/48 引用。毎回引用 10・一部だけ 5・引用なし 33。取得失敗0。**

| 夜 | 毎回引用 | 一部だけ | 引用なし |
| --- | ---: | ---: | ---: |
| 11-28 | 8 | 7 | 30 |
| 11-29 | 8 | 6 | 32 |
| 11-30 | 12 | 5 | 30 |
| 12-01 | **10** | **5** | **33** |

毎回引用（10）: クーブジューシー・牛肉 昆布締め・昆布 わかめ ひじき 違い・昆布茶 使い方・羅臼昆布・昆布だし 鰹だし 違い・ヒラメ 昆布締め・野菜 昆布締め・昆布 おやつ おすすめ（9語は2回とも狙いどおり）、昆布 おやつ ダイエット（1回目は kombu-oyatsu-guide）。

### 動きの読み方（ai-citation-diff.md から）

| 狙う語 | 記事 | 11-28 → 12-01 | 最終クロール | 読み方 |
| --- | --- | --- | --- | --- |
| クーブジューシー | kubu-jushi | - → - → 0/2 → **2/2** | **未（検出）** | 12-01 01:00 に「由来」の節と FAQ を足した（b8c1327）その夜に 2/2。ただし URL 検査では一度も取得されていない。**「変更後の版がクロール済み」の条件を満たさないので効果に数えない**。Gemini の検索が Google のインデックス以外から取っている可能性があり、理由は確かめられない。12-03 夜まで見る |
| 羅臼昆布 | rausu-kombu | 2/2（別）→ 2/2 → 0/2 → **2/2** | 11-22 | 本文・クロールとも変化なし。揺れ |
| 昆布茶 使い方 | kombu-cha-uses | 1/2 ×3 → **2/2** | **11-13** | 11-23 の title は未取得。揺れ |
| ヒラメ 昆布締め | kobujime-hirame | 2/2 → 1/2 → 2/2 → **2/2** | 11-30 | 2夜続けて 2/2。11-30 の再クロールで 11-14・11-23 の変更が取得された直後。条件（変更後の版がクロール済み・2/2 が3夜）まであと1夜。**12-02 夜も 2/2 なら打ち手の効果の候補** |
| サーモン 昆布締め | kobujime-salmon | 1/2 → 0/2 → 2/2 → **0/2** | 11-06 | 揺れ（本文・クロールとも変化なし） |
| がごめ昆布 | gagome-kombu | 0/2 → 0/2 → 2/2（別）→ 0/2 | 11-29 | 揺れ |
| 白板昆布 | shiraita-kombu | - → 0/2 → 2/2 → 1/2 | 11-29 | 揺れの範囲 |
| 鯛 昆布締め | kobujime-tai | 0/2 ×4 | 11-07 | 引用元11（medetaiya・delishkitchen・wikipedia・tankuma・sirogohan）。展開「とは」「作り方」「特徴」「旨味」は範囲内（2584〜2688行）で答えている（「旨味」3件・FAQ「とは」）。**前夜の展開「保存期間」に範囲内0件（「日持ち」1件は2677行の安全の節）**。FAQ の問いが無い |
| 正月 昆布締め | kobujime-hare | 0/2（**10夜**） | **11-07** | 展開「何を作る」が新しく出た。範囲内「何を作」0件。ただし直した版が取得されていないので本文は触らない |
| とろろ昆布 おにぎり | tororo-kombu-onigiri | 初回 0/2 | **12-01（登録）** | 展開「作り方」「特徴」。登録されたばかりなので待つ |
| 昆布巻き 作り方 | kombumaki | 0/2（**21夜**） | 11-25 | 展開「美味しいコツ」。触る理由は前夜と同じく無い |

**今夜「打ち手の効果」と言える語は0。** 本文を変えていない語だけで、0/2 → 2/2 が1語（羅臼）、1/2 → 2/2 が1語（昆布茶）、2/2 → 0/2 が2語（サーモン・がごめ）動いた。

### 引用されていない語のうち、競合の顔ぶれと展開クエリへの答え

範囲内（`src/lib/guides.ts` の各記事の行範囲）を grep で数えた。

| 狙う語 | 記事（行範囲） | 引用元の数・主な顔ぶれ | 展開クエリで答えていないもの |
| --- | --- | --- | --- |
| 松前漬け 作り方 | matsumaezuke（567〜671） | 10: **maff.go.jp**・kagome・hotpepper・kyounoryouri・rfc.jp・ajino-hyoshiro | 展開「簡単」「材料」は答え済み（11-27・11-30）。**一度も取得されていないのが唯一の詰まり**（人の URL 検査） |
| 年越しそば だし | toshikoshi-soba-dashi（1534〜1656） | 16: yamaki・kikkoman・**maff.go.jp**・odashi.co.jp・sirogohan・sobahonda | 展開「文化」に範囲内「文化」0件。ただし「意味」3件（1562・1574・1652行）で年越しそばの意味には触れている。検出（未取得） |
| 七草がゆ だし | nanakusa-gayu-dashi（1768〜1910） | 16: ninben・yamasa・shimaya・yamaki・hakubaku・ajinomoto | 展開「意味」は範囲内で多数（1769〜1903行）。答えている。未認識 |
| 塩昆布 使い方 | shiokombu-guide（3850〜3918） | 9: delishkitchen・orangepage・kikkoman・**kombu.or.jp**・kurakon | 展開「活用法」は範囲内「活用」4件で答えている。12-02 の比較の前は触らない |
| 鯛 昆布締め | kobujime-tai（2584〜2688） | 11: medetaiya・delishkitchen・wikipedia・tankuma | 「保存期間」の FAQ が無い（上の表）。**次の改善枠で FAQ の問いを足す**（日数は書かない） |
| 昆布だし 取り方 | how-to-make-dashi（3664〜3752） | 11: **kombu.or.jp**・odashiya・sirogohan・delishkitchen・konbumura | 展開「温度 時間」は範囲内「温度」9件で答えている。0/2 に戻った（前夜 1/2）。揺れ |
| 昆布 保存方法 | kombu-storage（3919〜3977） | 12: odashiya・**gyoren.or.jp**・kobumasa・tankuma | 1/2（1回目狙いどおり）。展開「冷蔵 冷凍 常温」は答えている。12-01 の title は未取得 |
| 昆布 種類 | kombu-types（3598〜3663） | 7: **kombu.or.jp**・saikon・ogurayayamamoto・odashi.co.jp | 今夜は /origin/* も含めて 0/2。最終 11-07 のまま |
| 湯豆腐 昆布 | yudofu-kombu（1408〜1533） | 12: odashi.co.jp・kurakon・kikkoman・ajinomoto | 展開「作り方 簡単」。最終 11-13。季節の最中だが前夜までと同じく展開には答えている |
| 昆布 佃煮 | kombu-tsukudani（1009〜1133） | 12: sirogohan・sofuca・zenchoshoku・nissui・kikkoman | 11夜続けて 0/2。最終 11-20 で 11-23 の FAQ が未反映。待つ |

全体の顔ぶれは kombu.or.jp（17語）・youtube（17）・delishkitchen（16）・tankuma（11）・rakuten（10）・odashi.co.jp・sirogohan（各9）。前夜とほぼ同じ。
展開「効果」「効能」「健康効果」「メリット」「フコイダン」（牛肉・鶏むね・がごめ・栄養・おしゃぶり・おやつ・ダイエット・サーモン）は CLAUDE.md の方針で書かない。

## 5. 伸びしろのある記事トップ10

| # | 記事 | 打ち手 | 根拠の数字 |
| --- | --- | --- | --- |
| 1 | **shiokombu-guide** | **12-02 夜にクロール前後7日で比べる**（既定の予定）。その後、title/description に「どのくらい（かさ）」を入れられるかを資料で確かめる。資料が無ければ「資料に無い」と書いて量の問いには答えない | **表示は多いが CTR が低い**: 581表示・6.2位・3クリック（CTR 0.5%、CTR課題の先頭・見込み +26）。「塩昆布 塩分」108・3.8位・1、「塩ふき昆布 塩昆布 違い」56・8.8位・0、「塩昆布 塩分量」36・7.4位・0（クエリ機会損失6件中3件）。**量を聞く長い質問型クエリが11種・計41表示（前夜28）に増え、本文に答え（かさ）が無い**。AI「塩昆布 使い方」0/2（引用元9に kombu.or.jp） |
| 2 | **matsumaezuke** | 人の URL 検査（季節の先頭）。本文は触らない | 正月の季節記事（12月上旬に登録されている必要）。AI「松前漬け 作り方」**0/2 が6夜**（引用元10: maff.go.jp・kagome・kyounoryouri）。展開には答え切っている。**一度も取得されていない**（今夜は検出） |
| 3 | **toshikoshi-soba-dashi**・**nanakusa-gayu-dashi** | 人の URL 検査。本文は触らない | 年越しは検出・七草は未認識、どちらも未取得。AI 0/2 が6夜（引用元16・16）。展開「文化」「意味」には「意味」で答えている。12月中旬に検索が立ち上がる |
| 4 | **kobujime-tai** | **次の改善枠: FAQ「鯛の昆布締めはどのくらい日持ちしますか（保存期間）」**。日数は書かず、本文2677行の事実（冷蔵庫で早めに食べきる・日持ちの目安を示した公的な資料は見つかっていない）で答える | **AI で引用されていない、かつ競合が引用されている**: 「鯛 昆布締め」0/2 が4夜、引用元11（medetaiya・delishkitchen・wikipedia・tankuma・sirogohan）。AI の展開「保存期間」（11-30）に FAQ の問いが無い。登録済み（最終 11-07）なので、直したら再クロール依頼に足す |
| 5 | **kombu-storage** | 触らない。**12-08 夜ごろ**、12-01 の title（e3a6f61）がクロールされてから7日で CTR を比べる | **表示は多いが CTR が低い・順位8〜20位**: 310表示・8.5位・4（CTR 1.3%）。7日 160表示・8.1位・1（CTR 0.6%）。AI 1/2（引用元12） |
| 6 | **kombu-water** | 触らない。**12-03 夜**に 11-26 の再クロール前後7日で比べ、CTR が1%前後のままなら title/description | **表示は多いが CTR が低い・順位8〜20位**: 206表示・10.4位・2（CTR 1.0%）。7日 127・8.3位・1（前の7日 13.9位）。AI 0/2（引用元9: delishkitchen・lettuceclub・odashi.co.jp・kyounoryouri） |
| 7 | **kombu-cha-uses** | 人の再クロール依頼（11-23 の title を出す）。本文は触らない | **表示は多いが CTR が低い**: 85表示・6.8位・クリック0（見込み +4）。title は 11-23 に直したが **最終クロール 11-13**。AI は今夜 2/2（揺れ。title は取得されていない） |
| 8 | **kobujime-hirame** | 触らない。**12-07 夜**に 11-30 のクロール前後7日で比べる。AI は 12-02 夜も 2/2 なら効果の候補として記録 | **順位8〜20位**: 130表示・14.8位・2（CTR 1.5%）。7日 80・**9.9位**（前の7日 21.9位）で1ページ目の境。AI 2/2 が2夜（11-30 の再クロール後） |
| 9 | **how-to-make-dashi** | title は触らない（既に答えを含む）。**12-15 夜ごろ**まで頭の語の順位を見る。順位が上がらなければ、kombu-katsuo-dashi・yudofu-kombu など毎回引用・上位の記事からの内部リンクを点検枠に頼む | **表示はあるがクリック0**: 162表示・25.8位・0。11-26 再クロール後7日で 41 → 102表示・18.2 → 32.4位。頭の語「昆布だし 取り方」の表記ゆれが 49〜103位、「昆布だし 水から」だけ 1.0位。AI 0/2（引用元11: kombu.or.jp・odashiya・sirogohan） |
| 10 | **/origin/hidaka** | 触らない。**12-07 夜**に 11-30 の ItemList の前後で比べる | **表示は多いが CTR が低い・順位8〜20位**: 74表示・16.6位・0（前夜 62・18.1位）。「日高昆布」33・11.3位・0（クエリ機会損失） |

記事ではないが、**/product/259（六彩だし）** は 235表示・7.3位・11クリック、7日 116・5.3位・7。「六彩だし」109・6.9位・5（コンテンツギャップの唯一の行）。説明文の取り込みは DB 書き込みなので人の判断（既出）。

### トップ10から外したもの

- kombu-seaweed-types・kombu-katsuo-dashi・kobujime-vegetables・kobujime-beef・kombu-oyatsu-guide・kombu-diet-oyatsu・rausu-kombu・kubu-jushi: 毎回引用。触らない
- oden-kombu: 51・9.0位・0 で CTR課題に新しく入ったが、7日の表示が title の条件（100以上）に遠い。見えているクエリ（結ばない・入れるタイミング）には本文が答えている。季節の最中なので見続ける
- oshaburi-kombu: 52・6.1位・0 で CTR課題に新しく。「おしゃぶり昆布 塩分」15・6.1位・0。最終クロール 11-14。次夜以降も続くなら塩分の答えの有無を数える
- kobujime-hare: 締め切りは過ぎた（11-30 夜に記録）。最終クロール 11-07、AI 0/2 が10夜。人の URL 検査の依頼には残す
- kombumaki: AI 21夜 0/2、GSC 70・48.4位・0。11-25 に再クロールされ、展開には答えている
- kombu-tsukudani: AI 11夜 0/2。11-23 の FAQ が未クロール（最終 11-20）。待つ
- kobujime-tips: AI 0/2 だが GSC 7日 23・3.7位・CTR 17.4% で検索側は効いている
- tororo-kombu-onigiri・senmaizuke-kombu・kubu-irichi・miyako-kombu・otsumami-kombu: 登録されたばかりか未取得
- kombu-nutrition・gagome-kombu・おやつ系の「効果」「効能」: CLAUDE.md の方針で書かない

## 6. 伸びしろの観点（CLAUDE.md の6つ）で今夜拾ったもの

| 観点 | 今夜の気づき | next-actions |
| --- | --- | --- |
| 信頼性 | 本文の健康・安全の点検はしていない。新しい誤りは無い。**hare（11-19 の食の安全の修正）・kobujime・tororo-oboro（11-23 のヨウ素・アニサキス・塩分の注意）は 11-07 の版のまま未反映**。kobujime-tai は「保存期間」を聞かれていて、安全の節に答えはあるが FAQ に問いが無い | kobujime-tai の FAQ を改善枠の先頭に。人の URL 検査の依頼に kobujime・tororo-oboro を残す |
| 構造化データ | /origin/hidaka は ItemList 後 74・16.6位（前夜 62・18.1位）。まだ前後を比べる段階ではない | 12-07 夜に比べる（既出）。新しい型の追加は今夜の数字からは根拠が無い |
| 収益導線 | 前期間比が出た（前期間すべて0）。記事を入口にしたクリック 1 → 2件（shiraita-kombu の楽天検索）。外部のアフィリは13件で横ばい | 12-02 夜の [2c] 読み直しは予定どおり |
| 季節需要 | 松前漬け・年越しは検出、七草は未認識。3本とも一度も取得されていない。12月上旬の締め切りまで残り数日。おでん・湯豆腐は季節の最中 | 人の URL 検査の先頭は matsumaezuke → toshikoshi → nanakusa のまま。節分・ひな祭りの資料探しは 12-10 ごろ（既出） |
| 技術SEO | 登録 37 → 38/50。検出8・クロール済み - 未登録0。tororo-kombu-onigiri は公開翌日に登録。GA4 の API が1回目 502（2回目で取れた） | index-status.ts の再試行は今夜もエラー0なので改善枠の2番目のまま |
| SNS | おせち・松前漬け・昆布締めの投稿時期（12月上旬）に入った。hare・matsumaezuke は取得されていないので、投稿しても読まれるのは古い版か未登録のページ | 仕上げ枠が報告に「投稿の時期が来た」と出す（既出）。kombumaki・oden-kombu は登録済みで受け皿がある |

## 7. 記録

- 11-30 夜に高に置いた4つのうち、title（e3a6f61）・kubu-jushi の由来（b8c1327）・前期間比（2bb38a7）は 12-01 改善枠で済み。index-status.ts の再試行は未着手（`retry`/`再試行` 0件を grep で確かめた）
- node_modules の Next.js は 16.4.3 のまま（`node_modules/next/package.json`）
- 今夜コミットするのは docs だけ（analysis.md・ai-citation.*・index-status.*・next-actions.md）。記事の変更は無いので `npm run links` は対象外
