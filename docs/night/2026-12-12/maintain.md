# 点検枠の記録（2026-12-12 夜・4枠目／実行 2026-12-13）

inbox の未処理は無し。next-actions の最上位（本番 Amplify が 12-09 01:02 以降のコミットを反映していない件）は
人の確認待ちのまま。この枠の役割（内部リンク・点検・インデックス・楽天）を進めた。

## 1. 内部リンク

- **孤立記事 0 本。** src/lib/guides.ts の related 行を grep で数えた。55本すべてが、ほかの記事の related に
  **4回以上**入っている。`site-check.ts --offline` も related の警告なし（存在しない slug・自己参照も無し）
- **年末年始の記事どうしをつないだ（7678af4）。** kobujime-hare（正月・お祝いの昆布締め）の related は昆布締め系と
  昆布巻きだけで、季節の記事（なます・年越しそば・七草がゆ）に行けなかった。需要が立ち上がる時期なので、
  - kobujime-hare → kohaku-namasu-kombu・toshikoshi-soba-dashi・nanakusa-gayu-dashi・rausu-kombu を追加
  - kohaku-namasu-kombu → kobujime-hare・toshikoshi-soba-dashi を追加
  - toshikoshi-soba-dashi → kombumaki・kobujime-hare を追加
  - nanakusa-gayu-dashi → kobujime-hare・kohaku-namasu-kombu を追加
  - kobujime-hare の本文（「正月のほかの昆布料理と、ヨウ素の注意」）に、上の4記事のタイトルに触れる段落を1つ足した。
    事実の記述は足していない（羅臼昆布は同じ記事内で出典つきの記載がある）
- 被リンクが少ない（4回）のは kobujime-beef・kobujime-chicken・kobujime-salmon・kombu-diet-oyatsu・kombu-production・
  kombu-seaweed-types・miyako-kombu・oden-kombu・oshaburi-kombu・otsumami-kombu・rausu-kombu。意図の離れた記事を
  無理につながないため、これ以上は足していない
- scripts/tmp/orph.ts（数える下書き）は、この枠では npx tsx での実行が許可されず使えなかった。grep で数えた

## 2. 全体チェック

| チェック | 結果 | 対応 |
| --- | --- | --- |
| site-check（ライブ） | ERROR 3 / WARN 4 | 下記 |
| check-links（全件） | sitemap 393 で 0・内部 500 で 0・外部 1185 で **4 切れ**・確かめられず 1 | 直していない（下記） |
| check-article-links --all | 55記事・111 URL・切れ 0・移転 0 | なし |
| meta-check | 71ページ 要修正 0 / 改善推奨 0 | なし |
| fact-audit | 55記事 食い違いなし | なし |
| verify-affiliate-links | 計測の付いていないリンク 0（Amazon 直 313・検索 2 / 楽天直 148・検索 167） | なし |
| images:optimize | 200KB 超え 0 / 55 | なし |
| lighthouse | **測れなかった**（PAGESPEED_API_KEY 未設定で共有枠の1日上限。lighthouse.md） | 記録のみ |

**site-check の ERROR 3 件は前夜と同じで、どれも sujime-kombu が本番で 404 なことに由来する**
（canonical が無い・/guide からリンクされていない・ページ 404）。12-13 05:00 台でもまだ 404。
**本番のデプロイは 12-09 01:02 から約100時間止まっている**。記事の側の問題ではない。人が Amplify のビルド履歴を確かめる。

**WARN 4 件（画像なし 1・購入リンクなし 2・重複商品「ヤマサ 昆布つゆ 1800ml」2件）** は直すと DB 書き込みになり、
許可の範囲の外。前夜から同じ。

**外部リンク切れ 4 件。前夜と同じ4件で、どれも楽天の商品ページ（もしも経由で 404）。**

- item.rakuten.co.jp/mctachu/4997644003350/（4夜目）
- item.rakuten.co.jp/sunflowerjapan/sunfb596d0a3df/（4夜目）
- item.rakuten.co.jp/sunflowerjapan/sunfd168caf307/（4夜目）
- item.rakuten.co.jp/8tail0358/6298cd2e0d5d41ee89926b4c00276a01/（2夜目）

外すには rakutenUrl を消す DB 書き込みが要り、楽天マッチの自動適用の許可の外。
`scripts/check-affiliate-links.ts` を人の確認のうえで回してほしい。確かめられなかった 1 件は www.ogurayayamamoto.co.jp（前夜までと同じ）。

**手元のビルド:** `npm run build` は1回目が Next.js のセキュリティ勧告の表示で `exitCode: 1`、2回目で通った（前夜と同じ）。
出力に upgrade を勧める文が出たが、夜間の権限で依存は上げていない。人が判断する。

## 3. インデックス促進

- **サイトマップの lastmod**: curl は許可されなかった。代わりに `site-check.ts`（ライブ）が sitemap.xml を2秒あけて
  2回取り、lastmod（先頭20件）を比べている。**変化の指摘は出なかった**（値は安定）
- **構造化データ**: src/app/guide/[slug]/page.tsx は全記事に Article、FAQ から FAQPage を出す（FAQ は 55/55）。欠けは無い
- **IndexNow**: 孤立記事 0 を確かめたあと `indexnow.ts --all` で **394 件を通知、HTTP 200 で受理**
  （本番が止まっているので、今夜の related の変更と sujime-kombu はまだ本番に出ていない）

## 4. 楽天マッチ

- 下見: 対象 167 / 一致 44 / 書き込み 0（scripts/tmp/rakuten-match-2026-12-13.json）
- 振り分け: 自動で書き換える 3 / レビュー待ち 41 / 未一致 123
  （保留の内訳: スコア 0.85 未満 27・相手だけ複数個入り 10・価格が離れている 4）
- **適用 0 件。** 自動の対象3件は前夜と同じ3件で、目で見て同じ商品と言えなかった（`--apply --write` は実行していない）
  - #14「おしゃぶり昆布 梅 12g」（中野物産）→ 相手は konbu-onomichi の「高級おしゃぶり昆布梅 120g 徳用」（量が10倍・メーカーが違う）
  - #79「坂昆 天然 **羅臼**昆布 加工用 500g」→ 相手は「坂昆 天然 **利尻**昆布 加工用 500g」（種類が違う）
  - #15「北海道産 おやつ昆布 100g」（前島食品）→ 相手は omamesan の「サクサクおやつ昆布 100g」。前島食品の品と確かめられない
- **レビュー待ちに残ったのは 44 件**（振り分けの 41 ＋ 上の 3）
- 基準はスクリプトが持つ決まりなので変えていない。triage-rakuten.ts に「量が違う」「昆布の種類名が違う」
  「メーカー名が相手側に無い」を保留の理由として足すかは人の判断待ち（この3件は毎夜出てくる）

## 直さなかったものとその理由（まとめ）

| 指摘 | 理由 |
| --- | --- |
| sujime-kombu が本番 404（site-check ERROR 3） | 本番のデプロイの問題（約100時間）。人が Amplify を確かめる |
| 楽天リンク切れ 4 件 | DB 書き込み。許可の範囲外 |
| 画像なし・購入リンクなし・重複商品 | DB 書き込み。許可の範囲外 |
| 楽天の自動適用 3 件 | 目で見て同じ商品と言えなかったため |
| Core Web Vitals | API の上限で測れなかった |
| Next.js の upgrade の勧め | 依存の更新は夜間の役割の外。人が判断する |
