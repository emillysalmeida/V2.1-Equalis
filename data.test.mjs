import test from 'node:test';import assert from 'node:assert/strict';import {classes,completion,attention,intentionKey,trails} from '../data.js';
test('Conclusão usa estudantes elegíveis, sem confundir acertos',()=>{assert.equal(completion(classes['5a']),75);assert.equal(completion(classes['5b']),60);});
test('Cenários têm atenção e recomendações coerentes',()=>{for(const c of Object.values(classes)){assert.equal(attention(c),1);assert.ok(c.skills.some(([s,v])=>s===c.focus&&v<60));assert.ok(trails.some(t=>t.name===c.trail));assert.ok(c.completed<=c.students);}});
test('Intenções são isoladas por turma e idempotentes',()=>{const s=new Set();s.add(intentionKey('5a','ler'));s.add(intentionKey('5a','ler'));assert.equal(s.size,1);assert.equal(s.has(intentionKey('5b','ler')),false);});
import {roster,trailDetails} from '../data.js';
test('V2: registros individuais reconciliam com totais e habilidades',()=>{for(const [id,c] of Object.entries(classes)){const rows=roster(id);assert.equal(rows.length,c.students);assert.equal(rows.filter(s=>s.completed).length,c.completed);assert.equal(rows.filter(s=>s.assigned.some(t=>t.status==='Concluída')).length,c.completed);for(const [k,[name,p]] of c.skills.entries()){assert.equal(Math.round(rows.filter(s=>s.results[k].status==='Acertou').length/c.students*100),p);}}});
test('V2: atividades demonstrativas têm respostas válidas',()=>{for(const t of trails){const d=trailDetails[t.id];assert.ok(d.options[d.answer]);assert.ok(d.steps.length);}});

import {managerStats,recordPractice,practice,studentView,managerView} from '../roles.js';
import {test as roleTest} from 'node:test';
import assertRole from 'node:assert/strict';
roleTest('V2.1: gestor agrega as mesmas turmas e estudantes',()=>{const s=managerStats();assertRole.equal(s.total,53);assertRole.equal(s.complete,36);assertRole.match(managerView({route:'gestor'}),/36 de 53/);});
roleTest('V2.1: pratica valida resposta e separa estudantes',()=>{practice.clear();assertRole.equal(recordPractice('5a',0,'ler',1),false);assertRole.equal(recordPractice('5a',0,'ler',0),true);assertRole.equal(practice.size,1);assertRole.match(studentView({route:'aluno',classId:'5a',studentId:0}),/Prática concluída nesta sessão/);assertRole.doesNotMatch(studentView({route:'aluno',classId:'5a',studentId:1}),/Prática concluída nesta sessão/);});
