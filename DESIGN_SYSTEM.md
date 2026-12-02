# Design system — V1.2
Refinamento anterior à validação com usuários, 01/12/2026. Substitui a direção visual V1.1; histórico preservado no Git e no changelog.

## Marca e paleta
PNG oficial inalterado, com proporções preservadas e alt institucional. Sidebar predominantemente branca, logo colorida original sem filtro. A solicitação atual substitui a aplicação negativa autorizada para a V1.1.
Tokens: azul institucional #08265B, azul tecnológico #00A9E8, branco #FFFFFF, fundo #F5F7FA, texto #172B4D, secundário #64748B, bordas #E2E8F0. Secundário #64748B sobre branco; sobre fundo cinza, usar #5B6D85 para melhor contraste. Sem gradientes no painel, vidro ou sombras pesadas.
Azul = navegação/informação; âmbar = atenção, com ícone e texto; verde = intenção registrada com sucesso, sem inferir aplicação; vermelho reservado a erro. Removidas superfícies roxas e verdes decorativas.

## Tipografia e ritmo
Fontes locais de sistema via stacks Manrope/Segoe UI e Inter/Segoe UI. Manrope/Inter não foram incorporadas. Título principal 27–30 px; seções 18–20 px; conteúdo 13–15 px; metadados 10–12 px em áreas secundárias. Maioria dos controles principais com altura mínima de 44 px; ícones de informação com alvo expandido por CSS. Espaçamento de 4/8 px, intervalos principais de 16/20/24/32 px. Cantos 8 px em controles e 12 px em painéis.

## Hierarquia
Saudação compacta → quatro indicadores → Próximo Passo → desempenho → atenção → trilhas. Grid desktop de 12 colunas: indicadores/recomendação/trilhas abrangem 12; habilidades 7 e alertas 5. Em telas menores, blocos empilhados e métricas em duas colunas. Largura máxima do conteúdo 1640 px para evitar linhas excessivamente longas.

## Navegação
Sidebar branca, grupos discretos, somente quatro rotas funcionais. Recursos futuros explicados na Ajuda. Um único item aria-current por página. Desktop pode recolher para uma faixa de ícones com rótulos acessíveis e title; o estado persiste na sessão durante a navegação. Mobile usa menu com fundo de proteção, ciclo de foco, Escape e retorno ao acionador. A rolagem interna continua disponível quando necessária, sem esconder conteúdo.
Header 72 px no desktop e 64 px no mobile, breadcrumb e turma. Perfil demonstrativo no rodapé da sidebar, sem duplicação no cabeçalho e sem notificações decorativas.

## Componentes
- Indicadores: superfícies brancas, título, valor, contexto, ícone discreto e definição acessível.
- Recomendação: azul suave, evidência explícita, disciplina, duração e botão Ver recomendação. Detalhes no dialog nativo.
- Gráfico: barras 0–100%, valores escritos, referência tracejada 60%, âmbar e texto para atenção, tabela expansível.
- Botões: primário marinho para recomendação; secundário para explorar/inspecionar; links textuais para contexto.
- Tooltip: hover/foco, botão acessível, Escape para dispensar; reaparece ao entrar novamente.
- Modal: título associado, objetivo pedagógico, motivo, atividade, duração, benefício esperado e intenção; Escape e retorno de foco.
- Feedback: toast role=status e indicação de intenção; não aumenta indicadores.
- Catálogo: linhas compactas, disciplina, duração, disponibilidade e ação.
- Estados vazios/erro: rota desconhecida orienta retorno. Inputs/skeleton/alertas genéricos permanecem como fundação CSS, sem simular carregamento inexistente.

## Acessibilidade e limites
Foco visível, labels persistentes, HTML semântico, alternativa textual de gráfico, texto além de cor, reduced-motion. Contraste dos pares principais calculado e documentado em QA_REPORT. Não equivale a auditoria integral WCAG 2.2 AA. Leitores de tela, zoom e dispositivos físicos ainda exigem avaliação.
