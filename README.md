# Omaka Neon Studio (versão estática)

Construtor de néons em Next.js preparado para exportação estática (`next export`). Todo o cálculo de
preço, seleção de fontes, cores e mockups acontece no lado do cliente, permitindo alojamento em
plano partilhado Hostinger (ou qualquer serviço de hosting estático).

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS + componentes próprios
- Zustand para estado do construtor
- Zod para validação do motor de preços
- Framer Motion para animações do néon

## Requisitos

- Node.js 18+

## Desenvolvimento

```bash
npm install
npm run dev
```

## Build estático

```bash
npm run export
```

Os ficheiros estáticos ficam na pasta `out/`. Para publicar no Hostinger partilhado basta enviar o
conteúdo dessa pasta para o `public_html` (por FTP ou gestor de ficheiros). A app não depende de
variáveis de ambiente ou base de dados.

## Estrutura

- `src/app` — rotas App Router (marketing, builder, páginas estáticas)
- `src/components` — componentes do construtor e UI
- `src/lib` — utilitários, dados estáticos e motor de preços
- `public` — assets, backdrops e exemplos

## Funcionalidades

- Renderização SVG com glow realista (`feGaussianBlur` + `drop-shadow`)
- Escolha de fontes, cores, tamanhos e extras com atualização instantânea
- Estimativa de comprimento LED e preço com margem, IVA e portes
- Exportação de mockup para PNG (`html-to-image`)
- Armazenamento local automático (zustand + localStorage)

Bom build! ✨
