# VIAN Coin

VIAN Coin is a Vite + React + TypeScript frontend for the VIAN crypto project. The site is styled as a crypto-native landing experience with dedicated pages for tokenomics, roadmap, ecosystem, security, and contact.

## Stack

- Vite
- React 18
- TypeScript
- Tailwind CSS
- Radix UI

## Local development

1. Install dependencies:

```bash
npm install
```

2. Start the dev server:

```bash
npm run dev
```

3. Build for production:

```bash
npm run build
```

## Deployment

This project is ready to deploy on Vercel.

- `vercel.json` includes a rewrite so client-side routes resolve to `index.html`
- Production output is generated with `npm run build`

## Project structure

- `src/pages` contains the main route pages
- `src/components` contains shared UI and layout components
- `public` contains static assets

