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

#### DB マイグレーション（Alembic）

**backend + db を起動した状態**で、コンテナ内の Alembic を使う。`.env` の `DATABASE_URL` はホスト名に Compose の DB サービス名 `db` を使う（コンテナから `db:5432` で接続する）。

モデルは共通の `app.models.base.Base` を継承すること。新しいテーブル用モデルを追加したら、`backend/alembic/env.py` でそのモデルを import し、`Base.metadata` に載るようにする（既存の `Transaction` と同様）。

**1. リビジョンを生成する（スキーマ差分の自動検出）**

```bash
docker-compose exec backend alembic revision --autogenerate -m "変更内容の説明"
```

`-m` とメッセージは**1 行・クォート付き**で渡す（シェルで改行するとオプションが分断される）。

生成物はボリュームマウントによりホストの `backend/alembic/versions/` に現れる。内容を確認し、意図しない `drop` / `alter` がないかチェックしてから適用する。

**2. マイグレーションを適用する**

```bash
docker-compose exec backend alembic upgrade head
```

コンテナ起動時にも `alembic upgrade head` が走るが、新しいマイグレーションファイルを追加したあとすぐ反映したいときは上記を実行するか、backend コンテナを再起動する。

**よく使うコマンド**

| 目的             | 例 |
|------------------|----|
| 現在のリビジョン | `docker-compose exec backend alembic current` |
| 履歴             | `docker-compose exec backend alembic history` |
| 1 つ戻す         | `docker-compose exec backend alembic downgrade -1` |

DB の `alembic_version` とリポジトリ内の `versions/` がずれると「リビジョンが見つからない」エラーになる。開発用 DB でよければ `alembic_version` を整理するか、`docker-compose down -v` などで DB を作り直すこともできる。
