# Company Brain — Website

Marketing site + documentation for [Company Brain](https://github.com/Omzee15/Company-Brain).
Static, two pages: a landing page (`/`) and a documentation page (`/docs/`).

## Stack

Vite + TypeScript + Tailwind CSS. No framework — plain HTML per page, one
shared `src/main.ts` handling copy-to-clipboard, the mobile nav toggle, and
the docs sidebar's scroll-spy.

## Develop

```bash
pnpm install
pnpm dev
```

## Build

```bash
pnpm build   # outputs static files to dist/
pnpm preview # serve the built output locally
```

## Structure

```
index.html       # landing page
docs/index.html  # documentation page
src/main.ts        # shared behavior (copy buttons, mobile nav, scroll-spy)
src/style.css        # Tailwind + shared component classes
public/favicon.svg     # site icon
```
