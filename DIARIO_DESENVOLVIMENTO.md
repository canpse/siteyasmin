# Diario de Desenvolvimento

## 2026-02-21

### Sessao 01 - Kickoff e alinhamento de escopo
- Revisado o arquivo `spec.md` com foco em MVP e riscos de retrabalho.
- Decisoes fechadas:
  - Rota raiz `/` redireciona para `/pt`.
  - Portfolio usa pagina de detalhe por slug, sem modal.
  - Tags do portfolio usam IDs estaveis; traducao apenas no label da UI.
  - Formulario de contato/comissao com dois fluxos: `mailto` e copiar mensagem.
  - `site.json` centraliza `commissionStatus` (`open | closed | waitlist`).
  - Baseline de acessibilidade definida como obrigatoria.
  - Privacidade: evitar exibicao publica de email pessoal por padrao.
- `spec.md` atualizado com:
  - secao de decisoes travadas
  - ajustes de paginas e criterios de aceitacao
  - fases de implementacao (MVP e pos-MVP)
  - ajuste de estrutura para incluir `app/page.tsx` (redirect)

### Proximos passos
- Implementar scaffold do projeto Next.js + Tailwind.
- Criar base de i18n por rota e helper de links locale-aware.
- Criar schema inicial dos arquivos em `/content` com campos `TODO_`.

### Sessao 02 - Scaffold tecnico MVP
- Scaffold inicial do projeto criado com Next.js + TypeScript + Tailwind.
- Estrutura de rotas locale-aware implementada:
  - `/` redireciona para `/pt`
  - `/:locale` com paginas Home, Portfolio, Portfolio por slug, Commissions, About e Contact
- Base de i18n implementada em `lib/i18n.ts` (locales, tags estaveis, labels e dicionario UI).
- Leitura tipada de conteudo local implementada em `lib/content.ts`.
- Componentes base implementados:
  - `Header`, `Footer`, `LocaleLink`, `LanguageSwitcher`
  - `ArtworkCard`, `TagFilter`, `CommissionStatusBadge`, `PricingTable`
  - `CopyButton` e `CommissionForm` com fluxos `mailto` + copiar mensagem
- Arquivos de conteudo criados com placeholders `TODO_` em `/content`.
- README atualizado com instrucoes de execucao e manutencao de conteudo.

### Pendencias apos scaffold
- Validar contraste AA em revisao visual dedicada.
- Rodar check final (`lint` e `build`) e corrigir eventuais erros.
- Validacoes executadas:
  - `npm run lint` OK
  - `npm run build` OK
  - `npm run dev` iniciou sem erro (teste com timeout)

### Sessao 03 - Conteudo inicial de demonstracao
- Conteudo base substituido em `/content` com textos bilingues EN/PT para Home, About, Portfolio, Commissions e Contact.
- Status de comissoes ajustado para `open`.
- Portfolio preenchido com 7 itens de exemplo, tags estaveis e slugs prontos para pagina de detalhe.
- Tabela de precos, listas can/wont, processo e produtos da loja preenchidos em `content/commissions.json`.
- Assets de preview criados em `public/artworks/*.svg` para evitar imagens quebradas durante revisao visual.
- Validacao executada: JSON parse OK e `npm run lint`/`npm run build` sem erros apos atualizacao.
