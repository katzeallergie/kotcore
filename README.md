# kotcore.

kotcore.dev のトップサイト。Next.js (App Router) / TypeScript / Tailwind v4 / GSAP。静的 export (`out/`) を Cloudflare Pages で配信する。Node 24 以上が必要 (`.node-version`)。

## 起動

```sh
npm install
npm run dev          # http://localhost:3000
npm run build        # out/ に静的 export
npx serve out        # 本番相当の確認
npm run lint && npm run typecheck
```

## プロダクトの追加・変更

`src/data/projects.ts` の配列だけを編集する（タイトル・URL・テーマ・説明）。画面のプレビューは `src/components/Previews.tsx`。架空データのみを使い、私的な旅程や支出は載せない。新しいプロダクトを足すときは、猫が止まる位置 (`data-perch`) と `Choreography.tsx` の停止位置リストも更新する。

## 構成

- `src/components/Choreography.tsx` ロゴの縮小、猫の動き、プレビューの開き方を担当。
- `public/kot/` 猫のスプライト (1コマ 256x256、横一列)。`docs/` は配信しない。
- 動きは `prefers-reduced-motion` で静止、JS なしでもリンクは使える。

## デプロイ (Cloudflare Pages)

- Build command: `npm run build` / Output directory: `out` / Node: 24
- 手動: `npx wrangler pages deploy out --project-name kotcore`
- Custom domain に `kotcore.dev` を設定。canonical は `https://kotcore.dev/`（`layout.tsx` の metadata）。
- `www.kotcore.dev` は Cloudflare の Redirect Rules (Single Redirect) で `https://kotcore.dev/` へ 301 にする。
