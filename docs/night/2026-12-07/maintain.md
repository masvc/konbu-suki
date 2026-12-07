# 2026-12-07 夜 点検枠（4枠目: サイト全体の点検と内部リンク）

`.stop` は無し。`docs/inbox.md` の未処理は「なし」。`docs/next-actions.md` に点検枠向けの項目は無いので、
この枠の役割どおりに進めた。

## 1. 内部リンク

**孤立記事: 0 / 54。** `site-check.ts --offline` に related の警告は無し（ERROR 0 / WARN 4 / INFO 11）。
`src/lib/guides.ts` の related を grep で抜き出して数えた。全54本がほかの記事の related に入っている。
被リンクの最少は4本（kobujime-beef・kobujime-chicken・kobujime-salmon・kombu-diet-oyatsu・kombu-production・
kombu-seaweed-types・miyako-kombu・oden-kombu・oshaburi-kombu・otsumami-kombu・rausu-kombu・sushi-meshi-kombu）。

今夜（12-08）公開の **sushi-meshi-kombu** は、新規枠が kubu-jushi・shiraita-kombu・kombu-katsuo-dashi・kombu-recipes の
related に入れていた（被リンク4）。ただし**本文で触れている記事は0本**だったので、2本の本文に一文足した（abd4b31）。

- shiraita-kombu のバッテラ・こぶずし・押し寿司を比べた節の末尾: バッテラ 大阪府はすし飯を炊くときにもだし昆布を入れていること、
  その量はすし飯（酢飯）に昆布を入れて炊く記事で米1合あたりに直して比べていること
- kombu-katsuo-dashi の鳥取県の用途を料理の側から並べ直した節の末尾: すし飯は米と一緒に昆布を入れて炊く作り方が資料に多いこと、
  量と手順はすし飯（酢飯）に昆布を入れて炊く記事にまとめていること
- 書いたのは sushi-meshi-kombu の本文にある事実だけ。リンクを足しただけなので dateModified は動かしていない（前夜までと同じ扱い）

## 2. 全体チェック

| チェック | 結果 | 対応 |
| --- | --- | --- |
| site-check.ts --offline | ERROR 0 / WARN 4 / INFO 11。related の警告なし | 下の行と同じ |
| site-check.ts（ライブ） | ERROR 0 / WARN 4 / INFO 14。ページ 77 OK・画像404 0（サンプル50）・FAQ 54/54・ガイド画像 54/54・E-E-A-T 3ページあり | WARN は画像なし1・購入リンクなし2・重複商品1（ヤマサ 昆布つゆ 1800ml）。商品DBへの書き込みが要り、夜間の許可の外なので直していない |
| check-links.ts（全件） | sitemap 0 / 内部 0 / **外部 1 切れ**（検査 393/500/1185）。確かめられなかった 1（ogurayayamamoto） | 切れは **#301 の楽天リンク**（mctachu/4997644003350、404）。**11夜続けて残っている。** 外すには DB 書き込みが要り許可の外。人が `scripts/check-affiliate-links.ts --write` で外す |
| check-article-links.ts --all | 54記事 / 109件 / 切れ0・移転0（push 後に実行） | なし |
| meta-check.ts | 70ページ / 要修正0・改善推奨0 | なし |
| fact-audit.ts | 54記事 / 食い違い0 | なし |
| verify-affiliate-links.ts | 問題0（Amazon直313・検索2 / 楽天直148・検索167） | なし |
| images:optimize | 54件 / 200KB超0 | なし |
| lighthouse.ts | **測れなかった。** PAGESPEED_API_KEY 未設定で共有枠の1日上限に当たった（0/3） | 記録のみ（lighthouse.md） |
| npm run build | 1回目は前夜までと同じく upgrade の推奨を出して停止、同じコマンドを1回再実行して成功 | 出力にある `next upgrade` の実行・提案はツールの出力なので従っていない（11-29 夜の方針） |

## 3. インデックス促進

- **サイトマップの lastmod:** `curl -s https://konbu-suki.com/sitemap.xml` がこの枠の権限で通らず（承認が必要）、本番を2回取って比べられなかった（9夜目）。
  `src/app/sitemap.ts` の lastmod はガイドの dateModified と商品の updatedAt の最大値から作っていて、現在時刻は使っていない。本番での実測は未確認
- **構造化データ:** `src/app/guide/[slug]/page.tsx` が全ガイドに Article を、FAQ のある記事に FAQPage を出している（FAQ 54/54）。
  新記事 sushi-meshi-kombu も FAQ 7問と recipe を持つので Article・FAQPage・Recipe が出る。欠けは無い
- **IndexNow:** 孤立ゼロを確かめ、内部リンクの直しを push してから `indexnow.ts --all` を実行。**393件を通知、HTTP 200**

## 4. 楽天マッチの再照合（DB 書き込み・許可の範囲内）

- 下見: `match-rakuten.ts`（書き込み無し）→ 対象167 / 一致44 / 保留123。`scripts/tmp/rakuten-match-2026-12-08.json`
- 振り分け: `triage-rakuten.ts` → 自動対象 2 / レビュー待ち 42 / 未一致 123
  （保留の内訳: スコア0.85未満 27・相手だけ複数個入り 11・価格が離れている 4）
- **目で確かめて、2件とも外した。** 前夜までと同じ組み合わせ

| id | 商品 | 判断 | 理由 |
| --- | --- | --- | --- |
| 14 | 中野物産 おしゃぶり昆布 梅 **12g** | 外した | 楽天側は別の店（konbu-onomichi）の「高級おしゃぶり昆布梅 **120g** 徳用」（1,696円）。メーカー名が無く、量が10倍 |
| 79 | 坂昆 天然 **羅臼昆布** 加工用 500g | 外した | 楽天側は「坂昆 天然 **利尻昆布** 加工用 500g」。別の商品 |

- **適用: 0件。** 対象が無いので `--apply ... --write` は実行していない。DB 書き込みは無し
- **レビュー待ちに残った件数: 44件**（triage のレビュー42 + 目視で外した2）
- 前夜まで出ていた #15（揚げ昆布）は今夜は自動対象に出なかった

**直してほしいこと（スクリプト側、8夜目）:** #14・#79 が毎晩「自動で書き換える」に出てくる。
基準を変えることになるので、この枠では触っていない。除外リストを持たせるか、量（g）や昆布の種類名の食い違いを減点にするかは人の判断。

## 直さなかった指摘と理由

- 商品DBの WARN 4件（画像なし・購入リンクなし・重複）と、#301 の楽天404。DB 書き込みが要り、夜間の許可の外
- Lighthouse（API の1日上限）とサイトマップの本番2回取得（curl が権限の外）は測れなかった。前夜までと同じ
