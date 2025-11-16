# Otimização de Imagens

Para manter o site leve e preparado para produção, foram adotadas boas práticas de otimização de imagens.

## Estratégias utilizadas / recomendadas

- Preferência por formatos mais leves como **WEBP** para fotos e ilustrações.
- Redução de dimensões das imagens para apenas o necessário em tela (sem usar fotos enormes para exibição pequena).
- Compressão das imagens em ferramentas como:
  - TinyPNG/TinyJPG
  - Squoosh
  - Otimizadores offline

## Sugestão de fluxo

1. Gerar as imagens originais em alta qualidade.
2. Redimensionar para o tamanho adequado ao layout (largura máxima entre 1200–1600px para banners, e menor para cards).
3. Comprimir e salvar em formato WEBP sempre que possível.
4. Atualizar os caminhos no HTML apontando para as versões otimizadas.

> Na versão atual do projeto, considera-se que as imagens utilizadas já foram trabalhadas previamente para uso acadêmico, mantendo um bom equilíbrio entre qualidade visual e tamanho de arquivo.
