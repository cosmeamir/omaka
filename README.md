# Omaka Neon Studio

Construtor de néons personalizado com Next.js 14, Tailwind, Prisma e Stripe.

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS + componentes shadcn/ui
- Prisma ORM com PostgreSQL (SQLite em desenvolvimento)
- NextAuth com email/magic link
- Stripe Checkout (modo teste)
- Upload local/UploadThing-ready
- Resend/Nodemailer para envio de orçamentos

## Requisitos

- Node.js 18+
- Base de dados PostgreSQL (ou SQLite em desenvolvimento)

## Setup

```bash
npm install
cp .env.example .env
# ajustar variáveis (Stripe, email, base de dados)
```

### Base de dados

Para desenvolvimento rápido podes usar SQLite:

```bash
export DATABASE_PROVIDER="sqlite"
export DATABASE_URL="file:./dev.db"
npm run db:push
npm run db:seed
```

Em produção recomenda-se PostgreSQL.

### Desenvolvimento

```bash
npm run dev
```

### Build

```bash
npm run build
npm run start
```

### Testes

Há um teste de unidade para o motor de preços:

```bash
npm run test
```

## Funcionalidades

- Renderização SVG com glow realista (`feGaussianBlur` + `drop-shadow`)
- Escolha de fontes, cores, tamanhos e extras com atualização instantânea
- Estimativa de comprimento LED e preço com margem, IVA e portes
- Exportação de mockup para PNG (`html-to-image`)
- Checkout Stripe com recolha de morada
- Área de cliente e admin (protegida por NextAuth)
- API para orçamentos, uploads, pedidos e configuração
- Seed com fontes, cores, backdrops e admin

## Scripts úteis

- `npm run db:push` — sincroniza o schema Prisma
- `npm run db:seed` — popula dados iniciais
- `npm run lint` — validação lint (Next.js)
- `npm run test` — Vitest

## Estrutura de pastas

- `src/app` — rotas App Router
- `src/components` — componentes partilhados e UI
- `src/lib` — utilitários, store Zustand, pricing
- `prisma` — schema e seed
- `public` — assets, backdrops e mockups

## Notas

- Atualiza `NEXT_PUBLIC_BASE_URL` consoante o ambiente
- Configura `RESEND_API_KEY` ou `EMAIL_SERVER` para envio de emails
- Em produção, substitui armazenamento local por UploadThing/S3

Bom build! ✨
