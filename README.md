# Cloudscape デモコンソール

AWS 公式のオープンソースデザインシステム [Cloudscape Design System](https://cloudscape.design/)（Apache-2.0）のコンポーネントだけで組んだ、管理画面のサンプルアプリです。

## 画面

- **ダッシュボード** — 統計カード（Cards）と週間トラフィックの棒グラフ（BarChart）
- **サービス一覧** — 検索フィルタ・複数選択・ページネーション付きテーブル（Table / TextFilter / Pagination）
- **サービスを作成** — バリデーション付きフォーム（Form / Input / Select）。作成すると成功通知（Flashbar）が出ます

レイアウトは AppLayout + SideNavigation で、AWS コンソール風の見た目になっています。データはダミー（`src/data.ts`）です。

## 動かし方

```bash
npm install
npm run dev
```

ビルド確認:

```bash
npm run build
```

## 技術構成

- Vite + React + TypeScript
- @cloudscape-design/components / @cloudscape-design/global-styles
