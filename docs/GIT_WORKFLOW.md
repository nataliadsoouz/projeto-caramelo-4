# Fluxo de Versionamento – GitFlow (Projeto Caramelo)

Este projeto adota uma variação simplificada de **GitFlow**, adequada para projetos acadêmicos.

## Branches principais

- `main`: representa o código em **produção** (entrega estável).
- `develop`: concentra as funcionalidades em desenvolvimento (próxima entrega).

## Branches de suporte

- `feature/nome-da-funcionalidade`
  - Criadas a partir de `develop`.
  - Ex.: `feature/spa-central-caramelo`, `feature/validacao-form`.

- `release/x.y.z`
  - Criadas a partir de `develop` quando uma entrega está pronta.
  - Permitem apenas correções pequenas, documentação e ajustes finais.
  - Ao finalizar:
    - Faz merge em `main` (versão liberada).
    - Faz merge de volta em `develop` (para manter histórico).

- `hotfix/x.y.z`
  - Criadas a partir de `main` para corrigir problemas críticos em produção.
  - Após correção:
    - Faz merge em `main`.
    - Faz merge em `develop`.

## Mensagens de commit semânticas

Padrão sugerido:

- `feat: descrição da nova funcionalidade`
- `fix: correção de bug`
- `docs: atualização de documentação`
- `style: ajustes visuais, CSS, formatação`
- `refactor: refatoração de código sem mudar comportamento`
- `chore: tarefas de manutenção (dependências, configs)`

Exemplos usados (sugestão para o histórico real do repositório):

- `feat: implementar SPA Central Caramelo`
- `feat: adicionar validação de consistência nos formulários`
- `feat: criar modos escuro e alto contraste`
- `fix: ajustar contraste de botões no cabeçalho`
- `docs: detalhar fluxo GitFlow e deploy no README`

## Releases e versionamento semântico

Formato: `vMAJOR.MINOR.PATCH`

- `v1.0.0` – Primeira entrega completa publicada (todas as etapas I–IV).
- `v1.1.0` – Novos recursos maiores (ex.: novas páginas, novos gráficos).
- `v1.1.1` – Correções pequenas de bugs ou detalhes visuais.

Sugestão de tags para o GitHub:

- `v1.0.0` — Entrega IV concluída (versão estável do Projeto Caramelo).
