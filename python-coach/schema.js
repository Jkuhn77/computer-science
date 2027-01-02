const questionBank=[]
function registerQuestions(items){
 for(const item of items){
 const {id,level,name,topics,brief,skills,cases,hints,code}=item
 if(!Number.isSafeInteger(id)||id<0||questionBank[id]||!['Foundation','Intermediate','Advanced'].includes(level)||![name,brief,code].every(v=>typeof v==='string'&&v.trim())||!Array.isArray(topics)||!topics.length||!topics.every(t=>typeof t==='string')||!Array.isArray(hints)||hints.length!==3||!hints.every(t=>typeof t==='string')||!Array.isArray(skills)||!skills.every(x=>['loop','selection','list','nested','function'].includes(x))||!Array.isArray(cases)||cases.length!==5||!cases.every(c=>Array.isArray(c.inputs)&&c.inputs.every(v=>typeof v==='string')&&typeof c.output==='string'))throw Error('Check question '+id+' in the question bank.')
 questionBank[id]={...item,tests:cases.map(c=>c.inputs.join('\n')),expected:cases.map(c=>c.output)}
 }
}
