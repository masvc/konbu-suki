# 保留したもの

## 2026-12-09 05:00:03 点検と内部リンク の開始前

未コミットの変更が残っていたので stash に退避した（`git stash list` で確認できる）。
退避名: night-2026-12-08-maintain の前に退避

```
?? scripts/tmp-anisakis-scan.ts
```

## 2026-12-09 点検枠: IndexNow の全件通知を保留した

（点検枠が書いたが、作業ディレクトリが読めなくなりコミットできず、07:00 の仕上げ枠の開始時に stash@{0} へ退避された。
仕上げ枠が `git show` で書き戻した。maintain.md・lighthouse.md も同じ経路で書き戻した。`scripts/tmp-count-related.ts` は一時ファイルなので戻していない）

**何を:** `npx tsx scripts/indexnow.ts --all`（全公開URLの通知）。

**なぜ:** 本番（Amplify）が **12-09 01:02 以降のコミットを1つも反映していない。**
点検枠で次を確かめた。

- `site-check.ts`（ライブ）で `/guide/sujime-kombu`（03:05 に公開）が **404**。web-fetch でも 404
- `/guide/sushi-meshi-kombu` は 200 だが「2026-12-08 更新」の版。01:02 の「なぜ昆布を入れて炊くのか」（1ed5705）も、
  03:09 のアニサキスの注意（95a71b8）も本文に無い
- `/guide/kohaku-namasu-kombu` にも 01:03 の「なぜ昆布を入れるのか」（3282dbe）が無い
- サイトマップに sujime-kombu が見当たらない。ホームの lastmod は 2026-12-08

いま全件を通知すると、新しい記事は 404 として、直した記事は古い版として取得される。
Amplify のコンソールは夜間の権限で見られない（`aws`・`gh api`・`curl` はどれも承認が必要）ので、デプロイが失敗しているのか
止まっているのかは確かめられていない。

**07:00 の仕上げ枠で確かめ直した（web-fetch）:** `/guide/sujime-kombu` は今も **404**。`/guide/sushi-meshi-kombu` は「2026-12-08 更新」の版で、
本文に「アニサキス」は0件。origin/main は e990a70 まで push 済み（ローカルと一致）なので、push はできていて、本番の反映だけが止まっている。

**人にしてほしいこと:**
1. Amplify のコンソールで 12-09 01:00 以降のビルドの状態を見る。失敗していたらログを確かめる
   （手元のビルドは Next の upgrade の推奨で1回目が止まる。本番は package-lock の 16.4.6 で入るので同じ理由とは限らない）
2. 反映を確かめたら `npx tsx scripts/indexnow.ts --all` を回す

## 2026-12-09 07:00:00 仕上げと報告 の開始前

未コミットの変更が残っていたので stash に退避した（`git stash list` で確認できる）。
退避名: night-2026-12-08-wrapup の前に退避

```
?? docs/night/2026-12-08/held.md
?? docs/night/2026-12-08/lighthouse.md
?? docs/night/2026-12-08/maintain.md
?? scripts/tmp-count-related.ts
```
