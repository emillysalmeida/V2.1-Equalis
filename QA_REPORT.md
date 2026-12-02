# Verificações técnicas — 01/12/2026
## Build
`npm run build`: aprovado. Copia os módulos, CSS, HTML e marca para dist/. Projeto estático, sem compilação de framework.

## Lint / sintaxe
`npm run lint`: aprovado. Executa node --check em app.js, data.js e components.js. Trata-se de checagem de sintaxe, não de lint semântico completo.

## Typecheck
Não aplicável: JavaScript sem TypeScript. A arquitetura existente foi mantida; não afirmar que tsc foi executado.

## Testes automatizados
3/3 aprovados com node:test: cálculo de conclusão; coerência entre atenção/recomendação/catálogo e denominadores; isolamento e idempotência de chaves de intenção.

## Navegação e interações no navegador
Verificados via navegador integrado:
- Landing → seleção → docente; perfis futuros desabilitados.
- Abrir recomendação e conferir motivo/tempo/habilidade.
- Registrar intenção; confirmação e badge atualizados.
- Trocar para B: 25 estudantes, 60% conclusão, 2 trilhas, dificuldade em problemas; intenção de A não aparece em B.
- Reabrir trilha registrada: botão de registro desabilitado.
- Recarregar: estado em memória reiniciado.
- Catálogo e modal em largura mobile.
- Menu mobile e retorno à seleção de perfil.
- Escape fecha modal e devolve foco ao botão “Ver recomendação”.
- Expansão da tabela, valores iguais às barras.
- Tooltip visível ao focar/clicar seu botão.
- Logs de console consultados após navegação: nenhuma entrada de erro capturada.

## Responsividade
Landing, seleção de perfil e painel foram medidos nas cinco larguras solicitadas. Nenhum scrollWidth maior que innerWidth.

| Viewport | Painel: largura conteúdo | Landing: largura conteúdo | Perfis: largura conteúdo |
|---|---|---|---|
| 360 | 345 | 345 | 345 |
| 390 | 375 | 375 | 375 |
| 768 | 753 | 753 | 753 |
| 1024 | 1009 | 1009 | 1024 |
| 1440 | 1425 | 1425 | 1440 |
A diferença de 15 px corresponde à barra de rolagem vertical. Capturas do painel foram inspecionadas nas cinco larguras; landing inspecionada em desktop e 360; catálogo e modal inspecionados em 360. Não equivale a teste em dispositivos físicos.

## Ajustes decorrentes da inspeção
Corrigido fechamento de elemento no menu lateral que fazia itens se agruparem e causava rolagem interna. Foco de entrada passou a preservar posição do cabeçalho. Navegação recolhida fica invisível também para teclado. Link de salto não altera a rota da aplicação.

## Limitações
Auditoria completa WCAG 2.2 AA, contraste automatizado, leitores de tela, zoom 200/400%, dispositivos físicos, navegadores adicionais e pesquisa com usuários ainda pendentes. Não há teste de impacto ou validação pedagógica real. Skeleton, input genérico e erro são estilos de fundação sem fluxo assíncrono nesta versão.

A primeira tentativa de prévia falhou por restrição de socket do ambiente; reiniciar o servidor com permissão de execução adequada resolveu. A verificação de UI foi então realizada, não ficou bloqueada.

# Revisão V1.2 — 01/12/2026
Refinamento anterior à validação com usuários. Os registros V1.0 acima permanecem como histórico.

## Build
Aprovado com npm run build. Saída inclui teacher.css e teacher-view.js além dos arquivos anteriores.

## Lint / sintaxe
Aprovado com npm run lint: node --check em app.js, data.js, components.js e teacher-view.js. Não é análise semântica ESLint.

## Typecheck
Não disponível: projeto JavaScript sem TypeScript. Não executado nem declarado como aprovado.

## Testes automatizados
3/3 testes node:test aprovados: cálculo de conclusão, coerência dos cenários e isolamento/idempotência de intenção. data.js manteve SHA-256 AB4D91B5612BD781B1BFBC8F03D4B3D0424FC4E3542E0BEC756274987767D6BE, idêntico ao registrado antes da revisão.

## Revisão visual e responsividade
Navegador integrado com overrides de viewport. Capturas inspecionadas em todas as sete larguras. Sem largura de documento maior que viewport.

| Viewport (px) | Conteúdo (px) | Resultado |
|---|---|---|
| 360 | 345 | Sem overflow horizontal |
| 390 | 375 | Sem overflow horizontal |
| 768 | 753 | Sem overflow horizontal |
| 1024 | 1009 | Sem overflow horizontal |
| 1366 | 1351 | Sem overflow horizontal |
| 1440 | 1425 | Sem overflow horizontal |
| 1920 | 1905 | Sem overflow horizontal |

A diferença de 15 px é a barra de rolagem vertical. Sidebar sem overflow interno em 1440 e 1920 nas alturas testadas. Mantida rolagem acessível em telas baixas. Grid 12 colunas, quatro métricas desktop, duas colunas em telas menores. Capturas salvas: screenshots/dashboard-desktop-v1.2.jpg (página inteira) e screenshots/dashboard-mobile-v1.2.jpg (viewport 390 × 1000).

## Fluxos funcionais
- Landing → perfis → professor; dois perfis futuros desabilitados; retorno à landing e âncora A solução.
- Sidebar recolhe/expande; links mantêm nomes acessíveis; um item ativo na página Próximo Passo.
- Recomendação tem página própria e detalhes; objetivo pedagógico, motivo, habilidade e duração presentes.
- Registro de intenção confirma turma, fecha modal e não reabre automaticamente; duplicidade desabilitada.
- Troca A → B altera evidência 46% → 40%, disciplina e duração; intenção de A não aparece em B.
- Catálogo mobile, trilha de matemática, registro de intenção e badge corretos.
- Menu mobile abre, Escape fecha, foco retorna ao acionador; Tab do último link retorna ao controle de fechar.
- Escape no modal retorna ao botão Ver recomendação.
- Tooltip aparece no foco e desaparece com Escape.
- Tabela expandida reproduz 82%, 46%, 68%, 89% do cenário A.
- Ajuda e modais Privacidade/Acessibilidade funcionais.
- Console consultado ao fim dos fluxos: nenhuma entrada de erro capturada.

## Contraste técnico dos pares principais
Cálculo por luminância relativa, sem constituir auditoria integral.

| Uso | Par | Razão |
|---|---|---|
| Texto principal | #172B4D / #FFFFFF | 14,10:1 |
| Texto secundário no painel | #64748B / #FFFFFF | 4,76:1 |
| Metadados sobre fundo geral | #5B6D85 / #F5F7FA | 4,93:1 |
| Texto da recomendação | #4B6581 / #EDF5FD | 5,49:1 |
| Texto de atenção | #8A5900 / #FFFFFF | 5,98:1 |
| Navegação ativa | #0E5BA2 / #EAF3FD | 6,17:1 |
| Botão principal | #FFFFFF / #08265B | 14,60:1 |
| Barra azul | #3181BF / #EFF3F8 | 3,75:1 |

A barra âmbar inicial tinha 2,66:1 e foi escurecida para #AD771B; os valores e o texto de atenção permanecem disponíveis independentemente de cor. Controles primários de 44 px ou mais, com foco visível. Labels de turma mantidos por aria-label mesmo no mobile.

## Limites
Não houve teste com usuários, leitores de tela, dispositivos físicos, todos os navegadores, zoom 200/400% ou auditoria completa WCAG. Não afirmar conformidade integral ou impacto educacional. Próximo passo: aprovar protocolo, congelar a versão de teste separadamente e coletar evidências reais.
