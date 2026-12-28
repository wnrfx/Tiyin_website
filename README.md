# Tiyin AI

Landing page for **Tiyin AI**, an independent finance assistant for Uzbekistan. It is not a bank and does not hold user funds.

Copy lives in `src/locales` (EN, RU, UZ). `early` / `soon` statuses are in `src/components/Features.tsx` and `src/lib/plans.ts`, and the contact email is in `src/lib/contact.ts`.

The legal pages, `/privacy` and `/terms`, are written in `src/legal/en`. Company details go in `src/legal/operator.ts`, which both pages read.

## Tech stack

- React 19 and TypeScript
- Tailwind CSS v4
- Vite 7
- Motion, Lenis and Phosphor Icons

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

The site is built into `dist`. Vercel settings are in [`vercel.json`](./vercel.json).
