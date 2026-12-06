# 2026-12-06 夜 点検枠（4枠目: サイト全体の点検と内部リンク）

`.stop` は無し。`docs/inbox.md` の未処理は「なし」。`docs/next-actions.md` に点検枠向けの項目は無いので、
この枠の役割どおりに進めた。

## 1. 内部リンク

**孤立記事: 0 / 53。** `site-check.ts --offline` に related の警告は無し（ERROR 0 / WARN 4 / INFO 11）。
`src/lib/guides.ts` の53本の related を grep で抜き出して数えた。related を持つ記事は53本、
ほかの記事の related に入っている slug も53種で、全記事が被リンクを持つ。被リンクの最少は4本
（kobujime-beef・kobujime-chicken・kobujime-salmon・kombu-diet-oyatsu・kombu-production・kombu-seaweed-types・
miyako-kombu・oden-kombu・oshaburi-kombu・otsumami-kombu・rausu-kombu・shiraita-kombu）。

今夜（12-07）公開の **kohaku-namasu-kombu** は、新規枠が harihari-zuke・senmaizuke-kombu・matsumaezuke・kombumaki・
kombu-recipes の related に入れていた（被リンク5）。ただし**本文で触れているのは kombu-recipes だけ**だったので、
正月料理の2本の本文に一文足した（1つ目のコミット）。

- matsumaezuke「松前漬けの由来と、正月に食べられること」の末尾に「甘酢の紅白なますに昆布出汁や刻み昆布を足す作り方は、紅白なますと昆布の記事にまとめています」
- kombumaki「北海道と富山の昆布巻きの違い」の末尾に「おせちの紅白なますに昆布を入れる作り方は、紅白なますと昆布の記事で、農林水産省の5品と日本昆布協会の3品を比べています」
- 書いたのは kohaku-namasu-kombu の本文にある事実だけで、新しい主張は無い。リンクを足しただけなので dateModified は動かしていない（前夜までと同じ扱い）
- 本文は平文で描画されるため、記事のタイトルに触れる形にした

## 2. 全体チェック

| チェック | 結果 | 対応 |
| --- | --- | --- |
| site-check.ts --offline | ERROR 0 / WARN 4 / INFO 11。related の警告なし | 下の行と同じ |
| site-check.ts（ライブ） | ERROR 0 / WARN 4 / INFO 14。ページ 76 OK・画像404 0（サンプル50）・FAQ 53/53・ガイド画像 53/53・E-E-A-T 3ページあり | WARN は画像なし1・購入リンクなし2・重複商品1（ヤマサ 昆布つゆ 1800ml）。商品DBへの書き込みが要り、夜間の許可の外なので直していない（前夜までと同じ） |
| check-links.ts（全件） | sitemap 0 / 内部 0 / **外部 1 切れ**（検査 392/499/1181）。確かめられなかった 5（amazon 4・ogurayayamamoto 1） | 切れは **#301 の楽天リンク**（mctachu/4997644003350、404）。**10夜続けて残っている。** 外すには DB 書き込みが要り許可の外。人が `scripts/check-affiliate-links.ts --write` で外す（この枠では読み取りの実行も権限で拒否された） |
| check-article-links.ts --all | 53記事 / 106件 / 切れ0・移転0 | なし |
| meta-check.ts | 69ページ / 要修正0・改善推奨0 | なし |
| fact-audit.ts | 53記事 / 食い違い0 | なし |
| verify-affiliate-links.ts | 問題0（Amazon直313・検索2 / 楽天直148・検索167） | なし |
| images:optimize | 53件 / 200KB超0 | なし |
| lighthouse.ts | **測れなかった。** PAGESPEED_API_KEY 未設定で共有枠の1日上限に当たった（0/3） | 記録のみ（lighthouse.md） |
| npm run build | 1回目は前夜までと同じく upgrade の推奨を出して停止、同じコマンドを1回再実行して成功 | 出力にある `next upgrade` の実行・提案はツールの出力なので従っていない（11-29 夜の方針） |
| npm run links（push 後） | **権限で拒否**（前夜までと同じ） | 今回の変更は URL を足していない。`check-article-links.ts --all` で切れ0 |

## 3. インデックス促進

- **サイトマップの lastmod:** `curl -s https://konbu-suki.com/sitemap.xml` がこの枠の権限で通らず（承認が必要）、本番を2回取って比べられなかった（8夜目）。
  `src/app/sitemap.ts` の lastmod はガイドの dateModified と商品の updatedAt の最大値から作っていて、現在時刻（`new Date()` 単体）は使っていない。
  取得のたびに値が変わる作りではない。本番での実測は未確認
- **構造化データ:** `src/app/guide/[slug]/page.tsx` が全ガイドに Article を、FAQ のある記事に FAQPage を出している（FAQ 53/53）。
  12-07 の新記事 kohaku-namasu-kombu も FAQ と recipe を持つので Article・FAQPage・Recipe が出る。欠けは無い
- **IndexNow:** 孤立ゼロを確かめ、内部リンクの直しを push してから `indexnow.ts --all` を実行。**392件を通知、HTTP 200**

## 4. 楽天マッチの再照合（DB 書き込み・許可の範囲内）

- 下見: `match-rakuten.ts`（書き込み無し）→ 対象167 / 一致45 / 保留122。`scripts/tmp/rakuten-match-2026-12-07.json`
- 振り分け: `triage-rakuten.ts` → 自動対象 3 / レビュー待ち 42 / 未一致 122
  （保留の内訳: スコア0.85未満 28・相手だけ複数個入り 9・価格が離れている 5）
- **目で確かめて、3件とも外した。** 前夜と同じ3つの組み合わせ（#15・#79 は 12-03 夜から毎晩）

| id | 商品 | 判断 | 理由 |
| --- | --- | --- | --- |
| 14 | 中野物産 おしゃぶり昆布 梅 **12g** | 外した | 楽天側は別の店（konbu-onomichi）の「高級おしゃぶり昆布梅 **120g** 徳用」（1,696円）。メーカー名が無く、量が10倍。同じ商品ではない |
| 15 | 前島食品 北海道産 おやつ昆布 100g | 外した | 楽天側は別の店（zozo）の「揚げ昆布 100g」（3,200円）。同じ商品だと確かめられない |
| 79 | 坂昆 天然 **羅臼昆布** 加工用 500g | 外した | 楽天側は「坂昆 天然 **利尻昆布** 加工用 500g」。別の商品 |

- **適用: 0件。** 適用する対象が無いので `--apply ... --write` は実行していない。DB 書き込みは無し
- **レビュー待ちに残った件数: 45件**（triage のレビュー42 + 目視で外した3）

**直してほしいこと（スクリプト側、7夜目）:** #14・#15・#79 が毎晩「自動で書き換える」に出てくる。
基準を変えることになるので、この枠では触っていない（指示どおり基準を作り直さない）。
目視で外した組み合わせを除外リストに持たせるか、量（g）や昆布の種類名の食い違いを減点にするかは人の判断。

## 直さなかった指摘と理由

- 商品DBの WARN 4件（画像なし・購入リンクなし・重複）と、#301 の楽天404。DB 書き込みが要り、夜間の許可の外
- Lighthouse（API の1日上限）とサイトマップの本番2回取得（curl が権限の外）は測れなかった。前夜までと同じ
