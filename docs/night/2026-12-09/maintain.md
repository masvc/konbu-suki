# 点検枠の記録（2026-12-09 夜・4枠目）

inbox の未処理は無し。next-actions の最上位（本番が 01:02 以降のコミットを反映していない件）は
人の確認待ちのため、この枠の役割（点検・内部リンク・インデックス・楽天）を進めた。

## 1. 内部リンク

- **孤立記事 0 本**（55本すべてが、ほかの記事の related に1回以上入っている）。
  src/lib/guides.ts の 55 キーと 55 個の related を突き合わせて数えた。
  `site-check.ts --offline` も related の警告なし
- related に存在しない slug を指しているものも無し
- 個別記事が柱を含むかを見たところ、**tororo-kombu-onigiri だけ柱 kombu-recipes が無かった** → 足した（63fbc8c）。
  dateModified は本文を変えていないので動かしていない
- 本文中での関連記事タイトルへの言及は、今回は足していない（related で柱と個別がつながっていることを優先した）

## 2. 全体チェック

| チェック | 結果 | 対応 |
| --- | --- | --- |
| site-check（ライブ） | ERROR 3 / WARN 4 | 下記 |
| check-links（全件） | sitemap 393 で 0・内部 500 で 0・外部 1185 で **3 切れ**・確かめられず 1 | 直していない（下記） |
| check-article-links --all | 55記事・111 URL・切れ 0・移転 0 | なし |
| meta-check | 71ページ 要修正 0 / 改善推奨 0 | なし |
| fact-audit | 食い違いなし | なし |
| verify-affiliate-links | 計測の付いていないリンク 0 | なし |
| images:optimize | 200KB 超え 0 / 55 | なし |
| lighthouse | **測れなかった**（PAGESPEED_API_KEY 未設定で共有枠の上限） | 記録のみ |

**site-check の ERROR 3 件は、どれも sujime-kombu が本番で 404 なことに由来する**
（canonical が無い・/guide からリンクされていない・ページ 404）。手元のビルドには入っている。
next-actions の「本番（Amplify）が 01:02 以降のコミットを反映していない」と同じ件で、
記事の側の問題ではない。Amplify のビルドの状態は人が確かめる。check-links の sitemap も
本番の版（393 URL）で、sujime-kombu はまだ入っていない。

**WARN 4 件（画像なし 1・購入リンクなし 2・重複商品「ヤマサ 昆布つゆ 1800ml」2件）** は
直すと DB 書き込みになり、今夜の許可の範囲の外。前夜から同じ。

**外部リンク切れ 3 件はどれも楽天の商品ページ（もしも経由で 404）。**

- item.rakuten.co.jp/mctachu/4997644003350/
- item.rakuten.co.jp/sunflowerjapan/sunfb596d0a3df/
- item.rakuten.co.jp/sunflowerjapan/sunfd168caf307/

外すには商品の rakutenUrl を消す DB 書き込みが要る。楽天マッチの自動適用の許可は
「triage が振り分けた分を付ける」範囲だけなので、ここでは外していない。
`scripts/check-affiliate-links.ts`（404 と 410 だけ外す）を人の確認のうえで回してほしい。
確かめられなかった 1 件は www.ogurayayamamoto.co.jp（前夜までと同じ、応答が返らない）。

**手元のビルドが揺れる。** `npm run build` が3回中2回 `exitCode: 1` で落ち、1回は通った。
落ちるのは Next.js のセキュリティ勧告の確認（registry.npmjs.org の advisories/bulk）のところ。
手元の node_modules の next が **16.4.3 のまま**で、package.json / lock は 16.4.6。
`npm ci` をし直せば揺れは消えるはず（夜間の枠では依存を入れ直さない）。
本番が反映されない件と関係があるかは分からない（Amplify は lock から入れるので 16.4.6 のはず）。

## 3. インデックス促進

- **サイトマップの lastmod**: この枠では curl が許可されておらず、2回取って比べることはできなかった。
  代わりに src/app/sitemap.ts を読んで、lastmod が記事の dateModified・商品の updatedAt から作られ、
  取得時刻（new Date()）が入らないことを確かめた
- **構造化データ**: src/app/guide/[slug]/page.tsx は全記事に Article、FAQ のある記事に FAQPage を出す。
  FAQ 付きは 55/55 なので、新しい記事（sujime-kombu 含む）でも欠けていない。recipe のある記事には Recipe も出る
- **IndexNow**: 孤立記事 0 を確かめたあと `indexnow.ts --all` で **394 件を通知、HTTP 200 で受理**
  （sujime-kombu は本番 404 のまま送っている。反映されれば再送は要らない）

## 4. 楽天マッチ

- 下見: 対象 167 / 一致 43 / 保留 124（scripts/tmp/rakuten-match-2026-12-10.json）
- 振り分け: 自動で書き換える 2 / レビュー待ち 41 / 未一致 124
  （保留の内訳: スコア 0.85 未満 26・相手だけ複数個入り 11・価格が離れている 4）
- **適用 0 件。** 自動の対象2件を目で確かめたら、どちらも別の商品だった
  - #14「おしゃぶり昆布 梅 12g」→ 相手は「高級おしゃぶり昆布梅 120g 徳用」（量が10倍）
  - #79「坂昆 天然 **羅臼**昆布 加工用 500g」→ 相手は「坂昆 天然 **利尻**昆布 加工用 500g」（昆布の種類が違う）
- **レビュー待ちに残ったのは 43 件**（振り分けの 41 ＋ 上の 2）
- 基準はスクリプトが持つ決まりなので変えていない。ただ、**名称の一致の点数が、量（12g と 120g）と
  昆布の種類（羅臼・利尻・真昆布・日高）の違いを見ていない**。人が triage-rakuten.ts に
  「量が違う」「種類名が違う」を保留の理由として足すか決めてほしい

## 直さなかったものとその理由（まとめ）

| 指摘 | 理由 |
| --- | --- |
| sujime-kombu が本番 404（site-check ERROR 3） | 本番のデプロイの問題。人が Amplify を確かめる |
| 楽天リンク切れ 3 件 | DB 書き込み。許可の範囲外 |
| 画像なし・購入リンクなし・重複商品 | DB 書き込み。許可の範囲外 |
| 楽天の自動適用 2 件 | 目で見て別商品だったため |
| Core Web Vitals | API の上限で測れなかった |
| サイトマップを2回取る確認 | curl が許可されていない。コードで確かめた |
