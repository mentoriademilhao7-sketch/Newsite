# Dra. Sara — Nutrição, Comportamento Alimentar & Bem-estar

Aplicação web construída com React, Vite, Tailwind CSS e API serverless (`/api/chat`) para a Assistente Virtual.

## Como executar localmente

```bash
npm install
npm run dev
```

Configure a variável de ambiente `GEMINI_API_KEY` num ficheiro `.env` local (use `.env.example` como referência) para ativar a Assistente Virtual.

## Como publicar na Vercel

1. Envie este projeto para um repositório no **GitHub**, **GitLab** ou **Bitbucket** (ou use a CLI `vercel`).
2. Na **Vercel**, clique em **Add New → Project** e importe o repositório.
   - O ficheiro `vercel.json` já define automaticamente `framework: vite`, `buildCommand: npm run build`, `outputDirectory: dist` e o routing correto para `/api/chat`.
3. Em **Settings → Environment Variables**, adicione:
   - `GEMINI_API_KEY`: a sua chave da Gemini API (necessária para a Assistente Virtual funcionar).
4. Clique em **Deploy**.

A função serverless em `api/chat.ts` será publicada automaticamente em `/api/chat`.
