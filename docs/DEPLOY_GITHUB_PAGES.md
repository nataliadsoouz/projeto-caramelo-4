# Deploy em Produção – GitHub Pages

O Projeto Caramelo foi preparado para ser publicado utilizando **GitHub Pages**, que permite hospedar o site estático diretamente do repositório.

## Passo a passo (GitHub Pages)

1. Acesse o repositório no GitHub.
2. Vá em **Settings → Pages**.
3. Em **Source**, selecione:
   - Branch: `main`
   - Pasta: `/root` (ou `/dist`, caso deseje usar a versão minificada para produção)
4. Salve as configurações.

Após alguns minutos, o site ficará disponível em uma URL no formato:

- `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`

Exemplo (ajuste para o repositório desta entrega):

- `https://nataliadsoouz.github.io/projeto-caramelo-4/` (quando o repositório final for criado com esse nome).

## Uso da pasta `dist/` para produção

Este projeto inclui uma pasta `dist/` com:

- HTML minificado (`index.html`, `sobre.html`, etc.).
- CSS minificado (`css/estilo.min.css`).
- JavaScript minificado (`js/scripts.min.js`).

Opcionalmente, você pode configurar o GitHub Pages para apontar para a pasta `dist/` (utilizando um fluxo de build ou cópia dos arquivos minificados para a raiz) caso queira usar apenas os arquivos otimizados em produção.
