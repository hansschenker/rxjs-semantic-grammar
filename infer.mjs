import {readFileSync} from 'node:fs';
import {infer} from './src/infer.mjs';
const grammar=JSON.parse(readFileSync(new URL('./spec/grammar.json',import.meta.url),'utf8'));
const fixtures=JSON.parse(readFileSync(new URL('./examples/reference-cases.json',import.meta.url),'utf8'));
const id=process.argv[2];
if(!id){console.log('Available reference cases:\n'+fixtures.cases.map(c=>c.id).join('\n'));process.exitCode=0;}
else {const scenario=fixtures.cases.find(c=>c.id===id);if(!scenario){console.error('Unknown reference case: '+id);process.exitCode=1;}else console.log(JSON.stringify(infer(scenario,grammar),null,2));}
