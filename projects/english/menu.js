(()=>{
'use strict'
const page=document.currentScript.dataset.subject, q=s=>document.querySelector(s)
const keys={fieldnotes:'fieldnotes-history-v1',grammar:['english-lab.tense-practice.v1','english-lab.causatives.v1','english-lab.conditionals.v1','voice-practice-v1'],writing:'critical-writing-v1',vocabulary:'gre500_v1','vocabulary-2':'gre2_v1','vocabulary-3':'gre3_v1','ielts-vocabulary':'ielts_vocab_v1',prepositions:'preposition-drill-v1','phrasal-verbs':'phrasalverbs-500-v1',idioms:'idioms-500-v1',collocations:'collocations-500-v1',confusables:'confusables-500-v1',articles:'articles-500-v2',speaking:'my200-studio-1'}
const names={fieldnotes:'History & Archaeology',grammar:'Grammar practice',writing:'The Critical Writing Lab','phrasal-verbs':'Phrasal verbs',vocabulary:'GRE Vocabulary I','vocabulary-2':'GRE Vocabulary II','vocabulary-3':'GRE Vocabulary III','ielts-vocabulary':'IELTS Vocabulary',prepositions:'Prepositions',idioms:'Idioms',confusables:'Confusables',articles:'Articles',collocations:'Collocations',speaking:'The Speaking Lab'}
const drills={
 "articles":[
 ["At the newsroom","Yesterday I interviewed ___ economist. ___ economist had just published ___ report on rents. ___ report focused on Dhaka.","an|the|a|the","Introduce someone with an before a vowel sound. Use the once the reader can identify that person or report."],
 ["On campus","I study at ___ university in Dhaka. ___ university has ___ unusually large library. I often work in ___ library after class.","a|the|an|the","University starts with a consonant sound. Unusually starts with a vowel sound. Both second mentions are specific."],
 ["A day off","I usually eat ___ breakfast at home. Yesterday I went to ___ café instead. ___ café served ___ excellent breakfast.","-|a|the|an","A routine meal takes no article. An excellent breakfast describes a particular meal."],
 ["The interview","She gave me ___ useful piece of advice before ___ interview we had arranged. I wrote ___ advice down in ___ notebook I carry everywhere.","a|the|the|the","Useful begins with a y sound. The other nouns identify a particular interview, piece of advice and notebook."],
 ["Fieldwork","Our team visited ___ village near Sylhet. ___ village had no clinic. We spoke to ___ only doctor working in ___ area.","a|the|the|the","First mention introduces one village. Only makes the doctor unique, and the location is now known."],
 ["A correction","We spotted ___ error in yesterday’s paper. ___ error concerned ___ population of Bangladesh. We issued ___ correction immediately.","an|the|the|a","The population is identified by the country. A correction introduces a new item."],
 ["A morning routine","I travel by ___ bus and spend ___ hour reading before class. I keep ___ book in my bag. ___ book I’m reading now is Walden.","-|an|a|the","By bus has no article. The h in hour is silent. A book becomes the book when we identify it."],
 ["Public space","___ air pollution affects everyone. Yesterday we measured ___ air quality outside our school. We also interviewed ___ engineer who designed ___ school’s ventilation system.","-|the|an|the","The general problem takes no article. The measurements and system belong to a specific school."]
 ],
 "prepositions":[
 ["Punctual or early enough?","The train left exactly ___ time at noon. I reached the platform just ___ time to jump aboard.","on|in","On time means on schedule. In time means early enough to do something."],
 ["A point or an outcome?","We disagreed ___ the end of the meeting. ___ the end, we settled on a compromise.","at|in","At the end locates a moment. In the end introduces the eventual outcome."],
 ["Who or what caused it?","She was angry ___ her editor for dropping the story. He was angry ___ the delay.","with/at|about/over/at","With often introduces the person. About or over usually introduces the cause."],
 ["Agreement","I agree ___ the editor. We agreed ___ a deadline together, and the writer agreed ___ our terms.","with|on|to","Agree with a person, on a shared decision and to terms you accept."],
 ["Duties and accountability","I am responsible ___ checking the figures. I am responsible ___ the managing editor, who supervises me.","for|to","For names the task. To names the person who holds you accountable."],
 ["Since or for?","I have lived here ___ 2019. I rented my first flat ___ six months.","since|for","Since introduces the starting point. For introduces duration."],
 ["City or station?","We arrived ___ Dhaka after dark. Our friends were waiting ___ the station entrance.","in|at","Use in for the city and at for a meeting point."],
 ["Deadlines","Send the draft ___ Friday at the latest. I will stay here ___ you finish.","by|until/till","By gives a deadline. Until marks the endpoint of a continuing action."]
 ],
 "phrasal-verbs":[
 ["Pronoun placement","The radio is too loud. Please ___.","turn it down","Turn down is separable. A pronoun goes between turn and down."],
 ["One verb, two meanings","The room is cold. Turn ___ the heat. Three guests turned ___ late.","up|up","Turn up can mean increase or arrive."],
 ["An inseparable verb","My brother needs someone to look after him. Can you ___ while I work?","look after him","Keep look after together before the object."],
 ["A change of plan","The meeting has been postponed. We had to ___ until Friday.","put it off","Put off is separable. Put the pronoun in the middle."],
 ["A refusal","I received a job offer but decided to reject it. I had to ___.","turn it down","Turn down can describe refusing an offer or reducing the volume."],
 ["An unexpected meeting","I saw Rafi by chance at the fair. I ___ near the bookstall.","ran into him/bumped into him","Run into and bump into stay together."],
 ["Cancelling","The match was cancelled. The referee decided to ___.","call it off","Call off takes a pronoun between the two parts."],
 ["Getting ready","The plane took ___ at sunrise. Before going through security I took ___ my coat.","off|off","A plane takes off. You take off a coat, or take it off."]
 ],
 "confusables":[
 ["Cause and result","Will this policy ___ rents? What ___ will it have on students?","affect|effect","Affect means influence. An effect is a result."],
 ["A recommendation","I need your ___. What would you ___ me to do?","advice|advise","Advice is the noun. Advise is the verb."],
 ["Two kinds of praise","She paid me a ___ on my tie. She said it would ___ my jacket.","compliment|complement","A compliment expresses admiration. To complement is to go well with something."],
 ["Two roles","Our school ___ defended the ___ of equal access.","principal|principle","A principal heads a school. A principle is a guiding belief."],
 ["Direction of meaning","Did the minister ___ that taxes would rise? What did you ___ from her remarks?","imply|infer","A speaker implies something. A listener infers it."],
 ["Permission or exclusion?","I will ___ every suggestion ___ the last one.","accept|except","Accept means agree to or receive. Except means excluding."]
 ],
 "idioms":[
 ["Workplace tension","Start a conversation and put strangers at ease.","break the ice","Useful in conversation. In a news report, describe how the meeting began."],
 ["A secret","Reveal confidential information accidentally or too early. Use an expression about beans.","spill the beans","Informal. In a report use revealed or disclosed."],
 ["A small contribution","A tiny amount compared with what is needed. Think of water.","a drop in the ocean/a drop in the bucket","The first is common in Britain. The second is frequent in North America."],
 ["Reasoning","Infer a hidden meaning in what someone has written.","read between the lines","Useful in commentary. In reporting, explain what evidence supports the inference."],
 ["Compromise","Make peace after a quarrel. Think of a small axe.","bury the hatchet","Conversational. In a formal report, use resolved their dispute."]
 ],
 "collocations":[
 ["A newsroom decision","We need to ___ a decision on the headline. Please ___ attention to the spelling of every name.","make/reach/take|pay","Make a decision and pay attention are common verb–noun combinations."],
 ["Pressure","The findings ___ a serious threat to the company. Executives are under ___ pressure to respond.","pose/present|intense/considerable/enormous/immense/mounting/heavy","Pose a threat. Come under intense pressure."],
 ["Evidence","Witnesses gave conflicting accounts. It is too soon to ___ a conclusion or ___ the blame on anyone.","draw/reach|place/put/pin/lay","Draw a conclusion. Place the blame on someone."]
 ]
}

const read=(key,def={})=>{try{return JSON.parse(localStorage.getItem(key))||def}catch{return def}}
const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}}
const safe=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const day=()=>new Date().toLocaleDateString('sv-SE')
const stats=()=>read('lab-daily-'+day(),{n:0,ok:0})
const ledger=()=>read('lab-revisit')
const flagged=()=>read('lab-flags')
const button=(id,t,cls='')=>'<button type="button" class="'+cls+'" data-lab="'+id+'">'+t+'</button>'
const pick=a=>a.slice().sort(()=>Math.random()-.5)
const modal=document.createElement('dialog');modal.className='labBox';modal.setAttribute('aria-labelledby','labTitle');document.body.append(modal)
function open(title,html){
 modal.innerHTML='<div class="labTop"><h2 id="labTitle">'+title+'</h2>'+button('close','Close')+'</div>'+html
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
const menu=q('.switch')
if(menu){
 document.addEventListener('click',e=>{if(!menu.contains(e.target))menu.open=false})
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;menu.querySelector('summary').focus()}})
}
if(page==='fieldnotes'){
 try{localStorage.setItem('english-lab-last',page)}catch{}
 window.labTrack=(id,ok)=>logAttempt(page,id,ok)
 return
}
if(page==='writing'||page==='grammar'||page==='vocab')return
const src=Object.keys(keys).filter(k=>k!=='fieldnotes'&&k!=='grammar'&&k!=='speaking'&&k!=='writing')
let series=[],step=0,score=0,round='',focus=null,custom=false
const isVocabDeck=n=>n==='vocabulary'||n==='vocabulary-2'||n==='vocabulary-3'||n==='ielts-vocabulary'
const active=()=>{
 if(!page)return null
 if(isVocabDeck(page))return STATE.cur!=null&&q('#v-learn.show')?{id:STATE.cur,t:WORDS[STATE.cur].gap}:null
 let c=tab==='mock'&&typeof mockState!=='undefined'?(!mockState?.done?mockState?.qs[ mockState.i ]:null):['practice','fix','mock'].includes(tab)?cur:null
 return c?{id:c.id,t:c.q}:null
}
function isHeld(n,id){return !!flagged()[n+'/'+id]}
function status(n){
 if(n==='grammar'){
   let seen=0,due=0
   const today=day()
   for(const key of keys.grammar){
     const s=read(key)
     if(key==='voice-practice-v1'){
       seen+=Object.keys(s.hist||{}).length
       due+=Object.values(s.err||{}).filter(e=>e.stage==='fix'||e.due<=today).length
     }else{
       for(const round of Array.isArray(s.sets)?s.sets:[]){
         seen+=round.items?(round.all||[]).filter(id=>round.items[id]?.done).length:(round.answers||[]).filter(x=>x!=null).length
       }
       due+=Object.values(s.errors||{}).filter(e=>!e.corrected||(!e.verified&&(!e.due||e.due<=today))).length
     }
   }
   return {seen,due,res:[]}
 }
 const saved=read(keys[n]),res=[]
 const now=Date.now()
 if(n==='writing'){
   const today=Math.floor((now-new Date().getTimezoneOffset()*60000)/86400000)
   const items=Object.values(saved.progress||{})
   return {seen:items.length,due:items.filter(p=>p.due<=today).length,res}
 }
 if(n==='speaking'){
   const nowday=Math.floor((now-new Date().getTimezoneOffset()*60000)/86400000)
   return {seen:Object.keys(saved.r||{}).length,due:Object.values(saved.r||{}).filter(s=>s.due<=nowday).length,res}
 }
 const shared=isVocabDeck(n)&&window.WordCredit?window.WordCredit.forDeck(keys[n]):new Set()
 let seen=shared.size,due=0
 const blocked=flagged()
 for(const [id,r] of Object.entries(saved.stats||saved.q||{})){
   if(shared.has(+id)||isVocabDeck(n)&&!r.seen)continue
   seen++
   if(blocked[n+'/'+id]||isVocabDeck(n)&&r.known)continue
   if(r.due&&r.due<=now||r.st==='ready')due++
   if(r.st==='err'||(isVocabDeck(n)&&(r.wrong||r.confused)&&!r.mastered&&!r.known))res.push(id)
 }
 return {seen,due,res}
}
function excludedVocabulary(){
 return Object.fromEntries(src.filter(isVocabDeck).map(n=>{
   const ids=window.WordCredit?.forDeck(keys[n])||new Set()
   for(const [id,r] of Object.entries(read(keys[n]).stats||{}))if(r.known)ids.add(+id)
   return [n,ids]
 }))
}
function vocabularyStatus(){
 const summary={seen:0,due:0,res:[]}
 const history=read(keys.fieldnotes)
 const rows=history.version===2?history.stats||{}:{}
 const counted=new Set()
 for(const name of src.filter(isVocabDeck)){
   const deck=status(name),key=keys[name],stats=read(key).stats||{}
   summary.seen+=deck.seen
   summary.due+=deck.due
   summary.res.push(...deck.res.map(id=>name+'/'+id))
   // A completed shared term is already credited in its exam deck.
   for(const [field,id] of window.WordCredit?.decks[key]?.pairs||[]){
     if(rows[field]?.done||stats[id]?.seen)counted.add(field)
   }
 }
 for(const [id,row] of Object.entries(rows)){
   if((row.seen||row.tries||row.done)&&!counted.has(+id))summary.seen++
   if(!row.known&&row.due&&row.due<=Date.now())summary.due++
 }
 return summary
}
function dashboard(){
 if(page)return
 const excluded=excludedVocabulary()
 let due=0,err=new Set(Object.entries(ledger()).filter(([,x])=>!excluded[x.n]?.has(+x.id)).map(([k])=>k))
 for(const n in keys){
  if(n==='vocabulary-2'||n==='vocabulary-3'||n==='ielts-vocabulary')continue
  const a=q('[data-key="'+n+'"]');if(!a)continue
  const s=n==='vocabulary'?vocabularyStatus():status(n)
  due+=s.due;s.res.forEach(id=>err.add(n==='vocabulary'?id:n+'/'+id))
  let line=a.querySelector('.labMuted')||document.createElement('span')
  const total={grammar:1764,speaking:210,writing:300,vocabulary:2337}[n]||500
  const progress=s.seen.toLocaleString('en-GB')+' / '+total.toLocaleString('en-GB')
  const extras=(s.due?' · '+s.due+'\u00a0due':'')+(s.res.length?' · '+s.res.length+'\u00a0to\u00a0fix':'')
  line.className='labMuted'
  line.textContent=progress+extras
  a.setAttribute('aria-label',a.querySelector('h3').textContent+', '+s.seen+' of '+total+' practised'+extras)
  a.append(line)
 }
 let s=stats()
 q('#dailyText').textContent=s.n+(s.n===1?' attempt':' attempts')+' today · '+due+' due for review · '+err.size+' to revisit'
}
if(!page){dashboard();window.addEventListener('pageshow',dashboard);window.addEventListener('storage',dashboard)}
else if(!isVocabDeck(page)){
 const row=document.createElement('div');row.className='labBar'
 const labels={articles:'Paragraphs',prepositions:'Contrast pairs',confusables:'Paired sentences','phrasal-verbs':'Word order & meanings',idioms:'Reverse recall',collocations:'New contexts',vocabulary:'Word families'}
 row.innerHTML=button('special',labels[page])+button('report','Report a question')
 q('.tabs').after(row)
}
function logAttempt(n,id,ok,item){
 if(isHeld(n,id))return
 let s=stats();s.n++;s.ok+=+ok;write('lab-daily-'+day(),s)
 if(item){
   let bank=ledger(),k=n+'/'+id
   if(ok)delete bank[k];else bank[k]=item
   write('lab-revisit',bank)
 }
 dashboard()
}
window.labTrack=(id,ok)=>logAttempt(page,id,ok)
function reports(){
 const list=Object.entries(flagged())
 open('Reported questions','<p>Saved in this browser for your review. Export the list to share it with the editor. Clear a report to return an item to practice.</p>'+(list.length?button('export','Export reports'):'<p>No reports saved.</p>')+list.map(([k,x])=>'<article><b>'+safe(names[x.n])+' · '+safe(x.id)+'</b><p>'+safe(x.t)+'</p><p>'+safe(x.why)+'</p>'+button('clear/'+k,'Clear report')+'</article>').join(''))
}
let reportItem
function report(){
 const b=modal.open&&focus?{n:focus.n,id:focus.id,t:focus.q}:active()
 if(!b)return reports()
 reportItem={...b,n:b.n||page}
 open('Report a question','<p>'+safe(b.t)+'</p><textarea rows="3" id="reportText" aria-label="Reason" placeholder="Another answer works, a clue is missing…"></textarea><p class="labMuted">Save privately and pause this item in future practice. You can export it from Reported items.</p>'+button('saveReport','Save report','labCTA')+button('reports','See reports','labLink'))
}
async function getBank(n){
 if(page===n)return isVocabDeck(n)?WORDS:BANK
 const r=await fetch((page?'../':'./')+n+'/?practice=6');if(!r.ok)throw Error(n)
 const data=await r.text(),found=data.match(/const (?:_D|BANK)\s*=\s*(\[[\s\S]*?\]);\s*const (?:subject|BY|WORDS)\b/)
 if(!found)throw Error('No entries for '+n)
 return JSON.parse(found[1])
}
function project(n,b,i){
 return {n,id:String(b.id??i),q:b.gap||b.q,answers:[b.accept||b.a||[b.fit]],help:isVocabDeck(n)?b.def:['idioms','phrasal-verbs'].includes(n)?b.mean:'',why:[b.mean,b.vs&&b.vs+' · '+b.vsmean,b.note,b.x,b.ex].filter(Boolean).join(' ')}
}
async function mix(errors){
 focus=null;open(errors?'My errors':'Mixed practice','<p>Preparing your questions…</p>')
 let cards={},added=new Set(),set=[],held=flagged()
 const shared=excludedVocabulary()
 const add=x=>{if(shared[x.n]?.has(+x.id))return;let key=x.n+'/'+x.id;if(!added.has(key)&&!held[key]){added.add(key);set.push(x)}}
 if(errors)Object.values(ledger()).forEach(add)
 try{
 await Promise.all(src.map(async n=>{
  const bank=await getBank(n),s=status(n),saved=read(keys[n])
  let pool=bank.map((b,i)=>project(n,b,i)).filter(x=>!held[n+'/'+x.id]&&!shared[n]?.has(+x.id))
  if(errors)pool=pool.filter(x=>s.res.includes(x.id))
  const rank=x=>{let r=(saved.q||saved.stats||{})[x.id];return r?.due<=Date.now()&&r?.due||r?.st==='ready'?0:s.res.includes(x.id)?1:2}
  cards[n]=pick(pool).sort((a,b)=>rank(a)-rank(b))
 }))
 }catch(e){open('Practice unavailable','<p>Refresh the page and check your connection. Your saved progress is unchanged.</p>');return}
 if(!modal.open)return
 for(let i=0;i<(errors?500:2);i++)for(const n of pick(src))if(cards[n][i])add(cards[n][i])
 if(!set.length){open('My errors','<p>No active mistakes. Try a mixed round.</p>'+button('mix','Mixed practice'));return}
 start(set,errors?'My errors':'Mixed practice',false)
}
function special(){
 if(page==='vocabulary'){
  const group=WORDS.filter(w=>w.links)
  const draw=()=>{const t=q('#lookup').value.toLowerCase();q('#wordList').innerHTML=group.filter(w=>(w.word+' '+w.links.join(' ')).toLowerCase().includes(t)).map(w=>'<article><b>'+safe(w.word)+'</b><p>'+safe(w.def)+'</p><p>'+safe(w.links[0])+' · '+safe(w.links[1])+'</p><p>'+safe(w.links[2])+'</p></article>').join('')||'<p>No matching entries.</p>'}
  open('Word families','<p>'+group.length+' words with related forms, common pairings and usage notes.</p><input type="search" id="lookup" aria-label="Search word families" placeholder="Try cogent or veracity"><div id="wordList"></div>');q('#lookup').oninput=draw;draw();return
 }
 const group=drills[page].map(([title,q,answers,why],i)=>({n:page,id:'extra'+i,title,q,answers:answers.split('|').map(x=>x.split('/')),why})).filter(x=>!isHeld(page,x.id))
 if(!group.length)return reports()
 start(pick(group),names[page],true)
}
function start(items,label,customised){series=items;step=score=0;round=label;custom=customised;ask()}
function ask(){
 if(step>=series.length){focus=null;open('Round complete','<p class="labQ">'+score+' of '+series.length+' correct</p><p>Review missed questions in My errors. To clear a mistake from a trainer, answer it there. Extra practice leaves your review dates unchanged.</p>'+button(custom?'special':'mix','Another round','labCTA')+button('errors','My errors'));return}
 const x=focus=series[step],article=x.n==='articles'
 const title=x.title||names[x.n]
 const input=i=>'<input aria-label="Answer '+(i+1)+'" class="'+(article?'article':x.answers.length>1?'short':'')+'" autocomplete="off" autocapitalize="none" spellcheck="false" required name="part">'
 const parts=x.q.split('___')
 let question=parts.length===1?safe(x.q)+'<br>'+input(0):parts.map((s,i)=>(i?input(i-1):'')+safe(s)).join('')
 open(title,'<small>'+round+' · '+(step+1)+' of '+series.length+'</small><form id="roundForm"><p class="labQ">'+question+'</p>'+(x.help?'<p>'+safe(x.help)+'</p>':'')+(article?'<small>Use a, an, the or a dash (–) for no article.</small>':'')+'<div class="labFlex"><button class="labCTA">Check</button>'+button('show','Show answer','labLink')+button('report','Report','labLink')+'</div></form><div id="roundResult" aria-live="polite"></div>')
 q('#roundForm').onsubmit=e=>{e.preventDefault();grade(false)}
}
function grade(pass){
 let x=focus,f=q('#roundForm');if(!f||f.dataset.done)return
 f.dataset.done='1'
 const clean=t=>t.toLowerCase().replace(/[’]/g,"'").replace(/[–—]/g,'-').replace(/\s+/g,' ').replace(/[.!?]$/,'').trim()
 const fields=Array.from(f.querySelectorAll('input')),results=fields.map((field,i)=>{
  let word=clean(field.value);if(x.n==='articles'&&['0','none','no article','zero','ø'].includes(word))word='-'
  field.disabled=true
  return !pass&&x.answers[i].some(a=>clean(a)===word)
 })
 const ok=results.every(Boolean);score+=+ok;logAttempt(x.n,x.id,ok,x)
 f.querySelector('.labFlex').hidden=true;f.querySelector('.labFlex').style.display='none'
 q('#roundResult').innerHTML='<p class="'+(ok?'correctLine':'wrongLine')+'"><b>'+(ok?'Correct':'Review the answer')+'</b></p>'+x.answers.map((a,i)=>'<p>'+(results[i]?'✓ ':'')+(fields.length>1?(i+1)+'. ':'')+safe(a.join(' / '))+'</p>').join('')+'<p>'+safe(x.why)+'</p>'+button('next','Continue','labCTA')+button('report','Report','labLink')
 q('#roundResult button').focus()
}
document.addEventListener('click',e=>{
 const a=e.target.closest('[data-lab]')?.dataset.lab;if(!a)return
 if(a==='close'){modal.close();focus=null}
 if(a==='special')special()
 if(a==='report')report()
 if(a==='reports')reports()
 if(a==='mix'||a==='errors')mix(a==='errors')
 if(a==='next'){step++;ask()}
 if(a==='show')grade(true)
 if(a==='saveReport'){
   const x=reportItem,k=x.n+'/'+x.id,map=flagged()
   map[k]={...x,why:q('#reportText').value,day:day()}
   if(!write('lab-flags',map)){open('Storage unavailable','<p>Could not save this report.</p>');return}
   const bank=ledger();delete bank[k];write('lab-revisit',bank)
   if(page&&!focus&&active()?.id===x.id){
    if(page==='vocabulary')loadNext()
    else if(tab!=='mock'){cur=null;render()}
   }
   if(focus){step++;ask()}else reports();dashboard()
 }
 if(a.startsWith('clear/')){const map=flagged();delete map[a.slice(6)];write('lab-flags',map);reports();dashboard()}
 if(a==='export'){const url=URL.createObjectURL(new Blob([JSON.stringify(flagged(),null,2)],{type:'application/json'})),l=document.createElement('a');l.href=url;l.download='english-lab-reports.json';l.click();setTimeout(()=>URL.revokeObjectURL(url),2000)}
})
})()
