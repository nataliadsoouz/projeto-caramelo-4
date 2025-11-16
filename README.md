# 🐾 Projeto Caramelo

### 🌍 Plataforma ONG — Experiência Prática I  
**Curso:** Análise e Desenvolvimento de Sistemas  
**Instituição:** Cruzeiro do Sul Virtual (UNIFRAN)  
**Ano:** 2025  

---

## 💛 Sobre o Projeto

O **Projeto Caramelo** é uma plataforma web desenvolvida como parte da *Experiência Prática I* do curso de ADS.  
Seu objetivo é representar uma **ONG fictícia** dedicada ao **resgate de animais abandonados** e **apoio a famílias em vulnerabilidade social**, destacando boas práticas de acessibilidade, semântica e organização de código.

---

## 🧩 Estrutura do Projeto

O site é composto por 8 páginas interligadas:

| Página | Função |
|--------|---------|
| **index.html** | Página inicial com missão, visão e valores da ONG |
| **sobre.html** | História e equipe do Projeto Caramelo |
| **projetos.html** | Descrição dos projetos sociais |
| **voluntariado.html** | Formulário de cadastro de voluntários |
| **doacoes.html** | Formulário de doação e barra de progresso |
| **transparencia.html** | Gráficos e relatórios de transparência |
| **contato.html** | Formulário de contato e localização |
| **blog.html** | Publicações e notícias da ONG |

---

## ⚙️ Tecnologias Utilizadas

- **HTML5**  
- **CSS3**  
- **JavaScript** (gráficos e máscaras de formulário)  
- **W3C Validator** (validação sem erros)  
- **GitHub Pages** (publicação)

---

## 🧠 Requisitos Atendidos

✅ Estrutura semântica e acessível (`header`, `main`, `footer`, `aria-label`, `role`)  
✅ Formulários com validação e máscaras  
✅ Elementos multimídia (`audio`, `video`, `canvas`)  
✅ Gráficos em `<canvas>` (pizza, linha e barras)  
✅ Responsividade e organização de pastas  
✅ README e link público no GitHub  

---

## 👩🏽‍💻 Autoria

**Desenvolvido por:** Natália Santos de Souza  
**Projeto fictício:** *Projeto Caramelo — Amor que transforma vidas*  
**Data:** Outubro de 2025
---

## 🎨 Entrega II – Estilização e Leiautes (CSS3)

Esta versão do projeto (*Projeto Caramelo 2*) evolui a Entrega I com foco em **estilização avançada, leiautes responsivos e componentes de interface**, conforme solicitado na disciplina.

### ✅ Sistema de Design
- Criação de um **design system** com variáveis CSS (`:root`) para:
  - Paleta com **8+ cores** (primárias, secundárias, neutras, feedback).
  - Escala tipográfica com **múltiplos tamanhos** (`--fs-xs` até `--fs-3xl`).
  - Sistema de espaçamento modular (**8px, 16px, 24px, 32px, 48px, 64px**).
- Unificação visual com uso de `font-family` base e ajustes em `body`, títulos e componentes.

### ✅ Leiautes Responsivos (Grid + Flexbox)
- **Cabeçalho** utilizando Flexbox para alinhar marca, menu e botão hambúrguer.
- Criação de `main.layout-padrao` com **CSS Grid** para organizar os cards por página.
- Implementação de um **grid customizado de 12 colunas** (`.grid-12` + utilitários `.col-span-*`).
- Definição de **5 breakpoints** principais para responsividade:
  - `480px`, `640px`, `768px`, `1024px`, `1280px`.

### ✅ Navegação Sofisticada
- Menu principal atualizado com:
  - **Botão hambúrguer** para navegação mobile (`.nav-toggle`).
  - **Submenu dropdown** `"A ONG"` com links para *Sobre*, *Projetos* e *Voluntariado*.
- Estados de foco e hover aprimorados para acessibilidade (WCAG).

### ✅ Componentes de Interface
- **Cards responsivos** para projetos, seções informativas e listagens.
- **Botões** com estados visuais de `hover`, `focus`, `active` e `disabled`.
- **Formulários estilizados** com feedback de validação visual usando pseudo-classes `:valid` e `:invalid`.
- Implementação de componentes de **feedback**:
  - `alert` informativo no formulário de contato.
  - `toast` simulando envio de mensagem no contato.
  - `modal` acessível na página de doações explicando o uso dos recursos.


---

## ⚙️ Entrega III – Interatividade e Funcionalidades (JavaScript)

Nesta etapa o projeto evoluiu de uma interface estática para uma experiência mais dinâmica, com foco em **manipulação de DOM, SPA básica e verificação de consistência de dados**.

### 🧭 SPA (Single Page Application) básica
- Criação da seção **“Central Caramelo (SPA demonstrativa)”** na página inicial.
- Implementação de navegação interna por botões (`Impacto`, `Agenda`, `Dicas de Adoção`) que:
  - Atualizam o conteúdo sem recarregar a página.
  - Utilizam um contêiner dinâmico (`data-spa-container`) para renderização.
- Uso de **template HTML** (`<template id="spa-template">`) combinado com JavaScript para montar o conteúdo da SPA.

### 🧩 Templates em JavaScript
- Definição de um objeto de dados com diferentes “visões” (impacto, agenda, dicas).
- Renderização desses dados a partir de um **template clonável**:
  - Título (`data-spa-title`)
  - Texto principal (`data-spa-body`)
  - Lista de itens adicionais (`data-spa-extra`)

### ✅ Verificação de consistência em formulários
- Criação de um sistema genérico de validação aplicado aos formulários marcados com `data-validate="consistencia"`:
  - Formulário de inscrição em projetos (`projetos.html`).
  - Cadastro de voluntário (`voluntariado.html`).
  - Formulário de contato (`contato.html`).
  - Formulário de doações (`doacoes.html`), quando aplicável.
- Regras de verificação implementadas em JavaScript:
  - Campos obrigatórios em branco recebem mensagem “Este campo é obrigatório.”
  - Validação de e-mail com padrão mínimo (`nome@dominio.com`).
  - Consistência de **CPF** (11 dígitos) e **CEP** (8 dígitos), quando presentes no formulário.
  - Verificação de limites `min` e `max` em campos numéricos (por exemplo, horas de disponibilidade).
- Exibição de mensagens de feedback ao usuário:
  - Mensagens específicas por campo (`.field-error`) logo abaixo do campo com problema.
  - Alerta geral (`.alert.alert-error.form-feedback`) no topo do formulário, informando que há dados inconsistentes a serem corrigidos.



---

## 🚀 Entrega IV – Versionamento, Acessibilidade e Deploy

Na etapa final, o Projeto Caramelo foi preparado para um cenário mais próximo de **produção**, com foco em boas práticas de Git/GitHub, acessibilidade (WCAG 2.1 AA) e otimização de arquivos.

### 🧬 Controle de versão com Git/GitHub

- Definição de um fluxo baseado em **GitFlow simplificado**, documentado em `docs/GIT_WORKFLOW.md`:
  - Branches principais: `main` (produção) e `develop` (desenvolvimento).
  - Branches de funcionalidade: `feature/*` para novas entregas (ex.: SPA, validação, temas).
  - Branches de release e hotfix com versionamento semântico (`release/x.y.z`, `hotfix/x.y.z`).
- Padrão de **commits semânticos** sugerido (`feat:`, `fix:`, `docs:`, `style:`, `refactor:`, `chore:`) para organizar o histórico.
- Proposição de **tags de release** usando versionamento semântico, como `v1.0.0` para marcar a conclusão das entregas I–IV.



### ♿ Acessibilidade (WCAG 2.1 Nível AA)

Aprimoramentos realizados para reforçar a conformidade com WCAG:

- **Navegação por teclado** garantida em todos os componentes interativos (links, botões, formulários, menu hambúrguer, submenu, modais e SPA interna).
- Manutenção e reforço da **estrutura semântica** com uso de `<header>`, `<main>`, `<section>`, `<nav>`, `<footer>`, rótulos claros em formulários e textos alternativos em mídias.
- Garantia de **contraste adequado** para textos e elementos interativos na paleta padrão e nos temas alternativos.
- Melhoria do suporte a **leitores de tela**:
  - Uso de `aria-label`, `aria-expanded`, `role="alert"` e regiões de feedback.
  - Toasts, alertas e modais com textos acessíveis e focos visíveis.
- Criação de **modo escuro** e **versão de alto contraste**:
  - Botões no cabeçalho com `data-theme-toggle="dark"` e `data-theme-toggle="contrast"`.
  - Aplicação de temas via atributo `data-theme` em `<html>` (`dark` e `high-contrast`).
  - Foco reforçado nos temas acessíveis, com outlines mais visíveis.

### 📦 Otimização para produção

Foram criados artefatos próprios para ambiente de produção, agrupados na pasta `dist/`:

- **HTML minificado** para todas as páginas principais (`index.html`, `sobre.html`, `projetos.html`, etc.).
- **CSS minificado** em `dist/css/estilo.min.css`.
- **JavaScript minificado** em `dist/js/scripts.min.js`.

Além disso:

- A pasta `docs/OTIMIZACAO_IMAGENS.md` descreve o fluxo recomendado de compressão e otimização das imagens utilizadas no site.
- O documento `docs/DEPLOY_GITHUB_PAGES.md` orienta a publicação em **GitHub Pages**, incluindo a possibilidade de usar a pasta `dist/` como base para produção.

