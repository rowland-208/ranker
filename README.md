# Baby Name Ranker

Rank baby names by pairwise comparison. Swipe left for the top name, right for the bottom — or just click. Ratings use ELO and persist in your browser's localStorage.

Source data: [dxdc/babynames](https://github.com/dxdc/babynames). Algorithm adapted from [duelo](https://github.com/rowland-208/duelo).

## Develop

```sh
pnpm install
pnpm dev
```

## Regenerate the bundled name data

```sh
pnpm build:names
```

This re-downloads the source CSV and writes `src/data/names.ts`.

## Build

```sh
pnpm build
pnpm preview
```

## Test

```sh
pnpm exec vitest run
```
