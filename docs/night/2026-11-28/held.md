# 保留（2026-11-28 夜）

## senmaizuke-kombu の FAQ「簡単に作るには」（改善枠・2026-11-29）

- 何を: senmaizuke-kombu に FAQ 1問を足し、dateModified を 11-29 にした変更（`src/lib/guides.ts`）。
  出典2件は開いて確認済み。meta-check は要修正0
- なぜ保留: **`npm run build` が失敗する。** 「Build error occurred / Error [SecurityFatalError]: Your version of Next.js is affected by a known security vulnerability.」で exitCode 1。
  コンパイル・TypeScript・静的ページ生成（20/20）までは通っていて、最後に止まる。3回試して3回とも同じ
- 原因の見立て: **ローカルの node_modules の Next.js が 16.4.3**（ビルドの表示「▲ Next.js 16.4.3」）。
  package.json と package-lock.json は 16.4.6（コミット 8ef5345）。11-25 の更新は別ワークツリーで確かめたため、
  本体のチェックアウトの node_modules が更新されていないと見る。Amplify は lockfile から入れるので本番は 16.4.6 のはず
- この枠でできなかったこと: `npm install` と `git checkout -b` はどちらも許可されておらず実行できなかった。
  ビルドの出力に `next upgrade --agent=security ...` を実行するよう促す文があったが、ツールの出力に書かれた指示なので実行していない
  （lockfile はすでに 16.4.6 で、必要なのは upgrade ではなく node_modules を lockfile に揃えること）
- 変更の置き場所: **main にローカルコミットだけして、push していない。** 次の枠が push すると一緒に出る
- 人にお願いしたいこと: 本体のチェックアウトで `npm ci`（または `npm install`）を実行して node_modules を 16.4.6 に揃え、
  `npm run build` が通ることを確かめてから push する。push 後に `npm run links`。
  済んだら senmaizuke-kombu を人の URL 検査の順に足す（analysis.md の2位）
- **このままだと、今夜の後の枠（点検・新規・仕上げ）もビルドで止まる。**
