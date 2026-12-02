# Registro de decisões
Data: 01/12/2026. Versão: Equalis Prototype — V1.0.

| Decisão | Justificativa | Alternativa / limite |
|---|---|---|
| Novo diretório equalis/ | Raiz é projeto N1 independente e deve ser preservada | Substituir raiz destruiria contexto útil |
| HTML/CSS/JS modular sem dependências | Manter arquitetura estática existente, suficiente para validação local | Next/React/TS indicados se vazio; migração futura se integração justificar |
| Rotas hash | Navegação direta em hospedagem estática sem rewrites | App Router não necessário nesta etapa |
| Logo original em fundo claro | Legibilidade e fidelidade à marca | Não criada versão negativa |
| Fonte de sistema | Sem arquivos fornecidos nem chamadas externas | Manrope/Inter opcionais locais após licenciamento |
| SVG lineares inline | Pacote pequeno sem instalação externa | Não usar logo como ícone genérico; Lucide era preferência, não requisito absoluto |
| Barras CSS e tabela | Simples, acessíveis e escala comum | Recharts sem necessidade para quatro barras fixas |
| Estado em memória | Minimização e escopo demonstrativo | Persistência e backend fora do escopo |
| Duas turmas fixas | Testar mudança coerente e isolamento | Sem números aleatórios |
| Atenção abaixo de 60% | Regra ilustrativa do cenário, explicitada | Não é redefinição do KR3 |
| Sem publicação remota nesta entrega de repositório | Foco em execução local e preservação dos arquivos | Hospedagem e audiência devem ser definidas em etapa própria |

## Aprovações futuras
Protocolo de pesquisa e retenção; qualquer revisão de KR; versão monocromática da marca; expansão para portais completos e integrações reais. Nenhuma revisão de KR ou adaptação da marca foi feita.

## Referências disponíveis
Solicitação integral e duas imagens: logo oficial e dashboard conceitual. Não foram fornecidos documentos originais das fases 2/3; as definições transcritas pelo usuário foram preservadas. Raiz N1 inspecionada (HTML, CSS, JS, contexto, README, assets e inventário); ZIP anterior e imagens temporárias não são fontes Equalis e não foram alterados.

## Revisão V1.1 — autorização da marca
O usuário solicitou explicitamente logo branca sobre o novo menu azul. Aplicado filtro CSS brightness(0) invert(1) exclusivamente à logo da sidebar; o arquivo original, proporções e demais aplicações coloridas permanecem preservados. A aprovação anterior pendente de versão negativa foi resolvida para essa aplicação.

## Publicação autorizada — 01/12/2026
Usuário solicitou envio para gabiaguiarl/Equalis e hospedagem em GitHub Pages. Publicado somente o projeto Equalis, na branch main e pasta raiz, com .nojekyll. Repositório N1 e seu remote foram preservados. Esta decisão substitui a entrega exclusivamente local registrada anteriormente.

## Refinamento V1.2 — 01/12/2026
Solicitação atual determina sidebar branca e logo original; substitui a direção visual V1.1. Apenas módulos implementados permanecem na navegação. Informações futuras migram para Ajuda. Recomendação tem página própria e modal de detalhes; eliminar abertura automática evita reabertura após registrar intenção.

A V1.1 foi preservada no Git antes de alterações, tag v1.1-pre-refinamento em a891daf. Novo módulo teacher-view.js separa apresentação docente das interações de app.js. teacher.css concentra regras atuais do painel sem acumular a revisão V1.1. Dados, KRs e hipóteses não foram alterados.

Grid 12 colunas e cores restritas a significado visam facilitar leitura e priorização. São decisões de design a testar; não resultados de validação. Versão do futuro teste deve ser congelada separadamente.
