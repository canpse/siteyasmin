# siteyasmin

Scaffold inicial do site bilingue (EN/PT) para portfolio, comissoes e links sociais de uma ilustradora.

## Stack
- Next.js (App Router)
- TypeScript
- Tailwind CSS v4
- Conteudo local em JSON

## Como rodar
```bash
npm install
npm run dev
```

Abra `http://localhost:3000`.

## Rotas
- `/` redireciona para `/pt`
- `/pt`
- `/en`
- `/:locale/portfolio`
- `/:locale/portfolio/:slug`
- `/:locale/commissions`
- `/:locale/about`
- `/:locale/contact`

## Onde editar conteudo
Arquivos em `/content`:
- `content/site.json`
- `content/socials.json`
- `content/portfolio.json`
- `content/commissions.json`

Todos os campos com `TODO_` devem ser preenchidos.

## Como adicionar nova artwork
1. Adicione a imagem em `public/artworks/`.
2. Crie uma nova entrada em `content/portfolio.json` com estes campos obrigatorios:
   - `slug`
   - `image`
   - `alt_en`
   - `alt_pt`
   - `tags`
   - `year`
   - `featured`
3. Use tags apenas dos IDs permitidos:
   - `warrior-cats`
   - `ginga`
   - `other-animals`
   - `sketch`
   - `finished`
4. Verifique a rota de detalhe: `/:locale/portfolio/:slug`.

## Status de comissoes
O status global fica em `content/site.json` no campo `commissionStatus`:
- `open`
- `closed`
- `waitlist`

## Formulario de contato/comissao
As paginas de contato e comissoes suportam:
- abrir rascunho por `mailto`
- copiar mensagem formatada para area de transferencia

Se o campo `contact.email` em `content/site.json` estiver vazio ou com placeholder `TODO_`, o botao de `mailto` fica desabilitado.

## Acessibilidade base implementada
- foco visivel (`:focus-visible`)
- navegacao por teclado
- estrutura semantica de headings
- switch de idioma com `aria-label`
- contraste e layout sem animacoes agressivas
