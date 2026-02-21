# Test Drive - Site Yasmin

Este guia mostra como rodar o projeto localmente e executar um teste manual completo do MVP.

## 1. Pre-requisitos
- Node.js 20+
- npm 10+
- Navegador moderno (Chrome, Firefox ou Edge)

Verifique:
```bash
node -v
npm -v
```

## 2. Instalar dependencias
Na pasta do projeto:
```bash
npm install
```

## 3. Rodar em modo desenvolvimento
```bash
npm run dev
```

Quando aparecer algo como `http://localhost:3000`, abra no navegador.

## 4. Roteiro de teste (smoke test)

### 4.1 Rotas e i18n
1. Abra `http://localhost:3000`.
2. Confirme redirect automatico para `/pt`.
3. Navegue pelo menu para:
- `/pt`
- `/pt/portfolio`
- `/pt/commissions`
- `/pt/about`
- `/pt/contact`
4. Troque idioma no switch para `en` e confirme mesmas paginas em `/en/...`.

Resultado esperado:
- Navegacao consistente entre PT/EN.
- Switch de idioma funcional em todas as paginas.

### 4.2 Home
Verifique:
- Hero com nome/tagline/intro.
- Badge de status de comissoes.
- Grid de trabalhos em destaque.
- Links sociais e CTA Ko-fi.

Resultado esperado:
- Nenhuma imagem quebrada.
- Links externos abrem em nova aba.

### 4.3 Portfolio
1. Abra `/pt/portfolio`.
2. Clique nos filtros de tag (`warrior-cats`, `ginga`, `other-animals`, `sketch`, `finished`).
3. Abra uma obra clicando no card.

Resultado esperado:
- Filtros mudam a grade corretamente.
- Pagina de detalhe abre em `/pt/portfolio/[slug]` e `/en/portfolio/[slug]`.
- Titulo, ano, tags, descricao e link do post original aparecem.

### 4.4 Commissions
Abra `/pt/commissions` e valide:
- Tabela de precos.
- Listas "o que eu faco" e "o que eu nao faco".
- Etapas do processo.
- Secao de loja com produtos.
- Formulario com botoes de `mailto` e copiar.

Teste do formulario:
1. Preencha os campos.
2. Clique em `Copiar mensagem`.
3. Cole no bloco de notas para validar o texto formatado.
4. Clique em `Abrir rascunho de email`.

Resultado esperado:
- Mensagem copiada com dados dos campos.
- `mailto` abre o cliente de email padrao com assunto/corpo preenchidos.

### 4.5 Contact
Abra `/pt/contact` e valide:
- Links sociais.
- Contato preferido.
- Mesmo formulario funcional da pagina de comissoes.

### 4.6 Acessibilidade rapida
1. Navegue com `Tab` pelos elementos clicaveis.
2. Confirme foco visivel em links, botoes e inputs.
3. Verifique ordem logica de navegacao no teclado.

Resultado esperado:
- Foco visivel sempre aparente.
- Sem "armadilhas" de teclado.

### 4.7 Responsividade
No DevTools, testar:
- Mobile: 390x844
- Tablet: 768x1024
- Desktop: 1440x900

Resultado esperado:
- Layout sem quebra.
- Menu, cards e formularios legiveis e utilizaveis.

## 5. Teste de qualidade local
Execute:
```bash
npm run lint
npm run build
```

Resultado esperado:
- Ambos os comandos devem terminar com sucesso.

## 6. Teste rapido de placeholders/conteudo
Arquivos para revisar e ajustar com dados reais:
- `content/site.json`
- `content/socials.json`
- `content/portfolio.json`
- `content/commissions.json`

Checklist:
- Email real (ou remover, se preferir privacidade).
- Links reais de Instagram/Ko-fi.
- Titulos, descricoes e anos corretos das obras.

## 7. Troubleshooting

### Porta 3000 ocupada
Use outra porta:
```bash
npm run dev -- --port 3001
```

### npm install falha
1. Remova lock e node_modules (se necessario):
```bash
rm -rf node_modules package-lock.json
npm install
```

### Botao de copiar nao funciona
- Teste em `localhost` (contexto seguro para clipboard).
- Verifique permissoes do navegador.

### Mailto nao abre
- Configure um cliente de email padrao no sistema operacional.
