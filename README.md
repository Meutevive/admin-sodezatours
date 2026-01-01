# Admin SodezaTours - Nuxt 4

Interface d'administration pour SodezaTours construite avec **Nuxt 4** et **@nuxt/ui**.

## Architecture

Cette application admin consomme les API routes du backend Next.js principal.

```
┌─────────────────┐      ┌──────────────────┐      ┌─────────────────┐
│  Admin Nuxt 4   │─────▶│   API Next.js    │─────▶│   PostgreSQL    │
│ (Ce projet)     │      │ (sodezatours)    │      │   (Supabase)    │
└─────────────────┘      └──────────────────┘      └─────────────────┘
   localhost:3001         localhost:3000
```

## Technologies

- **Nuxt 4.2.2** - Framework Vue.js full-stack
- **@nuxt/ui** - Bibliothèque de composants UI avec Tailwind CSS
- **@nuxtjs/supabase** - Authentification via Supabase
- **TypeScript** - Typage statique
- **pnpm** - Gestionnaire de packages

## Configuration

Variables d'environnement dans `.env`:
- `NUXT_PUBLIC_API_BASE` - URL du backend Next.js
- `NUXT_PUBLIC_SUPABASE_URL` - URL Supabase
- `NUXT_PUBLIC_SUPABASE_KEY` - Clé Supabase

## Setup

Make sure to install dependencies:

```bash
# npm
npm install

# pnpm
pnpm install

# yarn
yarn install

# bun
bun install
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev

# pnpm
pnpm dev

# yarn
yarn dev

# bun
bun run dev
```

## Production

Build the application for production:

```bash
# npm
npm run build

# pnpm
pnpm build

# yarn
yarn build

# bun
bun run build
```

Locally preview production build:

```bash
# npm
npm run preview

# pnpm
pnpm preview

# yarn
yarn preview

# bun
bun run preview
```

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.
