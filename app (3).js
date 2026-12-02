import {studentView,managerView,practiceBody,recordPractice,managerClassBody} from './roles.js';
import {studentTable,skillDetails,studentDetails,trailExtra,panelOptions} from './v2.js';
import {classes,trails,completion,attention,intentionKey,roster} from './data.js';
import {icon,logo,badge,empty} from './components.js';
import {teacherView} from './teacher-view.js';
const app=document.querySelector('#app'),dialog=document.querySelector('#dialog');
let studentClass='5a', studentId=0;
let hiddenPanels=new Set();
let collapsed=false, menuOpen=false, toastTimer;
let classId='5a', intents=new Set(),returnFocus=null;
const c=()=>classes[classId];
const button=(text,action,style='primary')=>`<button class="button ${style}" data-action="${action}">${text}</button>`;
const demo=()=>'<span class="demo-label"><span></span> Ambiente demonstrativo · dados simulados</span>';
function landing(){return `<header class="site-header wrap"><a href="#/" aria-label="Equalis início">${logo()}</a><nav aria-label="Institucional"><a href="#solucao">A solução</a><a href="#como-funciona">Como funciona</a><a href="#impacto">Impacto educacional</a></nav><a class="button primary" href="#/perfis">Experimentar plataforma</a></header><main id="main" tabindex="-1"><section class="hero wrap"><div class="hero-copy"><p class="eyebrow">EDUCAÇÃO CONECTADA. POSSIBILIDADES REAIS.</p><h1>Transformar acesso em <em>aprendizagem.</em></h1><p class="lead">Uma plataforma que conecta estudantes, professores e gestores para construir uma educação mais acessível, orientada por dados e focada na aprendizagem.</p><div class="actions"><a class="button primary" href="#/perfis">Experimentar plataforma</a><a class="button secondary" href="#solucao">Conhecer a solução</a></div><p class="quiet">Sem cadastro. Explore os três ambientes da plataforma.</p></div><div class="product-preview"><div class="preview-top">${logo()}<span>AMBIENTE DOCENTE</span></div><div class="preview-body"><p class="eyebrow">CADA TURMA, UM CAMINHO</p><h2>Olá, professora Ana.</h2><p>Um olhar atento. Um próximo passo.</p><div class="preview-stats"><div><strong>28</strong><span>estudantes</span></div><div><strong>75%</strong><span>conclusão de trilhas</span></div></div><div class="preview-recommend">${icon('spark')}<div><strong>O próximo passo da sua turma</strong><p>Reforce a interpretação de textos com uma atividade curta.</p><span>20 min · Língua Portuguesa</span></div></div><div class="preview-bars"><span>Localizar informações</span><i style="--value:82%"></i><span>Interpretar textos</span><i style="--value:46%"></i></div><small>Visualização ilustrativa · dados simulados</small></div></div></section><div class="brand-line wrap"><span>Trilhas que ensinam.</span><span>Dados que orientam.</span><span>Tecnologia que aproxima.</span></div><section class="section wrap" id="solucao"><p class="eyebrow">UM ECOSSISTEMA DE APRENDIZAGEM</p><h2>Uma plataforma. Três perspectivas.</h2><p class="section-intro">Conexões que colocam a aprendizagem no centro.</p><div class="perspectives">${[['book','Estudantes','Aprenda no seu ritmo.','Trilhas acessíveis para apoiar diferentes caminhos de aprendizagem.'],['users','Professores','Encontre o próximo passo da sua turma.','Mais clareza para planejar, acompanhar e orientar a rotina pedagógica.'],['chart','Gestores','Transforme dados em decisões.','Uma visão da rede para apoiar decisões e acompanhar desigualdades.']].map(([i,t,h,p])=>`<article>${icon(i)}<p class="eyebrow">${t}</p><h3>${h}</h3><p>${p}</p></article>`).join('')}</div></section><section class="workflow section" id="como-funciona"><div class="wrap"><p class="eyebrow">COMO FUNCIONA</p><h2>Aprender é um movimento contínuo.</h2><div class="flow">${['Aprendizagem','Dados','Orientação pedagógica','Decisão','Melhoria contínua'].map((t,i)=>`<div>${icon(['book','chart','spark','flag','layers'][i])}<strong>${t}</strong></div>`).join('')}</div><p>As atividades oferecem sinais para orientar o professor. As decisões pedagógicas ajudam a ajustar os próximos caminhos.</p></div></section><section class="purpose section wrap" id="impacto"><div><p class="eyebrow">EDUCAÇÃO COM PROPÓSITO</p><h2>Oportunidades para aprender.<br>Equidade para avançar.</h2><p>Queremos contribuir para uma educação de qualidade, com atenção às diferenças de acesso e às necessidades de cada turma.</p><p>Alinhada às metas 4.1 e 4.5 da ODS 4, a Equalis propõe apoiar a aprendizagem e reduzir barreiras. São contribuições esperadas, que ainda precisam ser avaliadas em um piloto.</p></div><aside><span class="ods">4</span><h3>Educação de qualidade</h3><p>Acessibilidade desde o início.<br>Dados com responsabilidade.<br>Decisões com contexto.</p>${badge('Impacto esperado · ainda não validado','neutral')}</aside></section><section class="final-cta wrap"><div><p class="eyebrow">CONHEÇA A PRIMEIRA EXPERIÊNCIA</p><h2>O próximo passo começa com você.</h2></div><a class="button light" href="#/perfis">Experimentar plataforma</a></section></main><footer class="wrap"><div>${logo()}<p>Equalis Prototype — V2.1<br>Projeto acadêmico · FIAP · Fase 4</p></div><div><button data-action="accessibility">Acessibilidade</button><button data-action="privacy">Privacidade</button><span>Transformar acesso em aprendizagem.</span></div></footer>`;}
function profiles(){return `<header class="site-header wrap"><a href="#/">${logo()}</a><a href="#/">Voltar ao início</a></header><main id="main" class="profile-page wrap" tabindex="-1"><p class="eyebrow">BEM-VINDO À EQUALIS</p><h1>Como você deseja acessar a Equalis?</h1><p class="lead">Escolha uma perspectiva para conhecer a plataforma.</p><div class="profile-grid">${[['book','Sou estudante.','Aprenda no seu ritmo, com trilhas feitas para apoiar seu caminho.','aluno'],['users','Sou professor(a).','Acompanhe sua turma e encontre o próximo passo pedagógico.','professor'],['chart','Sou gestor(a).','Conecte os dados da escola às decisões pedagógicas.','gestor']].map(([i,t,p,path])=>`<article class="profile-card">${badge('Disponível','blue')}<div class="profile-icon">${icon(i)}</div><h2>${t}</h2><p>${p}</p><a class="button primary" href="#/${path}">Acessar ambiente</a></article>`).join('')}</div>${demo()}<p class="quiet">Nenhum e-mail, senha ou dado pessoal é necessário.</p></main>`;}
function dashboard(route){return teacherView({route,classId,intents,collapsed,menuOpen});}
function showModal(title,body){returnFocus=document.activeElement;dialog.innerHTML=`<div class="modal-head"><span class="eyebrow">EQUALIS · DEMONSTRAÇÃO</span><button class="icon-button" data-action="close" aria-label="Fechar painel">${icon('close')}</button></div><h2 id="dialog-title">${title}</h2>${body}`;if(!dialog.open)dialog.showModal();}
function showTrail(id,recommended=false){const t=trails.find(t=>t.id===id),cl=c(),key=intentionKey(classId,id);showModal(t.name,`<div class="modal-meta">${badge(t.subject)}<span>${icon('clock')} ${t.duration} min</span></div><p>${t.description}</p><h3>Objetivo pedagógico</h3><p>${id==='ler'?'Interpretar sentidos do texto e justificar respostas com pistas da leitura.':id==='problemas'?'Resolver situações-problema e explicar as estratégias utilizadas.':'Reconhecer formas geométricas e comparar suas características.'}</p><div class="modal-callout"><strong>${recommended?'Por que recomendamos?':'Proposta pedagógica'}</strong><p>${recommended?cl.reason:'Uma sequência curta de observação, prática e conversa para apoiar o planejamento docente.'}</p><p>Habilidade: ${recommended?cl.focus:t.id==='ler'?'Interpretar textos':t.id==='problemas'?'Resolver problemas':'Reconhecer formas geométricas'}.</p></div><h3>Uma sequência simples para aplicar</h3><ol class="lesson"><li><strong>Acolher e observar</strong><span>Apresente o tema e escute o que a turma já sabe.</span></li><li><strong>Praticar em conjunto</strong><span>Proponha uma situação curta e converse sobre diferentes respostas.</span></li><li><strong>Retomar e acompanhar</strong><span>Peça que expliquem o raciocínio e identifique o que retomar.</span></li></ol>${trailExtra(t)}<p><strong>Benefício esperado:</strong> apoiar a compreensão com prática orientada. A efetividade ainda deverá ser avaliada.</p><p class="quiet">Turma: ${cl.name}. Registro apenas nesta sessão; não agenda nem aplica a atividade.</p><button class="button primary full" data-apply="${t.id}" ${intents.has(key)?'disabled':''}>${intents.has(key)?'Intenção registrada para esta turma':'Registrar intenção de aplicar'}</button>`);}
function currentRoute() {
  return location.hash.startsWith('#/') ? location.hash.slice(2).split('?')[0] : '';
}

function render() {
  const route = currentRoute();
  if (dialog.open) dialog.close();
  app.innerHTML = route === '' ? landing() : route === 'perfis' ? profiles()
    : ['aluno','aluno-trilhas','aluno-evolucao'].includes(route) ? studentView({route,classId:studentClass,studentId,menuOpen,collapsed})
    : ['gestor','gestor-turmas','gestor-equidade'].includes(route) ? managerView({route,menuOpen,collapsed})
    : ['professor', 'trilhas', 'recomendacao', 'ajuda', 'estudantes'].includes(route) ? dashboard(route)
    : `<main id="main" class="wrap" tabindex="-1">${empty('Página não encontrada', 'Volte ao início para continuar explorando a Equalis.')}<a class="button primary" href="#/">Voltar ao início</a></main>`;
  if(route==='professor') for(const name of hiddenPanels) document.querySelector('.'+name)?.setAttribute('hidden','');
  document.title = `Equalis • ${route === 'perfis' ? 'Escolha seu perfil' : route.startsWith('aluno') ? 'Espaço do estudante' : route.startsWith('gestor') ? 'Espaço do gestor' : route ? 'Espaço do professor' : 'Educação Digital'}`;
}

function setMenu(open) {
  menuOpen = open;
  document.querySelector('.app-layout')?.classList.toggle('menu-open', open);
  document.querySelector('#sidebar')?.classList.toggle('open', open);
  const trigger = document.querySelector('[data-action="menu"]');
  trigger?.setAttribute('aria-expanded', String(open));
  trigger?.setAttribute('aria-label', open ? 'Fechar navegação' : 'Abrir navegação');
  if (trigger) trigger.innerHTML = icon(open ? 'close' : 'menu');
  if (open) document.querySelector('.sidebar .nav-link[aria-current="page"]')?.focus();
  else trigger?.focus();
}

function announce(message) {
  const toast = document.querySelector('#toast');
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add('visible');
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 7000);
}

document.addEventListener('change', event => {
  if(event.target.id==='role-student'){[studentClass,studentId]=event.target.value.split(':');studentId=Number(studentId);render();document.querySelector('#role-student')?.focus();return;}
  if(event.target.id==='v2-result'){for(const row of dialog.querySelectorAll('tbody tr'))row.hidden=!!event.target.value&&row.cells[1].textContent!==event.target.value;return;}
  if (event.target.id !== 'class-select') return;
  classId = event.target.value;
  render();
  document.querySelector('#class-select').focus({ preventScroll: true });
  announce(`Turma alterada para ${c().name}. Indicadores e recomendação atualizados.`);
});

document.addEventListener('click', event => {
  if (event.target.closest('.skip')) {
    event.preventDefault();
    document.querySelector('#main')?.focus();
    return;
  }
  const sameRoute = event.target.closest('a[href^="#/"]');
  if (sameRoute && sameRoute.getAttribute('href') === location.hash) {
    event.preventDefault();
    menuOpen = false;
    render();
    window.scrollTo(0, 0);
    document.querySelector('#main')?.focus({ preventScroll: true });
    return;
  }
  const target = event.target.closest('[data-action],[data-trail],[data-apply]');
  if (!target) return;
  if (target.dataset.trail) return showTrail(target.dataset.trail);
  if (target.dataset.apply) {
    const trail = target.dataset.apply;
    intents.add(intentionKey(classId, trail));
    dialog.close();
    render();
    announce(`Intenção registrada para o ${c().name}. Válida apenas nesta sessão; a atividade ainda não foi aplicada.`);
    const focusTarget = document.querySelector(`[data-trail="${trail}"]`) || document.querySelector('[data-action="recommend"]');
    focusTarget?.focus({ preventScroll: true });
    return;
  }
  switch (target.dataset.action) {
    case 'student-practice': showModal(trails.find(t=>t.id===target.dataset.trailId).name,practiceBody(studentClass,studentId,target.dataset.trailId));break;
    case 'student-answer': {const ok=recordPractice(studentClass,studentId,target.dataset.trailId,Number(target.dataset.option));document.querySelector('#student-feedback').textContent=ok?'Muito bem! Prática concluída.':'Tente novamente, você consegue!';if(ok){const update=()=>{if(currentRoute().startsWith('aluno'))render();};dialog.addEventListener('close',update,{once:true});}break;}
    case 'manager-class': showModal('Detalhes da turma',managerClassBody(target.dataset.class));break;
    case 'students': showModal('Estudantes da turma',studentTable(classId));break;
    case 'pending': showModal('Estudantes sem trilha concluída',studentTable(classId,'pending'));break;
    case 'student': showModal('Perfil do estudante',studentDetails(classId,Number(target.dataset.student)));break;
    case 'skill': showModal('Detalhamento da habilidade',skillDetails(classId,Number(target.dataset.skill)));break;
    case 'metric': {const k=Number(target.dataset.metric);if(k===0)showModal('Estudantes da turma',studentTable(classId));if(k===1)showModal('Estudantes com trilha concluída',studentTable(classId,'completed')+'<button class="button secondary" data-action="pending">Ver pendentes</button>');if(k===2)showModal('Trilhas aplicadas no mês',trails.slice(0,c().paths).map(t=>`<p><button class="text-button" data-trail="${t.id}">${t.name}</button></p>`).join(''));if(k===3)showModal('Questões por índice de erros',c().skills.map(([name,v],i)=>({name,i,errors:roster(classId).filter(s=>s.results[i].status==='Errou').length})).sort((a,b)=>b.errors-a.errors).map(x=>`<p><button class="text-button" data-action="skill" data-skill="${x.i}">${x.name} — ${x.errors} erros (${Math.round(x.errors/c().students*100)}%)</button></p>`).join(''));break;}
    case 'guide': showModal('Guia rápido de primeiro acesso','<ol class="lesson"><li>Selecione a turma no cabeçalho.</li><li>Abra um indicador para investigar os resultados.</li><li>Consulte o perfil de um estudante e seu histórico.</li><li>Explore uma trilha e experimente uma atividade.</li><li>Registre a intenção de aplicar e personalize seu painel.</li></ol>');break;
    case 'customize': showModal('Personalizar painel',panelOptions.map(([key,label])=>`<label class="v2-check"><input type="checkbox" value="${key}" ${hiddenPanels.has(key)?'':'checked'}> ${label}</label>`).join('')+'<button class="button primary" data-action="save-panels">Salvar preferências</button>');break;
    case 'save-panels': hiddenPanels=new Set([...dialog.querySelectorAll('input:not(:checked)')].map(x=>x.value));dialog.close();render();announce('Painel atualizado nesta sessão.');break;
    case 'quiz': document.querySelector('#quiz-feedback').textContent=target.dataset.answer==='true'?'Correto! Boa escolha.':'Tente novamente. Observe as pistas da questão.';break;
    case 'close': dialog.close(); break;
    case 'recommend': showTrail(classId === '5a' ? 'ler' : 'problemas', true); break;
    case 'menu': setMenu(!menuOpen); break;
    case 'menu-close': setMenu(false); break;
    case 'collapse':
      collapsed = !collapsed;
      document.querySelector('.app-layout').classList.toggle('is-collapsed', collapsed);
      target.setAttribute('aria-expanded', String(!collapsed));
      target.setAttribute('aria-label', `${collapsed ? 'Expandir' : 'Recolher'} menu lateral`);
      target.title = `${collapsed ? 'Expandir' : 'Recolher'} menu lateral`;
      break;
    case 'support':
      showModal('Antes de retomar, escute a turma', `<p>${c().students - c().completed} de ${c().students} estudantes ainda não concluíram uma trilha no cenário simulado.</p><ul class="lesson"><li>Verifique se houve dificuldade de conexão ou acesso ao dispositivo.</li><li>Considere leitura compartilhada e atividades impressas.</li><li>Converse de forma reservada, sem rankings ou exposição individual.</li></ul><p>Orientação demonstrativa. Não é um diagnóstico individual.</p>`);
      break;
    case 'privacy':
      showModal('Privacidade desde o início', '<p>Este protótipo utiliza somente dados fictícios. Não solicita dados pessoais, não cadastra menores e não transmite intenções para serviços externos.</p><p>As intenções ficam na memória da aba e desaparecem ao recarregar. Não há rastreadores, autenticação real ou IA conectada.</p><p>Uma implantação real exige definição de finalidade, base legal, retenção, controles de acesso e proteção específica de crianças e adolescentes. Não declaramos conformidade integral com a LGPD.</p>');
      break;
    case 'accessibility':
      showModal('Uma experiência para mais pessoas', '<p>Você pode navegar por teclado, usar o link “Pular para o conteúdo”, consultar os dados dos gráficos em tabela e fechar painéis com Escape.</p><p>A interface inclui foco visível, descrições textuais e suporte à preferência por movimento reduzido. A WCAG 2.2 AA orienta o desenvolvimento; ainda é necessária auditoria com tecnologias assistivas.</p>');
      break;
  }
});

dialog.addEventListener('close', () => { if (returnFocus?.isConnected) returnFocus.focus({ preventScroll: true }); });
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuOpen && !dialog.open) setMenu(false);
});
matchMedia('(max-width: 800px)').addEventListener('change', () => {
  if (menuOpen) setMenu(false);
});
window.addEventListener('hashchange', () => {
  if (['#solucao', '#como-funciona', '#impacto'].includes(location.hash)) {
    if (!document.querySelector('.hero')) render();
    document.querySelector(location.hash)?.scrollIntoView();
    return;
  }
  menuOpen = false;
  render();
  window.scrollTo(0, 0);
  document.querySelector('#main')?.focus({ preventScroll: true });
});
render();
// Keep keyboard navigation inside the mobile drawer while it overlays the page.
document.addEventListener('keydown', event => {
  if (event.key !== 'Tab' || !menuOpen || dialog.open) return;
  const controls = [document.querySelector('[data-action="menu"]'), ...document.querySelectorAll('.sidebar a[href]')];
  const current = controls.indexOf(document.activeElement);
  event.preventDefault();
  controls[(current + (event.shiftKey ? -1 : 1) + controls.length) % controls.length]?.focus();
});
document.addEventListener('keydown', event => {
  if(event.key === 'Escape') document.querySelectorAll('.tooltip').forEach(item => item.classList.add('dismissed'));
});
document.addEventListener('focusin', event => event.target.closest('.tooltip')?.classList.remove('dismissed'));
document.addEventListener('pointerover', event => {
  const item=event.target.closest('.tooltip');
  if(item && !item.contains(event.relatedTarget)) item.classList.remove('dismissed');
});
