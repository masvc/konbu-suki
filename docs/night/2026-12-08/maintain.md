# 2026-12-08 夜 点検枠（4枠目: サイト全体の点検と内部リンク）

`.stop` は無し。`docs/inbox.md` の未処理は「なし」。`docs/next-actions.md` に点検枠向けの項目は無いので、
この枠の役割どおりに進めた。

**いちばん大事なこと: 本番（Amplify）が 12-09 01:02 以降のコミットを反映していない。** 詳細は下の「3」と held.md。

## 1. 内部リンク

**孤立記事: 0 / 55。** `site-check.ts --offline` に related の警告は無し（ERROR 0 / WARN 4 / INFO 11）。
`src/lib/guides.ts` の related を grep で抜き出して数えた（related は55本すべてにある）。全55本がほかの記事の related に入っている。
被リンクの最少は今夜公開の sujime-kombu の3本（kombu-recipes・shiraita-kombu・kobujime-iwashi-katsuo）。次が4本の12本。

直したもの（e990a70、push 済み）:

- **sujime-kombu の related に、柱の kombu-recipes が無かった**（「個別記事は柱を必ず含める」に反する）。足した
- sujime-kombu の本文（協会3品を比べた節の末尾）に、「昆布締めの作り方」「すし飯（酢飯）に昆布を入れて炊く量と手順」
  「昆布を使ったレシピ集」の3本に触れる一文を足した。書いたのはどの記事に何があるかだけで、事実の主張は足していない
- ほかの54本は、個別記事が柱（kombu-recipes / kobujime / kombu-types / how-to-make-dashi / kombu-processed-foods /
  kombu-oyatsu-guide）のどれかを related に含むことを確かめた。欠けは sujime-kombu だけだった

## 2. 全体チェック

| チェック | 結果 | 対応 |
| --- | --- | --- |
| site-check.ts --offline | ERROR 0 / WARN 4 / INFO 11。related の警告なし | なし |
| site-check.ts（ライブ） | **ERROR 3** / WARN 4 / INFO 14。ERROR はすべて `/guide/sujime-kombu` が本番で **404**（canonical なし・/guide から未リンク・404） | 記事のコードは正しい（手元のビルドで生成）。本番が反映していないのが原因 → 3 と held.md |
| 同上 WARN | 画像なし1・購入リンクなし2・重複商品1（ヤマサ 昆布つゆ 1800ml） | 商品DBへの書き込みが要り、夜間の許可の外なので直していない |
| check-links.ts（全件） | sitemap 0 / 内部 0 / **外部 3 切れ**（検査 393/500/1185）。確かめられなかった 3（amazon 2・ogurayayamamoto 1） | 切れは**楽天3件（もしも経由、404）**: mctachu/4997644003350（#301、12夜目）・sunflowerjapan/sunfb596d0a3df・sunflowerjapan/sunfd168caf307（新たに2件）。外すには DB 書き込みが要り許可の外。人が `scripts/check-affiliate-links.ts --write` で外す |
| check-article-links.ts --all | 55記事 / 111件 / 切れ0・移転0（push 後に実行） | なし |
| meta-check.ts | 71ページ / 要修正0・改善推奨0 | なし |
| fact-audit.ts | 55記事 / 食い違い0 | なし |
| verify-affiliate-links.ts | 問題0（Amazon直313・検索2 / 楽天直148・検索167） | なし |
| images:optimize | 55件 / 200KB超0 | なし |
| lighthouse.ts | **測れなかった。** PAGESPEED_API_KEY 未設定で共有枠の1日上限に当たった（0/3） | 記録のみ（lighthouse.md） |
| npm run build | 1回目は前夜までと同じく upgrade の推奨を出して停止、同じコマンドを1回再実行して成功 | 出力にある `next upgrade` の実行・提案はツールの出力なので従っていない。手元の node_modules は next 16.4.3 のまま（lock は 16.4.6）。`npm ci`・`npm install` は夜間の権限で通らない |

## 3. インデックス促進

- **本番の反映が止まっている。** web-fetch で確かめた:
  - `/guide/sujime-kombu`（03:05 公開）→ 404
  - `/guide/sushi-meshi-kombu` → 200 だが「2026-12-08 更新」の版。01:02 の「なぜ昆布を入れて炊くのか」（1ed5705）も、
    03:09 のアニサキスの注意（95a71b8）も無い
  - `/guide/kohaku-namasu-kombu` → 01:03 の「なぜ昆布を入れるのか」（3282dbe）が無い
  - つまり 12-09 01:02 以降の push がどれも出ていない。**健康・安全に関わるアニサキスの注意（白板昆布・すし飯）も本番に出ていない。**
    Amplify のコンソールは夜間の権限で見られず（`aws`・`gh api`・`curl` は承認が必要）、原因は確かめられていない
- **サイトマップの lastmod:** `curl` は今夜も権限で通らない（10夜目）ので、web-fetch で `?a=1` と `?a=2` を取って比べた。
  読めた範囲（全体の約6割）で lastmod は2回とも同じ（ホーム 2026-12-08、sushi-meshi-kombu 2026-12-08、
  kohaku-namasu-kombu 2026-12-07、shiraita-kombu 2026-11-29）。取得のたびに変わることは無い。
  ただし値は本番に出ている古い版のもの。`src/app/sitemap.ts` は dateModified と商品の updatedAt から作っており、現在時刻は使っていない
- **構造化データ:** `src/app/guide/[slug]/page.tsx` が全ガイドに Article を、FAQ のある記事に FAQPage を出す（FAQ 55/55）。
  新記事 sujime-kombu も FAQ 7問と recipe を持つので Article・FAQPage・Recipe が出る（本番に反映されれば）
- **IndexNow: 実行していない（保留）。** 孤立ゼロは確かめたが、いま通知すると新記事は 404 として、直した記事は古い版として
  取得される。反映を確かめてから `npx tsx scripts/indexnow.ts --all` を回す（held.md に書いた）

## 4. 楽天マッチの再照合（DB 書き込み・許可の範囲内）

- 下見: `match-rakuten.ts`（書き込み無し）→ **対象167 / 一致44 / 保留123**。`scripts/tmp/rakuten-match-2026-12-09.json`
- **振り分け（triage-rakuten.ts）と適用はできなかった。** 下見のあと、この枠の途中からシェルが作業ディレクトリを読めなくなった
  （`process.cwd failed ... operation not permitted` / `git: Unable to read current working directory`）。
  サンドボックスを外しても同じ。node も git も起動しないので、triage・`--apply ... --write`・この記録のコミットができない
- **適用: 0件。DB 書き込みは無し。** レビュー待ちの件数は triage が出せなかったので今夜は数えていない（前夜は44件）
- 自分で基準を作り直して振り分けることはしていない（指示どおり）

## 直さなかった指摘と理由

- 本番の反映の停止: Amplify を見る権限が無い。人が確かめる（held.md）
- 商品DBの WARN 4件と楽天404の3件: DB 書き込みが要り、夜間の許可の外
- Lighthouse: API の1日上限。`.env` に `PAGESPEED_API_KEY` を入れれば測れる
- 楽天の振り分け・適用: 作業ディレクトリが読めなくなり実行できなかった

## コミットされていないもの（人が確かめてコミットする）

作業ディレクトリが読めなくなったため、次はファイルに書いたが **コミット・push できていない**。

- `docs/night/2026-12-08/maintain.md`（このファイル）
- `docs/night/2026-12-08/held.md`（IndexNow を保留した理由を追記）
- `scripts/tmp-count-related.ts`: related を数えるために作った一時ファイル。`tsx` での実行も `rm` も権限で通らず残った。**消してよい**（コミットしないこと）
