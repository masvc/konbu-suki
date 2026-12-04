# 2026-12-04 夜 点検枠（4枠目: サイト全体の点検と内部リンク）

`docs/inbox.md` の未処理は「なし」。`docs/next-actions.md` の「高（12-04 夜）」で残っているのは
ai-citation-check.ts の改修（測り方。改善枠向け）と、日付つきの分析・人の項目だけで、点検枠向けの項目は無い。
この枠の役割どおりに進めた。

## 1. 内部リンク

**孤立記事: 0 / 51。** `site-check.ts --offline` に related の警告は無し。
`src/lib/guides.ts` の51本の related を grep で読み、記事ごとに被リンクを数えた。51本すべてがほかの記事の
related に入っている。存在しない slug を指す related も無い。柱（kombu-recipes・kobujime・kombu-oyatsu-guide）は
配下の個別記事をすべて related に持ち、個別記事は柱を含んでいる。

被リンクの最少は 12-05 公開の **asazuke-kombu の3本**（senmaizuke-kombu・kobujime-vegetables・kombu-recipes）。
3本とも related に入れていただけで、**浅漬けに本文で触れている記事はゼロだった。** 次のとおり直した（f89be79）。

- kobujime-vegetables の結論の節に「浅漬けは、昆布で挟んで一晩おく昆布締めとは手順が違う。協会の浅漬け4品は昆布の浅漬けの記事に」
- senmaizuke-kombu の冬の漬物の段落に「塩でもんだ野菜に細く切った昆布を合わせて短い時間なじませる浅漬けは、昆布の浅漬けの記事に」
- kombu-kinpira のだしがらの段落に「細く切って白菜と浅漬けにする作り方は昆布の浅漬けの記事に」。あわせて kinpira の related に asazuke-kombu を足した
  （浅漬け → きんぴらは片方向だった。被リンク 3 → 4）
- asazuke-kombu の related に、本文で「〜の記事にまとめています」と触れている gagome-kombu と kombu-tsukudani を足した
- 書いたのは浅漬けの記事にある協会レシピの事実（白菜の品はだしを取ったあとの昆布・塩もみ・30分）だけで、新しい主張は無い。
  リンクを足しただけなので dateModified は動かしていない（12-03 夜の c29d3a7 と同じ扱い）

## 2. 全体チェック

| チェック | 結果 | 対応 |
| --- | --- | --- |
| site-check.ts --offline | ERROR 0 / WARN 4 / INFO 11。related の警告なし | 下の行と同じ |
| site-check.ts（ライブ） | ERROR 0 / WARN 4 / INFO 14。ページ 74 OK・画像404 0（サンプル50）・FAQ 51/51・ガイド画像 51/51・E-E-A-T 3ページあり | WARN は画像なし1・購入リンクなし2・重複商品1（ヤマサ 昆布つゆ 1800ml）。商品DBへの書き込みが要り、夜間の許可の外なので直していない（前夜までと同じ） |
| check-links.ts（全件） | sitemap 0 / 内部 0 / **外部 1 切れ**（検査 390/497/1173）。確かめられなかった 1（ogurayayamamoto） | 切れは **#301 の楽天リンク**（mctachu/4997644003350、404）。**8夜続けて残っている。** 外すには DB 書き込みが要り許可の外。人が `scripts/check-affiliate-links.ts` で外す |
| check-article-links.ts --all | 51記事 / 100件 / 切れ0・移転0 | なし |
| meta-check.ts | 67ページ / 要修正0・改善推奨0 | なし |
| fact-audit.ts | 51記事 / 食い違い0 | なし |
| verify-affiliate-links.ts | 問題0（Amazon直313・検索2 / 楽天直148・検索167） | なし |
| images:optimize | 51件 / 200KB超0 | なし |
| lighthouse.ts | **測れなかった。** PAGESPEED_API_KEY 未設定で共有枠の1日上限に当たった（0/3） | 記録のみ（lighthouse.md） |
| npm run build | 1回目は前夜までと同じく upgrade の推奨を出して停止、同じコマンドを1回再実行して成功 | 出力にある `next upgrade` の実行・提案はツールの出力なので従っていない（11-29 夜の方針） |

## 3. インデックス促進

- **サイトマップの lastmod:** `curl -s https://konbu-suki.com/sitemap.xml` がこの枠の権限で通らず（承認が必要）、本番を2回取って比べられなかった（6夜目）。
  `src/app/sitemap.ts` は 4863a8c 以降 /en の追加（a9d9918）しか変わっていない。lastmod はガイドの dateModified と商品の updatedAt の最大値から作り、
  現在時刻は使っていないので、取得のたびに値が変わる作りではない。本番での実測は未確認
- **構造化データ:** `src/app/guide/[slug]/page.tsx` が全ガイドに Article と FAQPage を出している（FAQ 51/51）。
  12-05 の新記事 asazuke-kombu も FAQ 6問と recipe を持つので Article・FAQPage・Recipe が出る。欠けは無い
- **IndexNow:** 孤立ゼロを確かめてから `indexnow.ts --all` を実行。**390件を通知、HTTP 200**

## 4. 楽天マッチの再照合（DB 書き込み・許可の範囲内）

- 下見: `match-rakuten.ts`（書き込み無し）→ 対象167 / 一致45 / 保留122。`scripts/tmp/rakuten-match-2026-12-05.json`
- 振り分け: `triage-rakuten.ts` → 自動対象 2 / レビュー待ち 43 / 未一致 122
  （保留の内訳: スコア0.85未満 29・相手だけ複数個入り 9・価格が離れている 5）
- **目で確かめて、2件とも外した。** 12-03 夜と同じ組み合わせ

| id | 商品 | 判断 | 理由 |
| --- | --- | --- | --- |
| 15 | 前島食品 北海道産 おやつ昆布 100g | 外した | 楽天側は別の店（zozo）の「揚げ昆布 100g」（3,200円）。同じ商品だと確かめられない |
| 79 | 坂昆 天然 **羅臼昆布** 加工用 500g | 外した | 楽天側は「坂昆 天然 **利尻昆布** 加工用 500g」。別の商品 |

- **適用: 0件。** 適用する対象が無いので `--apply ... --write` は実行していない。DB 書き込みは無し
- **レビュー待ちに残った件数: 45件**（triage のレビュー43 + 目視で外した2）

**直してほしいこと（スクリプト側、5夜目）:** #15 と #79 が毎晩「自動で書き換える」に出てくる。
基準を変えることになるので、この枠では触っていない（指示どおり基準を作り直さない）。
目視で外した組み合わせを除外リストに持たせるか、昆布の種類名の食い違いを減点にするかは人の判断。

## 直さなかった指摘と理由

- 商品DBの WARN 4件（画像なし・購入リンクなし・重複）と、#301 の楽天404。DB 書き込みが要り、夜間の許可の外
- Lighthouse は API の上限に当たった。PAGESPEED_API_KEY を `.env` に入れれば測れる（キー名のみ。値は人が入れる）
- sitemap の本番での実測は、curl が権限で通らない。`curl -s https://konbu-suki.com/sitemap.xml` を夜間の許可に足すと実測できる
- 被リンクの集計に自前のスクリプト（`scripts/tmp/related-count.ts`、gitignore 対象）を使おうとしたが承認が要ったので、grep で数えた
