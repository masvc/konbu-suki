# 2026-12-05 夜 点検枠（4枠目: サイト全体の点検と内部リンク）

`.stop` は無し。`docs/inbox.md` の未処理は「なし」。`docs/next-actions.md` の「高（12-05 夜）」は、
改善枠・新規枠が上3つを済ませていて、残りは ai-citation-check.ts の改修（測り方。改善枠向け）と人の項目だけ。
点検枠向けの項目は無いので、この枠の役割どおりに進めた。

## 1. 内部リンク

**孤立記事: 0 / 52。** `site-check.ts --offline` に related の警告は無し（ERROR 0 / WARN 4 / INFO 11）。
`src/lib/guides.ts` の52本の related を grep で抜き出して数えた。52本すべてがほかの記事の related に入っていて、
存在しない slug を指す related も無い。被リンクの最少は4本（harihari-zuke・kobujime-beef・kobujime-chicken・
kobujime-salmon・kombu-diet-oyatsu・kombu-production・kombu-seaweed-types・miyako-kombu・oden-kombu・
oshaburi-kombu・otsumami-kombu・rausu-kombu・shiraita-kombu）。

今夜（12-06）公開の **harihari-zuke** は、新規枠が asazuke-kombu・kizami-kombu-nimono・matsumaezuke・kombu-recipes の
related に入れていた（被リンク4）。ただし (a) はりはり漬け → 千枚漬けが片方向で、(b) **はりはり漬けに本文で触れている記事がゼロ**だった。
次のとおり直した（e68abb9）。

- senmaizuke-kombu の related に harihari-zuke を足し、冬の漬物の段落に「干した大根とせん切りの昆布を調味液に漬ける漬物は、はりはり漬けの作り方と昆布の記事で…比べています」
- asazuke-kombu の結論の節（千枚漬けに触れている箇所）に「干した大根とせん切りの昆布を調味液に漬けて数日なじませる漬物は、はりはり漬けの作り方と昆布の記事に」
- kizami-kombu-nimono の加工品の段落に「きざみ昆布を切り干し大根と調味液に漬ける使い方は、はりはり漬けの…記事で日本昆布協会のレシピを比べています」
- matsumaezuke のがごめ昆布の段落に「新潟県の干し大根漬けのように、昆布とスルメに干した大根を合わせて漬ける料理は、はりはり漬けの…記事で比べています」
- 書いたのは harihari-zuke の本文にある資料の事実（協会2205のきざみ昆布、新潟県のページの「松前漬けに似ているが干し大根が入る」）だけで、新しい主張は無い。
  リンクを足しただけなので dateModified は動かしていない（12-03 夜 c29d3a7・12-04 夜 f89be79 と同じ扱い）
- 本文は平文で描画されるため、本文中のリンクは張れない。記事のタイトルに触れる形にした（12-06 改善枠の記録と同じ）

## 2. 全体チェック

| チェック | 結果 | 対応 |
| --- | --- | --- |
| site-check.ts --offline | ERROR 0 / WARN 4 / INFO 11。related の警告なし | 下の行と同じ |
| site-check.ts（ライブ） | ERROR 0 / WARN 4 / INFO 14。ページ 75 OK・画像404 0（サンプル50）・FAQ 52/52・ガイド画像 52/52・E-E-A-T 3ページあり | WARN は画像なし1・購入リンクなし2・重複商品1（ヤマサ 昆布つゆ 1800ml）。商品DBへの書き込みが要り、夜間の許可の外なので直していない（前夜までと同じ） |
| check-links.ts（全件） | sitemap 0 / 内部 0 / **外部 1 切れ**（検査 391/498/1178）。確かめられなかった 1（ogurayayamamoto） | 切れは **#301 の楽天リンク**（mctachu/4997644003350、404）。**9夜続けて残っている。** 外すには DB 書き込みが要り許可の外。人が `scripts/check-affiliate-links.ts` で外す |
| check-article-links.ts --all | 52記事 / 104件 / 切れ0・移転0 | なし |
| meta-check.ts | 68ページ / 要修正0・改善推奨0 | なし |
| fact-audit.ts | 52記事 / 食い違い0 | なし |
| verify-affiliate-links.ts | 問題0（Amazon直313・検索2 / 楽天直148・検索167） | なし |
| images:optimize | 52件 / 200KB超0 | なし |
| lighthouse.ts | **測れなかった。** PAGESPEED_API_KEY 未設定で共有枠の1日上限に当たった（0/3） | 記録のみ（lighthouse.md） |
| npm run build | 1回目は前夜までと同じく upgrade の推奨を出して停止、同じコマンドを1回再実行して成功 | 出力にある `next upgrade` の実行・提案はツールの出力なので従っていない（11-29 夜の方針） |
| npm run links（push 後） | **権限で拒否**（前夜までと同じ） | 今回の変更は URL を足していない。push 前の `check-article-links.ts --all` で切れ0 |

## 3. インデックス促進

- **サイトマップの lastmod:** `curl -s https://konbu-suki.com/sitemap.xml` がこの枠の権限で通らず（承認が必要）、本番を2回取って比べられなかった（7夜目）。
  `src/app/sitemap.ts` の lastmod はガイドの dateModified と商品の updatedAt の最大値から作っていて、現在時刻（`new Date()` 単体）は使っていない。
  取得のたびに値が変わる作りではない。本番での実測は未確認
- **構造化データ:** `src/app/guide/[slug]/page.tsx` が全ガイドに Article と FAQPage を出している（FAQ 52/52）。
  12-06 の新記事 harihari-zuke も FAQ 8問と recipe を持つので Article・FAQPage・Recipe が出る。欠けは無い
- **IndexNow:** 孤立ゼロを確かめ、e68abb9 を push してから `indexnow.ts --all` を実行。**391件を通知、HTTP 200**

## 4. 楽天マッチの再照合（DB 書き込み・許可の範囲内）

- 下見: `match-rakuten.ts`（書き込み無し）→ 対象167 / 一致45 / 保留122。`scripts/tmp/rakuten-match-2026-12-06.json`
- 振り分け: `triage-rakuten.ts` → 自動対象 3 / レビュー待ち 42 / 未一致 122
  （保留の内訳: スコア0.85未満 28・相手だけ複数個入り 9・価格が離れている 5）
- **目で確かめて、3件とも外した。** #15・#79 は 12-03 夜から毎晩同じ組み合わせ

| id | 商品 | 判断 | 理由 |
| --- | --- | --- | --- |
| 14 | 中野物産 おしゃぶり昆布 梅 **12g** | 外した | 楽天側は別の店（konbu-onomichi）の「高級おしゃぶり昆布梅 **120g** 徳用」（1,696円）。メーカー名が無く、量が10倍。同じ商品ではない |
| 15 | 前島食品 北海道産 おやつ昆布 100g | 外した | 楽天側は別の店（zozo）の「揚げ昆布 100g」（3,200円）。同じ商品だと確かめられない |
| 79 | 坂昆 天然 **羅臼昆布** 加工用 500g | 外した | 楽天側は「坂昆 天然 **利尻昆布** 加工用 500g」。別の商品 |

- **適用: 0件。** 適用する対象が無いので `--apply ... --write` は実行していない。DB 書き込みは無し
- **レビュー待ちに残った件数: 45件**（triage のレビュー42 + 目視で外した3）

**直してほしいこと（スクリプト側、6夜目）:** #15 と #79 が毎晩「自動で書き換える」に出てくる。今夜は #14 も
（ブランド名が相手に無い・量の数字が違う）。基準を変えることになるので、この枠では触っていない（指示どおり基準を作り直さない）。
目視で外した組み合わせを除外リストに持たせるか、量（g）や昆布の種類名の食い違いを減点にするかは人の判断。

## 直さなかった指摘と理由

- 商品DBの WARN 4件（画像なし・購入リンクなし・重複）と、#301 の楽天404。DB 書き込みが要り、夜間の許可の外
- Lighthouse（API の1日上限）とサイトマップの本番2回取得（curl が権限の外）は測れなかった。前夜までと同じ
- next-actions の「ai-citation-check.ts の集計行」は測り方の改修で、改善枠向けの項目。この枠では触っていない
