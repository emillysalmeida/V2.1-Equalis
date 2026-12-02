# Requisitos e aceitação
## Escopo entregue
Landing institucional; seleção de perfil; painel docente; duas turmas; quatro indicadores; recomendação por cenário; modal de trilha; intenção em memória por turma; catálogo demonstrativo de três atividades; ajuda; navegação responsiva; nove documentos solicitados e relatório de QA.

## Critérios verificáveis
1. CTA da landing abre perfis; somente docente tem acesso habilitado.
2. Trocar turma atualiza matrícula, conclusão, aplicações, habilidades e recomendação.
3. Conclusão = estudantes com ao menos uma trilha concluída / matriculados no cenário.
4. Recomendar não usa IA. Intenção não aumenta conclusão, aplicações ou acertos.
5. Registro duplicado é impedido; intenções de A não aparecem em B; reset ocorre no reload.
6. Logo original deve manter proporção e legibilidade.
7. Dados e perfil são identificados como fictícios; nenhum dado pessoal é coletado.
8. Modal deve fechar por botão e Escape, mantendo foco no fluxo.
9. Conteúdo deve caber em 360, 390, 768, 1024 e 1440 px; pendências empíricas em QA_REPORT.
10. Build e sintaxe devem passar; nenhum resultado acadêmico é inventado.

## Fora do escopo / futuro
Autenticação, backend, cadastro, portal estudante/gestor, gestão integral de turmas, envio de atividades, relatórios, notificações, IA e decisões reais. Planejar modo leve e arquitetura de integração só após medir necessidades. Rotas por perfil podem futuramente receber serviços e políticas de acesso; o seletor atual não é segurança.

## Dados futuros
Separar schoolId/classId/skillId/trailId, denominadores e período. Para KR3, registrar avaliação anterior/posterior comparável; para KR2, professores elegíveis e aplicações efetivas; para KR4, decisão registrada e representante elegível. Agregações atuais não bastam.

## Revisão V1.2 — requisitos de navegação
Indicadores voltam ao início; recomendação contém evidência explícita; sidebar branca recolhível, sem módulos futuros na lista principal; página Próximo Passo separada de Visão geral. O caminho #/recomendacao apresenta uma página e um botão de detalhes, sem abertura automática do modal. A validação real ainda não ocorreu.
