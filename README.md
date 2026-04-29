# 五橋アカウント用 投稿ストック管理Webアプリ

iPhoneだけで使う前提の、**HTML/CSS/JavaScriptのみ**で動く投稿ストック管理アプリです。  
データは `localStorage` に保存されるため、サーバー不要で動作します。

## 機能
- 朝ポスト / 夜ポスト / リプ / noteネタ の登録
- 本文、画像メモ、棚、投稿予定日、投稿済みチェックを保存
- note化候補チェック
- 一覧表示
- 登録フォーム
- 未投稿一覧
- note化候補一覧
- 編集 / 投稿済み切り替え / 削除

## ファイル構成
- `index.html` : 画面構成
- `style.css` : iPhone向けUIスタイル
- `app.js` : データ保存と画面ロジック（localStorage）

---

## iPhoneだけで GitHub Pages に公開して使う手順

### 1. GitHubで新規リポジトリを作る
1. iPhoneのSafariで GitHub にログイン
2. `New repository` を開く
3. 例: `itsutsu-post-manager` という名前で作成（Public推奨）
4. `Create repository`

### 2. ファイルをアップロードする
iPhoneだけでアップロードする方法は2パターンあります。

#### パターンA: GitHubのWeb画面から直接作成
1. リポジトリ画面で `Add file` → `Create new file`
2. `index.html` を作成し、このリポジトリ内の `index.html` の内容を貼り付けて `Commit changes`
3. 同様に `style.css` と `app.js` も作成してコミット

#### パターンB: iPhoneのファイル管理アプリ経由
1. iPhoneで `index.html` / `style.css` / `app.js` を作る（メモアプリやテキストエディタでも可）
2. GitHubリポジトリで `Add file` → `Upload files`
3. 3ファイルを選択して `Commit changes`

### 3. GitHub Pages を有効化
1. リポジトリの `Settings` を開く
2. 左メニューの `Pages` を開く
3. `Build and deployment` の `Source` を `Deploy from a branch` にする
4. `Branch` は `main`、フォルダは `/ (root)` を選んで `Save`
5. 1〜2分待つ
6. `Your site is live at ...` のURLを開く

### 4. iPhoneのホーム画面に追加（アプリ風に使う）
1. 公開URLをSafariで開く
2. 共有ボタン（四角から上矢印）をタップ
3. `ホーム画面に追加` を選択
4. 追加後はアプリアイコンのように起動可能

---

## 使い方
1. 「登録フォーム」で投稿案を入力して保存
2. 「一覧」で全投稿を確認
3. 「未投稿一覧」で未投稿だけ確認
4. 「note化候補」でnote化候補だけ確認
5. 各カードから編集・投稿済み切り替え・削除

## 注意点（localStorage保存）
- データは**そのiPhoneのそのブラウザ内**に保存されます
- Safariの閲覧データ削除や端末初期化で消える可能性があります
- 別端末には自動同期されません

必要なら次に、CSVエクスポート/インポート機能も追加できます。
