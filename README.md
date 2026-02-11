# はんたいことばクイズ (Opposites Quiz)

2年生向けの「はんたいことば（対義語）」を楽しく学べるクイズアプリです。

## 開発環境のセットアップ

1. 依存関係のインストール:
   ```bash
   npm install
   ```

2. ローカル開発サーバーの起動:
   ```bash
   npm run dev
   ```

## GitHub Pages へのデプロイ方法

このアプリは GitHub Pages を使って簡単に公開できます。

1. **GitHub リポジトリの作成**
   - GitHub で新しいリポジトリ（例: `hantai-quiz`）を作成します。

2. **Git の初期化とプッシュ**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   # 下記の URL はあなたのリポジトリの URL に置き換えてください
   git remote add origin https://github.com/あなたのユーザー名/hantai-quiz.git
   git push -u origin main
   ```

3. **デプロイ**
   ```bash
   npm run deploy
   ```
   - これにより、`gh-pages` ブランチが作成され、GitHub Pages に公開されます。

4. **GitHub 設定の確認**
   - GitHub リポジトリの [Settings] -> [Pages] を開き、Source が `gh-pages` ブランチになっていることを確認します。

## 技術スタック
- React
- Vite
- Tailwind CSS
- Lucide React (アイコン)
