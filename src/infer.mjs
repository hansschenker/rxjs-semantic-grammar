export const infer = (scenario,grammar)=>{
const known=new Set(scenario.clauses?.map(c=>c.id)??[]);
const issues=[];
if(!Array.isArray(scenario.clauses)||!scenario.clauses.length||known.size!==scenario.clauses.length||scenario.clauses.some(c=>typeof c.id!=="string"||!c.id||typeof c.text!=="string"||!c.text.trim()||!["Given","When","Then","And","But"].includes(c.role)))issues.push("Invalid or duplicate BDD clause records");
if(!Array.isArray(scenario.units)||!scenario.units.length)return {scenario:scenario.id,status:"invalid",issues:[...issues,"No normalized intention units"],intentions:[]};
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const bindingValid=x=>typeof x==="object"&&x!==null&&x.kind==="binding"&&typeof x.ref==="string"&&/^[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*$/.test(x.ref);
const valid=(x,type)=>type.kind==="enum"?type.values.includes(x):type.kind==="positive-integer"?Number.isSafeInteger(x)&&x>0:type.kind==="binding"?bindingValid(x):type.kind==="projection"?(bindingValid(x)||(typeof x==="object"&&x!==null&&x.kind==="multiply"&&typeof x.factor==="number"&&Number.isFinite(x.factor))):false;
const seen=new Map(),intentions=[];
for(const u of scenario.units){
 const errors=[],facts=new Map();
 if(typeof u.id!=="string"||!u.id||seen.has(u.id))errors.push("Missing or duplicate unit id");
 const after=Array.isArray(u.after)?u.after:[];
 if(!Array.isArray(u.after)||new Set(after).size!==after.length||after.some(a=>!seen.has(a)))errors.push("Dependencies must reference earlier distinct units");
 if(!Array.isArray(u.facts)||!u.facts.length)errors.push("No normalized facts");
 for(const f of u.facts??[]){
  if(!Object.hasOwn(grammar.fieldTypes,f.name)){errors.push("Unknown fact: "+f.name);continue;}
  if(!valid(f.value,grammar.fieldTypes[f.name]))errors.push("Invalid value for "+f.name);
  if(!Array.isArray(f.clauseIds)||!f.clauseIds.length||new Set(f.clauseIds).size!==f.clauseIds.length||f.clauseIds.some(id=>!known.has(id)))errors.push("Missing or invalid clause trace for "+f.name);
  if(facts.has(f.name)&&!eq(facts.get(f.name).value,f.value))errors.push("Conflicting facts: "+f.name);
  else if(facts.has(f.name))errors.push("Duplicate fact: "+f.name);
  else facts.set(f.name,f);
 }
 const out={unitId:u.id,after,status:"unresolved",issues:[],questions:[],intention:null};
 if(errors.length||issues.length){out.status="invalid";out.issues=[...issues,...errors];intentions.push(out);seen.set(u.id,out);continue}
 const possible=grammar.rules.filter(r=>Object.entries(r.match).every(([name,value])=>!facts.has(name)||facts.get(name).value==="unknown"||eq(facts.get(name).value,value)));
 const matches=possible.filter(r=>Object.entries(r.match).every(([name,value])=>facts.has(name)&&eq(facts.get(name).value,value)));
 if(matches.length!==1){out.issues=[matches.length>1?"Multiple rules match; do not choose silently.":"No complete semantic rule matches."];out.possibleRuleIds=possible.map(r=>r.id);out.questions=possible.length?["Specify missing or ambiguous semantic facts: "+[...new Set(possible.flatMap(r=>Object.keys(r.match).filter(k=>!facts.has(k)||facts.get(k).value==="unknown")))].join(", ")]:["Clarify the intended behavior or extend the grammar with a reviewed rule."];intentions.push(out);seen.set(u.id,out);continue}
 const r=matches[0],used=new Set([...Object.keys(r.match),...r.parameters.map(p=>p.fact)]),missing=r.parameters.filter(p=>!facts.has(p.fact)).map(p=>p.fact),unused=[...facts.keys()].filter(k=>!used.has(k));
 out.ruleId=r.id;
 out.intention={...r.result,parameterization:r.parameters.filter(p=>facts.has(p.fact)).map(p=>({category:p.category,role:p.role,value:facts.get(p.fact).value,clauseIds:facts.get(p.fact).clauseIds})),grammarCases:r.grammarCases,trace:{decisionFacts:Object.keys(r.match).map(name=>({fact:name,clauseIds:facts.get(name).clauseIds})),parameterFacts:r.parameters.filter(p=>facts.has(p.fact)).map(p=>({fact:p.fact,clauseIds:facts.get(p.fact).clauseIds}))}};
 out.questions=[...r.questions,...missing.map(k=>"Specify "+k)];
 if(unused.length)out.issues.push("Uninterpreted facts: "+unused.join(", "));
 if(after.length){if(after.length!==1)out.issues.push("Multi-input composition is outside this initial unit model");for(const a of after){const prev=seen.get(a);if(prev.status!=="resolved")out.issues.push("Dependency is not resolved: "+a);if(!["stream"].includes(prev.intention?.phase==="Consumption"?"effect":prev.intention?.topology?.pattern==="Distribution"?"consumers":prev.intention?.topology?.pattern?"stream":"unknown")||facts.get("input")?.value!=="stream")out.issues.push("Dependency port shapes need review: "+a)}}
 out.status=!out.issues.length&&!out.questions.length?"resolved":"unresolved";
 intentions.push(out);seen.set(u.id,out);
}
return {scenario:scenario.id,status:intentions.some(i=>i.status==="invalid")?"invalid":intentions.some(i=>i.status==="unresolved")?"unresolved":"resolved",issues,intentions};
};
