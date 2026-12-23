# Site da Caramelo Tech

Página da [Caramelo Tech](https://github.com/caramelotech), comunidade open source de Fortaleza. Mostra quem a gente é, os projetos, os labs e como participar.

Veja no ar: https://caramelotech.com.br

Feito com React 18, TypeScript, Vite, Tailwind CSS e shadcn/ui. Os testes usam Vitest e Testing Library.

## Como rodar

```bash
npm install
npm run dev       # servidor em http://localhost:8080
```

## Comandos

| Comando              | Descrição                    |
| -------------------- | ---------------------------- |
| `npm run dev`        | Servidor de desenvolvimento  |
| `npm run build`      | Build de produção            |
| `npm run preview`    | Pré-visualização do build    |
| `npm run lint`       | Lint com ESLint              |
| `npm run lint:fix`   | Lint com correção automática |
| `npm run test`       | Testes unitários (Vitest)    |
| `npm run test:watch` | Testes em modo watch         |

## Estrutura

```
src/
  components/       # Componentes da UI (seções do site e shadcn/ui)
  data/             # Dados estáticos (projetos, membros, etc.)
  lib/              # Utilitários
  pages/            # Páginas (Index, NotFound)
  types/            # Schemas e tipos TypeScript
```

Todo push na `main` publica o site no GitHub Pages.

## Como contribuir

Para entrar na lista de membros, siga o [passo a passo deste repositório](.github/CONTRIBUTING.md). Os projetos ficam em `src/data/projects.json`.

Para outras mudanças, o [guia de contribuição](https://github.com/caramelotech/.github/blob/main/.github/CONTRIBUTING.md) mostra o caminho do fork ao pull request. Antes de abrir o seu, rode `npm run lint` e `npm run test`.

## Links

- [GitHub](https://github.com/caramelotech)
- [Instagram](https://www.instagram.com/caramelo_tech)
