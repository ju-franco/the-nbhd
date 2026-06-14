# 🎵 `THE NBHD: Official Fan Site & Discografia Interativa (WEB)`

<img src="img/logo.png" alt="Logo The Neighbourhood" width="210px"/>

> Este é um projeto web desenvolvido como objeto de estudo contínuo para aplicação de boas práticas de engenharia de software frontend, manipulação avançada do DOM e arquitetura responsiva. A plataforma centraliza a biografia, a iconografia e a discografia completa da banda californiana *The Neighbourhood*.

Este repositório contém o código-fonte de um Fan Site imersivo baseado na estética monocromática característica do grupo. Desenvolvida focando em performance e UX refinada, a plataforma oferece uma interface rica com filtragem dinâmica de álbuns, reprodutor de mídia embutido e mapeamento visual de conceitos artísticos.

---

## 💡 `Sobre a Plataforma`

A plataforma foi projetada para consolidar dados históricos e lançamentos da banda com rigor técnico e uma identidade visual minimalista rígida. O sistema substitui páginas estáticas por uma aplicação dinâmica que oferece:

* **Exposição de Ativos:** Catálogo de discografia com filtragem assíncrona por categorias (Álbuns, EPs, Singles e Compilações).
* **Mapeamento de Eras:** Seção cronológica e vertical detalhando as transições estéticas, conceituais e sonoras do grupo ao longo dos anos.
* **Experiência Imersiva:** Interface otimizada com vídeo de fundo em loop, sistema de gerenciamento de faixas favoritas em memória local e reprodutores de mídia integrados.

A implementação garante uma jornada de usuário fluida, combinando fidelidade visual à marca e interatividade no gerenciamento do catálogo de músicas.

---

## 💻 `Telas Principais`

| Início (Hero Vídeo) | A Banda & Membros |
| :---: | :---: |
| <img src="https://placehold.co/500x280/0a0a0a/FFFFFF?text=Hero+Video+Section" alt="Página Inicial" width="500"/> | <img src="https://placehold.co/500x280/121212/FFFFFF?text=Membros+da+Banda" alt="Seção Membros" width="500"/> | 

| Linha do Tempo | Discografia & Player |
| :---: | :---: |
| <img src="https://placehold.co/500x280/0a0a0a/FFFFFF?text=Linha+do+Tempo+Vertical" alt="Linha do Tempo" width="500"/> | <img src="https://placehold.co/500x280/121212/FFFFFF?text=Grid+de+Discos+e+Faixas" alt="Catálogo e Player" width="500"/> | 

---

## 🛠️ `Tecnologias e Conceitos Aplicados`

| Segmento | Stack Tecnológica | Bibliotecas, APIs e Conceitos |
| :--- | :--- | :--- |
| **Interface Web** | HTML5, CSS3, JavaScript (ES6) | Google Fonts (Montserrat), Arquitetura Responsiva (Mobile-First), Pseudo-elementos Estruturais |
| **Integrações** | Spotify Web API (Embed Embeds) | Ícones Vetoriais (SVG inline), HTML5 Video API |
| **Manipulação de Dados** | JavaScript Assíncrono | Manipulação de Array Methods (`filter`, `forEach`), Tratamento de Eventos Dinâmicos, Persistência de Dados (LocalStorage para favoritos) |

---

## 📁 `Estrutura do Repositório`

```text
thenbhd-fansite/
├── img/
│   ├── simbolos/          # Vetores e artes conceituais da iconografia (casa, triângulo, coração)
│   ├── membros/           # Imagens otimizadas dos integrantes da banda
│   └── logo.png           # Ativo de identidade visual da aba do navegador (Favicon) e seções
├── index.html             # View principal unificada (Landing Page, Sobre, Linha do Tempo e Discografia)
├── script.js              # Estrutura de dados (JSON-like), renderização do catálogo, filtros e favoritos
├── style.css              # Arquitetura CSS global, variáveis nativas de cor, animações e layout mobile
└── fundo.mp4              # Ativo de vídeo em loop de alta performance para a seção Hero