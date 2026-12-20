# John Lenes Silva · Portfólio

Portfólio profissional de **John Lenes Silva** — Software Engineer, Full Stack & IA Aplicada.
Página bilíngue (PT/EN), responsiva, feita com React, TypeScript, Vite e Tailwind CSS.

## Rodar localmente

```bash
npm install
npm run dev
```

## Build

```bash
npm run build   # gera a pasta dist/
npm run preview # serve o build localmente
```

## Deploy na Vercel

1. Acesse [vercel.com/new](https://vercel.com/new) e importe este repositório.
2. A Vercel detecta o Vite automaticamente (configurado também em `vercel.json`):
   - Build command: `npm run build`
   - Output directory: `dist`
3. Clique em **Deploy**. Cada `git push` na `main` publica uma nova versão.

## Editar o conteúdo

Todo o texto (PT e EN) fica em [`src/content.ts`](src/content.ts).
Os currículos em PDF para download ficam em `public/`.
