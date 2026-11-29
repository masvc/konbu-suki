# 2026-11-29 夜 点検枠（4枠目: サイト全体の点検と内部リンク）

`docs/inbox.md` の未処理は「なし」。この枠の役割どおりに進めた。

## 1. 内部リンク

**孤立記事: 0 / 47。** `site-check.ts --offline` に related の警告は無し。
`src/lib/guides.ts` の related を数え直しても、47本すべてがほかの記事の related に入っている。
存在しない slug を指す related も無い。

被リンクの少なかった3本を補強した（コミット 9e6feef）。

| 記事 | 前 | 後 | 足した側（related と本文） |
| --- | --- | --- | --- |
| kubu-jushi（11-30 公開の新記事） | 2 | 4 | kombu-tsukudani（だしがらの節に協会の炊き込みご飯への言及）・kombu-history（祝い事の節に沖縄の昆布料理2本への言及） |
| shiraita-kombu | 3 | 4 | tororo-oboro（「削り終わったあとに残る芯」の節に記事への言及） |
| kobujime-beef | 3 | 4 | kobujime-arrange（安全の節に「生では食べない」の一文。牛肉記事の FAQ の記載の範囲） |

本文に足した文は、どれもリンク先の記事に既に書いてある事実の範囲。新しい出典は足していない。

## 2. 全体チェック

| チェック | 結果 | 対応 |
| --- | --- | --- |
| site-check.ts（ライブ） | ERROR 0 / WARN 4 / INFO 14。ページ 70 OK・画像404 0（サンプル50）・FAQ 47/47・ガイド画像 47/47・E-E-A-T 3ページあり | WARN は画像なし1・購入リンクなし2・重複商品1（ヤマサ 昆布つゆ 1800ml）。商品DBへの書き込みが要り、夜間の許可の外なので直していない（前夜と同じ） |
| check-links.ts（全件） | sitemap 0 / 内部 0 / **外部 1 切れ**（検査 386/493/1157）。確かめられなかった 1（ogurayayamamoto） | 切れは **#301 の楽天リンク**（mctachu/4997644003350、404）。**4夜続けて残っている。** 外すには DB 書き込みが要り許可の外。人が `scripts/check-affiliate-links.ts` で外す |
| check-article-links.ts --all | 47記事 / 90件 / 切れ0・移転0 | なし（related 補強の後に実行） |
| meta-check.ts | 63ページ / 要修正0・改善推奨0 | なし |
| fact-audit.ts | 47記事 / 食い違い0 | なし |
| verify-affiliate-links.ts | 問題0（Amazon直313・検索2 / 楽天直147・検索168） | なし（数字は #218 適用前） |
| images:optimize | 47件 / 200KB超0 | なし |
| lighthouse.ts | **測れなかった。** PAGESPEED_API_KEY 未設定で共有枠の1日上限に当たった（0/3） | 記録のみ（lighthouse.md） |
| npm run build | 成功 | — |

`npm run links` はこの枠の権限で通らなかった（承認が必要）。同じ確認を `check-article-links.ts --all` で済ませている。

## 3. インデックス促進

- **サイトマップの lastmod:** `curl` がこの枠の権限で通らず、本番の sitemap.xml を2回取って比べることはできなかった（前夜と同じ）。
  `src/app/sitemap.ts` を読み直した。lastmod はガイドの dateModified と商品の updatedAt の最大値から作っていて、`new Date()`（現在時刻）は使っていない。取得のたびに値が変わる作りではない。本番での実測は未確認
- **構造化データ:** `src/app/guide/[slug]/page.tsx` が全ガイドに Article と FAQPage を出している（FAQ 47/47）。11-30 の新記事 kubu-jushi も FAQ 6問と recipe を持っているので、Article・FAQPage・Recipe が出る。欠けは無い
- **IndexNow:** 孤立ゼロを確かめてから `indexnow.ts --all` を実行。**386件を通知、HTTP 200**

## 4. 楽天マッチの再照合（DB 書き込み・許可の範囲内）

- 下見: `match-rakuten.ts`（書き込み無し）→ 対象168 / 一致47 / 保留121。`scripts/tmp/rakuten-match-2026-11-30.json`
- 振り分け: `triage-rakuten.ts` → 自動対象 4 / レビュー待ち 43 / 未一致 121
  （保留の内訳: スコア0.85未満 29・相手だけ複数個入り 9・価格が離れている 5）
- **目で確かめて、4件のうち3件を外した。** 振り分けの結果は `scripts/tmp/rakuten-apply-2026-11-29-triage.json` に残してある。
  許可の範囲を狭める側の判断で、基準の作り直しはしていない

| id | 商品 | 判断 | 理由 |
| --- | --- | --- | --- |
| 218 | 丸美屋 混ぜ込みわかめ しそ昆布 29g×5 | **適用** | 同じメーカー・同じ容量。楽天側は味を選ぶ出品で、しそ昆布が入っている |
| 79 | 坂昆 天然 **羅臼昆布** 加工用 500g | 外した | 楽天側は「坂昆 天然 **利尻昆布** 加工用 500g」。別の商品 |
| 265 | ねこぶだし 450ml **2本セット** | 外した | 楽天側は **3本セット**。「相手だけ複数個入り」の判定をすり抜けている |
| 15 | 前島食品 北海道産 おやつ昆布 100g | 外した | 楽天側は別の店の「揚げ昆布 100g」。同じ商品だと確かめられない |

- **適用: 1件**（`match-rakuten.ts --apply scripts/tmp/rakuten-apply.json --write`、#218 の rakutenUrl / rakutenId のみ）
- **レビュー待ちに残った件数: 46件**（triage のレビュー43 + 目視で外した3）

**直してほしいこと（スクリプト側）:** #265 の「2本セット」と「3本セット」の違いを triage が拾えていない。
数量の比較が「相手だけ複数個入り」のときしか働いていないように見える。基準を変えることになるので、この枠では触っていない。

## 直さなかった指摘と理由

- 商品DBの WARN 4件（画像なし・購入リンクなし・重複）と、#301 の楽天404 — DB 書き込みが要り、夜間の許可の外
- Lighthouse — API の上限。PAGESPEED_API_KEY を `.env` に入れれば測れる（キー名のみ。値は人が入れる）
- sitemap の本番実測 — curl が権限で通らない。`curl -s https://konbu-suki.com/sitemap.xml` を夜間の許可に足すと実測できる
