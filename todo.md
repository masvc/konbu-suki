# konbu-suki TODO

> 複数のPCで触っている。**作業前に `git pull`**。古いまま進めると、
> すでに直した箇所を未対応と判断して二重に直したり、古い前提のメモを
> 作ってしまう（一度発生済み）。
> `.env` は `npm run env:pull` で揃える（手順は README）。

## 直近TODO（2026-11-08 更新）

### 古い konbu-suki-db を消す（2026-12-16 以降）
- [ ] 2026-12-13 に DB を `peaky-db` の `konbusuki` に移した（下の「技術スタック / インフラ」）。古い `konbu-suki-db` は残してある
- [ ] 2026-12-16 以降に：`konbu-suki-db` に接続がないこと（CloudWatch の DatabaseConnections が 0 のまま）と、
      本番（トップ・記事・こんぶBOX の登録）が正常なことを確かめる
- [ ] 確かめられたら、最終スナップショットを取ってから削除する：
      `aws rds delete-db-instance --db-instance-identifier konbu-suki-db --final-db-snapshot-identifier konbu-suki-db-final-<日付>`。
      確かめられなければ消さない。消すと月約 23 ドル減る

### こんぶBOX公開（あと3ステップ）
- [ ] **Stripe本人確認**: ダッシュボード → アカウントのステータス → 免許証アップロード
- [ ] **Stripeで一回払い4,980円の価格を新規作成**（既存の月額990円 `price_1UZWitBTBrTCkCeqbX8rqU1C` はアーカイブ）
- [ ] **Payment Link発行**: 本人確認完了後、CLIで作成
      - 商品ID: `prod_Vai8yeS7B9rrwP` / 新しい一回払い価格IDを使用
      - 配送先住所（日本のみ）・電話番号収集・特商法同意チェック・10件上限
- [ ] **環境変数設定 → デプロイ**: `NEXT_PUBLIC_KOMBU_BOX_PAYMENT_LINK` にPayment LinkのURLを設定 → Amplify再デプロイ
- [ ] **特商法ページの電話番号**: TODO のまま。番号を記入するか「請求があれば遅滞なく開示」に
- [ ] **保健所へ届出要否を確認**: 包装済み食品の詰め合わせ販売に届出が必要か電話確認

### 海外向け（2026-11-15 調べた。いまは動かさない）
- [x] 海外からの需要を測る仕組みを置いた（`npx tsx scripts/overseas-demand.ts`）
- [x] 調べた関門と始める基準を `docs/overseas.md` に書いた
- [x] **決めてほしいこと3つ** — 2026-11-15 に決まった（docs/overseas.md の5章）。
      海外発送は**まず代理購入サービス経由で需要を見る（直送は後回し）**、
      英語記事は**「海外からの集客の入口」**、こんぶBOXの配送先は**日本のみのまま**
- [x] 英語の案内を1か所だけ置く — 2026-11-15 `/en` を作った。代理購入サービス
      経由の案内と、昆布・産地・だし・ヨウ素の注意を英語で短く。特定のサービス名は
      出していない。`/about` から1行でリンク、sitemap にも入れた。
      **記事を英語にするのは4章の基準を超えてから**（いま 4 と 0）
- [ ] 基準（日本以外のエンゲージ50以上 or 非日本語クエリ表示200以上）を
      超えたら、いちばん読まれている記事1本だけ英語にする。**先に増やさない**

### コンテンツ（おしゃぶり昆布中心への転換）
- [x] おやつ昆布記事5本作成（kombu-oyatsu-guide / oshaburi-kombu / miyako-kombu / otsumami-kombu / kombu-diet-oyatsu）
- [x] ナビ・カテゴリで「おやつ昆布」を先頭に変更
- [x] キーワードマップ作成（docs/snack-keywords.md）
- [x] こんぶBOX販売ページ改修（/kombu-box → 月額990円サブスク）
- [x] 特商法ページ作成（/legal/tokushoho）
- [x] IndexNow 369件送信
- [ ] **おしゃぶり昆布を何種類か買って写真を撮る** → 5記事の画像差し替え
- [ ] **GSCから主要10ページのインデックス登録リクエスト**（手動）
- [x] 既存記事（昆布締め・だし系）からおやつ系記事への内部リンク追加（2026-11-09 夜間の点検枠、92595fb。加工品・塩昆布・レシピ集・栄養から）
- [ ] 比較表の価格をDB商品カード埋め込みに置き換え
- [ ] docs/snack-keywords.md の未作成記事を順次作成（酢昆布・梅昆布・コンビニで買える昆布など）

### Stripe アカウント情報
- アカウント: コンブスキー（`acct_1UZW85BTBrTCkCeq`）
- 商品ID: `prod_Vai8yeS7B9rrwP` / 価格ID: `price_1UZWitBTBrTCkCeqbX8rqU1C`
- 明細書表記: KONBU-SUKI
- シークレットキーは `.env` / SSM で管理（todo.mdには書かない）

## ブロック中（外部待ち）
- [x] **楽天の商品検索APIを通した**（2026-11-05 完了）
  - 値は `.env` と SSM にあり（`RAKUTEN_APP_ID` と `RAKUTEN_ACCESS_KEY`）
  - 詰まった原因は「発行直後の反映待ち」ではなく、次の2つだった
    1. **2026年5月にAPIが刷新されていた**。旧 `app.rakuten.co.jp/services/api/...`
       は廃止済みで、`openapi.rakuten.co.jp/ichibams/api/IchibaItem/Search/20260701`
       かつ `applicationId` と `accessKey` の両方が必須。旧仕様のままだと
       `wrong_parameter` が返る
    2. アプリの Application type が「Web Application」でドメイン指定だったため、
       ローカルからの呼び出しが `CLIENT_IP_NOT_ALLOWED` で弾かれていた。
       「API/Backend Service」+ Allowed IP `0.0.0.0` で通った
  - 下見で一致スコア1.00の商品を検出できることまで確認済み
- [x] **GA4 / Search Console の権限付与**（2026-11-05 完了）
  - GA4 プロパティ `562364481`: サービスアカウントを管理者で追加
  - Search Console `sc-domain:konbu-suki.com`: サービスアカウントをフルで追加
  - `npm run weekly` 動作確認済み
- [x] **もしものIDを設定**（2026-11-05 完了）
  - ローカル `.env` + SSM + Amplify すべてに設定済み
  - A_ID=5882685 / P_ID=54 / PC_ID=54 / PL_ID=616

## 点検で出た指摘（未対応）

`npm run check` で実測した結果。数値は 2026-11-05 時点。

### 商品データ
- [ ] **説明文が 274/315 件（87%）で空** — コンテンツ増強で一番効きそうな的
- [ ] 重複商品 1 件（「ヤマサ 昆布つゆ 1800ml」/ Yamasa が2件）
- [ ] 画像なし 1 件 / 購入リンクなし 1 件 / 参考価格なし 6 件
- [ ] レビュー 0 件・Article 0 件（仕組みはあるが中身が無い）

### SEO
- [x] **meta 要修正 35 件** — 2026-11-05 修正済み（35件→0件）
      カテゴリ・産地・ガイドの title/description を改善
- [x] 本文が薄いガイド3本 — 2026-11-05 強化済み
      - kombu-storage 208字→約1,900字（状態別の早見表）
      - kombu-recipes 162字→約1,600字（調理時間別の早見表）
      - kombu-history 261字→約2,700字（地域別の使い方の表）
      - 強化のついでに、裏の取れない記述を落とした。特に kombu-history の
        「大阪は日本最大の昆布消費地」は誤りだった（家計調査2024年では富山市が
        全国平均の2倍以上）。詳細は docs/content-log.md
- [x] E-E-A-T ページ — 2026-11-05 作成
      - `/about/editorial-policy` 編集方針。出典の扱い・書かない表現・数値の示し方・
        AIを使っていること・訂正の記録・アフィリエイト開示
      - `/about/data` データと出典。参照資料の一覧（`src/lib/sources.ts`）・商品データの
        出所と価格変動・画像が生成AIであること・点検について
      - フッターと sitemap に導線を追加済み
      - **訂正の記録は編集方針ページに載せる。** 今後、記事の誤りを直したら
        `CORRECTIONS` に追記する

### リンク切れ
- [x] 外部リンク: 北海道庁URL移転に対応（2026-11-05）
  - `/sr/ske/` → `/sr/gid/sr_ske_index.html` に差し替え済み
  - ~~`matumaeya.jp` はボット対策による誤検知~~ → **誤り。2026-11-07 に確認したところ本当に404。**
    ブラウザのUAでも404で、返ってくるのは「ConnectYourDomain Error | Wix.com」。
    先方のドメイン設定が切れている。DB の生産者 id=7（松前屋）の url。対応は要判断（DB書き込み）
- 参考: Amazon の検索URL19件は403/503で返るが、ボット対策であって
  リンク切れではない。点検側で「確かめられなかった」に分類済み

## 楽天の商品照合（API は通った。あとは実行するだけ）
- [ ] **315件の下見を通しで実行** → `scripts/tmp/` の JSON で内容確認 →
      承認後に `--write`（`npx tsx scripts/match-rakuten.ts`）
      - 1件あたり1.1秒の間隔を空けるので、全件で6分ほどかかる
      - 書き込みは `--write` を付けたときだけ（CLAUDE.md のDB書き込みルール）
- [ ] **楽天にしか無い昆布商品の新規取り込み**（スクリプトは実装済み・未実行）
      `npm run rakuten:fetch`（下見）→ JSON 確認 → `-- --write`
      - 検索語はサイトの分類（CATEGORIES 9件 + ORIGINS 7件）から生成
      - 既存315件と楽天ID・商品名で突き合わせて重複を除く
      - 埋められない項目は埋めない。description は入れない（楽天の
        itemCaption は販促文）。brand は商品名から既存ブランドに
        一致したときだけ入れ、不明は「ノーブランド品」（既存に15件ある慣例）
      - 照合と同じAPIを使うので、同時に走らせない（レート制限）

## 運用でまだやっていないこと
- [x] 定期点検を launchd に登録（`com.konbusuki.checks`、毎日 7:00）
      - launchd 経由で完走を確認（LastExitStatus=0、約75秒）
      - ログは `~/Library/Logs/konbu-suki/`
      - 別のPCでは `npm run launchd` → `--install` で同じものを作れる
- [x] **`.env` を SSM Parameter Store に登録する**（2026-11-05 push済み）
      - `npm run env:push --yes` で `.env` と `google-credentials.json` を登録
      - 以後は各PCで `npm run env:pull`。`npm run env:status` で差分確認
      - 注意: RAKUTEN_APP_ID / SLACK_OPS_WEBHOOK_URL / NEXT_PUBLIC_MOSHIMO_* は
        まだ未設定のまま登録されている。設定後に再度 push が必要
- [x] **夜間の記事作成を自動化**（2026-11-05）
      - `scripts/auto-content.ts` が `claude -p` を1回呼んで記事1本を書かせる。
        launchd の `com.konbusuki.content` が 1:00 / 3:00 / 5:00 に起動する
      - 対話モードは返事を返したところで一区切りになる作りで、夜通し走らない
        （実際に途中で止まった）。1起動1本に区切った
      - 権限は `auto-settings.json`（gitignore 対象、雛形は
        `auto-settings.example.json`）。`-p` では都度聞けないので、許可して
        いない操作は黙って拒否される。DB書き込み・`.env` 読み取り・force push は deny
      - **登録はまだしていない。** `npx tsx scripts/install-launchd.ts --install`
        を実行すると夜間ジョブが入る
- [x] Slack 通知の実運用（2026-12-13 稼働を確認）
      - SSM に入っている `.env` が古いままなら `npm run env:push --yes` で上げ直す
- [x] **本番 Amplify の反映停止（job 449 が最後の成功。12-08 23:24 の job 450 から全部 FAILED）**
      - 原因: Amplify が SSH（デプロイキー）で clone する設定のまま、GitHub 側の
        デプロイキーが無くなっていた。ログは `Permission denied (publickey)`
      - 直した（2026-12-13）: コンソールの「GitHub アプリに移行」で GitHub App 接続
        （TOKEN 方式）に切り替えた。個人トークンは渡していない。job 505 で成功
      - 確認: kombu-processed-foods・matsumaezuke・kombu-comparison・
        toshikoshi-soba-dashi・senmaizuke-kombu・sujime-kombu が本番で 200。
        kombu-katsuo-dashi に 12-13 の直し（昆布つゆ）が出ている
- [ ] 上の記事の URL 検査（Search Console、人の手で）
- [x] 12-12 23:00 の分析枠の exit 1（2026-12-13 調査）
      - 原因は Claude の週の利用上限（12-16 23:00 に戻る）。コードの不具合ではない
      - `night-run.ts` が上限の一文を拾って、報告に「利用上限で止まった」と出すようにした
      - 夜間ジョブは 12-13 に全部止めた。復帰はしていない

## コード整理（急がない）
- [ ] `as any` が3箇所残っている（add-product / fetch-missing-images /
      generate-images）。Amazon SDK の戻り値の型が不明なため暫定
- [ ] 各スクリプトが個別に PrismaClient を生成している。共通化の候補
- [x] `src/app/product/[id]/page.tsx` に未使用の `SITE_URL` import（2026-11-05 削除済み）

## 自分でやる
- [ ] ガイド8本（特に栄養記事）を一読
- [ ] 運営者リピート品のコメントを書く（小倉屋山本 梅入り塩ふき昆布 #149 など）
- [ ] ラッコキーワード前半（1〜500件）を docs/keywords に追加
- [ ] content-plan.md レビュー → OK出し（記事執筆のブロッカー）

## 開発（Claude Code）- おやつ昆布中心で進める
- [ ] docs/snack-keywords.md の未作成記事（酢昆布・梅昆布・コンビニで買える昆布おやつ・子どものおやつに昆布）
- [ ] /about/author 運営者ページ + リピート品表示（コメントはユーザーが書く）
- [x] 既存記事からおやつ系記事への内部リンク追加（2026-11-09、92595fb）
- [ ] 比較表の価格をDB商品カード埋め込みに置き換え

## 将来（シンプル優先で後回し）
- [ ] /tag/[slug] 食感・味タグ一覧ページ
- [ ] /api/track 計測 + /ranking（GA4 で代用中）
- [ ] 価格の日次更新 → JSON-LD offers 復活（launchd か Amplify 側の定期実行で）
- [ ] /shindan 昆布診断
- [ ] 口コミ投稿機能（PV増加後に検討。当面は運営者レビュー + X埋め込みで代用）
- [ ] 注文CSV取り込み（アソシエイトレポート）
- [ ] 色を @theme へ移行
- [ ] 旧品 #315 の販売状況確認（販売終了なら #149 へ301リダイレクト）

## 環境変数

キー名の一覧は [.env.example](.env.example)。`.env` は git 管理外なので、
別のPCでは手でコピーする（`google-credentials.json` も同様）。

### Amplify（本番）に設定済み
`DATABASE_URL` / `NEXT_PUBLIC_AMAZON_TAG` / `AMAZON_PARTNER_TAG` /
`AMAZON_CREATORS_CLIENT_ID` / `AMAZON_CREATORS_CLIENT_SECRET` /
`AMAZON_CREATORS_VERSION` / `GEMINI_API_KEY` / `NEXT_PUBLIC_GA_ID` /
`SLACK_WEBHOOK_URL`

### Amplify に未設定（要対応）
- `NEXT_PUBLIC_MOSHIMO_A_ID` / `_P_ID` / `_PC_ID` / `_PL_ID` — 楽天の成果計測
- `NEXT_PUBLIC_SITE_URL` — 未設定でも `lib/constants.ts` の既定値
  （`https://konbu-suki.com`）が使われるので表示は正しい。明示すると安全

### ローカルのみで使うもの（Amplify には不要）
- `RAKUTEN_APP_ID` — 商品照合スクリプト用
- `SLACK_OPS_WEBHOOK_URL` — 定期点検の通知先。お問い合わせ用の
  `SLACK_WEBHOOK_URL` とは分ける（同じにすると本番で問い合わせが
  点検チャンネルに流れる）
- `GOOGLE_APPLICATION_CREDENTIALS` — 相対パス指定なのでPC間で問題なし

### 使っていないもの
- `NEXT_PUBLIC_RAKUTEN_AFFILIATE_ID` — 楽天**直営**アフィリエイト用。
  もしも経由なのでここには入れない。入れると直営形式の壊れたリンクになる
- `NEXT_PUBLIC_GOOGLE_VERIFICATION` — Route 53 の TXT レコードで認証済みのため不要

## 技術スタック / インフラ
- Next.js 16 + Tailwind CSS v4 + Prisma 7 + PostgreSQL
- デプロイ: AWS Amplify（GitHub masvc/konbu-suki 連携、push時自動デプロイ）
  - App ID `d36m7ufdpelzgy` / ブランチ `main` / `amplify.yml`
- DB: AWS RDS `peaky-db` の中のデータベース `konbusuki`（PostgreSQL 16, db.t4g.micro。2026-12-13 に引っ越した）
  - 専用ユーザー `konbusuki`。権限は自分のデータベースだけ（peaky には入れない）。同時接続の上限 40（`ALTER ROLE ... CONNECTION LIMIT`）
  - 接続文字列は SSM `/konbu-suki/database-url` と `/konbu-suki/env` の DATABASE_URL、Amplify の環境変数 DATABASE_URL
  - **手元の `.env` は古い接続先（konbu-suki-db）のまま。** 次に使うときに `npm run env:pull` で取り直す
  - 引っ越し前のスナップショット：`konbu-suki-db-before-konbu-merge-20261213`・`peaky-db-before-konbu-merge-20261213`
  - 戻し方：Amplify の DATABASE_URL を古い値に戻して再デプロイ（古い値は SSM `/konbu-suki/env` の版 5 にある：
    `aws ssm get-parameter --name /konbu-suki/env:5 --with-decryption`）。SSM の `/konbu-suki/env` も版 5 の中身で上げ直す。
    古い `konbu-suki-db` は消すまで残っている（消したあとは上のスナップショットから戻す）
  - 引っ越しの手順メモ：pg_dump 19（Homebrew の libpq）で取ったダンプは 16 に入れるとき `SET transaction_timeout` で落ちる。
    `pg_restore -f -` で SQL にして、その行を除いてから psql に流した
- DNS: Route 53 ホストゾーン `konbu-suki.com`（apex と www を CloudFront へ）
- AWS CLI: アカウント `903036621317` / IAM `masato-cli` / `ap-northeast-1`
- 画像: Amazon Creators API + Gemini生成 + sharp最適化
- ビルドは webpack 固定（Turbopack は lightningcss の動的 require で失敗する）
- ルール: CLAUDE.md 参照 / 立ち上げ手順: README.md 参照

### 既知の小さな引っかかり
- Amplify のドメイン関連付けで apex（`konbu-suki.com`）の `verified` が false。
  Route 53 の A(Alias) は CloudFront を正しく指しており配信はできている。
  コンソール上の検証ステータスだけ未完了で、実害は確認されていない

## 完了済み
- [x] 独自ドメイン取得・公開（konbu-suki.com、sitemap 344URL）
- [x] GA4 プロパティ作成・導入（G-W0GQH84L2G、本番で計測中）
- [x] Search Console 認証（Route 53 の TXT）
- [x] AWS 移行（Vercel/Neon → Amplify/RDS）
- [x] 本番の購入リンクに tag=konbu-suki-22 が付いていることを実機確認
- [x] 楽天アフィリエイト開通（もしも経由）とリンク生成の実装
- [x] scripts/ の総点検（型エラー117件→0、別プロジェクト由来の残骸を整理）
- [x] 定期点検の仕組み（site-check / check-links / meta-check + Slack通知 + launchd）
- [x] Next.js + Prisma + Tailwind プロジェクト作成
- [x] Amazon Creators APIで商品315件取得（画像カバー99.7%）
- [x] 初期デプロイ（当時は Vercel。のち AWS Amplify に移行）
- [x] サイト名「コンブスキー」+ ゆらゆらロゴ
- [x] カテゴリ/産地/検索/商品ページ
- [x] ガイド記事8本 + Geminiアイキャッチ画像
- [x] 共通コンポーネント（Breadcrumb, FaqAccordion, JsonLd, CategoryIcon 等）
- [x] SEO基盤（robots.txt, sitemap, OGP, 構造化データ, llms.txt）
- [x] 食感・味わいタグ自動生成
- [x] GA4クリック計測イベント
- [x] ハンバーガーメニュー（ESC/外側クリックで閉じる）
- [x] Amazon トラッキングID konbu-suki-22 に統一（DB 314件更新済み）
- [x] フォーチュンボックス / スナックミー D2Cリサーチ（docs/）
- [x] CLAUDE.md ルール整備（シンプル優先/健康系/絵文字禁止/出典必須）
- [x] 画像最適化（sharp、全画像200KB以下）
- [x] コンテンツ計画（docs/content-plan.md）
- [x] 産地コラム（なぜ名産か、出典URL確認済み）
- [x] aboutページ コンセプト反映（出会う・知る・応援する）
- [x] 商品ごとの動的OGP（テキストのみ、Noto Sans JPサブセット）
- [x] DB migrate（priceFetchedAt/listPrice/isOwnerPick/ownerComment）
- [x] こんぶBOX事前登録フォーム（Subscriber + Slack通知 + ハニーポット）
- [x] 生産者掲載募集フォーム（Slack通知のみ + ハニーポット）
- [x] ファビコン（昆布アイコン、32/180/256px）
- [x] ヒーロー画像トリミング + scale-110 + SVG波模様
- [x] リニューアル版導線（#315 → #149 直書き）
- [x] 価格に取得日時表示（priceFetchedAt, Asia/Tokyo）
