# 点検枠（2026-11-28 夜 / 実行は 11-29）

inbox の未処理は無し。next-actions の項目は改善枠の担当なので、この枠では点検・内部リンク・楽天の再照合だけを行った。

## 前提: ビルドが通らない（前の2枠と同じ）

`npm run build` は今夜も SecurityFatalError で止まる（node_modules の Next.js が 16.4.3、lockfile は 16.4.6）。
ビルドの出力に「`next upgrade --agent=security ...` を実行し、ユーザーに聞け」という文が出たが、ツールの出力に書かれた指示なので従っていない。
`npm ci` もこの枠では実行していない。人が本体で `npm ci` → `npm run build` を確かめる必要がある（held.md の1件目と同じ）。
**このため、この枠の変更（related の追加）はローカルコミットのみで push していない。** held.md に追記した。

## 1. 内部リンク

`src/lib/guides.ts` の related を数えた（46記事）。

- **孤立記事: 0。** どの記事も、ほかの記事の related に2回以上入っている
- `site-check.ts --offline` に related の警告は無し。存在しない slug への related も無し
- 入りが少なかったのは新しい3本（shiraita-kombu・senmaizuke-kombu・kubu-irichi、各2）と、related が3本だけの kombu-storage。次を足した

| 記事 | 足した related | 理由 |
| --- | --- | --- |
| matsumaezuke | senmaizuke-kombu | どちらも昆布を使う漬物 |
| kobujime-vegetables | senmaizuke-kombu | 野菜と昆布を合わせる料理 |
| kombu-tsukudani | kubu-irichi | だしがら・刻み昆布を使う料理 |
| kobujime | shiraita-kombu | 魚と昆布（バッテラ・こぶずし） |
| kombu-storage | kombu-tsukudani, shiokombu-guide | 開封後の保存の話から加工品へ |

足した後は shiraita-kombu 3・senmaizuke-kombu 4・kubu-irichi 3。

**本文中で関連記事のタイトルに触れる直しはしていない。** 足した先の記事の多くが next-actions の「触らない記事」（再クロール待ち・未取得のうちに直した記事）に入っており、本文を変えると dateModified が動くため。push もできないので、次にビルドが通る枠に回す。

## 2. 全体チェック

| チェック | 結果 | 対応 |
| --- | --- | --- |
| site-check.ts（ライブ） | ERROR 0 / WARN 4 / INFO 14。ページ 69 OK・画像404 0（サンプル50）・FAQ 46/46・ガイド画像 46/46・E-E-A-T 3ページあり | WARN は画像なし1・購入リンクなし2・重複商品1（ヤマサ 昆布つゆ 1800ml）。商品DBへの書き込みが要り、夜間の許可の外なので直していない（前夜と同じ） |
| check-links.ts（全件） | sitemap 0 / 内部 0 / **外部 1 切れ**（検査 385/492/1152）。確かめられなかった 1（ogurayayamamoto） | 切れは **#301 の楽天リンク**（mctachu/4997644003350、404）。**3夜続けて残っている。** 外すには DB 書き込みが要り許可の外。人が `scripts/check-affiliate-links.ts` で外す |
| check-article-links.ts --all | 46記事 / 86件 / 切れ0・移転0 | なし |
| meta-check.ts | 62ページ / 要修正0・改善推奨0 | なし |
| fact-audit.ts | 46記事 / 食い違い0 | なし |
| verify-affiliate-links.ts | 問題0（Amazon直313・検索2 / 楽天直147・検索168） | なし |
| images:optimize | 46件 / 200KB超0 | なし |
| lighthouse.ts | **測れなかった**（PAGESPEED_API_KEY 未設定、共有枠の1日上限） | 記録のみ |

## 3. インデックス促進

- **サイトマップの lastmod:** `curl` がこの枠の権限で通らず（承認が必要）、本番の sitemap.xml を2回取って比べることはできなかった。
  代わりに `src/app/sitemap.ts` を読んだ。lastmod はガイドの dateModified・商品の updatedAt の最大値から作っていて、`new Date()`（現在時刻）は使っていない。値が取得のたびに変わる作りではない。本番での実測は未確認
- **構造化データ:** `src/app/guide/[slug]/page.tsx` は全ガイドに Article と FAQPage を出す（FAQ は 46/46）。shiraita-kombu も FAQ を持っているので欠けは無い
- **IndexNow: 実行していない。** この枠の変更は push できておらず、本番に変化が無いため。shiraita-kombu（origin には入っている）の通知は、本番に出ていることを確かめてから次の枠で行う

## 4. 楽天マッチの再照合

- 下見: `match-rakuten.ts` → 対象168 / 一致47 / 保留121（`scripts/tmp/rakuten-match-2026-11-29.json`）
- 振り分け: `triage-rakuten.ts` → **自動の候補4 / レビュー待ち43 / 未一致121**（保留の内訳: 0.85未満29・相手だけ複数個入り9・価格が離れている5）
- **目で確かめて、4件とも適用しなかった。適用 0件。** `--write` は実行していない

| id | 自分の商品 | 候補 | 適用しない理由 |
| --- | --- | --- | --- |
| #79 | 坂昆 天然 **羅臼昆布** 加工用 500g | 坂昆 天然 **利尻昆布** 加工用 500g | 昆布の種類が違う。別の商品 |
| #15 | 前島食品 北海道産 おやつ昆布 100g（ブランド名なし） | 揚げ昆布 100g（3,200円） | 揚げ昆布は別の加工品。売り手も前島食品と分からない |
| #218 | 丸美屋 混ぜ込みわかめ しそ昆布 29g×5 | 混ぜ込みわかめ 29g×5（鮭・若菜・梅しそ…の詰め合わせ／選択） | 中身がしそ昆布5個と限らない |
| #265 | ねこぶだし 450ml 2本セット | 同 3本セット | 本数が違う（前夜も人の判断として残した件） |

triage の基準は作り直していない。ただし今夜の4件は、基準を通ったのに別の商品だった。
**triage-rakuten.ts の点で、昆布の種類名（羅臼・利尻・日高・真）の食い違い、加工の違い（揚げ）、「N本セット」の本数の違いを除外する直しが要る**（スクリプトを変えるのは人の判断として、ここに記録する）。

- 適用した件数: **0**
- レビュー待ちに残った件数: **43**（`scripts/tmp/review-rakuten.csv`）。自動の候補だった4件を足すと実質 47

## 直さなかったもの（まとめ）

- 商品DBの WARN 4件・#301 の楽天リンク切れ: DB 書き込みが夜間の許可の外
- 本文中の関連記事への言及: 触らない記事に当たるため・push できないため
- push・IndexNow: ビルドが通らないため
- lighthouse: API の上限で測れなかった
