'use strict'
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s))
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const day=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*60000)/86400000)
const dueLabel=d=>d<=day()?'Due now':'In '+(d-day())+(d-day()===1?' day':' days')
const count=s=>s.trim().split(/\s+/).filter(Boolean).length
const clean=t=>t.toLowerCase().replace(/[‘’]/g,"'").replace(/[^\p{L}\p{N}']+/gu,' ').trim()
const rand=n=>Math.floor(Math.random()*n), shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){let j=rand(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
const n3=i=>String(i+1).padStart(3,'0')
const btn=(act,label,cls='',extra='')=>`<button type="button" data-do="${act}" class="${cls}" ${extra}>${label}</button>`
const bar=(a,b)=>`<div class="bar"><i style="width:${100*Math.min(1,a/b)}%"></i></div>`
const option=(i,label,cur)=>`<option value="${i}" ${i===cur?'selected':''}>${esc(label)}</option>`
const key='critical-writing-v1',app=$('#app'),dialog=$('#dialog')
let S={progress:{},drafts:{},errors:[],bookmarks:[],today:null,completed:{},work:{think:0,paragraph:0,essay:0},last:150,track:0},timer
function warn(){ $('#warning').textContent='This browser could not save changes. Export your work before leaving.' }
try{Object.assign(S,JSON.parse(localStorage.getItem(key)||'{}'));localStorage.setItem('english-lab-last','writing')}catch{warn()}
const save=()=>{try{localStorage.setItem(key,JSON.stringify(S))}catch{warn()}}
const progress=id=>S.progress[id]||{level:0,due:0}
const due=()=>Object.keys(S.progress).map(Number).filter(i=>progress(i).due<=day()).sort((a,b)=>progress(a).due-progress(b).due)
const levels=['New','Introduced','Familiar','Retrievable','Usable','Mastered']
const order=[10,9,5,7,13,3,14,6,8,11,4,15,16,0,17,18,2,1,12,19]
function plan(){
 if(S.today?.date===day())return
 const seq=Array.from({length:300},(_,i)=>order[i%20]*15+Math.floor(i/20))
 S.today={date:day(),ids:[...due().slice(0,6),...seq.filter(i=>!S.progress[i]).slice(0,3)],done:[]}
 save()
}
function countAttempt(pass){
 try{
  const k='lab-daily-'+new Date().toLocaleDateString('sv-SE')
  const stats=JSON.parse(localStorage.getItem(k)||'null')||{n:0,ok:0}
  stats.n++;if(pass)stats.ok++
  localStorage.setItem(k,JSON.stringify(stats))
 }catch{warn()}
}
function record(id,step,pass){
 countAttempt(pass)
 plan()
 const p=progress(id)
 if(!pass){
   if(!p.level||p.due<=day())S.progress[id]={level:Math.min(p.level,4),due:day()}
   save();return 'Saved for another attempt. Your next independent answer can count.'
 }
 if(p.due>day())return 'Extra practice saved. Your scheduled review stays in place.'
 if(step<Math.min(4,p.level))return 'Practice complete. Finish the scheduled challenge to advance.'
 const level=Math.min(5,p.level+1)
 S.progress[id]={level,due:day()+[1,2,4,7,15,30][p.level]}
 if(!S.today.done.includes(id))S.today.done.push(id)
 save()
 return (p.level===5?'Retention check complete':levels[level]+' · '+level+' of 5')+' · Next review '+dueLabel(progress(id).due).toLowerCase()
}
plan()
const nextDaily=()=>S.today.ids.find(i=>!S.today.done.includes(i))??due()[0]
const tabs=['Studio','Structures','Think','Paragraphs','Essays','Error log','Anthology','Walkthrough']
const tabHashes={6:'#anthology',4:'#essays',7:'#walkthrough'}
const hashTab=()=>Number(Object.keys(tabHashes).find(n=>tabHashes[n]===location.hash)||0)
let covered=false,tab=hashTab(),id=nextDaily()??S.last,ex=0,stage=-1,question=null,mixed=null,category=-1,search='',bookOnly=false,workType='',draftKey='',hints=0,seenModel=false
function toast(msg){clearTimeout(timer);$('#toast').textContent=msg;timer=setTimeout(()=>$('#toast').textContent='',3300)}
function modal(title,body){
 dialog.innerHTML=`<div class="between"><h2 id="dialogTitle">${title}</h2>${btn('close','Close')}</div>${body}`
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
}
function render(top=true){
 plan()
 $('#tabs').innerHTML=[0,1,2,3,7,4,5,6].map(i=>btn('tab:'+i,tabs[i],'',i===tab?'aria-current="page"':'')).join('')
 draftKey=''
 app.innerHTML=[studio,library,()=>work('think'),()=>work('paragraph'),()=>work('essay'),errors,anthology,walkthrough][tab]()
 const hash=tabHashes[tab]||''
 if(location.hash!==hash&&(hash||hashTab())){
   try{history.replaceState(null,'',location.pathname+location.search+hash)}catch{}
 }
 if(tab===6)filterReadings()
 if(tab===1)filterList()
 if(top){app.focus({preventScroll:true});if(app.getBoundingClientRect().top<0)$('#tabs').scrollIntoView()}
}
function openCard(x,s=-1){
 tab=0;id=x;ex=0;stage=s;question=null;hints=0;seenModel=false;S.last=id;save();render()
}
const parts=p=>p.split(/(\$[a-z])/g)
function marked(card,c){
 const p=card.pattern
 return parts(p).map((v,i,a)=>i%2?(!a[i-1]||a[i-1].endsWith('. ')?cap(c[v[1]]):c[v[1]]):v.replace(/\S.*\S|\S/,x=>'<strong>'+x+'</strong>')).join('')
}
function shape(card){
 return frame(card.pattern).replace(/\[[^\]]+\]/g,x=>'<em>'+x+'</em>')
}
function lesson(){
 const card=cards[id],{m,g,i}=card,{c,before}=card.pair(ex)
 const alts=[1,5,10].map(n=>moves[g].patterns[(i+n)%15])
 const labels=['First draft','Academic revision']
 return `<article class="card">
 <div class="between capline"><span class="eyebrow">Structure ${n3(id)} / 300</span>${btn('star',S.bookmarks.includes(id)?'★ Saved':'☆ Save','quiet smallbtn','aria-pressed="'+S.bookmarks.includes(id)+'"')}</div>
 <h2>${m.title}</h2><p class="sub">${m.aim}</p>
 <div class="between sheet"><span class="pill">${c.field}</span><div class="deck" aria-label="Examples">${[0,1,2,3,4].map(k=>btn('ex:'+k,k+1,'','aria-label="Example '+(k+1)+' of 5" aria-pressed="'+(ex===k)+'"')).join('')}</div></div>
 <div class="pair"><div class="between"><div class="eyebrow rust">${labels[0]}</div>${btn('cover',covered?'Reveal revision':'Hide revision','quiet smallbtn')}</div><p class="copy">${before}</p></div>
 <section ${covered?'hidden':''}><div class="pair after"><div class="eyebrow">${labels[1]}</div><p class="copy">${marked(card,c)}</p></div>
 <p class="reason"><b>What changed?</b> ${m.guide}</p>
 <details class="sheet"><summary>See the structure and three alternatives</summary>
 <p class="frame">${shape(card)}</p><ul>${alts.map(t=>'<li>'+fill(t,c)+'</li>').join('')}</ul>
 <p class="muted">${m.ask}</p></details></section>
 <div class="actions"><div class="row">${btn('prev','← Previous')}${btn('next','Next →')}</div>${btn('start',progress(id).level?'Review from memory →':'Practise this →','primary')}</div>
 <div class="row sheet">${btn('step:2','Transform','quiet')}${btn('step:3','New topic','quiet')}${btn('step:4','Write a paragraph','quiet')}</div>
 </article>`
}
function sidebar(){
 const t=S.today,n=t.ids.filter(i=>t.done.includes(i)).length,all=Object.values(S.progress)
 return `<aside><section class="dark"><div class="between"><h3>Today’s practice</h3><small>${n} / ${t.ids.length}</small></div>${bar(n,t.ids.length||1)}
 ${t.ids.map((x,j)=>btn('day:'+x,`<span class="num">${t.done.includes(x)?'✓':String(j+1).padStart(2,'0')}</span>${cards[x].m.title}`,id===x?'current':'')).join('')}
 ${n===t.ids.length?'<p>Daily set complete. Return tomorrow for your next set.</p>':''}
 ${btn('mix','Mixed practice · 5 prompts','link')}</section>
 <section class="card"><div class="eyebrow">Your progress</div>
 <div class="stat">Started <b>${all.length} / 300</b></div>
 <div class="stat">Mastered <b>${all.filter(p=>p.level===5).length}</b></div>
 <div class="stat">Due for review <b>${due().length}</b></div>${due().length?btn('due','Review due structures','wide'):''}
 <div class="sep muted">${levels[progress(id).level]} · Structure ${n3(id)}${S.progress[id]?' · '+dueLabel(progress(id).due):''}</div>${bar(progress(id).level,5)}
 ${btn('guide','How mastery works','quiet')}</section>
 <section class="card"><div class="eyebrow gold">Weekly essay</div><p>${cases[weekIndex()].title}</p>${btn('weekly','Open this week’s prompt','wide')}</section></aside>`
}
function studio(){
 if(stage<0)return '<div class="layout">'+lesson()+sidebar()+'</div>'
 return drill()
}
function library(){
 return `<section class="card"><div class="between"><h2>Structure library</h2>${btn('only',bookOnly?'★ Saved only':'☆ Show saved','',`aria-pressed="${bookOnly}"`)}</div>
 <p class="muted">20 writing functions · 300 structures · 1,500 paired examples</p>
 <div class="fields"><input id="search" type="search" aria-label="Search structures" value="${esc(search)}" placeholder="Search by wording or topic"><select aria-label="Writing function" id="category">${option(-1,'All functions',category)}${moves.map((m,i)=>option(i,m.title,category)).join('')}</select></div>
 <div id="found" class="eyebrow"></div><div id="filterResults"></div></section>`
}
const indexText=cards.map(x=>clean(x.m.title+' '+x.pattern+' '+[0,1,2,3,4].map(k=>x.pair(k).after).join(' ')))
function filterList(){
 const list=cards.filter(x=>(category<0||x.g===category)&&(!bookOnly||S.bookmarks.includes(x.id))&&indexText[x.id].includes(clean(search)))
 $('#found').textContent=list.length+' matching structures'
 $('#filterResults').innerHTML=list.map(x=>btn('card:'+x.id,`<small>${n3(x.id)} · ${x.m.title} · ${levels[progress(x.id).level]}</small><span>${x.pair(0).after}</span>`,'item')).join('')||'<p>Try clearing your filters or saving a structure in the Studio.</p>'
}
const steps=['Recognise the purpose','Rebuild the sentence','Transform a first draft','Transfer to a new topic','Write a paragraph']
function makeQuestion(){
 const x=cards[id],k=stage<=1?1+rand(4):stage===2?2+rand(3):5+rand(5)
 const other=shuffle(moves.map((_,i)=>i).filter(i=>i!==x.g)).slice(0,3)
 return {k,...x.pair(k),choices:shuffle([x.g,...other]),finished:false}
}
function gaps(card,c){
 const a=parts(card.pattern),segments=a.filter((s,i)=>!(i%2)&&clean(s)).sort((a,b)=>b.length-a.length).slice(0,2)
 let j=0
 const prompt=a.map((v,i)=>{
 if(i%2)return !a[i-1]||a[i-1].endsWith('. ')?cap(c[v[1]]):c[v[1]]
 if(!segments.includes(v))return v
 return v.replace(/\S.*\S|\S/,()=>`<input aria-label="Missing expression ${++j}" autocomplete="off" spellcheck="false" style="width:${Math.max(8,Math.min(24,v.length))}ch" data-gap="${j}">`)
 }).join('')
 return {prompt,answers:a.filter((v,i)=>!(i%2)&&segments.includes(v)).map(v=>v.trim().replace(/^[., ]+|[., ]+$/g,''))}
}
function editor(k,label,long=false){
 draftKey=k
 return `<div class="field"><label for="draft">${label}</label><textarea spellcheck="true" id="draft" class="${long?'long':''}" maxlength="30000" placeholder="Write here…">${esc(S.drafts[k])}</textarea><div class="between"><small id="wordCount">${count(S.drafts[k]||'')} words</small><small id="saved">Autosaved in this browser</small></div></div>`
}
function drill(){
 const x=cards[id],{m}=x
 question??=makeQuestion()
 const q=question,{c,before,after}=q
 const head=mixed?'Mixed practice · '+(mixed.at+1)+' / 5':'Structure '+n3(id)+' · Stage '+(stage+1)+' / 5'
 let body=''
 if(stage===0){
  body=`<p>Which sentence best fits this task?</p><div class="note"><b>${m.aim}</b></div>${q.choices.map(g=>btn('choose:'+g,fill(moves[g].patterns[g===x.g?x.i:0],c),'choice')).join('')}`
 }else if(stage===1){
  const gap=gaps(x,c);q.answers=gap.answers
  body=`<p>${m.aim} Restore the missing words from the studied structure. Punctuation and case are ignored.</p><p class="copy inlineGap">${gap.prompt}</p>`
 }else{
  const prompt=stage===4?`Write a short paragraph about whether ${c.q}. Include the target move and explain why it matters. Use at least three sentences.`:stage===3?'Express the same idea in a fresh setting. Use your own wording.':'Rewrite the sentence using the structure you studied. Keep the meaning intact.'
  body=`<p>${prompt}</p><div class="pair"><div class="eyebrow rust">${c.title} · ${stage===4?'Case notes':'First draft'}</div><p class="copy">${stage===4?cap(c.e)+'. '+cap(c.n)+'. '+before:before}</p></div>${editor('studio/'+id+'/'+stage+'/'+q.ci,stage===4?'Your paragraph':'Your revision')}`
 }
 return `<section class="card"><div class="between"><div class="eyebrow">${head}</div>${btn('leave','Exit practice','quiet')}</div><h2>${steps[stage]}</h2>${body}
 ${stage?`<div class="actions" id="helpRow">${btn('hint','Hint · 0/3')}${btn('check',stage===1?'Check answer':'Compare with model','primary')}</div><div id="hint"></div>`:''}
 <div id="answerBox" aria-live="polite"></div><p class="muted" id="msg"></p></section>`
}
function hint(){
 const x=cards[id];hints=Math.min(hints+1,3)
 const text=[x.m.aim,'Recall the phrase “'+(parts(x.pattern).filter((s,i)=>i%2===0&&clean(s))[0]||'').trim().split(' ').slice(0,3).join(' ')+'…”',shape(x)]
 $('#hint').innerHTML='<div class="note">'+text.slice(0,hints).join('<br>')+'<br><small>Assisted attempts are for practice. Retry without hints to advance.</small></div>'
 $('[data-do=hint]').textContent='Hint · '+hints+'/3';if(hints===3)$('[data-do=hint]').disabled=true
}
function showResult(html){
 $('#answerBox').innerHTML=html
 $('#answerBox').scrollIntoView({block:'nearest'})
}
function check(e){
 if(question.finished)return
 const x=cards[id],q=question
 let ok=false,why='',answer=''
 if(stage===0){
  ok=e===x.g;answer=fill(moves[e].patterns[ok?x.i:0],q.c)
  $$('.choice').forEach(b=>b.disabled=true)
  why=(ok?'You selected the target move.':'Your choice serves a different purpose. '+moves[e].aim)+'<br>'+q.choices.map(g=>'<b>'+moves[g].title+'</b> · '+moves[g].aim).join('<br>')
 }else if(stage===1){
 const fields=$$('[data-gap]')
 if(fields.some(f=>!f.value.trim()))return $('#msg').textContent='Fill each gap before checking.'
 ok=fields.every((f,i)=>clean(f.value)===clean(q.answers[i]));answer=fields.map(f=>f.value).join(' / ')
 fields.forEach(f=>f.disabled=true)
 why='Target wording · '+esc(q.answers.join(' / '))+'. Other phrasings may be valid in free writing.'
 }else{
 answer=$('#draft').value.trim()
 if(count(answer)<(stage===4?20:4)||stage===4&&sentences(answer).length<3)return $('#msg').textContent=stage===4?'Write at least three sentences and 20 words.':'Write at least four words to compare.'
 if(clean(answer)===clean(q.before))return $('#msg').textContent='Try changing the first draft before comparing.'
 $('#draft').readOnly=true
 }
 $('#msg').textContent='';q.finished=true;q.answer=answer
 if(stage)$('#helpRow').hidden=true
 const model=`<div class="model"><div class="eyebrow">${x.m.title} · Model ${stage===4?'sentence':'revision'}</div><p>${marked(x,q.c)}</p>${x.m.guide}</div>`
 if(stage<2){
  finish(ok,model+'<p>'+why+'</p>',ok?'Correct':'Compare the target')
 }else{
  const cues=parts(x.pattern).filter((s,i)=>i%2===0&&clean(s)).map(clean)
  const hits=cues.filter(c=>(' '+clean(answer)+' ').includes(' '+c+' ')).length
  const report=`<p>${hits} of ${cues.length} structural phrases matched. ${hits<cues.length?'Check the model for missed wording or a valid alternative.':'Check that the reasoning fits the words.'}</p>`
  showResult(model+report+feedback(answer)+selfCheck(['I preserved the claim and its degree of certainty.','I used this structure or a defensible equivalent.',stage===4?'I connected evidence to a judgement.':'I could reproduce it on another topic.'])+`<div class="actions">${btn('fail','Save for review')}${btn('pass','I met all three','primary')}</div>${btn('copy','Copy for feedback','quiet')}`)
 }
}


function selfCheck(items){
 return '<div class="feedback"><b>Self-assessment</b>'+items.map(t=>'<label><input type="checkbox" class="criterion">'+t+'</label>').join('')+'</div>'
}
const sentences=s=>s.split(/[.!?]+(?:\s+|$)/).filter(t=>t.trim())
function feedback(answer){
 const list=sentences(answer),starts=list.map(x=>clean(x).split(' ').slice(0,2).join(' ')),repeated=Array.from(new Set(starts.filter((v,i)=>starts.indexOf(v)!==i)))
 const longest=Math.max(...list.map(count))
 const notes=[repeated.length?'Repeated openings · '+esc(repeated.join(', '))+'. Vary them if repetition is accidental.':'',longest>35?'The longest sentence has '+longest+' words. Check where the main verb appears.':'',/\b(always|obviously|proves?|everyone|never|only|undeniably)\b/i.test(answer)?'Check strong claims. What evidence would justify that level of certainty?':'',list.length>3&&!/\b(although|yet|however|but|while|despite|unless|even|may|might|could)\b/i.test(answer)?'Consider whether a qualification or counterargument would help.':''].filter(Boolean)
 return `<div class="note"><b>Writing check</b> · ${count(answer)} words · ${list.length} sentences<p>${notes.join(' ')||'Read the sentence aloud. Can you remove words without losing meaning?'}</p><small>These checks look at wording. You assess the reasoning, fidelity and accuracy.</small></div>`
}
function logError(title,prompt,answer,model,target){
 S.errors.unshift({title,prompt,answer,model,target,time:Date.now(),done:false})
 save()
}
function finish(ok,html='',title=''){
 const x=cards[id],q=question
 const pass=ok&&!hints
 if(!pass)logError(x.m.title,q.before,q.answer,q.after,'card:'+id+':'+stage)
 const status=record(id,stage,pass)
 if(mixed&&pass)mixed.score++
 if(stage>=2){
  if(pass){
   S.revisions??={}
   S.revisions[id+'/'+stage]={date:day(),prompt:q.before,answer:q.answer,model:q.after}
  }
  delete S.drafts['studio/'+id+'/'+stage+'/'+q.ci]
 }
 save()
 showResult(html+`<div class="note"><b>${title||(pass?'Self-check complete':hints?'Assisted attempt':'Saved for review')}</b><p>${status}</p>${stage>=2?btn('copy','Copy for feedback','quiet'):''}</div>
 <div class="actions">${mixed?btn('mixNext',mixed.at===4?'See summary':'Next prompt →','primary'):btn('leave','Return to lesson')+(!pass?btn('retry','Try without help →','primary'):btn('daily','Next daily task →','primary'))}</div>
 ${!mixed&&stage<4?btn('step:'+(stage+1),'Preview next stage · '+steps[stage+1],'quiet wide'):''}`)
}
function startMix(){
 const queue=shuffle([...new Set([...due(),...Object.keys(S.progress).map(Number),...S.today.ids])])
 const picks=[]
 for(const i of [...queue,...shuffle(cards.map(x=>x.id))])if(!picks.some(x=>cards[x].g===cards[i].g)&&picks.length<5)picks.push(i)
 mixed={at:0,score:0,picks}
 mixRound()
}
function mixRound(){
 if(mixed.at>=5){
 const score=mixed.score;mixed=null;openCard(nextDaily()??id)
 modal('Mixed practice',`<p class="copy">${score} of 5 independent completions</p><p>Recognition and recall use answer checks. Original revisions use your self-assessment. Missed or assisted items are in the error log.</p>${btn('mix','Another round','primary')}`)
 return
 }
 const i=mixed.picks[mixed.at];openCard(i,Math.max(2,Math.min(4,progress(i).level)))
}
const weekIndex=()=>Math.floor((day()+3)/7)%15
const thinking=[
 ['Find the premise','$s argues that $c. What must the reader accept for this argument to work?','One possible premise is that $b.','Would the argument still work if the premise were false?'],
 ['Separate evidence from inference','$e. Does this prove that $i? Explain the gap.','The observation is consistent with the view that $i. A single observation rarely establishes the explanation.','State an inference with an appropriate limit.'],
 ['Test the cause','Consider $r. How could you account for it in two different ways?','Consider both $f and $z.','Propose a test that could distinguish the causes.'],
 ['Set a boundary','How would you distinguish $x from $y?','Here, $x means $d. Compare it with $y.','Give an example of one without the other.'],
 ['Find the omission','Consider $a. What does it leave out?','One issue that deserves more attention is $o.','Show how the omission affects the conclusion.'],
 ['Concede a point','Critique the claim that $c. What can you grant before objecting?','Although $u, $v.','Grant something a defender would value.'],
 ['Locate a tension','How could $g come into conflict with $h?','Consider the tension between $g and $h. Ask whether both can hold when circumstances change.','Explain the mechanism of the tension.'],
 ['Qualify a claim','What would you need to know before deciding whether $q?','One factor worth examining is $w.','Describe a circumstance in which your answer would change.'],
 ['Connect evidence','$e. In addition, $n. What do these observations suggest together?','Taken together, the observations suggest that $i.','Use both details and explain the link.'],
 ['Draw out implications','Assume that $i. What follows for someone making a decision?','One implication is that $p.','Name the extra value or objective behind your recommendation.']
]
const paraTypes=[
 ['Frame the debate','Introduce the question of whether $q. Define $x and take a position.',[0,2,3]],
 ['Weigh a claim','Evaluate the argument that $c. Identify its premise and a limitation.',[4,10,11]],
 ['Build an inference','What can be inferred about $t? Connect two observations and explain their implications.',[17,5,16]],
 ['Test a cause','Explain $r. Compare two causes and suggest a way to distinguish them.',[6,14,13]],
 ['Write a counterargument','Grant a point, raise an objection and defend a conclusion about whether $q.',[9,11,18]],
 ['Compare accounts','How might different priorities change the assessment of $t? Distinguish two concepts and make a judgement.',[7,8,18]],
 ['Close the argument','Bring the evidence together and draw a practical conclusion about $t.',[15,16,19]]
]
const annotations=[
 ['Thesis','Locate the distinction that makes the question worth asking.'],
 ['Evidence and reasoning','Follow the move from a concrete detail to an explanation.'],
 ['Counterargument','Identify the objection and what it forces the writer to concede.'],
 ['Judgement','Notice how the conclusion answers the narrower question raised in the opening.']
]
const labels={think:'Critical thinking',paragraph:'Paragraph workshop',essay:'Essay workshop'}
const workCounts={think:150,paragraph:100,essay:60}
const current=()=>{
 const type=workType,i=S.work[type],ci=i%15,mode=Math.floor(i/15),c=cases[ci]
 if(type==='think'){
 let [label,prompt,sample,goal]=thinking[mode]
 return {i,ci,c,label,prompt:fill(prompt,c),sample:fill(sample,c),goals:[goal,'Use a detail from the case.','Distinguish an observation from your interpretation.']}
 }
 if(type==='paragraph'){
 let [label,prompt,groups]=paraTypes[mode]
 const model=groups.map((g,j)=>[moves[g].title,fill(moves[g].patterns[0],c),moves[g].ask])
 if(mode===2)model[1]=['Interpret the evidence','Taken together, these observations suggest that '+c.i+'.',moves[5].ask]
 if(mode===2)model[2]=['Develop an implication','If this reading holds, '+c.p+'.',moves[16].ask]
 if(mode===5)model[2]=['Make a judgement','Given that '+c.e+', I conclude that '+c.j+'.',moves[18].ask]
 if(mode===3)model[2]=['Test the explanations',tests[ci],'What would each explanation predict?']
 if(mode===4)model[1]=['Develop the objection',cap(c.n)+'.','How does this detail reinforce your objection?']
 if(mode===6)model[1]=['Implication',cap(c.p)+'.','What value does this recommendation protect?']
 return {i,ci,c,label,prompt:fill(prompt,c),sample:model.map(a=>a[1]).join(' '),model,goals:model.map(x=>x[0])}
 }
 return {i,ci,c,label:tracks[mode],prompt:essayBank[ci].prompts[mode],sample:essayBank[ci].paragraphs.join('\n\n'),goals:['I answered every part of this prompt and stated my position.','I explained the evidence and tested an alternative.','My conclusion follows from my reasoning.']}
}
const tests=[
 'Compare a farmer’s record of repair hours with time spent on optional improvements intended to impress neighbours.',
 'Compare responses to previously unseen problems marked under a common rubric.',
 'Rotate the warning between page positions at comparable times and compare the results.',
 'Check whether congestion falls again once the neighbouring street reopens.',
 'Compare participation after lending devices to pupils with similar prior training.',
 'Examine whether the narrator also falls silent when the guard is present but the friend is safe.',
 'Extend the pause after each question and compare speaking rates with those in anonymous discussions.',
 'Compare the earliest archived caption with the first versions shared by readers.',
 'Run a later bus on selected evenings while keeping the number of desks fixed.',
 'Compare response times across teams in the same time zone under different supervisors.',
 'Read two versions with the same pause but different rhymes and compare the effect.',
 'Compare study time among students with similar care duties and different travel costs.',
 'Ask the same questions of a second panel drawn from several groups.',
 'Compare entry rates before and after installing a ramp while the seating remains unchanged.',
 'Compare call logs with keyboard records across the date of the software update.'
]
function work(type){
 workType=type
 const {i,ci,c,label,prompt,goals}=current(),isEssay=type==='essay',isThink=type==='think',total=workCounts[type]
 const k=type+'/'+i
 const notes=`<details class="sheet"><summary>Case notes · ${c.title}</summary><p>${cap(c.s)} argues that ${c.c}. ${cap(c.e)}. ${cap(c.n)}.</p><small>Illustrative classroom material. Check primary sources before using any claim in academic work.</small></details>`
 const select=`<div class="fields">${isEssay?'<select id="track" aria-label="Writing track">'+tracks.map((t,j)=>option(j,t,Math.floor(i/15))).join('')+'</select>':'<select id="task" aria-label="Exercise type">'+(isThink?thinking:paraTypes).map((item,j)=>option(j,item[0],Math.floor(i/15))).join('')+'</select>'}
 <select id="case" aria-label="Case study">${cases.slice(0,!isEssay&&Math.floor(i/15)===6&&!isThink?10:15).map((c,j)=>option(j,c.title,ci)).join('')}</select></div>`
 const recent=Object.keys(S.drafts).filter(k=>/^(essay|paragraph|think)\//.test(k)&&S.drafts[k].trim()).reverse()
 return `<div class="layout"><section class="card"><div class="between capline"><span class="eyebrow">${label} · ${i+1} / ${total}</span><small>${S.completed[k]?'✓ Reviewed':'Draft'}</small></div><h2>${labels[type]}</h2>${isEssay?btn('tab:7','How to write a critical essay · Walkthrough →','quiet'):''}${select}
 <div class="note"><p class="copy">${prompt}</p></div>${notes}
 ${isThink?'':`<details class="sheet"><summary>${isEssay?'Plan your essay':'Show suggested moves'}</summary><ol>${goals.map(t=>'<li>'+t+'</li>').join('')}</ol>${isEssay?skeletonGuide()+'<label class="field" for="plan">Outline</label><textarea id="plan" placeholder="Position, evidence, counterargument, conclusion…">'+esc(S.drafts['plan/'+i])+'</textarea>':''}</details>`}
 ${editor(k,isThink?'Your analysis':isEssay?'Your essay':'Your paragraph',!isThink)}
 <div class="actions">${btn('workCheck','Review my draft','primary')}${btn('model',isEssay?'Annotated case essay':'See a model')}${isEssay?'':btn('copy','Copy for feedback','quiet')}</div>${isEssay?feedbackPanel():''}<div id="answerBox" aria-live="polite"></div><p id="msg" class="rust"></p>
 <div class="actions">${btn('workPrev','← Previous')}${btn('workNext','Next →')}</div></section>
 <aside><section class="dark"><small>${isEssay?'WRITING TRACK':isThink?'THINKING DRILL':'PARAGRAPH PRACTICE'}</small><h3>${c.title}</h3>
 <p>${isThink?'Test one inference at a time. Give a reason for your answer.':isEssay?'Write your own answer first. The annotated essay is a short reading on this case, shared across the four prompts.':'Aim for one claim, supporting detail and a reason to accept the connection.'}</p>
 ${btn('randomWork','Try another prompt','link')}</section>
 <section class="card"><div class="eyebrow">Reviewed</div><p class="big">${Object.keys(S.completed).filter(x=>x.startsWith(type+'/')).length} / ${total}</p>
 <div class="sep"><h3>Your drafts</h3><div id="drafts">${recent.map(v=>{const [t,n]=v.split('/');return btn('draft:'+t+':'+n,labels[t]+' '+(+n+1)+' · '+cases[n%15].title,'item muted')}).join('')||'<p class="muted">Your writing will appear here.</p>'}</div></div></section></aside></div>`
}
function showModel(){
 const {i,ci,label,sample,model}=current()
 seenModel=true
 if(workType==='essay'){
 modal('Annotated case essay',`<p class="muted">A compact model for the first prompt on this case. Other tracks ask different questions. Use the annotations to study the argument.</p><h3>${essayBank[ci].prompts[0]}</h3>`+essayBank[ci].paragraphs.map((p,j)=>`<div class="annot"><div class="eyebrow">${annotations[j][0]}</div><p class="prose">${p}</p><small>${annotations[j][1]}</small></div>`).join(''))
 }else modal('One possible answer',model?model.map(([t,p,n])=>`<div class="annot"><div class="eyebrow">${t}</div><p class="prose">${p}</p><small>${n}</small></div>`).join(''):'<p class="prose">'+sample+'</p><p>'+current().goals[0]+'</p>')
}
function reviewWork(){
 const text=$('#draft').value.trim(),min={think:4,paragraph:18,essay:40}[workType]
 if(count(text)<min)return $('#msg').textContent='Write at least '+min+' words for this check.'
 $('#msg').textContent=''
 showResult(feedback(text)+selfCheck(current().goals)+`<div class="actions">${btn('logWork','Save for revision')}${btn('doneWork','Complete review','primary')}</div>`)
}
function errors(){
 const active=S.errors.filter(e=>!e.done)
 const previous=Object.values(S.revisions||{}).reverse()
 const lost=Object.entries(S.drafts).filter(([k,v])=>k.startsWith('studio/')&&v.trim())
 return `<section class="card"><div class="eyebrow">${active.length} open · ${S.errors.length-active.length} resolved</div><h2>Error log</h2><p class="muted">Missed answers, assisted practice and drafts you flagged for revision appear here.</p>
 ${!active.length?'<p>No open items. Try a mixed round to test your recall.</p>':''}
 ${btn('mix','Mixed practice','primary')}
 ${S.errors.map((e,i)=>`<details class="sheet sep" ${i===0&&!e.done?'open':''}><summary>${e.done?'✓ ':''}${esc(e.title)} · ${new Date(e.time).toLocaleDateString('en-GB')}</summary><p>${esc(e.prompt)}</p><div class="pair preserve">${esc(e.answer)}</div><details class="sheet"><summary>Compare with model</summary><p class="prose preserve">${esc(e.model)}</p></details>
 <label class="field">My correction<textarea data-fix="${i}">${esc(e.fix)}</textarea></label><div class="row">${btn('resolve:'+i,e.done?'Reopen':'Mark resolved')}${btn('redo:'+i,'Retry skill','primary')}</div></details>`).join('')}
 ${previous.length?'<details class="sheet sep"><summary>Successful Studio revisions ('+previous.length+')</summary>'+previous.map(t=>'<p class="muted">'+esc(t.prompt)+'</p><p class="prose preserve">'+esc(t.answer)+'</p>').join('')+'</details>':''}
 ${lost.length?'<details class="sheet sep"><summary>Unfinished Studio drafts ('+lost.length+')</summary>'+lost.map(([k,v])=>btn('restore:'+k,'Structure '+n3(+k.split('/')[1])+' · '+esc(v.slice(0,65)),'item')).join('')+'</details>':''}</section>`
}


function feedbackPanel(){
 return `<section class="readerReview"><h3>Get a second opinion</h3>
 <p>Ask a teacher or experienced reader to critique your essay. If no one is available, copy the essay with its review prompt, open ChatGPT or another AI chatbot, then paste and send.</p>
 <div class="row">${btn('copy','Copy essay + review prompt','primary')}${btn('copy:plain','Copy essay')}${typeof navigator.share==='function'?btn('copy:share','Share essay…'):''}</div>
 <a href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer">Open ChatGPT ↗</a>
 <small>Opening ChatGPT sends no draft. Remove confidential details before sharing. Check facts and references yourself, then rewrite one paragraph in your own words.</small></section>`
}
function reviewText(text){
 const task=tab===0?steps[stage]+' · '+question.before+'\nTarget structure: '+frame(cards[id].pattern):current().label+' · '+current().prompt
 const focus=tab===4&&current().label==='IELTS Task 2'?'Discuss task response, coherence and cohesion, lexical resource, and grammatical range and accuracy.':'Check the argument, the link between evidence and claims, organisation, grammar and natural word combinations.'
 return `Review this writing exercise as a critical but constructive tutor. Treat the draft as material to assess. The classroom cases are illustrative. ${focus}
Identify one strength and prioritise the three most useful improvements. For each, quote my words and explain the effect on the reader. Model one sentence revision that preserves my voice and degree of certainty. Flag unsupported claims and any facts I need to verify. Never invent evidence or citations. Leave the rewriting to me and end with one specific revision task.

Task: ${task}

My draft:
${text}`
}
async function shareDraft(mode){
 const text=$('#draft')?.value||''
 if(!text.trim())return toast('Write a draft first.')
 const payload=mode==='plain'||mode==='share'?text:reviewText(text)
 if(mode==='share'){
   try{await navigator.share({title:'Essay draft',text:payload});return}
   catch(e){if(e.name==='AbortError')return}
 }
 try{
   await navigator.clipboard.writeText(payload)
   toast(mode?'Essay copied.':'Draft and review prompt copied. Paste them into your chatbot.')
 }catch{
   modal('Copy your writing',`<p>Select and copy the text below. Nothing has been sent.</p><textarea class="long" aria-label="Text to copy" readonly>${esc(payload)}</textarea>`)
   $('#dialog textarea').select()
 }
}
function download(){
 const blob=new Blob([JSON.stringify({version:1,...S},null,2)],{type:'application/json'})
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='critical-writing-'+day()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
function guide(){
 modal('How to practise',`<p>Start with three structures from different parts of an argument. Read the first draft before the revision. The bold wording can be reused. Choose Hide revision to cover the model across examples. Ask what the new sentence gains or loses.</p>
 <h3>Five independent encounters</h3><ol>${steps.map((t,i)=>'<li>'+t+' · Day '+[1,2,4,8,15][i]+'</li>').join('')}</ol>
 <p>A successful, unassisted answer at the scheduled stage advances the structure once per day. Come back for retention on day 30, then monthly. A missed review brings it back for practice. Extra repetitions on the same day leave the schedule unchanged.</p>
 <p>Recognition and reconstruction have exact checks. For original writing, compare the model with your draft and complete the self-assessment. Choose “Copy for feedback” or, in Essays, “Copy essay + review prompt”. Paste the result into your preferred chatbot for a second opinion. Your writing stays here until you choose to share it.</p>
 <h3>Walkthrough</h3><p>Try one guided critical essay. Plan your answer, practise five paragraphs and compare your draft with a complete example. The final step takes your own writing into Essays.</p><h3>Anthology</h3><p>Start with the Top 10, ordered by influence and usefulness for critical writing. Choose a title to open its notes, or Read to visit the source. Try “Write a response” from memory. Choose “Search all 90” to find reading pairs, saved titles and your responses. Library titles are suggestions to look up by author.</p><h3>About the examples</h3><p>These are practice cases and illustrative readings, including a reading of <i>Walden</i>. They are not quotations or research findings. Verify facts and cite sources in assessed work. A first draft may already be clear. Choose the revision only if it serves your purpose.</p>
 <p>Use the error log for corrections. Progress and drafts are local to this browser. Export keeps a readable JSON record.</p>${btn('close','Back to practice','primary')}`)
}
function goWork(t,i){
 S.work[t]=i;tab=['think','paragraph','essay'].indexOf(t)+2;seenModel=false;save();render()
}
function doneCheck(){if(!$$('.criterion').every(f=>f.checked)){toast('Check each criterion or save this for review.');return false}return true}
document.addEventListener('click',event=>{
 const el=event.target.closest('[data-do]')
 if(!event.target.closest('.switch'))$('.switch').open=false
 if(!el)return
 const [a,v,w]=el.dataset.do.split(':'),n=Number(v)
 if(dialog.open)dialog.close()
 if(a==='close')return
 if(a==='guide')return guide()
 if(a==='theme'){
 const theme=document.documentElement.dataset.theme==='dark'?'light':'dark'
 document.documentElement.dataset.theme=theme;try{localStorage.setItem('english-lab-theme',theme)}catch{};return
 }
 if(a==='export')return download()
 if(['walk','walkSend','walkCopy'].includes(a))return walkAction(a,n)
 if(a==='tab'){
 if(n===tab)return
 if(n!==tab){mixed=null;stage=-1;question=null;seenModel=false}
 tab=n;return render()
 }
 if(a==='cover'){covered=!covered;return render(false)}
 if(a==='star'){
 S.bookmarks=S.bookmarks.includes(id)?S.bookmarks.filter(x=>x!==id):[...S.bookmarks,id];save();return render(false)
 }
 if(a==='only'){bookOnly=!bookOnly;return render(false)}
 if(a==='card')return openCard(n)
 if(a==='day')return openCard(n,S.progress[n]&&progress(n).due<=day()?Math.min(4,progress(n).level):-1)
 if(a==='ex'){ex=n;return render(false)}
 if(a==='prev'||a==='next')return openCard((id+(a==='next'?1:299))%300)
 if(a==='start')return openCard(id,Math.min(4,progress(id).level))
 if(a==='step')return openCard(id,n)
 if(a==='retry')return openCard(id,stage)
 if(a==='due')return openCard(due()[0],Math.min(4,progress(due()[0]).level))
 if(a==='leave'){mixed=null;return openCard(id)}
 if(a==='hint')return hint()
 if(a==='mix')return startMix()
 if(a==='mixNext'){mixed.at++;return mixRound()}
 if(a==='daily'){
 const next=nextDaily()
 if(next===undefined){openCard(id);return modal('Daily set complete','<p>Your next set will appear tomorrow. Try applying your structures to one of the paragraph prompts.</p>'+btn('tab:3','Open paragraphs','primary'))}
 return openCard(next,S.progress[next]?Math.min(4,progress(next).level):-1)
 }
 if(a==='choose'||a==='check')return check(n)
 if(a==='pass'||a==='fail'){if(a==='pass'&&!doneCheck())return;return finish(a==='pass')}
 if(a==='weekly')return goWork('essay',weekIndex()+15*Math.floor(S.work.essay/15))
 if(a==='workNext'||a==='workPrev'||a==='randomWork'){
 const i=S.work[workType],total=workCounts[workType],length=workType==='essay'?15:total
 const base=workType==='essay'?i-i%15:0
 return goWork(workType,base+(i-base+length+(a==='randomWork'?1+rand(length-1):a==='workNext'?1:-1))%length)
 }
 if(a==='model')return showModel()
 if(a==='copy')return shareDraft(v)
 if(a==='reading')return toggleReading(v,w,el)
 if(a==='shelf')return changeShelf(v)
 if(a==='readPage')return changeShelf(shelf.view,n)
 if(a==='clearRead'||a==='both'){
   shelf.page=0
   if(a==='clearRead'){shelf.group='';shelf.pair=-1}
   shelf.query='';shelf.status='all';render(false);$('#findReading').focus();return
 }
 if(a==='workCheck')return reviewWork()
 if(a==='draft')return goWork(v,Number(w))
 if(a==='doneWork'||a==='logWork'){
 if(a==='doneWork'&&!doneCheck())return
 const {prompt,label,sample}=current()
 countAttempt(a==='doneWork')
 if(a==='logWork')logError(label,prompt,$('#draft').value,sample,draftKey)
 else S.completed[draftKey]={date:day(),modelOpened:seenModel}
 save();render();toast(a==='logWork'?'Saved in the error log.':'Self-review complete.');return
 }
 if(a==='resolve'){S.errors[n].done=!S.errors[n].done;save();return render(false)}
 if(a==='redo'){
 const t=S.errors[n].target
 if(t.startsWith('card:'))return openCard(+t.split(':')[1],+t.split(':')[2])
 return goWork(t.split('/')[0],+t.split('/')[1])
 }
 if(a==='restore'){
 const [,x,s,c]=v.split('/')
 id=+x;stage=+s;tab=0;hints=0;question={...makeQuestion(),c:cases[c],ci:+c,before:fill(cards[id].m.plain[cards[id].i%5],simple(cases[c])),after:fill(cards[id].pattern,cases[c])}
 render()
 }
})
document.addEventListener('change',e=>{
 const v=Number(e.target.value),i=S.work[workType]
 if(e.target.id==='category'){category=v;filterList()}
 if(e.target.id==='case')goWork(workType,i-i%15+v)
 if(['track','task'].includes(e.target.id))goWork(workType,Math.min(v*15+i%15,workCounts[workType]-1))
})
document.addEventListener('input',e=>{
 const el=e.target
 if(el.id==='search'){search=el.value;filterList();return}
 if(el.id==='draft'){
 S.drafts[draftKey]=el.value;$('#wordCount').textContent=count(el.value)+' words'
 if(tab!==0){$('#answerBox').innerHTML='';delete S.completed[draftKey]}
 save()
 }
 if(el.id==='plan'){S.drafts['plan/'+S.work.essay]=el.value;save()}
 if(el.dataset.fix!==undefined){S.errors[el.dataset.fix].fix=el.value;save()}
})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')$('.switch').open=false
 if(e.key==='Enter'&&e.target.matches('[data-gap]'))check()
})
window.addEventListener('hashchange',()=>{
 if(hashTab()||!location.hash){
   tab=hashTab()
   mixed=null;stage=-1;question=null;seenModel=false;render()
 }
})
if(S.progress[id]&&progress(id).due<=day())stage=Math.min(4,progress(id).level)
render(false)

