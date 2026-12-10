# 点検枠の記録（2026-12-10 夜・4枠目／実行 2026-12-11）

inbox の未処理は無し。next-actions の最上位（本番 Amplify が 12-09 01:02 以降のコミットを反映していない件）は
人の確認待ちのため、この枠の役割（内部リンク・点検・インデックス・楽天）を進めた。

## 1. 内部リンク

- **孤立記事 0 本。** src/lib/guides.ts の 55 キーと、各記事の related を grep で数えた。
  55本すべてが、ほかの記事の related に **3回以上**入っている。存在しない slug を指す related も無し。
  `site-check.ts --offline` も related の警告なし
- 被リンクがいちばん少なかったのは **sujime-kombu（3）**。昆布締めの柱 kobujime と、
  バッテラ・鯵の押し寿司を扱う sushi-meshi-kombu からは戻りのリンクが無かったので足した
  - kobujime: related に sujime-kombu を追加し、「塩と、昆布を湿らせるもの」の節の末尾で
    「酢じめの魚に昆布を入れる作り方」の記事に触れた
  - sushi-meshi-kombu: related に追加し、「合わせ酢や混ぜ込みで昆布を使う方法」の節で同じ記事に触れた
  - どちらも記事への案内の1文で、事実の主張は足していない。dateModified は動かしていない
  - 柱（kombu-recipes・kobujime・how-to-make-dashi・kombu-types・kombu-oyatsu-guide）と
    個別記事のつながりは前夜までに揃っていて、今夜の点検で欠けは見つからなかった

## 2. 全体チェック

| チェック | 結果 | 対応 |
| --- | --- | --- |
| site-check（ライブ） | ERROR 3 / WARN 4 | 下記 |
| check-links（全件） | sitemap 393 で 0・内部 500 で 0・外部 1185 で **3 切れ**・確かめられず 1 | 直していない（下記） |
| check-article-links --all | 55記事・111 URL・切れ 0・移転 0 | なし |
| check-article-links（push 後、直近の変更分） | 2記事・6 URL・切れ 0 | なし |
| meta-check | 71ページ 要修正 0 / 改善推奨 0 | なし |
| fact-audit | 55記事 食い違いなし（要修正 0 / 改善推奨 0） | なし |
| verify-affiliate-links | 計測の付いていないリンク 0（楽天直 148・検索 167） | なし |
| images:optimize | 200KB 超え 0 / 55 | なし |
| lighthouse | **測れなかった**（PAGESPEED_API_KEY 未設定で共有枠の上限。lighthouse.md） | 記録のみ |

**site-check の ERROR 3 件は前夜と同じで、どれも sujime-kombu が本番で 404 なことに由来する**
（canonical が無い・/guide からリンクされていない・ページ 404）。手元のビルドには入っている。
本番のデプロイが止まっている件（next-actions 最上位）で、記事の側の問題ではない。

**WARN 4 件（画像なし 1・購入リンクなし 2・重複商品「ヤマサ 昆布つゆ 1800ml」2件）** は
直すと DB 書き込みになり、今夜の許可の範囲の外。前夜から同じ。

**外部リンク切れ 3 件は前夜と同じ楽天の商品ページ（もしも経由で 404）。**

- item.rakuten.co.jp/mctachu/4997644003350/
- item.rakuten.co.jp/sunflowerjapan/sunfb596d0a3df/
- item.rakuten.co.jp/sunflowerjapan/sunfd168caf307/

外すには rakutenUrl を消す DB 書き込みが要り、楽天マッチの自動適用の許可（triage の分を付ける）の外。
`scripts/check-affiliate-links.ts` を人の確認のうえで回してほしい（2夜続けて残っている）。
確かめられなかった 1 件は www.ogurayayamamoto.co.jp（前夜までと同じ）。

**手元のビルド:** `npm run build` は1回目が Next.js のセキュリティ勧告の確認で `exitCode: 1`、
2回目で通った（held.md に書かれている揺れと同じ。手元の node_modules の next が 16.4.3 のまま）。

## 3. インデックス促進

- **サイトマップの lastmod**: この枠では curl が許可されておらず、2回取って比べることはできなかった。
  src/app/sitemap.ts を読み、lastmod が記事の dateModified・商品の updatedAt の最大値から作られ、
  取得時刻（new Date()）が入らないことを確かめた（前夜と同じ方法）
- **構造化データ**: src/app/guide/[slug]/page.tsx は全記事に Article、FAQ のある記事に FAQPage
  （55/55）、recipe のある記事に Recipe、itemList 指定の記事に ItemList を出す。新しい記事でも欠けは無い
- **IndexNow**: 孤立記事 0 を確かめたあと `indexnow.ts --all` で **394 件を通知、HTTP 200 で受理**
  （本番が止まっているので sujime-kombu は 404 のまま送っている）

## 4. 楽天マッチ

- 下見: 対象 167 / 一致 45 / 書き込み 0（scripts/tmp/rakuten-match-2026-12-11.json）。
  途中、商品名から作ったキーワードを楽天が「keyword is not valid」（400）で返したものがあり、それらは保留に回った
- 振り分け: 自動で書き換える 3 / レビュー待ち 42 / 未一致 122
  （保留の内訳: スコア 0.85 未満 28・相手だけ複数個入り 10・価格が離れている 4）
- **適用 0 件。** 自動の対象3件を目で確かめ、どれも同じ商品と言えなかった
  - #14「おしゃぶり昆布 梅 12g」→ 相手は「高級おしゃぶり昆布梅 120g 徳用」（量が10倍。前夜と同じ）
  - #79「坂昆 天然 **羅臼**昆布 加工用 500g」→ 相手は「坂昆 天然 **利尻**昆布 加工用 500g」（種類が違う。前夜と同じ）
  - #15「北海道産 おやつ昆布 100g」（前島食品）→ 相手は omamesan の「サクサクおやつ昆布 100g」。
    出品名・店舗に前島食品の名前が無く、同じメーカーの品と確かめられない。違う商品へのリンクは
    商品データの誤りになるので付けなかった
- **レビュー待ちに残ったのは 45 件**（振り分けの 42 ＋ 上の 3）
- 基準はスクリプトが持つ決まりなので変えていない。前夜に書いた提案（triage-rakuten.ts に
  「量が違う」「昆布の種類名が違う」を保留の理由として足すか）に、**「メーカー名が相手側に無い」**も加えて人の判断を待つ。
  この3件は今の基準のままだと毎夜「自動で書き換える」に出てくる

## 直さなかったものとその理由（まとめ）

| 指摘 | 理由 |
| --- | --- |
| sujime-kombu が本番 404（site-check ERROR 3） | 本番のデプロイの問題。人が Amplify のビルド履歴を確かめる |
| 楽天リンク切れ 3 件 | DB 書き込み。許可の範囲外 |
| 画像なし・購入リンクなし・重複商品 | DB 書き込み。許可の範囲外 |
| 楽天の自動適用 3 件 | 目で見て同じ商品と言えなかったため |
| Core Web Vitals | API の上限で測れなかった |
| サイトマップを2回取る確認 | curl が許可されていない。コードで確かめた |
