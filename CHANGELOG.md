# Changelog
## V1.0 — 01/12/2026
- Criado projeto Equalis independente, preservando N1.
- Aplicada marca original e identidade azul, com layouts responsivos.
- Landing, perfis, painel docente, catálogo, ajuda e recomendação.
- Cenários A/B, indicadores definidos, barras e tabela textual.
- Registro idempotente de intenção por turma em memória, feedback e modal.
- Menus futuros identificados, privacidade e acessibilidade documentadas.
- Scripts locais de servidor, build, sintaxe e três testes de invariantes.
- Documentos acadêmicos e plano de validação sem resultados fictícios.

Preservação: pacote equalis-prototype-v1.0.zip com fonte e build, criado após verificações. Comparações futuras devem usar esta versão e registrar evidência real antes/depois. Não foram criados commits ou tags no repositório do usuário.

## V1.1 — revisão visual a pedido do usuário
- Reorganizado painel com atalhos para encontrar trilha, planejar reforço e acompanhar turma; recomendação antes dos indicadores.
- Aplicadas superfícies azul, roxa e verde nos atalhos, menu azul institucional e âmbar para atenção.
- Aumentados textos, controles e áreas de toque; preservados texto e ícone como alternativas à cor.
- Logo branca no menu azul explicitamente autorizada pelo usuário. Implementada com filtro CSS apenas na sidebar, sem alterar o PNG original; removido bloco branco.
- Atalhos de reforço e acompanhamento verificados no navegador; larguras 360, 390, 768, 1024 e 1440 sem overflow de página. Console consultado sem erros.
- V1.0 preservada no pacote original.

## V1.2 — refinamento premium anterior à validação — 01/12/2026
Problemas observados: sidebar escura dominante, atalhos decorativos redundantes, indicadores secundários na ordem visual, recomendação desproporcional, módulos futuros poluindo navegação, caminho de recomendação exibindo o mesmo painel e reabrindo modal após registro.

Alterações: sidebar branca recolhível com marca original; header compacto sem perfil duplicado; indicadores no início; grid 12 colunas; recomendação azul suave com evidência visível; escala 0–100% no gráfico; cores semânticas; listas de trilhas uniformes; página própria de Próximo Passo; módulos futuros explicados na Ajuda.

Justificativas: reduzir disputa visual, tornar evidência/decisão explícitas, preservar reconhecimento dos controles e diminuir navegação sem propósito. Não são melhorias educacionais comprovadas.

Funcionalidades preservadas: duas turmas e dados fixos, catálogo, modal, intenção por turma sem duplicação, retorno aos perfis, ajuda, privacidade, tabela e tooltips. H1–H4, KRs e ODS 4 preservados. data.js não foi modificado.

Acessibilidade: label da turma mantido no mobile, ciclo de foco no menu, Escape e retorno ao acionador, tooltips dispensáveis, pares principais de contraste verificados; barra âmbar escurecida.

Organização técnica: composição docente isolada em teacher-view.js; estilos em teacher.css. Removidos overrides V1.1 e a montagem por recortes de HTML. Build inclui os novos arquivos.

Controle: baseline V1.1 preservada pela tag Git v1.1-pre-refinamento, commit a891daf. V1.2 identificada como pré-validação. A versão de testes reais deverá receber identificação própria depois de aprovado o protocolo. Capturas locais em docs/screenshots.

Limitações e pendências: nenhuma pesquisa com usuários realizada, sem auditoria completa WCAG, sem dispositivos físicos ou teste longitudinal. Responsividade e fluxos técnicos detalhados em QA_REPORT.

## V2.0

Evolução após feedbacks: ver [V2_FEEDBACK.md](V2_FEEDBACK.md).
