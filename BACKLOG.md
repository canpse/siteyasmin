# Backlog de Desenvolvimento

## Contexto
- Projeto: site bilingue (en/pt) para ilustradora
- Base tecnica: Next.js (App Router), TypeScript, Tailwind, JSON local
- Status atual: planejamento fechado, implementacao ainda nao iniciada

## Regras de prioridade
- P0: bloqueia MVP
- P1: essencial para qualidade de entrega
- P2: melhoria apos MVP

## Fase 1 - MVP

### P0
- [x] Inicializar app Next.js com TypeScript e Tailwind
- [x] Configurar roteamento por locale (`/en`, `/pt`) + redirect de `/` para `/pt`
- [ ] Criar estrutura de conteudo em `/content`:
  - [x] `site.json`
  - [x] `socials.json`
  - [x] `portfolio.json`
  - [x] `commissions.json`
- [x] Implementar leitura de conteudo local em `/lib/content.ts`
- [x] Home (`/[locale]`) com:
  - [x] Hero com CTAs
  - [x] Badge de status de comissoes
  - [x] Grid de trabalhos em destaque
  - [x] Secao social + CTA Ko-fi
- [x] Portfolio (`/[locale]/portfolio`) com filtros por tag-ID
- [x] Detalhe de obra (`/[locale]/portfolio/[slug]`)
- [x] Pagina Commissions (`/[locale]/commissions`) com:
  - [x] tabela de precos
  - [x] can/wont
  - [x] processo
  - [x] formulario com mailto + copy
- [x] Paginas About e Contact
- [x] Header + Footer + Language switcher

### P1
- [x] Acessibilidade base:
  - [x] foco visivel
  - [x] navegacao por teclado
  - [x] hierarquia de headings
  - [x] labels/aria no switcher
  - [ ] contraste AA
- [x] Otimizacao de imagens com Next Image
- [x] Design responsivo mobile/desktop
- [x] Garantir placeholders `TODO_` sem lorem ipsum
- [x] README com instrucoes de execucao e edicao de conteudo

## Fase 2 - Pos MVP

### P2
- [ ] FAQ expandido
- [ ] Refino de SEO (metadados por pagina/locale)
- [ ] Pass de Lighthouse (performance e accessibility)
- [ ] Melhorias visuais de microinteracoes (sem distracao)

## Riscos e atencoes
- [ ] Limite de tamanho de URL no fluxo `mailto` para mensagens longas
- [ ] Consistencia dos labels traduzidos vs IDs de tags
- [ ] Privacidade de contato (evitar email pessoal exposto por padrao)

## Definicao de pronto (MVP)
- [x] `npm run dev` inicia sem erro
- [x] Rotas `/en` e `/pt` navegaveis
- [x] `/` redireciona para `/pt`
- [x] Filtros de portfolio funcionam igual em ambos idiomas
- [x] Detalhe por slug funcional
- [x] Fluxos de contato por mailto e copy operacionais
