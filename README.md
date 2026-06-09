# TektoneTranscripts AI Prompts

Biblioteca de prompts de IA otimizados para transcrições — **122 prompts profissionais em PT-BR**.

## Stack

- **Next.js 14** — Pages Router, geração estática (SSG / `output: "export"`)
- **Cloudflare Pages** — hospedagem gratuita, CDN global, HTTPS automático
- **GitHub Actions** — CI/CD: push para `main` → build → deploy automático

---

## Rodar localmente

```bash
npm install
npm run dev
# http://localhost:3000
```

---

## Deploy: GitHub + Cloudflare Pages

### Passo 1 — Criar repositório no GitHub

```bash
# Na pasta do projeto:
git init
git add .
git commit -m "feat: initial commit"

# Crie o repo em github.com, depois:
git remote add origin https://github.com/SEU-USUARIO/tektone-transcripts.git
git branch -M main
git push -u origin main
```

### Passo 2 — Criar projeto no Cloudflare Pages

1. Acesse [dash.cloudflare.com](https://dash.cloudflare.com) → **Workers & Pages** → **Create application** → **Pages**
2. Clique em **Connect to Git** e autorize o GitHub
3. Selecione o repositório `tektone-transcripts`
4. Configure o build:

| Campo | Valor |
|-------|-------|
| Framework preset | `Next.js (Static HTML Export)` |
| Build command | `npm run build` |
| Build output directory | `out` |
| Node.js version | `20` |

5. Clique em **Save and Deploy** — o primeiro deploy roda agora

### Passo 3 — Configurar secrets para o GitHub Actions

No seu repositório GitHub, vá em **Settings → Secrets and variables → Actions** e adicione:

| Secret | Onde encontrar |
|--------|---------------|
| `CLOUDFLARE_API_TOKEN` | [dash.cloudflare.com](https://dash.cloudflare.com) → My Profile → API Tokens → Create Token → use o template **"Edit Cloudflare Workers"** |
| `CLOUDFLARE_ACCOUNT_ID` | dash.cloudflare.com → lado direito da tela, "Account ID" |

> **Permissões mínimas do API Token:**  
> `Cloudflare Pages: Edit` + `Account: Read`

### Passo 4 — Fluxo automático

A partir daqui, todo `git push origin main` dispara o workflow `.github/workflows/deploy.yml` que:
1. Instala dependências (`npm ci`)
2. Roda `npm run build` (gera a pasta `out/`)
3. Faz upload para o Cloudflare Pages via API
4. Posta o link de preview em Pull Requests

---

## Estrutura do projeto

```
tektone-transcripts/
├── .github/
│   └── workflows/
│       └── deploy.yml        # CI/CD: push → build → Cloudflare Pages
├── public/
│   ├── _headers              # Headers HTTP (cache, segurança)
│   └── _redirects            # Redirects Cloudflare (www → apex, 404)
├── data/
│   └── prompts.json          # Fonte da verdade: todos os prompts
├── lib/
│   ├── prompts.js            # getPrompts, searchPrompts, getFeaturedPrompts...
│   └── categories.js         # Configuração das 5 categorias
├── components/
│   ├── Layout.jsx            # Header + footer globais
│   ├── PromptCard.jsx        # Card de listagem
│   ├── CopyButton.jsx        # Botão copiar com feedback visual
│   └── SearchBar.jsx         # Busca global com navegação por URL
├── pages/
│   ├── _app.jsx              # Wrapper global
│   ├── index.jsx             # Homepage
│   ├── biblioteca.jsx        # Listagem com busca e filtros
│   ├── 404.jsx               # Página de erro customizada
│   └── prompts/
│       └── [slug].jsx        # Página individual de cada prompt (SSG)
├── styles/
│   └── globals.css
└── next.config.js            # output: "export" + trailingSlash
```

---

## Adicionar novos prompts

Edite `data/prompts.json` seguindo o schema:

```json
{
  "slug": "nome-em-kebab-case",
  "title": "Título legível",
  "category": "executive-business",
  "categoryLabel": "Executivo & Negócios",
  "description": "Uma frase descrevendo o prompt.",
  "useCases": ["Caso 1", "Caso 2"],
  "tags": ["tag1", "tag2"],
  "featured": false,
  "prompt": "Texto completo...\n\n[INSERIR TRANSCRIÇÃO AQUI]"
}
```

**Categorias válidas:** `content-marketing` · `executive-business` · `general-content` · `legal-professional` · `multilingual`

Após editar, faça `git push` — o deploy acontece automaticamente.

---

## Pipeline de importação do repositório original

```js
// scripts/import-from-repo.js — node scripts/import-from-repo.js
import fs from "fs"
import path from "path"
import matter from "gray-matter" // npm install gray-matter

const PROMPTS_DIR = "../brasstranscripts-ai-prompts/prompts"
const OUTPUT = "./data/prompts.json"

const CATEGORY_MAP = {
  "content-marketing": "Marketing de Conteúdo",
  "executive-business": "Executivo & Negócios",
  "general-content": "Conteúdo Geral",
  "legal-professional": "Profissional Jurídico",
  "multilingual": "Multilíngue",
}

const result = []
for (const category of fs.readdirSync(PROMPTS_DIR)) {
  const catDir = path.join(PROMPTS_DIR, category)
  if (!fs.statSync(catDir).isDirectory()) continue
  for (const file of fs.readdirSync(catDir)) {
    if (!file.endsWith(".md")) continue
    const { data, content } = matter(fs.readFileSync(path.join(catDir, file), "utf8"))
    result.push({
      slug: data.title.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, ""),
      title: data.title,
      category,
      categoryLabel: CATEGORY_MAP[category],
      description: data.description ?? "",
      useCases: data.use_cases ?? [],
      tags: data.tags ?? [],
      featured: data.featured ?? false,
      prompt: content.trim(),
    })
  }
}
fs.writeFileSync(OUTPUT, JSON.stringify(result, null, 2))
console.log(`✅ ${result.length} prompts importados`)
```
