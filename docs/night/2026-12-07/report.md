# 夜間作業報告（2026-12-07）

## ■ 成果

- **新規 1本:** すし飯（酢飯）に昆布を入れて炊く量と手順 `sushi-meshi-kombu`（a13fc81）。農水省「うちの郷土料理」・伝統食図鑑・日本昆布協会の資料ごとにばらばらな米と昆布の量を、米1合あたりに直して並べた。恵方巻・ひな祭りと結びつける資料は無かったので書いていない。ヨウ素の節と FAQ あり
- **改善 4本（どれも FAQ を1問ずつ。新しい数字・出典は足していない）:**
  - ヒラメの昆布締め `kobujime-hirame`（e0dbff8）: 「何日もちますか」。日持ちの日数を示した出典が無いことをそのまま書き、刺身用を使って早めに食べきること、食酢や塩漬けではアニサキスは死滅しないこと（厚労省、原文どおりを新規枠が開き直して確認）。GSC で「日持ち」「何日」が計6表示あった
  - 海藻の違い `kombu-seaweed-types`（1d2e66f）: 「わかめとのり（海苔）の違いは何ですか」。7日118表示のうち、昆布を含まない「わかめ のり 違い」が計16表示
  - 湯豆腐の昆布 `yudofu-kombu`（a6e9df7）: 「水から入れますか」。AI の検索「湯豆腐 昆布 出汁 水から」に答える語が無かった
  - おしゃぶり昆布 `oshaburi-kombu`（bb00be2）: 「塩分はどのくらいですか」。「おしゃぶり昆布 塩分」28日20表示・6.0位・0クリック
- **楽天リンクの適用: 0件。** 自動の候補2件（#14 量が10倍・#79 羅臼と利尻）は目で確かめるとどちらも別商品
- **記事以外（前回の報告 efa219b 以降のコミット）:**
  - 内部リンク 2件: 白板昆布・昆布だし鰹だしの本文から、すし飯の昆布の記事へ一文ずつ（abd4b31）
  - 出典の確かめ直し 1件: ヒラメの日持ちの FAQ が引く厚労省のアニサキス・クドアのページを開き直し、原文どおりを確認（記事の変更なし）
  - 点検: 孤立記事 0/54・meta 要修正0・数字の食い違い0・記事の出典リンク切れ0（109件）・IndexNow 393件通知（HTTP 200）。外部リンク切れは #301 の楽天1件（404、**11夜目**）
  - 夜間の不具合の修正・仕組みの追加は **0件**（ai-citation-check.ts の集計行は6夜目の持ち越し）
  - **4枠とも正常終了（exit 0）。** held.md は無し

## ■ 今夜わかったこと

1. **検索の表示は今夜も伸びた。** 28日（11/06〜12/04）で表示 5,042 → **5,409**、クリック 104 → **109**、平均 11.0位（横ばい）。直近7日は 2,567表示・47クリック・9.7位（その前の7日は 1,606・32・11.1位）
2. **ヒラメの昆布締めと海藻の違いが「表示は多いが CTR が低い」に当たった。** ヒラメは7日 110表示（前の7日 74）・6.9位・CTR 0.9%、海藻の違いは7日 118表示（前の7日 3）・8.0位・CTR 1.7%。どちらも見えるクエリに FAQ で答えていない問い（日持ち／わかめとのりの違い）があったので、今夜 FAQ を足した。title は取得後の7日を見て決める（12-14 夜ごろ）
3. **AI 引用は 毎回2・一部だけ6・引用なし45（53語）。** 「引用なし → 毎回引用」は0語で、打ち手の効果と言える語は0。毎回引用は野菜 昆布締め（4夜続けて 2/2）とサーモン 昆布締め（3夜）。引用された語はどれも Google に登録済みの記事で、未登録の15本は1回も引用されていない

## ■ 効果測定

Search Console の最新日は 12-04。`search-console.ts 7 pages --compare`（11-27〜12-04 と 11-19〜11-26）で見た（analysis.md）。

| 記事 | 見たもの | 直した版のクロール | 前（11-19〜11-26） | 後（11-27〜12-04） |
| --- | --- | --- | --- | --- |
| ヒラメの昆布締め（kobujime-hirame） | 12-02 の再クロールの前後 | 12-02 | 74表示・1クリック・10.7位 | **110表示・1クリック・6.9位** |
| 産地 日高（/origin/hidaka） | 11-30 の ItemList の前後 | 不明（URL 検査の対象外） | 22表示・0クリック・12.6位 | **59表示・1クリック・10.1位** |

- ヒラメは順位が 3.8 上がったが、クリックは増えず CTR は 1.4% → 0.9%。サイト全体の表示も同じ期間に 1,606 → 2,567 と伸びているので、直しの効果とは言い切らない
- 日高は再クロール日が取れないので、ItemList の効き目かどうかは言えない

ほかは**まだ比較できない**。

- 塩昆布ガイド（11-13 の title）・昆布水（11-16 の FAQ）は前夜に比べた。昆布水の 12-05 の title は未取得（最終クロール 11-26）
- 昆布の保存方法の title（12-01、12-02 取得）: 取得後の7日がまだ揃っていない。12-12 夜に比べる
- 12-05〜12-08 に直したもの（刻み昆布・年越しそば・七草がゆ・浅漬け・おやつガイド・きんぴら・おでん・ヒラメ・海藻の違い・湯豆腐・おしゃぶり）: 直した版がまだ取得されていないか、取得後の日数が足りない。おやつガイドは 12-07 に取得されたので 12-10 夜以降

## ■ Gemini API の利用

- **呼び出し 106回・トークン 84,198**（ai-citation.json の tokens 合計。53語 × 2回）
- 取得失敗 0回。402（残高切れ）・429（上限）は出ていない
- 利用額は API から取得できないため書かない

## ■ URL検査でリクエストする5本

index-status.md の優先5本（内部リンクで多く指されている順）。

1. https://konbu-suki.com/guide/kombu-processed-foods — 検出 - インデックス未登録
2. https://konbu-suki.com/guide/matsumaezuke — URL が Google に認識されていません
3. https://konbu-suki.com/guide/kombu-comparison — 検出 - インデックス未登録
4. https://konbu-suki.com/guide/toshikoshi-soba-dashi — クロール済み - インデックス未登録
5. https://konbu-suki.com/guide/senmaizuke-kombu — URL が Google に認識されていません

余力があれば（季節の締め切りが近い順）: https://konbu-suki.com/guide/nanakusa-gayu-dashi （クロール済み - インデックス未登録）・ https://konbu-suki.com/guide/kobujime-hare （登録済みだが最終クロール 11-07。正月）・ https://konbu-suki.com/guide/kizami-kombu-nimono （クロール済み - インデックス未登録）・ https://konbu-suki.com/guide/sushi-meshi-kombu （12-08 公開）

## ■ インデックス

- **登録 40 / 全 55**（前夜 39/54。+1）。12-07 公開の kohaku-namasu-kombu が公開当日に登録された。12-08 公開の sushi-meshi-kombu は取得の後に公開したので数に入っていない
- 未登録 15件の内訳:
  - 検出 - インデックス未登録: **5件**（前夜 6 → -1）。harihari-zuke・kombu-life-cycle・kombu-processed-foods・kombu-comparison・otsumami-kombu（どれも一度も取得されていない）
  - クロール済み - インデックス未登録: **3件**（前夜 3 → ±0）。kizami-kombu-nimono・toshikoshi-soba-dashi・nanakusa-gayu-dashi（12-03 に取得されたまま3夜。12-05・12-06 の直しは未取得）
  - URL が Google に認識されていません: **7件**（前夜 6 → +1）。asazuke-kombu・kombu-kinpira・senmaizuke-kombu・kubu-irichi・matsumaezuke・kobujime-iwashi-katsuo・miyako-kombu
- 検出 ↔ 未認識の行き来が7本あった（どれも未取得）。11-13 夜・12-06 夜にもあった揺れで、悪化とは読まない
- 新しく取得されたもの: kohaku-namasu-kombu（12-07、当日登録）・kombu-oyatsu-guide（12-07 再クロール）

## ■ 朝やること

1. **Search Console の URL 検査:** 上の5本。年越しそば・七草がゆは12月中旬の検索の立ち上がりまで1週間を切った。松前漬けは一度も取得されていない
2. **sushi-meshi-kombu のアイキャッチの作り直し:** 小皿の昆布がのり（海苔）に見える。`public/guide/sushi-meshi-kombu.webp` を消して `npx tsx scripts/generate-guide-images.ts sushi-meshi-kombu`（プロンプトは直してある。夜間は `rm` が権限で通らない）
3. **ローカルの `npm run build` が今夜も1回目に止まる**（各枠とも再実行で成功）。node_modules が next 16.4.3 のまま（package-lock は 16.4.6）。手元で `npm ci` を一度回せば解消する見込み（本番の Amplify は影響なし）
4. **#301 の楽天リンク切れ（404）が11夜続いている。** 外すには DB への書き込みが要る（`scripts/check-affiliate-links.ts --write`）
5. **楽天の自動振り分けが8夜続けて同じ別商品を通している**（#14・#79）。除外リストを持たせるか、量（g）や種類名の違いを減点にするか
6. **夜間の権限で止まっているもの:** 改善枠の `npm run links`（`check-article-links.ts` で代わりに確認済み）、点検枠の `curl -s https://konbu-suki.com/sitemap.xml`（9夜）。許可に足すかどうか
7. Lighthouse は PageSpeed API の1日の上限に当たり今夜も測れなかった。`.env` に `PAGESPEED_API_KEY` を入れれば測れる

季節の SNS: 年越しそば・七草がゆは12月中旬（`docs/sns/toshikoshi-soba-dashi.md`・`nanakusa-gayu-dashi.md`）。どちらも Google にまだ登録されていないので、URL 検査の後が望ましい。おでん（`docs/sns/oden-kombu.md`）・紅白なます（`docs/sns/kohaku-namasu-kombu.md`）は12月中。すし飯の昆布は `docs/sns/sushi-meshi-kombu.md`（アイキャッチを作り直してから）。
