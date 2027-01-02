const $=id=>document.getElementById(id),bank=questionBank,esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'),pre=x=>'<pre>'+esc(x)+'</pre>',feed=$('feedback'),tr=$('trace')
const ed=CodeMirror.fromTextArea($('editor'),{mode:'python',lineNumbers:true,indentUnit:4,tabSize:4,extraKeys:{Tab:cm=>cm.execCommand('insertSoftTab'),'Ctrl-Enter':()=>submit('run'),'Cmd-Enter':()=>submit('run')}})
let data={}
try{data=JSON.parse(localStorage.getItem('kuhn-coach-1')||'{}')}catch{storageWarning()}
let id=0,last=0,q,h=0,highlight,frames=[],pos=0,loading=false
function persist(){if(loading)return;data[id]={...data[id],code:ed.getValue(),values:$('inputs').value,h};try{localStorage.setItem('kuhn-coach-1',JSON.stringify(data))}catch{storageWarning()}}
function mark(n){if(highlight)ed.removeLineClass(highlight,'background','hot');highlight=null;if(n){highlight=ed.addLineClass(n-1,'background','hot');ed.scrollIntoView({line:n-1,ch:0},70)}}
function clean(){mark();tr.hidden=true;feed.innerHTML='<h2>Ready to try?</h2><p>Run your program with the inputs provided. Change them to explore a boundary case.</p>'+ (q?'<div class="box"><b>Check my code</b><p>Try five cases, then open a failed test to see where your results differ.</p></div>':'')+'<p>Choose Trace to step through your own code.</p>'}
const all=bank.filter(Boolean),topics=[...new Set(all.flatMap(x=>x.topics))].sort(),tones={Foundation:'#60efd0',Intermediate:'#c7afff',Advanced:'#ffce82'}
let subset=all.map(x=>x.id)
function storageWarning(){$('warning').hidden=false}
function state(x){let d=data[x.id];return d?.ok?'Completed':d?.code?.trim()||d?.checks||d?.h||d?.revealed?'In progress':'Not started'}
function complete(list){return list.filter(x=>data[x.id]?.ok).length}
function meter(list){return '<b>'+complete(list)+' / '+list.length+'</b> completed<progress max="'+list.length+'" value="'+complete(list)+'"></progress>'}
function screen(name){
 for(let k of ['library','work','stats'])$(k).hidden=k!==name
 $('chooser').style.display='none'
 $('guided').classList.toggle('on',name==='library');$('dashboard').classList.toggle('on',name==='stats');$('free').classList.remove('on')
 $('resume').textContent=(data[last]?'Resume':'Start')+' · '+bank[last].name
 scrollTo(0,0)}
function navState(){let j=subset.indexOf(id);$('prev').disabled=busy||j<1;$('next').disabled=busy||j<0||j>=subset.length-1}
function progress(){
 $('progress').innerHTML=meter(all)
 $('task').innerHTML=subset.map(k=>'<option value="'+k+'">'+(data[k]?.ok?'✓ ':'')+(k+1)+' · '+esc(bank[k].name)+'</option>').join('')
 $('task').value=id;$('position').textContent=(subset.indexOf(id)+1)+' of '+subset.length+' in selection';navState()
}
function filters(){
 let text=$('query').value.toLowerCase().trim(),t=$('topic').value,l=$('level').value,f=$('state').value
 let list=all.filter(x=>(!l||x.level===l)&&(!t||x.topics.includes(t))&&(!f||state(x)===f)&&(!text||String(x.id+1)===text||[x.name,...x.topics].join(' ').toLowerCase().includes(text)))
 subset=list.map(x=>x.id);$('total').innerHTML=meter(all)
 $('matches').textContent=list.length+' of '+all.length+' questions'
 $('cards').innerHTML=list.map(x=>'<button class="card" style="--tone:'+tones[x.level]+'" onclick="load('+x.id+')"><small>'+String(x.id+1).padStart(2,'0')+'　/　'+x.level+'</small><strong>'+esc(x.name)+'</strong><span>'+esc(x.brief)+'</span><span class="tags">'+x.topics.map(esc).join(' · ')+'</span><span class="row spread"><span>'+state(x)+'</span><b>'+(data[x.id]?.ok?'Review':state(x)==='In progress'?'Resume':'Start')+' →</b></span></button>').join('')||'<section>No questions match this combination. Try another topic or clear the filters.</section>'
}
function library(reset=false,topic=''){
 if(busy)return
 screen('library')
 if(reset){for(let k of ['level','query','state'])$(k).value='';$('topic').value=topic}
 filters()
}
function stats(){
 if(busy)return
 screen('stats')
 let records=all.map(x=>data[x.id]||{}),values=[complete(all)+' / '+all.length,records.reduce((n,r)=>n+(r.checks||0),0),records.reduce((n,r)=>n+(r.h||0),0),records.filter(r=>r.independent===true).length]
 let group=(name,list,f)=>'<button onclick="'+f+'">'+esc(name)+'<br>'+meter(list)+'View questions →</button>'
 let pending=all.filter(x=>state(x)==='In progress')
 $('stats').innerHTML='<section><small>Personal dashboard · this browser</small><h2>My progress</h2><div class="metrics">'+['Completed','Checks submitted','Hints revealed','Unaided first passes'].map((x,k)=>'<div class="box"><b>'+values[k]+'</b>'+x+'</div>').join('')+'</div><p>Checks count presses of Check my code since Version 2. Unaided means the first pass came before opening a hint or model answer here. Earlier completions count towards progress only. A question can appear in several topics.</p><h3>Continue practising</h3><div class="row">'+(pending.map(x=>'<button onclick="openAll('+x.id+')">'+esc(x.name)+' →</button>').join('')||'No unfinished drafts. Choose a topic below.')+'</div></section><section><h2>By difficulty</h2><div class="topics">'+Object.keys(tones).map((l,k)=>group(l,all.filter(x=>x.level===l),'byLevel('+k+')')).join('')+'</div></section><section><h2>By topic</h2><div class="topics">'+topics.map((t,k)=>group(t,all.filter(x=>x.topics.includes(t)),'library(true,topics['+k+'])')).join('')+'</div></section>'
 $('stats').insertAdjacentHTML('beforeend','<section><h2>Question history</h2><div class="scroll"><table><thead><tr><th>Question</th><th>Status</th><th>Checks</th><th>Hints</th><th>First pass</th></tr></thead><tbody>'+all.map(x=>{let r=data[x.id]||{};return '<tr><td><button onclick="openAll('+x.id+')">'+(x.id+1)+' · '+esc(x.name)+'</button></td><td>'+state(x)+'</td><td>'+(r.checks||0)+'</td><td>'+(r.h||0)+'</td><td>'+(r.independent===true?'Unaided':r.independent===false?'With help':r.ok?'Earlier version':'—')+'</td></tr>'}).join('')+'</tbody></table></div></section>')
}
function byLevel(k){library(true);$('level').selectedIndex=k+1;filters()}
function openAll(n){library(true);load(n)}
function init(){
 $('topic').innerHTML='<option value="">All topics</option>'+topics.map(t=>'<option>'+esc(t)+'</option>').join('')
 for(let k of ['level','topic','state'])$(k).onchange=filters
 $('query').oninput=filters;$('resetFilters').onclick=()=>library(true)
 $('prev').onclick=()=>load(subset[subset.indexOf(id)-1]);$('next').onclick=()=>load(subset[subset.indexOf(id)+1]);$('task').onchange=e=>load(+e.target.value)
 $('free').onclick=()=>load(-1);$('guided').onclick=()=>library();$('dashboard').onclick=stats;$('resume').onclick=()=>openAll(last)
 library()
}
function load(n){
if(busy)return;loading=true;screen('work');id=n;q=bank[n];if(q){last=n;$('resume').textContent='Resume · '+q.name;try{localStorage.setItem('coach-resume',n)}catch{}}h=data[n]?.h||0
$('guided').classList.toggle('on',!!q);$('free').classList.toggle('on',!q);$('chooser').style.display=q?'':'none';$('check').hidden=$('reset').hidden=!q
$('brief').innerHTML=q?'<small>01　Challenge '+(n+1)+'</small><h2>'+esc(q.name)+'</h2><small>'+q.level+'</small><p>'+esc(q.brief)+'</p><div class="box"><small>Example input</small>'+pre(q.tests[0])+'<small>Expected output</small>'+pre(q.expected[0])+'</div><p>Use input() and print only the requested results.</p><button id="hint">Give me a hint</button><div id="tips"></div><details><summary>Reveal model answer</summary>'+pre(q.code)+'</details><div id="progress"></div>':'<small>01　Free coding</small><h2>Try an idea</h2><p>Use the editor for your own program. Supply any input values below it before running.</p><p>Try this example with 5, then change the input to 0.</p>'+pre('n = int(input())\ntotal = 0\nfor i in range(1, n + 1):\n    total = total + i\nprint(total)')
if(q){progress();$('brief').querySelector('details').ontoggle=e=>{if(e.target.open&&e.target.isConnected&&q){data[id]={...data[id],revealed:true};persist()}};$('hint').onclick=()=>{h=Math.min(3,h+1);tips();persist()};tips()}
ed.setValue(data[n]?.code??'');ed.clearHistory();ed.refresh();$('inputs').value=data[n]?.values??q?.tests[0]??'5';clean();loading=false}
function tips(){$('tips').innerHTML=q.hints.slice(0,h).map((t,k)=>'<p><b>'+(k+1)+'</b> '+esc(t)+'</p>').join('');$('hint').textContent=h===3?'All hints shown':'Hint '+(h+1)+' of 3';$('hint').disabled=h===3}
$('reset').onclick=()=>{$('inputs').value=q.tests[0];persist();clean()}
$('save').onclick=()=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([ed.getValue()]));a.download=(q?q.name.replaceAll(' ','_'):'practice')+'.py';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
$('clear').onclick=()=>{if(confirm('Clear this draft?'))ed.setValue('')}
$('full').hidden=!document.fullscreenEnabled;$('full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
document.onfullscreenchange=()=>$('full').textContent=document.fullscreenElement?'Exit full screen':'⛶ Full screen'
ed.on('change',()=>{if(!loading){persist();clean()}})
$('inputs').oninput=()=>{persist();clean()}
function statusText(t){$('status').textContent=t;for(let x of ['run','check','watch'])$(x).disabled=busy||!ready;$('stop').disabled=!busy;ed.setOption('readOnly',busy);$('inputs').disabled=busy;document.querySelectorAll('nav button,nav select,#clear,#reset').forEach(x=>x.disabled=busy);navState()}
function abort(t){boot();feed.innerHTML='<h3>'+t+'</h3>Check whether a loop condition can become false. Your code is still here.'}
$('stop').onclick=()=>abort('Run stopped')
$('run').onclick=()=>submit('run');$('check').onclick=()=>submit('check');$('watch').onclick=()=>submit('trace')
function submit(a){
if(!ready||busy)return;clean();let code=ed.getValue()
if(!code.trim()){feed.innerHTML='<h3>Start with one line</h3>'+pre('value = input()')+'What should your program do with that value?';return}
if(a==='check'){data[id]={...data[id],checks:(data[id]?.checks||0)+1};persist()}action=a;busy=true;statusText('Running…');feed.textContent='Running your code…';timeout=setTimeout(()=>abort('Time limit reached'),5000)
worker.postMessage({code,action,skills:q?.skills||[],tests:a==='check'?q.tests:[$('inputs').value]})}
function error(r){mark(r.line);return '<em>'+(r.line&&!r.error.startsWith('Line ')?'Line '+r.line+' · ':'')+esc(r.error)+'</em>'}
function same(a,b){let x=a.trim().split('\n'),y=b.trim().split('\n');return x.length===y.length&&x.every((v,k)=>v.trim()===y[k].trim()||v.trim()&&Number.isFinite(+y[k])&&Math.abs(Number(v)-Number(y[k]))<1e-8)}
const labels={loop:'Iteration',selection:'Selection',list:'List construction',nested:'Nested loops',function:'Function with a return and call'}
function show(r){
if(r.error){feed.innerHTML='<h3>Python message</h3>'+error(r)+'<p>Check punctuation and indentation on the highlighted line and the line above it.</p>';return}
let x=r.runs[0]
if(action==='check'){
let good=r.runs.map((z,k)=>!z.error&&!z.left&&same(z.output,q.expected[k])),n=good.filter(Boolean).length,fail=good.indexOf(false),ok=n===5&&r.skills.every(Boolean)
let msg=ok?'✓ All checks passed. Try another question.':fail<0?'Output matches. Review the requested constructs. Alternative structures may need teacher review.':esc(q.hints[0])
if(fail>=0){
const z=r.runs[fail]
if(z.error)msg=Object.entries({TypeError:'Check which values are text and which are numbers.',ValueError:'Check the value you are converting and the required type.',IndexError:'Trace your index. The last valid index is one less than the list length.',NameError:'Check spelling and whether the variable has been assigned before this line.',EOFError:'Your program requested extra input. Check your loop boundaries.',ZeroDivisionError:'Trace the divisor. When could it reach zero?'}).find(([k])=>z.error.startsWith(k))?.[1]||'Read the Python message in the failed test.'
else if(z.left)msg='Your program finished before reading all the supplied lines.'
else if(!z.output.trim())msg='No output yet. Check whether print is reached.'
else if(q.cases.some((c,j)=>c.hint&&!good[j]))msg=esc(q.cases.find((c,j)=>c.hint&&!good[j]).hint)
else if(z.output.trim().split('\n').length!==q.expected[fail].split('\n').length)msg='Count the output lines. Is print inside the correct loop or block?'
}
feed.innerHTML='<h2>'+n+' / 5 tests passed</h2>'+q.skills.map((v,k)=>'<div>'+(r.skills[k]?'<b>✓ Detected</b>':'<em>Review</em>')+' · '+labels[v]+'</div>').join('')+'<p>'+msg+'</p>'+r.runs.map((z,k)=>'<details '+(fail===k?'open':'')+'><summary>'+(good[k]?'<b>✓ Pass</b>':'<em>✕ Review</em>')+'　Test '+(k+1)+'</summary>Input'+pre(q.tests[k])+'Expected'+pre(q.expected[k])+'Your output'+pre(z.output||'(empty)')+(z.error?error(z):z.left?'Unused inputs · '+z.left:'')+'<button onclick="retry('+k+')">Trace this test →</button></details>').join('')
if(ok&&!data[id].ok){data[id].independent=!h&&!data[id].revealed;data[id].ok=true}persist();progress();return}
feed.innerHTML='<h3>Console output</h3>'+pre(x.output||'(no output)')+(x.error?error(x):x.left?'Unused inputs · '+x.left:'✓ Run finished')
if(action==='trace'&&x.trace.length){frames=x.trace;pos=0;tr.hidden=false;tr.innerHTML='<div class="row spread"><small>Trace · only changes are recorded</small><div class="row"><button onclick="seek(0)">Reset</button><button id="back" onclick="seek(pos-1)">← Back</button><b id="step"></b><button id="forward" onclick="seek(pos+1)">Next →</button><button onclick="seek(frames.length)">End</button></div></div><input aria-label="Trace step" type="range" min="0" max="'+frames.length+'" oninput="seek(+this.value)" id="slider"><div id="scroll" class="scroll"><table id="grid"></table></div>'+(frames.length===300?'Showing the first 300 events.':'');seek(1);tr.scrollIntoView({block:'nearest'});$('forward').focus({preventScroll:true})}}
function retry(k){$('inputs').value=q.tests[k];persist();submit('trace')}
function seek(n){pos=Math.min(frames.length,Math.max(0,n));mark(pos?frames[pos-1][0]:null);$('slider').value=pos;$('step').textContent=pos+' / '+frames.length;$('back').disabled=!pos;$('forward').disabled=pos===frames.length
let keys=[...new Set(frames.flatMap(a=>Object.keys(a[2])))]
$('grid').innerHTML='<thead><tr>'+['Line','Scope',...keys,'Output'].map(t=>'<th>'+esc(t)+'</th>').join('')+'</tr></thead><tbody>'+frames.slice(0,pos).map(([l,f,d,o],j)=>'<tr class="'+(j===pos-1?'hot':'')+'">'+[l,f,...keys.map(k=>Object.hasOwn(d,k)?d[k]:''),o.trimEnd()].map(v=>'<td>'+esc(v)+'</td>').join('')+'</tr>').join('')+'</tbody>';$('scroll').scrollTop=$('scroll').scrollHeight}
document.onkeydown=e=>{if(!$("work").hidden&&!tr.hidden&&!ed.hasFocus()&&!e.target.matches('input,textarea,select')&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();seek(pos+(e.key==='ArrowRight'?1:-1))}}

try{last=Number(localStorage.getItem('coach-resume')||0)}catch{}
if(!bank[last])last=0
init();boot()
