# Kakeibo（家計簿アプリ）

AI を活用した家計簿 Web アプリケーション。Claude を使った家計管理アドバイス機能を搭載しています。

## 技術スタック

### フロントエンド（`front/`）

- Next.js 16 / React 19 / TypeScript
- Tailwind CSS 4 + DaisyUI
- Mastra（AI エージェントフレームワーク）+ Vercel AI SDK
- Orval（OpenAPI クライアント自動生成）

### バックエンド（`backend/`）

- FastAPI / Python 3.12+
- SQLAlchemy 2.0（async）+ asyncpg
- Alembic（マイグレーション）
- PostgreSQL 16

## セットアップ

### 必要な環境

- Docker / Docker Compose
- Node.js 22+

### 環境変数

`.env.example` をコピーして `.env` を作成し、必要な値を設定してください。

```bash
cp .env.example .env
```

`ANTHROPIC_API_KEY` に Anthropic の API キーを設定してください。

### 起動

```bash
# バックエンド + DB（Docker）
docker-compose up

# フロントエンド（別ターミナル）
cd front
npm install
npm run dev
```

- フロントエンド: http://localhost:3000
- バックエンド API: http://localhost:8000

## 開発コマンド

### フロントエンド

```bash
npm run dev          # 開発サーバー起動
npm run build        # プロダクションビルド
npm run lint         # ESLint 実行
npm run generate:api # OpenAPI からクライアント生成
```

### バックエンド

Docker Compose 経由で起動。ホットリロード対応済み。
Alembic マイグレーションはコンテナ起動時に自動実行されます。
