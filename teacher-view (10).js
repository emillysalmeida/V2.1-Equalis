import { studentTable } from './v2.js';
import { classes, trails, completion, attention, intentionKey } from './data.js';
import { icon, logo, badge, tip } from './components.js';

const routes = { professor: 'Visão geral', estudantes: 'Estudantes', trilhas: 'Trilhas de aprendizagem', recomendacao: 'Próximo Passo Equalis', ajuda: 'Ajuda' };
const method = 'O gráfico de barras horizontais facilita a comparação entre habilidades e a identificação de prioridades pedagógicas.';
const navigation = [
  ['PRINCIPAL', [['home', 'Visão geral', 'professor'], ['layers', 'Trilhas de aprendizagem', 'trilhas']]],
  ['ACOMPANHAMENTO', [['users', 'Estudantes', 'estudantes'], ['spark', 'Próximo Passo Equalis', 'recomendacao']]],
  ['SUPORTE', [['help', 'Ajuda', 'ajuda']]]
];

export function teacherView({ route, classId, intents, collapsed, menuOpen }) {
  const cl = classes[classId];
  const content = route === 'trilhas' ? catalog(cl, classId, intents)
    : route === 'estudantes' ? `<div class="page-heading"><div><h1>Estudantes da turma</h1><p>Acompanhamento individual demonstrativo</p></div></div><section class="panel">${studentTable(classId)}</section>`
    : route === 'ajuda' ? help()
    : route === 'recomendacao' ? recommendationPage(cl, classId, intents)
    : overview(cl, classId, intents);
  return `<div class="app-layout ${collapsed ? 'is-collapsed' : ''} ${menuOpen ? 'menu-open' : ''}">
    <aside class="sidebar ${menuOpen ? 'open' : ''}" id="sidebar" aria-label="Navegação docente">
      <a class="sidebar-brand" href="#/" aria-label="Equalis — página inicial">${logo()}</a>
      <div class="workspace-label">ESPAÇO DO PROFESSOR</div>
      <nav aria-label="Plataforma">${navigation.map(([group, items]) => `<div class="nav-group"><p>${group}</p>${items.map(([symbol, label, path]) => `
        <a href="#/${path}" class="nav-link ${route === path ? 'active' : ''}" aria-label="${label}" title="${label}" ${route === path ? 'aria-current="page"' : ''}>
          ${icon(symbol)}<span>${label}</span>
        </a>`).join('')}</div>`).join('')}</nav>
      <div class="sidebar-note">${icon('book')}<p>Trilhas que ensinam.<br>Dados que orientam.</p></div>
      <div class="sidebar-bottom"><span class="avatar" aria-hidden="true">A</span><div><strong>Professora Ana</strong><small>Perfil demonstrativo</small></div><a href="#/perfis" class="icon-button" aria-label="Trocar perfil" title="Trocar perfil">${icon('out')}</a></div>
    </aside>
    <button class="menu-scrim" data-action="menu-close" aria-label="Fechar navegação" tabindex="-1"></button>
    <div class="workspace">
      <header class="app-header">
        <div class="header-start">
          <button class="icon-button collapse-button" data-action="collapse" aria-label="${collapsed ? 'Expandir' : 'Recolher'} menu lateral" aria-controls="sidebar" aria-expanded="${!collapsed}" title="${collapsed ? 'Expandir' : 'Recolher'} menu lateral">${icon('panel')}</button>
          <button class="icon-button menu-button" data-action="menu" aria-label="${menuOpen ? 'Fechar' : 'Abrir'} navegação" aria-controls="sidebar" aria-expanded="${menuOpen}">${icon(menuOpen ? 'close' : 'menu')}</button>
          <nav class="breadcrumb" aria-label="Localização"><span>Professor</span><span aria-hidden="true">/</span><strong aria-current="page">${routes[route]}</strong></nav>
        </div>
        <label class="class-select" for="class-select"><span>Turma</span><select id="class-select" aria-label="Turma">${Object.entries(classes).map(([id, item]) => `<option value="${id}" ${id === classId ? 'selected' : ''}>${item.name} · ${item.period}</option>`).join('')}</select></label>
      </header>
      <main id="main" class="dashboard-main" tabindex="-1">
        <div class="demo-row"><span class="demo-label">${icon('info')} Dados simulados para demonstração</span><span class="stage-label">PROTÓTIPO ACADÊMICO</span></div>
        ${content}
      </main>
      <div class="app-foot"><span>Equalis Prototype · V2.1</span><span>Evolução após validação com usuários</span></div>
    </div>
  </div>`;
}

function metrics(cl) {
  const items = [
    ['users', 'Estudantes da turma', cl.students, 'Matriculados nesta turma', 'Quantidade fictícia de estudantes matriculados na turma selecionada.'],
    ['chart', 'Conclusão das trilhas', completion(cl) + '%', `${cl.completed} de ${cl.students} estudantes`, 'Estudantes que concluíram ao menos uma trilha no mês / estudantes da turma. Não mede avanço de aprendizagem.'],
    ['layers', 'Trilhas aplicadas no mês', cl.paths, 'Aplicações no cenário simulado', 'Trilhas distintas aplicadas nesta turma no mês do cenário. Não equivale à taxa de docentes do KR2.'],
    ['flag', 'Habilidades em atenção', attention(cl), 'Reforço recomendado', 'Habilidades com menos de 60% de acerto na atividade simulada. Referência ilustrativa, diferente do KR3 de avanço de aprendizagem.']
  ];
  return `<section class="metrics" aria-label="Indicadores da turma">${items.map(([symbol, label, value, context, definition], i) => `
    <article class="metric ${i === 3 ? 'metric-attention' : ''}">
      <div class="metric-label"><span>${label}</span>${tip(definition)}</div>
      <div class="metric-value"><strong>${value}</strong><span class="metric-icon">${icon(symbol)}</span></div>
      <p class="metric-context">${i === 3 ? icon('alert') : ''}${context}</p><button class="text-button" data-action="metric" data-metric="${i}">Ver detalhes</button>
    </article>`).join('')}</section>`;
}

function recommendation(cl, classId, intents) {
  const focusValue = cl.skills.find(([name]) => name === cl.focus)[1];
  const registered = intents.has(intentionKey(classId, classId === '5a' ? 'ler' : 'problemas'));
  return `<section class="recommendation" aria-labelledby="recommend-title">
    <div class="recommend-symbol">${icon('spark')}</div>
    <div class="recommend-copy">
      <p class="eyebrow">PRÓXIMO PASSO EQUALIS <span>· Cenário demonstrativo</span></p>
      <h2 id="recommend-title">Reforce ${classId === '5a' ? 'a interpretação de textos' : 'a resolução de problemas'}.</h2>
      <p>A turma apresentou <strong>${focusValue}% de acertos</strong> nessa habilidade, abaixo da referência ilustrativa de 60%.</p>
      <div class="recommend-meta"><span>${icon('book')} ${cl.subject}</span><span>${icon('clock')} ${cl.duration} min</span>${registered ? `<span class="registered">${icon('check')} Intenção registrada</span>` : ''}</div>
    </div>
    <button class="button primary" data-action="recommend">Ver recomendação</button>
  </section>`;
}

function skillChart(cl) {
  return `<section class="panel skill-panel" aria-labelledby="skills-title">
    <div class="panel-heading"><div><h2 id="skills-title">Desempenho por habilidade</h2><p>Acertos na atividade demonstrativa</p></div>${tip(method)}</div>
    <div class="chart" role="group" aria-label="${cl.skills.map(([name, value]) => `${name}: ${value}%`).join('; ')}. Escala de zero a cem por cento. Referência ilustrativa de atenção: 60%.">
      ${cl.skills.map(([name, value], k) => `<div class="bar-row"><div class="bar-label"><span>${name}${value < 60 ? '<small>Reforço recomendado</small>' : ''}</span><button class="text-button" data-action="skill" data-skill="${k}">Detalhar</button><strong class="${value < 60 ? 'attention-value' : ''}">${value}%</strong></div><div class="bar-track"><span class="bar ${value < 60 ? 'attention' : ''}" style="width:${value}%"></span><i aria-hidden="true"></i></div></div>`).join('')}
      <div class="chart-axis" aria-hidden="true"><span>0%</span><span>20%</span><span>40%</span><span>60%</span><span>80%</span><span>100%</span></div>
    </div>
    <div class="chart-legend"><span><i></i> Acertos</span><span><i class="legend-attention"></i> Atenção</span><span class="reference-legend"><b>┆</b> Referência: 60%</span></div>
    <details class="data-details"><summary>Consultar dados e definição</summary><p>Percentual de estudantes que acertaram o item de cada habilidade. Não há comparação antes/depois. A referência de 60% é ilustrativa e não corresponde ao KR3 do piloto.</p><table><caption>Dados simulados · ${cl.name}</caption><thead><tr><th scope="col">Habilidade</th><th scope="col">Acertos</th></tr></thead><tbody>${cl.skills.map(([name, value]) => `<tr><th scope="row">${name}</th><td>${value}%</td></tr>`).join('')}</tbody></table></details>
  </section>`;
}

function alerts(cl, classId, intents) {
  const count = [...intents].filter(key => key.startsWith(classId + ':')).length;
  return `<section class="panel attention-panel" aria-labelledby="attention-title">
    <div class="panel-heading"><div><h2 id="attention-title">Atenção pedagógica</h2><p>Onde concentrar o próximo cuidado</p></div></div>
    <article class="attention-item"><span class="alert-icon amber">${icon('alert')}</span><div><strong>${cl.focus}</strong><p>Retome a habilidade com uma atividade curta e orientada.</p><button class="text-button" data-action="recommend">Ver proposta de reforço</button></div></article>
    <article class="attention-item"><span class="alert-icon blue">${icon('users')}</span><div><strong>${cl.students - cl.completed} estudantes ainda não concluíram</strong><p>Considere as condições de acesso antes de planejar a retomada.</p><button class="text-button" data-action="support">Orientações de acompanhamento</button><br><button class="text-button" data-action="pending">Ver estudantes pendentes</button></div></article>
    ${count ? `<div class="intention-status" role="status">${icon('check')}<span>${count === 1 ? '1 intenção de aplicação registrada' : `${count} intenções de aplicação registradas`}<small>Registro local desta sessão, ainda não aplicado.</small></span></div>` : ''}
  </section>`;
}

function overview(cl, classId, intents) {
  return `<div class="page-heading"><div><h1>Olá, professora Ana.</h1><p>Um olhar para a turma. Clareza para o próximo passo.</p></div><div class="v2-actions"><button class="button secondary" data-action="guide">Guia rápido</button><button class="button secondary" data-action="customize">${icon('settings')} Personalizar painel</button><a class="button secondary" href="#/trilhas">${icon('layers')} Explorar trilhas</a></div></div>
    <div class="dashboard-grid">
      ${metrics(cl)}
      ${recommendation(cl, classId, intents)}
      ${skillChart(cl)}
      ${alerts(cl, classId, intents)}
      <section class="panel recent-panel"><div class="panel-heading"><div><h2>Trilhas para os próximos encontros</h2><p>Atividades disponíveis para o seu planejamento</p></div><a class="text-link" href="#/trilhas">Ver catálogo</a></div>${trailList(classId, intents)}</section>
    </div>`;
}

function trailList(classId, intents) {
  return `<div class="trail-list">${trails.map(trail => {
    const registered = intents.has(intentionKey(classId, trail.id));
    return `<article class="trail-row"><span class="trail-icon">${icon('book')}</span><div class="trail-title"><h3>${trail.name}</h3><span>${trail.subject}</span></div><span class="duration">${icon('clock')} ${trail.duration} min</span>${badge((registered ? icon('check') : '') + (registered ? 'Intenção registrada' : 'Disponível'), registered ? 'green' : 'neutral')}<button class="button secondary" data-trail="${trail.id}" aria-label="Ver trilha: ${trail.name}">Ver trilha</button></article>`;
  }).join('')}</div>`;
}

function catalog(cl, classId, intents) {
  return `<div class="page-heading"><div><h1>Trilhas de aprendizagem</h1><p>Atividades curtas para preparar os próximos encontros.</p></div></div><section class="panel catalog-panel">${trailList(classId, intents)}</section><p class="quiet">Catálogo demonstrativo. Registrar uma intenção não aplica nem agenda a atividade.</p>`;
}

function recommendationPage(cl, classId, intents) {
  return `<div class="page-heading"><div><h1>Próximo Passo Equalis</h1><p>Da observação da turma a uma possibilidade de ação.</p></div></div>${recommendation(cl, classId, intents)}<section class="panel reasoning-panel"><h2>Uma sugestão com contexto</h2><p>${cl.reason} A proposta trabalha a habilidade “${cl.focus}” com prática orientada e conversa em grupo.</p><h3>O que considerar antes de aplicar</h3><p>Observe o que a turma já sabe, os recursos disponíveis e as condições de acesso. Adapte a atividade ao contexto pedagógico.</p><p class="quiet">Recomendação programada para este cenário fictício, sem inteligência artificial. A contribuição educacional ainda precisa ser avaliada.</p></section>`;
}

function help() {
  return `<div class="page-heading"><div><h1>Ajuda para sua rotina</h1><p>Orientações para explorar a experiência demonstrativa.</p></div></div><section class="panel help-panel">${[
    ['Como trocar a turma?', 'Use o seletor no cabeçalho. Indicadores, recomendação e intenções acompanham a turma selecionada.'],
    ['Como preparar uma atividade?', 'Abra “Ver recomendação” ou explore o catálogo. Leia a proposta e registre sua intenção de aplicar.'],
    ['O que fica salvo?', 'As intenções ficam somente na memória desta aba e são apagadas ao recarregar. Não há cadastro ou dados pessoais reais.'],
    ['Quais módulos estão previstos?', 'O acompanhamento individual está disponível no ambiente docente. Gestão completa e portais de estudante e gestor permanecem previstos para próximas etapas.'],
    ['Esses números representam resultados reais?', 'Não. Os cenários são fixos e simulados. Acertos na atividade, conclusão de trilhas e avanço de aprendizagem são indicadores diferentes. Nenhum impacto educacional foi comprovado.']
  ].map(([question, answer]) => `<details><summary>${question}</summary><p>${answer}</p></details>`).join('')}<div class="actions"><button class="button secondary" data-action="privacy">Privacidade</button><button class="button secondary" data-action="accessibility">Acessibilidade</button></div></section>`;
}

