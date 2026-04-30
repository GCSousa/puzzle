# Contexto do Projeto: Puzzle de Calendário Diário

## Visão Geral
O **Puzzle de Calendário Diário** é um jogo de lógica web inspirado no formato diário (estilo "Termo" / Wordle), com design feito previamente no Figma e estruturado no Lovable.

O desafio diário consiste em preencher uma grade de calendário usando peças geométricas específicas, de forma que os espaços vazios que sobrarem representem a data atual.

## Regras do Jogo
1. **Objetivo:** Encaixar todas as peças na grade de forma que **sobre exatamente um mês e um dia visíveis**.
2. **As Peças:** 
   - São peças geométricas formadas por blocos (estilo Poliominós).
   - As peças podem ser **rotacionadas**.
   - As peças podem ser **refletidas (espelhadas/flip)**.
3. **Soluções:** É possível que exista **mais de uma resposta correta** para a mesma data (múltiplas formas de dispor as peças e deixar apenas o mesmo dia e mês livres).

## Estrutura do Tabuleiro
O tabuleiro é uma grade 7x7 contendo:
- **Meses:** Jan a Dez.
- **Dias:** 1 a 31.
- Espaços vazios complementares para formar o grid de 7x7 perfeitamente.

## Requisitos Técnicos e Design
- **Estética:** Minimalista, cores vibrantes para as peças e layout responsivo (Mobile-first).
- **Interação:** Drag-and-drop (arrastar e soltar).
- **Funcionalidades:** Dicas, reset, compartilhamento de resultado (grid) e temas Claro/Escuro.

*(Este arquivo serve como base de conhecimento contínua para o desenvolvimento e evolução das mecânicas do jogo)*
