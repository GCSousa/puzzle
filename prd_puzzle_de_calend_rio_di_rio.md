# Documento de Requisitos do Produto (PRD): Puzzle de Calendário Diário

## 1. Visão Geral do Produto
O **Puzzle de Calendário Diário** é um jogo de lógica web (mobile-first) inspirado na estética minimalista de sucessos como o Wordle. O desafio consiste em encaixar peças geométricas em uma grade de calendário de forma que apenas o mês e o dia atuais permaneçam visíveis.

### Objetivos Principais
*   Oferecer um desafio mental rápido e diário.
*   Proporcionar uma experiência de usuário relaxante e visualmente agradável.
*   Incentivar a retenção através de sequências (streaks) e compartilhamento social.

---

## 2. Experiência do Usuário (UX) e Design

### Identidade Visual
*   **Estética:** Minimalista, limpa e moderna.
*   **Tipografia:** Família Inter (sans-serif) para clareza e legibilidade.
*   **Cores:** Paleta vibrante para as peças (Teal, Roxo, Laranja, Amarelo, Azul) sobre um fundo neutro (Light/Dark mode).
*   **Componentes:** Cantos arredondados (ROUND_EIGHT), ícones da biblioteca Lucide.

### Fluxos Principais
1.  **Entrada:** O usuário abre o app e vê o puzzle do dia atual pré-configurado.
2.  **Gameplay:** O usuário arrasta as peças da bandeja para a grade, tentando cobrir todos os espaços exceto a data de hoje.
3.  **Vitória:** Ao completar o desafio, um modal de vitória é exibido com estatísticas e opção de compartilhamento.

---

## 3. Requisitos Funcionais

### Grade do Calendário (7x7)
*   Exibição dos meses (Jan-Dez) e dias (1-31).
*   Destaque visual para o "mês" e "dia" selecionados como meta do dia.
*   Interatividade: Slots que aceitam o encaixe de peças.

### Bandeja de Peças
*   8 formas geométricas distintas (Poliominós).
*   Funcionalidade de **Arrastar e Soltar** (Drag-and-Drop).
*   Controles de **Rotação** e **Inversão (Flip)** das peças.

### Controles de Jogo
*   **Reiniciar:** Limpa a grade e retorna as peças para a bandeja.
*   **Dica:** Revela o posicionamento correto de uma das peças.
*   **Solução:** Completa o puzzle automaticamente para o usuário.

### Sistema de Estatísticas
*   Contador de tempo de resolução.
*   Contador de sequência de vitórias diárias (Streak).
*   Histórico de puzzles passados (opcional).

---

## 4. Requisitos Técnicos
*   **Frontend:** React.js.
*   **Estilização:** Tailwind CSS.
*   **Ícones:** Lucide Icons.
*   **Internacionalização:** Suporte total para Português (PT-BR).
*   **Responsividade:** Design mobile-first com suporte a Desktop.

---

## 5. Suporte Social e Engajamento
*   **Compartilhamento:** Geração de um "grid de resultado" textual/visual (estilo Wordle) para redes sociais e apps de mensagem.
*   **Modo Escuro:** Alternância entre temas claro e escuro para conforto visual.
