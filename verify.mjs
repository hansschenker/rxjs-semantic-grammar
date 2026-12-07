import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { infer } from './src/infer.mjs';
const read = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));
const grammar=read('./spec/grammar.json'), fixtures=read('./examples/reference-cases.json'), negatives=read('./examples/negative-cases.json'), expected=read('./examples/expected.json'), evidence=read('./evidence/pinned.json');
const rules=new Set(grammar.rules.map(r=>r.id));
assert.equal(rules.size, grammar.rules.length);
const nodes=new Map(evidence.graphNodes.map(n=>[n.id,n]));
const cases=new Set(evidence.grammarCases.map(c=>c.id));
for(const r of grammar.rules){
 for(const k of Object.keys(r.match))assert.ok(Object.hasOwn(grammar.fieldTypes,k));
 for(const p of r.parameters){assert.ok(Object.hasOwn(grammar.fieldTypes,p.fact));if(p.category)assert.ok(nodes.has('parameter:'+p.category));}
 assert.ok(nodes.has('topology:'+r.result.topology.pattern));
 for(const p of r.result.topology.patterns??[])assert.ok(nodes.has('topology:'+p));
 if(r.result.family)assert.ok(nodes.has(r.result.family));
 if(r.result.strategy){assert.ok(nodes.has(r.result.strategy));assert.ok(evidence.graphEdges.some(e=>e.from===r.result.family&&e.relation==='contains'&&e.to===r.result.strategy));}
 for(const id of r.grammarCases)assert.ok(cases.has(id));
}
const reports=fixtures.cases.map(c=>infer(c,grammar));
assert.deepEqual(reports,expected);
for(const c of evidence.rimReferenceCases){const i=reports.find(r=>r.scenario===c.id).intentions[0].intention;assert.equal(i.family,c.family);assert.equal(i.strategy,c.strategy);assert.deepEqual(i.parameterization.map(p=>p.category),c.parameterization.map(p=>p.category));}
for(const n of negatives)assert.equal(infer(n.scenario,grammar).status,n.expected,n.name);
console.log(JSON.stringify({status:'passed',rules:rules.size,referenceCases:reports.length,resolved:reports.filter(r=>r.status==='resolved').length,partial:reports.filter(r=>r.status==='unresolved').length,negativeCases:negatives.length,rimAgreement:evidence.rimReferenceCases.length,runtimeTests:0},null,2));
