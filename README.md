# Aiodocs

**Documentation that updates itself.** Aiodocs is an autonomous AI documentation pipeline that connects to your codebase, listens to every merge, and publishes accurate, up-to-date docs automatically.

## Getting started

### Prerequisites

- Node.js 18+
- npm 9+

### Development

```bash
npm install
npm run dev
```

The dev server starts at `http://localhost:5173`.

### Build for production

```bash
npm run build
```

The output is in `dist/` — deploy it to any static host (Vercel, Netlify, Cloudflare Pages, etc.).

### Preview production build

```bash
npm run preview
```

## Stack

- [Vite](https://vitejs.dev/) + [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v3](https://tailwindcss.com/) with [@tailwindcss/typography](https://tailwindcss.com/docs/typography-plugin)
- [Lucide React](https://lucide.dev/) icons
