# PRD — Descaracterização do Projeto e Deploy no GitHub Pages
### Projeto: Concurso90D — Landing Page + Área de Demonstração
### Autor: Lucas | Para execução: Claude Code

---

## 1. Contexto

O projeto foi prototipado no Google AI Studio e exportado como React + Vite + TypeScript. Funcionalmente está pronto. O objetivo desta tarefa é **duas coisas separadas e sequenciais**:

1. Remover todo vestígio de que o projeto foi criado/gerado no Google AI Studio (branding, metadados, dependências mortas, comentários).
2. Publicar o resultado limpo no GitHub Pages, com deploy automatizado.

**Não é para alterar layout, copy, componentes visuais ou lógica de negócio.** Esta é uma tarefa de *housekeeping* + *infra de deploy*, não de desenvolvimento de feature.

---

## 2. Diagnóstico técnico (já levantado — não precisa reinvestigar)

Análise do código-fonte confirmou:

- ❌ **Não há nenhuma chamada real à API do Gemini** em nenhum componente (`grep` em `src/` por `process.env`, `API_KEY`, `fetch(` retornou vazio).
- As dependências `@google/genai`, `express` e `dotenv` estão declaradas no `package.json` mas **nunca são importadas** — são resíduo do template padrão do AI Studio, não uso real.
- `metadata.json` (raiz do projeto) é um arquivo de configuração interno do AI Studio (`majorCapabilities: MAJOR_CAPABILITY_SERVER_SIDE_GEMINI_API`) sem função no app.
- `assets/.aistudio/` é uma pasta de scaffold interna do AI Studio.
- `README.md` contém banner de imagem hospedado em `ai.google.dev` e links para `ai.studio/apps/...`.
- `package.json` → `"name": "react-example"` (nome genérico do template, não do projeto).
- `.env.example` referencia `GEMINI_API_KEY` e `APP_URL`, ambos injetados automaticamente pelo runtime do AI Studio — não existe backend próprio que os consuma.
- `vite.config.ts` tem comentários mencionando explicitamente "AI Studio" e a variável de ambiente `DISABLE_HMR`, usada pelo agente do AI Studio para evitar flicker durante edições — não tem função em produção, mas o comentário denuncia a origem.
- O app **não usa React Router** — navegação entre "landing" e "demo" é feita via `useState` (`activeView`) dentro de `App.tsx`. Isso simplifica o deploy: não há rotas de URL para configurar no GitHub Pages.
- `index.html` já está relativamente limpo (título e lang corretos), mas sem favicon, sem meta tags Open Graph/Twitter Card.

**Conclusão:** como não existe backend real em uso, a limpeza é puramente de arquivos/metadados/dependências — não é necessário criar proxy de API nem lidar com secrets em produção.

---

## 3. Escopo do trabalho

### FASE 1 — Descaracterização (remover origem AI Studio)

**1.1. Remover arquivos exclusivos do AI Studio**
- Deletar `metadata.json`
- Deletar a pasta `assets/.aistudio/` inteira
- Deletar `.env.example` (ou reescrever do zero — ver 1.4)

**1.2. Limpar `package.json`**
- Trocar `"name": "react-example"` por `"concurso90d"`
- Adicionar `"description"`, `"author"` e `"version"` coerentes com o projeto real
- Remover dependências não utilizadas: `@google/genai`, `express`, `dotenv`, `@types/express`
- Remover o script `"clean": "rm -rf dist server.js"` (referencia `server.js`, que não existe no projeto — resíduo do template)
- Rodar `npm install` após a limpeza para atualizar o `package-lock.json` sem as dependências removidas
- Adicionar o script de deploy (ver Fase 2)

**1.3. Limpar `vite.config.ts`**
- Remover os comentários que mencionam "AI Studio" e a lógica de `DISABLE_HMR` (não tem função fora do ambiente do AI Studio)
- Manter apenas a config essencial: plugins `react()` e `tailwindcss()`, alias `@`
- Adicionar a propriedade `base` necessária para o GitHub Pages (ver Fase 2, item 2.2)

**1.4. Reescrever `README.md` do zero**
- Remover banner de imagem do Google e qualquer link para `ai.studio`
- Novo conteúdo: nome do projeto, descrição curta, stack utilizada (React, TypeScript, Vite, Tailwind), instruções de `npm install` / `npm run dev` / `npm run build`, link do deploy no GitHub Pages
- Se ainda fizer sentido manter um `.env.example`, criar um novo, genérico, sem qualquer referência a `GEMINI_API_KEY` ou `APP_URL` — só incluir se houver alguma variável de ambiente real em uso (hoje, não há)

**1.5. Auditoria de comentários e strings no código**
- Buscar em todo `src/` (incluindo `.tsx`, `.ts`, `.css`) por termos: `AI Studio`, `Gemini`, `Google`, `genai` — remover ou reescrever qualquer comentário/string residual
- Verificar `console.log` de debug esquecidos e removê-los

**1.6. `index.html`**
- Adicionar favicon (usar o ícone/logo já existente em `src/components/Logo90.tsx` como base, ou gerar um simples a partir da identidade visual do projeto)
- Adicionar meta tags Open Graph (`og:title`, `og:description`, `og:image`) e Twitter Card, usando o nome e descrição reais do produto (não do template)

---

### FASE 2 — Deploy no GitHub Pages

**2.1. Criar repositório**
- Repositório público ou privado (Pages funciona nos dois, dependendo do plano) no GitHub do Lucas
- `git init`, primeiro commit já com o projeto limpo (pós Fase 1), `.gitignore` revisado (garantir que `node_modules/`, `dist/`, `.env*` locais estão ignorados)

**2.2. Configurar Vite para publicação em subpasta (GitHub Pages padrão)**
- Se o Pages for publicado em `https://<usuario>.github.io/<nome-do-repo>/`, configurar `base: '/<nome-do-repo>/'` em `vite.config.ts`
- Se for usar domínio customizado ou repositório do tipo `<usuario>.github.io` (root), manter `base: '/'`
- **Decisão a confirmar com Lucas antes de implementar:** vai usar domínio próprio (ex: `concurso90d.com.br`) ou o subdomínio padrão do GitHub Pages?

**2.3. Automatizar deploy via GitHub Actions**
- Criar `.github/workflows/deploy.yml` com um workflow que, a cada push na branch principal:
  1. Faz checkout do código
  2. Instala dependências (`npm ci`)
  3. Roda o build (`npm run build`)
  4. Publica o conteúdo de `dist/` no GitHub Pages (usando as actions oficiais `actions/upload-pages-artifact` + `actions/deploy-pages`)
- Configurar no repositório: Settings → Pages → Source: "GitHub Actions"

**2.4. Domínio customizado (opcional, só se aplicável)**
- Se Lucas for apontar um domínio próprio: criar arquivo `public/CNAME` com o domínio, e configurar os DNS records (CNAME ou A records) conforme documentação do GitHub Pages

**2.5. Validação pós-deploy**
- Build local (`npm run build && npm run preview`) para garantir que não há erros antes de subir
- Após o Actions rodar, validar a URL pública: navegação entre landing/demo, responsividade mobile, ausência de erros no console, ausência de qualquer chamada de rede para domínios `googleapis.com` ou `google.com`

---

## 4. Critérios de aceite

- [ ] Nenhuma referência a "AI Studio", "Gemini" ou "Google AI" em qualquer arquivo do repositório (código, configs, README, metadados)
- [ ] `package.json` sem dependências não utilizadas (`@google/genai`, `express`, `dotenv`, `@types/express`)
- [ ] `npm run build` executa sem erros após a limpeza
- [ ] `npm run lint` (tsc --noEmit) sem erros novos introduzidos pela limpeza
- [ ] Projeto publicado e acessível via URL do GitHub Pages, funcionando igual ao ambiente de desenvolvimento
- [ ] Deploy automatizado: um push na branch principal atualiza o site publicado sem intervenção manual
- [ ] DevTools → aba Network, ao navegar pelo site publicado, não mostra nenhuma chamada para domínios Google/Gemini
- [ ] README.md reflete o projeto real, sem branding do AI Studio

---

## 5. Fora de escopo (não fazer nesta tarefa)

- Alterações de copy, layout, cores ou componentes visuais
- Implementação de backend real (checkout, autenticação, banco de dados) — os modais `CheckoutModal` e a demo de plataforma continuam mockados como estão hoje, a menos que Lucas peça explicitamente
- Testes automatizados (unitários/E2E) — não fazem parte do escopo desta limpeza
- Otimizações de performance além do que o build padrão do Vite já entrega

---

## 6. Riscos e observações

- **Risco baixo:** como não há backend real em uso, a remoção de `@google/genai`/`express`/`dotenv` não deve quebrar nada — mas o Claude Code deve rodar `npm run build` **antes e depois** da limpeza pra confirmar que o build permanece verde.
- **Ponto de decisão pendente:** o `base` do Vite depende de como o Pages vai ser publicado (subpasta vs. domínio raiz/customizado). Isso precisa ser confirmado antes da Fase 2 pra não gerar assets com caminho quebrado em produção.
- Caso, no futuro, alguma feature realmente precise da API do Gemini (ex: o quiz de diagnóstico virar dinâmico de verdade), aí sim será necessário criar o backend proxy — mas isso é uma tarefa separada, não faz parte deste PRD.