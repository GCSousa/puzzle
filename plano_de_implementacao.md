# Plano de Implementação: Puzzle de Calendário Diário

Este documento detalha o roteiro passo a passo para o desenvolvimento do jogo. Como estamos trabalhando iterativamente, irei marcar cada fase conforme avançamos.

### Fase 1: Estruturação de Dados e Lógica Base (Concluída ✅)
- [x] Definir o modelo de dados do **Tabuleiro** (matriz 7x7).
  - Mapear quais posições são "Meses", quais são "Dias" e quais são "Bloqueadas" (vazias/não jogáveis).
- [x] Definir o modelo de dados das **8 Peças** (Poliominós).
  - Mapear a matriz 2D/coordenadas de cada peça.
- [ ] Configurar os estados globais no React:
  - `targetDate`: O mês e dia que devem sobrar (pode usar a data atual como padrão).
  - `pieces`: Array contendo estado individual de cada peça (posição no tabuleiro, grau de rotação, status de reflexão).

### Fase 2: Controles e Manipulação das Peças (Concluída ✅)
- [x] Renderizar a "Bandeja" (Tray) de peças baseada no estado.
- [x] Implementar as funções matemáticas de **Rotação (90°, 180°, 270°)**.
- [x] Implementar a função de **Reflexão (Flip horizontal/vertical)**.
- [x] Adicionar os botões na UI para testar giro e reflexão da peça selecionada.

### Fase 3: Drag and Drop (Arrastar e Soltar) (Concluída ✅)
- [x] Configurar eventos nativos HTML5 ou de Mouse/Touch para arrastar.
- [x] Permitir arrastar peças da Bandeja para o Tabuleiro.
- [x] Criar lógica de "Snap to Grid" (encaixe) quando soltar a peça no tabuleiro usando CSS Grid.
- [x] Atualizar o estado da peça no array principal após o encaixe.

### Fase 4: Core Game Logic (Regras e Validação) (Concluída ✅)
- [x] Implementar sistema de colisão:
  - Uma peça não pode ser solta em cima de outra.
  - Uma peça não pode cobrir espaços bloqueados/vazios do layout 7x7.
  - Uma peça não pode cobrir o "Mês Alvo" nem o "Dia Alvo".
- [x] Criar a verificação de **Vitória**:
  - Validar se exatamente as casas jogáveis foram cobertas (restando apenas as 2 da data).
- [x] Exibir modal de "Vitória!".

### Fase 5: Extras e Polimento (Em Andamento 🔄)
- [x] Implementar a função "Resetar" (voltar todas as peças para a bandeja).
- [ ] Implementar a função "Dica" (solucionador automático parcial).
- [ ] Refinar as animações de encaixe e responsividade mobile.
