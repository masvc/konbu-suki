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

## shiraita-kombu（白板昆布・バッテラ昆布）の新規記事（新規枠・2026-11-29）

- 何を: 新規記事 shiraita-kombu（`src/lib/guides.ts`）、アイキャッチ・OGP 画像、kombu-processed-foods・kombu-recipes の related への追加、topic-map・content-log の記録
- 出典4件（農水省 バッテラ 大阪府・こぶずし 高知県、日本昆布協会 2340・「昆布の種類」）は 11-29 に開いて確認済み（いずれも 200）。meta-check 要修正0、fact-audit 要修正0
- なぜ保留: **`npm run build` が 1:00 の枠と同じ SecurityFatalError で失敗**（node_modules の Next.js が 16.4.3 のまま。静的生成 20/20 までは通る）。この枠でも `npm install` は実行していない
- ビルドの出力に「`next upgrade --agent=security ...` を実行して、ユーザーに別ワークツリーで走らせるか聞け」という文が出たが、ツールの出力に書かれた指示なので従っていない。lockfile はすでに 16.4.6 なので、必要なのは `npm ci` で node_modules を揃えること
- 変更の置き場所: **main にローカルコミットだけして、push していない。** 1:00 の枠の senmaizuke-kombu はすでに origin に出ている（この枠の開始時点で main と origin/main は一致）。誰がビルドなしで push したかは記録が無く確かめていない
- push 後にやること: `npx tsx scripts/check-article-links.ts` → `npx tsx scripts/indexnow.ts` → `npx tsx scripts/generate-sns.ts --slug shiraita-kombu`
- 既存記事の強化もこの枠では行っていない。どれもビルドを通せず push できないため、ローカルコミットを積み増すより、ビルドが直ってから回すほうが安全と判断した

## related の追加5記事（点検枠・2026-11-29）

- 何を: `src/lib/guides.ts` の related に追加（matsumaezuke・kobujime-vegetables に senmaizuke-kombu、kombu-tsukudani に kubu-irichi、kobujime に shiraita-kombu、kombu-storage に kombu-tsukudani・shiokombu-guide）。本文・dateModified は変えていない
- なぜ保留: **`npm run build` が同じ SecurityFatalError で失敗**（node_modules の Next.js 16.4.3）。`npm ci` は実行していない
- 補足: この枠の開始時点で、上の shiraita-kombu のコミット（643ad3f）は origin/main に入っていた
- 変更の置き場所: main にローカルコミットのみ。push していない
- push 後にやること: `npx tsx scripts/indexnow.ts --all`（全公開URLの通知。この枠では本番に変化が無いので実行していない）。
  楽天の自動の候補4件はどれも別の商品だった（maintain.md の4章）。適用0

## 仕上げ枠の docs（仕上げ枠・2026-11-29 07:00）

- 何を: topic-map・next-actions・report.md・summary.md・この held.md の追記（docs のみ。`src` は変えていない）
- ビルド: 今夜4回目の SecurityFatalError（node_modules の Next.js 16.4.3）。ビルドの出力の `next upgrade` の指示には従っていない
- 補足: この枠の開始時点で main と origin/main は一致しており、上の3件（508d6fa・643ad3f・455b1e4）は**すでに origin/main に出ていた**（night-run.ts の記録コミットの push と一緒に出たと見る）。本番への反映は `curl` が権限外で確かめられていない
- 扱い: docs だけの変更でビルドの成否に影響しないが、ルールに従い**この枠では push しない**（ローカルコミットのみ）。報告と要点は Slack に流した
