import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { execFileSync } from 'node:child_process';

const base = new URL('../projects/polymath/', import.meta.url);
const html = readFileSync(new URL('index.html', base), 'utf8');
const source = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].find(m => m[1].includes('const D=['))[1];
new Function(source);
const data = JSON.parse(runInNewContext(source.slice(0, source.indexOf('const KEY=')) + ';JSON.stringify({D,M,Q})'));
const merge = runInNewContext(readFileSync(new URL('tutor-progress.js', base), 'utf8') + ';mergeTutorProgress');
const plain = value => JSON.parse(JSON.stringify(value));
const current = {version:2,topics:{'science:0':true,'history:0':false},tests:{'science:1':true},mastery:{science:4,history:3},best:18,bestTotal:22};
const original = structuredClone(current);
const update = {format:'polymath-tutor-update',version:1,topics:['history:0','health:19'],tests:['storytelling:3'],mastery:{history:2,health:0}};
const next = merge(current, update, data.D);
assert.deepEqual(current, original);
assert.equal(next.topics['science:0'], true);
assert.equal(next.topics['history:0'], true);
assert.equal(next.topics['health:19'], true);
assert.equal(next.tests['science:1'], true);
assert.equal(next.tests['storytelling:3'], true);
assert.equal(next.mastery.science, 4);
assert.equal(next.mastery.history, 2);
assert.equal(next.mastery.health, 0);
assert.equal(next.best, 18);
assert.equal(next.bestTotal, 22);
assert.deepEqual(plain(merge(current,{format:update.format,version:1,topics:[],tests:[],mastery:{}},data.D)),current);
for (const invalid of [
  null, [], {}, {...update,version:2}, {...update,format:'other'},
  {...update,topics:['history:999']}, {...update,topics:['history:0',false]},
  {...update,tests:['health:19']}, {...update,tests:null},
  {...update,topics:Array(1000).fill('history:0')},
  {...update,mastery:{history:6}}, {...update,mastery:{history:-1}},
  {...update,mastery:{history:'3'}}, {...update,mastery:{history:2.5}},
  {...update,mastery:[]}, {...update,mastery:{unknown:3}},
  {...update,best:22}, {...update,mastery:JSON.parse('{"__proto__":3}')}
]) {
  assert.throws(()=>merge(current,invalid,data.D));
  assert.deepEqual(current,original);
}
const plan = readFileSync(new URL('polymath-ai-tutor-plan.md', base),'utf8');
assert.equal(data.D.length,22);
assert.equal((plan.match(/^- \[ \] /gm)||[]).length,387);
for (const d of data.D) {
  for (const [i,t] of d.x.entries()) assert.ok(plan.includes(`**${d.id}:${i}** — ${t}`));
  for (const [i,q] of d.q.entries()) assert.ok(plan.includes(`**Self-test ID ${d.id}:${i}:** ${q[0]}`));
}
assert.ok(!plan.includes('undefined'));
execFileSync(process.execPath,[new URL('build-polymath-tutor-plan.mjs',import.meta.url).pathname,'--check']);
console.log('Passed: curriculum completeness, plan freshness, progress preservation, partial merges, valid level changes and invalid-update rejection.');
