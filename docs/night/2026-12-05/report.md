# 夜間作業報告（2026-12-05）

## ■ 成果

- **新規 1本:** はりはり漬け `harihari-zuke`（f0c90f4）。農水省「うちの郷土料理」の3県（神奈川・新潟・宮崎）と日本昆布協会の4品を、昆布の量と漬ける時間で比べた
- **改善 4件:**
  - 七草がゆのだし `nanakusa-gayu-dashi` に「どの昆布を使うか」の節・表と FAQ（f85fe6d）。クロール済み - 未登録の強化。種類を決めた資料は無いと明記
  - 昆布の浅漬け `asazuke-kombu` に「なぜ昆布を入れるか」「使い方のコツ」の節と FAQ 2問（85f82b6）。言えるのはうま味の成分（グルタミン酸）までとし、味は断定していない
  - 昆布のおやつガイド `kombu-oyatsu-guide` に「都こんぶと酢こんぶの違い」の節・表と FAQ（dd65668）。この問いだけで28日に55表示あったのに答えが無かった
  - 昆布締めの失敗とコツ `kobujime-tips` に「腐っていないか・臭いが気になるとき」の節と FAQ（52d1c9b）。改善枠は資料なしで見送ったが、新規枠が厚労省「家庭での食中毒予防」を見つけた。見分け方・日数は資料に無いと明記
- **楽天リンクの適用: 0件。** 自動の候補3件（#14 量が10倍・#15 揚げ昆布・#79 羅臼と利尻）は目で確かめるとどれも別商品。#15・#79 は6夜続けて同じ組み合わせ
- **記事以外（前回の報告 dca9f8e 以降のコミット）:**
  - 内部リンク 2件: はりはり漬けへ kombu-recipes の related（d3c255b）、千枚漬け・浅漬け・刻み昆布の煮物・松前漬けの本文と related から（e68abb9）
  - 点検: 孤立記事 0/52・meta 要修正0・数字の食い違い0・記事の出典リンク切れ0（104件）・IndexNow 391件通知。外部リンク切れは #301 の楽天1件（404、9夜目）
  - 夜間の不具合の修正・仕組みの追加は **0件**（ai-citation-check.ts の集計行は今夜も未着手）
  - **5枠とも正常終了（exit 0）。** held.md は無し

## ■ 今夜わかったこと

1. **検索の表示は今夜も伸びた。** 28日（11/04〜12/02）で表示 4,335 → **4,673**、クリック 87 → **92**、平均 11.1位（横ばい）。直近7日は 2,342表示・41クリック・9.7位（その前の7日は 1,360・26・11.7位）
2. **おやつガイドは「都こんぶと酢こんぶの違い」で探されていた。** 見えている検索約96表示のうち、言い換え5種・**計55表示（4.5〜7.8位・3クリック）**がこの問い。答えはまだ Google に取得されていない miyako-kombu にしか無かったので、今夜おやつガイドに答えを足した
3. **アフィリのクリックは増えたが、入口はすべて商品ページ。** 28日で Amazon 9・楽天 10（**19件**、前夜17件）。記事を入口にしたクリックは **3件のまま**。AI からの流入は 5 → **7セッション**（増えた2件は滞在0秒）

## ■ 効果測定

Search Console の最新日は 12-02。`search-console.ts 7 pages --compare`（11-25〜12-02 と 11-17〜11-24）で見た。

| 記事 | 改善 | 直した版のクロール | 改善前（11-17〜11-24） | 改善後（11-25〜12-02） |
| --- | --- | --- | --- | --- |
| 昆布水（kombu-water） | 11-16 に「賞味期限」の問いを見出し・FAQ に合わせた | 11-26 | 101表示・0クリック・9.1位 | **113表示・1クリック・7.1位** |
| 塩昆布ガイド（shiokombu-guide） | 11-13 に title を塩分量に寄せた | 11-25 | 191表示・0クリック・5.9位 | **453表示・4クリック・7.0位** |

- 改善後の窓は、塩昆布はクロールの日から、昆布水はクロールの前日から始まる。サイト全体の表示も同じ期間に 1,360 → 2,342 と伸びているので、記事の直しだけの効果とは言い切らない
- 昆布水は 12-05 にも title を変えている（未取得）。上の数字はその前の版

ほかは**まだ比較できない**。

- 昆布の保存方法の title（12-01）: 12-02 にクロールされたが、GSC には取得後の日が12-02の1日分しか無い。12-12 夜に比べる
- ヒラメの昆布締め・産地ページの ItemList（11-30）: 取得後の日が GSC にまだ数日分しか無い。12-07 夜に比べる
- 12-05・12-06 に直したもの（刻み昆布・年越しそば・昆布水の title・七草がゆ・浅漬け・おやつガイド・昆布締めの失敗）: 直した版がまだ取得されていない

## ■ Gemini API の利用

- **呼び出し 102回・トークン 79,134**（ai-citation.json の tokens 合計。51語 × 2回）
- 取得失敗 1回（ヒラメ 昆布締めの1回目、「引用元が0件」）。402（残高切れ）・429（上限）は出ていない
- 利用額は API から取得できないため書かない

## ■ URL検査でリクエストする5本

index-status.md の優先5本（内部リンクで多く指されている順）。

1. https://konbu-suki.com/guide/kombu-processed-foods — 検出 - インデックス未登録
2. https://konbu-suki.com/guide/kombu-comparison — 検出 - インデックス未登録
3. https://konbu-suki.com/guide/toshikoshi-soba-dashi — クロール済み - インデックス未登録
4. https://konbu-suki.com/guide/nanakusa-gayu-dashi — クロール済み - インデックス未登録（今夜直した）
5. https://konbu-suki.com/guide/matsumaezuke — 検出 - インデックス未登録

余力があれば: https://konbu-suki.com/guide/kizami-kombu-nimono （クロール済み - インデックス未登録）・ https://konbu-suki.com/guide/asazuke-kombu （検出・今夜直した）・ https://konbu-suki.com/guide/kobujime-tips （登録済み・今夜「腐る」「臭い」を足した）

## ■ インデックス

- **登録 39 / 全 53**（前夜 38/52。+1）。kubu-jushi が 12-05 に再取得されて登録された。今夜公開の harihari-zuke は取得の後に公開したので数に入っていない
- 未登録 14件の内訳:
  - 検出 - インデックス未登録: **10件**（前夜 6 → +4）。asazuke-kombu・kombu-kinpira・senmaizuke-kombu・kubu-irichi・matsumaezuke・kombu-life-cycle・kombu-processed-foods・kombu-comparison・miyako-kombu・otsumami-kombu（どれも一度も取得されていない）
  - クロール済み - インデックス未登録: **3件**（前夜 4 → -1）。kizami-kombu-nimono・toshikoshi-soba-dashi・nanakusa-gayu-dashi（12-03 に取得されたまま）
  - URL が Google に認識されていません: **1件**（前夜 4 → -3）。kobujime-iwashi-katsuo
- 検出が増えたのは、未認識だった3本（kinpira・irichi・life-cycle）が検出に進んだのと、asazuke-kombu の公開による。悪化ではない
- 新しく再クロールされたもの: how-to-make-dashi・oshaburi-kombu（12-05）

## ■ 朝やること

1. **Search Console の URL 検査:** 上の5本。年越しそば・七草がゆは12月中旬の検索の立ち上がりまで約1週間、松前漬けは一度も取得されていない
2. **ローカルの `npm run build` が3回に1回ほど SecurityFatalError で落ちる。** node_modules が next 16.4.3 のまま（package-lock は 16.4.6）。手元で `npm ci` を一度回せば解消する見込み（本番の Amplify は影響なし）
3. **#301 の楽天リンク切れ（404）が9夜続いている。** 外すには DB への書き込みが要る（`scripts/check-affiliate-links.ts`）
4. **楽天の自動振り分けが6夜続けて同じ別商品を通している**（#15・#79、今夜は #14 も）。除外リストを持たせるか、量（g）や種類名の違いを減点にするか
5. **夜間の権限で止まっているもの:** 改善枠・点検枠の `npm run links`（`check-article-links.ts` で代わりに確認済み）と、点検枠の `curl -s https://konbu-suki.com/sitemap.xml`（7夜）。許可に足すかどうか
6. Lighthouse は PageSpeed API の1日の上限に当たり今夜も測れなかった。`.env` に `PAGESPEED_API_KEY` を入れれば測れる

季節の SNS: 年越しそば・七草がゆは12月中旬（`docs/sns/toshikoshi-soba-dashi.md`・`nanakusa-gayu-dashi.md`）。どちらも Google にまだ登録されていないので、URL 検査の後が望ましい。はりはり漬けの文案は `docs/sns/harihari-zuke.md`。
