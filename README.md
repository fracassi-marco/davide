# Davide Bresciani — Sito Vetrina

Sito vetrina personale realizzato con Next.js 15, Tailwind CSS v4, deploy su Cloudflare Pages.

## Sviluppo locale

```bash
npm install
npm run dev
```

Apri [http://localhost:3000](http://localhost:3000).

## Deploy su Cloudflare Pages

### Prima volta

```bash
npx wrangler login   # autenticazione via browser
npm run deploy       # build + deploy
```

Al termine viene stampato l'URL pubblico (es. `davide-bresciani.pages.dev`).

### Deploy successivi

```bash
npm run deploy
```

## Configurazione

Prima di andare live, aggiorna in `components/Contatti.tsx`:

```ts
const PHONE_NUMBER = "+39 333 000 0000";   // tuo numero
const WHATSAPP_NUMBER = "39333000000";     // tuo numero senza + e spazi
```
