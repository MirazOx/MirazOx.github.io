'use strict'
const paths={
 temple:'M2 9h20L12 3 2 9ZM3 19h18M1 22h22M5 11v6m4.5-6v6m5-6v6m4.5-6v6M12 6v.2',
 cards:'M5 17 2 6l14-4 1 3M7 8h14q1 0 1 1v11q0 1-1 1H7q-1 0-1-1V9q0-1 1-1ZM10 12h8m-8 4h5',
 book:'M12 6Q8 3 2 5v15q6-2 10 1 4-3 10-1V5q-6-2-10 1v15',
 chart:'M4 20v-6m6 6V9m6 11V4m5 16H2',
 flame:'M12 22c-9 0-10-10-5-15 0 3 2 4 2 4 3-3 4-6 3-10 6 4 9 10 8 14-1 5-4 7-8 7ZM9 19c-1-3 2-4 3-7 1 3 5 5 2 9',
 settings:'M9 4l.7-2h4.6l.7 2 2 1 2.5-.4 2 3.7L20 10v4l1.5 1.7-2 3.7L17 19l-2 1-.7 2H9.7L9 20l-2-1-2.5.4-2-3.7L4 14v-4L2.5 8.3l2-3.7L7 5ZM15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0',
 layers:'m2 7 10-5 10 5-10 5-10-5Zm0 5 10 5 10-5M2 17l10 5 10-5',
 quiz:'M9 2h6v4H9zM8 4H5q-1 0-1 1v16q0 1 1 1h14q1 0 1-1V5q0-1-1-1h-3M8 13l3 3 5-6',
 keyboard:'M3 5h18q1 0 1 1v12q0 1-1 1H3q-1 0-1-1V6q0-1 1-1ZM6 9h.1M10 9h.1M14 9h.1M18 9h.1M6 12h.1M10 12h.1M14 12h.1M18 12h.1M8 15.5h8',
 filter:'M3 7h3m4 0h11M3 17h10m4 0h4M6 7a2 2 0 1 0 4 0 2 2 0 1 0-4 0M13 17a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
 down:'m6 9 6 6 6-6',next:'m9 6 6 6-6 6',prev:'m15 6-6 6 6 6',
 shuffle:'M3 6h2c6 0 7 12 13 12h3m-3-3 3 3-3 3M3 18h2c2 0 4-2 5-4m4-5c1-2 2-3 4-3h3m-3-3 3 3-3 3',
 pick:'M3 19 14 8l2 2L5 21zM6 3c7-1 15 6 15 15C17 11 12 6 6 3ZM15 6l2-2 2 2-2 2',
 save:'M6 3h12q1 0 1 1v17l-7-4.5L5 21V4q0-1 1-1Z',
 sound:'M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8m3-11q7 7 0 14',
 eye:'M2 12Q12-3 22 12 12 27 2 12ZM15 12a3 3 0 1 0-6 0 3 3 0 1 0 6 0',
 x:'m6 6 12 12M18 6 6 18',check:'m4 12 5 5 11-11',again:'M4 10a8.5 8.5 0 1 1 .3 6M4 4v6h6',clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2'
}
const icon=n=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[n]+'"/></svg>'
const $=s=>document.querySelector(s), app=$('#app'), popup=$('#popup')
const btn=(action,body,cl='',title='',extra='')=>'<button type="button" data-do="'+action+'" class="'+cl+'" '+(title?'title="'+title+'" aria-label="'+title+'"':'')+' '+extra+'>'+body+'</button>'
const esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const select=(id,label,items,val,ic='')=>'<div class="select">'+(ic?icon(ic):'')+'<select aria-label="'+label+'" id="'+id+'">'+items.map(([k,v])=>'<option value="'+k+'" '+(val==k?'selected':'')+'>'+v+'</option>').join('')+'</select>'+icon('down')+'</div>'
function toast(t){clearTimeout(timer);$('#notice').textContent=t;timer=setTimeout(()=>$('#notice').textContent='',2700)}
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{toast('Storage unavailable. Progress will last for this visit only.')}}
const count=f=>words.filter(w=>f(w.id)).length
const dateNum=()=>{let d=new Date();return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/day}
function streak(){let n=0,i=dateNum();if(!state.days.includes(i))i--;while(state.days.includes(i--))n++;return n}
function random(a){let b=a.slice();for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
const norm=t=>t.trim().normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[\s‐‑–-]+/g,'').replaceAll('isation','ization').replaceAll('aeo','eo').replaceAll('ise','ize')
function check(w,t){
 let alt={'Catalogue':['catalog'],'Dwellings':['dwelling'],'Dispatch':['despatch'],'Artefact':['artifact'],'Baulk':['balk'],'Sherd':['shard','potsherd'],'Palaeography':['paleography'],'Corvée':['corvee labour','corvee labor'],'Ground-penetrating radar':['GPR'],'Terracotta':['terra cotta'],'Stele':['stela'],'Isotope analysis':['isotopic analysis'],'Radiocarbon dating':['carbon dating','carbon-14 dating'],'Reparations':['reparation'],'Coup':['coup d’état',"coup d'etat"]}[w.name]||[]
 return [w.name,...alt].some(x=>norm(x)===norm(t))
}
function speak(id){
 if(!window.speechSynthesis||!window.SpeechSynthesisUtterance)return toast('Audio is unavailable in this browser. See the phonetic spelling in the word bank.')
 let synth=window.speechSynthesis
 synth.cancel()
 const voice=new SpeechSynthesisUtterance(words[id].name),voices=synth.getVoices()
 voice.voice=voices.find(v=>v.lang==='en-GB'&&/Daniel|Serena|Google|Natural/.test(v.name))||voices.find(v=>v.lang==='en-GB')||voices.find(v=>v.lang.startsWith('en'))||null
 voice.lang=voice.voice?.lang||'en-GB';voice.rate=state.speed
 voice.onerror=e=>{if(!['canceled','interrupted'].includes(e.error))toast('Audio unavailable. The word bank includes phonetic spellings.')}
 synth.speak(voice)
}
const day=86400000,key='fieldnotes-history-v1',offsets=[3,7,14,30]
const stages=['Flashcards','Quiz','Typing'],all=words.map((w,id)=>{w.id=id;return id})
const validId=i=>Number.isInteger(i)&&!!words[i]
const unique=a=>[...new Set(a)]
const number=n=>Number.isSafeInteger(n)&&n>=0
const midnight=n=>{let d=new Date(n*day);return +new Date(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate())}
const dateLabel=d=>new Date(d).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})
const blank=()=>({version:2,stars:[],days:[],speed:.88,stats:{},previous:{},completed:0,groups:[],round:null,explored:{},reading:{},last:null})
function readState(o){
 const x=blank()
 if(!o)return x
 const require=ok=>{if(!ok)throw Error('Invalid progress')}
 require(Array.isArray(o.stars)&&o.stars.every(validId)&&Array.isArray(o.days)&&o.days.every(number)&&o.stats&&typeof o.stats==='object')
 x.stars=unique(o.stars);x.days=unique(o.days)
 if([.7,.88,1].includes(o.speed))x.speed=o.speed
 function scores(rows){
   require(rows&&typeof rows==='object'&&!Array.isArray(rows))
   for(const [i,r] of Object.entries(rows))require(validId(+i)&&String(+i)===i&&number(r.tries)&&number(r.correct)&&r.correct<=r.tries)
   return rows
 }
 if(!o.version||o.version===1){x.previous=scores(o.stats);return x}
 require(o.version===2&&number(o.completed)&&o.completed<=words.length)
 x.previous=scores(o.previous);x.stats=scores(o.stats);x.explored=scores(o.explored);x.reading=scores(o.reading)
 x.completed=o.completed
 x.groups=o.groups||batches.slice(0,x.completed)
 require(Array.isArray(x.groups)&&x.groups.length===x.completed&&x.groups.every(g=>Array.isArray(g)&&g.length&&g.length<=10&&g.every(validId)))
 const done=new Set(x.groups.flat())
 require(done.size===x.groups.flat().length)
 for(const id of all){
   const r=x.stats[id]
   require(Boolean(r?.done)===done.has(id))
   if(!r)continue
   require(number(r.stage)&&r.stage<=4&&number(r.due)&&number(r.seen)&&r.due<8640000000000000)
   if(r.known)require(r.known===true&&r.done&&!r.recover&&r.stage<4&&r.due>0)
   if(r.knownAt!=null)require(number(r.knownAt))
   if(r.done)require(number(r.base)&&r.base<1000000&&!!r.due===(r.stage<4))
 }
 const round=o.round
 if(round){
   const batch=round.ids||batches[x.completed]
   require(Array.isArray(batch)&&batch.length&&batch.length<=10&&batch.every(i=>validId(i)&&!done.has(i))&&unique(batch).length===batch.length)
   round.ids=batch
   require(batch&&[0,1,2].includes(round.phase)&&Array.isArray(round.order)&&round.order.length>=1&&round.order.length<=10&&unique(round.order).length===round.order.length&&round.order.every(i=>batch.includes(i)))
   require(number(round.pos)&&round.pos<=round.order.length&&Array.isArray(round.misses)&&round.misses.every(i=>batch.includes(i))&&number(round.quiz)&&number(round.typed)&&round.quiz<=10&&round.typed<=10)
   require(!round.options||Array.isArray(round.options)&&round.options.length===4&&round.options.every(validId)&&round.options.includes(round.order[round.pos]))
   require(!round.answer||typeof round.answer.ok==='boolean'&&typeof round.answer.value==='string')
   x.round=round
 }
 if(o.last&&[o.last.quiz,o.last.typed,o.last.date].every(number)&&x.completed)x.last=o.last
 return x
}
let state=blank(),page='learn',query='',topic='all',filter='all',timer,review=null,explore=null,reading=null,chosenTopic=0
try{
 const raw=localStorage.getItem(key)
 if(raw){const o=JSON.parse(raw);state=readState(o);if(!o.version){localStorage.setItem(key+'-archive',raw);save()}}
}catch{toast('Could not load stored progress. Import a valid backup in Settings.')}
const marked=id=>state.stars.includes(id)
const stat=id=>state.stats[id]||{tries:0,correct:0,stage:0,due:0,seen:0}
// Credits are a view of the other decks, never duplicated scores or review queues.
let external=window.WordCredit?.forField()||new Map()
const credited=id=>external.has(id)&&!stat(id).done
const complete=id=>stat(id).done||credited(id)
const totalDone=()=>count(complete)
const batchCount=()=>state.completed+(state.round?1:0)+Math.ceil((words.length-totalDone()-(state.round?.ids.length||0))/10)
function reconcile(){
 const r=state.round
 if(!r||!r.ids.some(credited))return false
 const before=current(r),past=r.order.slice(0,r.pos)
 r.ids=r.ids.filter(i=>!credited(i))
 if(!r.ids.length){state.round=null;return true}
 r.pos=past.filter(i=>r.ids.includes(i)).length
 r.order=r.order.filter(i=>r.ids.includes(i))
 r.misses=r.misses.filter(i=>r.ids.includes(i))
 if(before!==current(r)){r.reveal=false;r.answer=null;r.options=null}
 for(let k of ['quiz','typed']){
   r[k+'Wins']=(r[k+'Wins']||[]).filter(i=>r.ids.includes(i))
   r[k]=r[k+'Wins'].length
 }
 if(current(r)==null&&r.phase===2){
   if(r.misses.length){r.retry=true;r.order=random(r.misses);r.misses=[];r.pos=0}
   else finishBatch(r)
 }
 return true
}
function refreshShared(){
 const fresh=window.WordCredit?.forField()||new Map()
 if(JSON.stringify([...fresh])===JSON.stringify([...external]))return
 external=fresh
 if(reconcile())save()
 explore=null
 if(!unlocked())reading=null
 if(popup.open)popup.close()
 render()
}
const status=id=>stat(id).known?'Known':credited(id)?'Learned elsewhere':!state.stats[id]?'Unseen':!stat(id).done?'Learning':stat(id).stage===4?'Mastered':'Awaiting review'
const due=()=>all.filter(i=>stat(i).done&&!stat(i).known&&stat(i).due&&stat(i).due<=Date.now()).sort((i,j)=>stat(i).due-stat(j).due)
const unlocked=()=>totalDone()===words.length
const current=r=>r.order[r.pos]
function active(){
 if(page==='learn')return state.round
 if(page==='reviews')return review
 if(page==='explore'&&unlocked())return explore
}
function stamp(){if(!state.days.includes(dateNum()))state.days.push(dateNum())}
function score(table,id,ok){
 const row=table[id]??={tries:0,correct:0}
 row.tries++;row.correct+=+ok
}
function startBatch(){
 if(state.round||unlocked())return
 if(due().length){page='reviews';return}
 // Draw once per new batch. Persist the selection across sessions and stages.
 const ids=random(all.filter(i=>!complete(i))).slice(0,10)
 state.round={ids,order:ids.slice(),phase:0,pos:0,misses:[],quiz:0,typed:0}
}
function advanceStage(){
 let r=state.round
 if(!r||current(r)!=null||r.phase>=2)return
 r.phase++
 const prev=r.order.join()
 r.order=random(r.ids)
 if(r.order.join()===prev)r.order.push(r.order.shift())
 r.pos=0;r.reveal=false
}
function finishBatch(r){
 const base=dateNum()
 for(let id of r.ids){
  const row=state.stats[id]
  row.done=true;row.base=base;row.recover=!!row.miss
  row.due=midnight(base+(row.recover?1:3))
 }
 state.groups.push(r.ids.slice());state.completed++
 state.last={date:base,quiz:r.quiz,typed:r.typed}
 state.round=null
}
function next(r){
 if(!r||current(r)==null)return
 const id=current(r)
 if(r.phase===0){
   if(!r.reveal)return
   state.stats[id]={...stat(id),seen:Date.now()}
   stamp()
 }else if(!r.answer)return
 r.pos++;r.reveal=false;r.options=null;r.answer=null;r.context=null
 if(current(r)!=null)return
 if(r===state.round&&r.phase===2){
   if(r.misses.length){r.retry=true;r.order=random(r.misses);r.misses=[];r.pos=0}
   else finishBatch(r)
 }else if(r===explore&&r.mode==='free'){
   r.order=random(practicePool());r.pos=0
 }
}
function answer(r,value){
 if(!r||r.answer||!r.phase||current(r)==null)return
 const id=current(r),w=words[id]
 const ok=r.phase===1?Number(value)===id:check(w,String(value))
 r.answer={ok,value:String(value).slice(0,140)}
 if(r===explore){
   score(state.explored,id,ok);r.total++;r.good+=+ok;return
 }
 const row=state.stats[id]
 stamp();row.seen=Date.now()
 if(!r.retry)score(state.stats,id,ok)
 if(r===review){
   if(ok){
     if(!row.recover)row.stage++
     row.recover=false;row.miss=false
     row.due=row.stage===4?0:midnight(Math.max(dateNum()+1,row.base+offsets[row.stage]))
     r.good++
   }else{
     row.miss=true;row.due=midnight(dateNum()+1)
   }
 }else{
   if(!ok)row.miss=true
   if(ok&&!r.retry)(r[r.phase===1?'quizWins':'typedWins']??=[]).push(id)
   if(r.phase===1)r.quiz+=+ok
   if(r.phase===2){if(!ok)r.misses.push(id);else if(!r.retry)r.typed++}
 }
 try{window.labTrack?.(id,ok)}catch{}
}
// Deal one due word per batch per pass, oldest groups first. Never borrow future work.
function reviewQueue(){
 const pending=new Set(due())
 const groups=state.groups.map(ids=>random(ids.filter(i=>pending.has(i))).sort((a,b)=>stat(b).due-stat(a).due)).filter(g=>g.length)
 const queue=[]
 while(groups.some(g=>g.length)){
   const pass=random(groups.filter(g=>g.length).map(g=>g.pop()))
   queue.push(...pass.sort((a,b)=>stat(a).due-stat(b).due))
 }
 return queue
}
function startReview(){
 const queue=reviewQueue()
 if(!queue.length)return
 review={phase:2,pos:0,order:queue.slice(0,10),reserve:queue.slice(10),good:0,known:0}
}
function canRetire(r,id){
 if(!r||r!==review||current(r)!==id||r.answer)return false
 const row=stat(id)
 return row.done&&!row.known&&!row.miss&&!row.recover&&
   row.due>0&&row.due<=Date.now()&&dateNum()>=row.base+offsets[0]
}
function markKnown(r,id){
 if(!canRetire(r,id))return
 // Keep the due date and stage intact so undo restores the exact review.
 const row=stat(id)
 row.known=true;row.knownAt=Date.now()
 r.context=null;r.known++;r.order.splice(r.pos,1)
 if(r.reserve.length)r.order.push(r.reserve.shift())
 explore=null
 toast(words[id].name+' · Known. Undo in Word bank.')
}
function restoreKnown(id){
 const row=stat(id)
 if(!row.known)return
 row.known=false;row.knownAt=Date.now()
 toast(words[id].name+' returned to Reviews')
}
const practicePool=()=>all.filter(i=>!stat(i).known&&!credited(i))
const modeNames={free:'Free exploration',twenty:'Random 20',topic:'By topic',weak:'Weak words'}
function startExplore(mode){
 if(!unlocked()||!Object.hasOwn(modeNames,mode))return
 let order=random(practicePool())
 if(mode==='topic')order=order.filter(i=>words[i].t===chosenTopic)
 if(mode==='twenty')order=order.slice(0,20)
 if(mode==='weak'){
   const accuracy=i=>{let r=stat(i),e=state.explored[i];return (r.correct+(e?.correct||0))/(r.tries+(e?.tries||0)||1)}
   order=random(order.sort((a,b)=>accuracy(a)-accuracy(b)).slice(0,20))
 }
 if(!order.length){toast('No words to practise here. Restore a word in Word bank.');return}
 explore={mode,order,pos:0,phase:1,good:0,total:0}
}
function context(r){
 if(r===review){
   const row=stat(current(r))
   return r.context??=(row.recover?-1:3+row.stage)
 }
 if(r===explore)return r.context??=Math.floor(Math.random()*7)
 return r.phase
}
function options(r,w){
 if(r.options)return r.options
 const pool=random(all.filter(i=>i!==w.id&&(words[i].p===w.p||w.p==='adv')))
 const local=pool.filter(i=>words[i].t===w.t)
 const familiar=random((r.ids||[]).filter(i=>i!==w.id&&words[i].p===w.p))
 return r.options=random([w.id,...unique([...local.slice(0,2),...familiar,...pool]).slice(0,3)])
}
const primary=(a,label)=>btn(a,label,'primary')
const actions=(...a)=>'<div class="actions">'+a.join('')+'</div>'
const tag=t=>'<div class="smallcap">'+t+'</div>'
const note=t=>'<p class="note">'+t+'</p>'
const panel=(title,copy,controls='',label='')=>'<section class="panel center">'+(label?tag(label):'')+'<h2>'+title+'</h2>'+note(copy)+controls+'</section>'
const meter=(label,n,total)=>'<div class="meter"><span><strong>'+label+'</strong> of '+total+'</span><span class="track"><i style="width:'+100*n/total+'%"></i></span><span>'+Math.round(100*n/total)+'%</span></div>'
const audio=w=>btn('play:'+w.id,icon('sound'),'icon sound','Hear '+w.name)
const star=w=>btn('star:'+w.id,icon('save'),'icon save '+(marked(w.id)?'saved':''),marked(w.id)?'Remove bookmark':'Bookmark word','aria-pressed="'+marked(w.id)+'"')
const part=w=>({n:'noun',a:'adjective',v:'verb',adv:'adverbial phrase'})[w.p]
const phon=w=>'<div class="phon">/'+w.ipa+'/<span class="dot"></span><i>'+part(w)+'</i></div>'
const line=(w,n=0,hide=false)=>w.s[n].replace('+',hide?'<span class="blank" aria-label="missing term"></span>':'<b>'+(w.proper||w.s[n][0]==='+'?w.name:w.name.toLowerCase())+'</b>')
const example=w=>'<p class="example">“'+line(w)+'”</p>'
function header(){
 const n=due().length
 const nav=[['learn','Learn'],['reviews','Reviews'+(n?' ('+n+')':'')],['bank','Word bank'],['explore','Exploration'],['progress','Progress']]
 $('#head').innerHTML='<a class="brand" href="../vocab/" aria-label="Fieldnotes · Back to Vocabulary"><img src="../lab.svg?v=2" width="70" height="24" alt="">Fieldnotes</a>'+
 '<nav aria-label="Main">'+nav.map(([p,t])=>btn('nav:'+p,t,p===page?'on':'','',p===page?'aria-current="page"':'')).join('')+'</nav>'+
 '<div class="tools"><span class="streak">'+icon('flame')+streak()+' day'+(streak()===1?'':'s')+'</span><span class="divider"></span>'+btn('settings',icon('settings'),'icon','Settings')+'</div>'
 $('#sub').innerHTML=icon('book')+'500 terms <span class="dot"></span>14 topics <span class="dot"></span>'+batchCount()+' batches'
}
const phaseBar=r=>'<div class="bar"><div class="mode">'+stages.map((t,i)=>'<span class="step '+(r.phase===i?'on':'')+'" '+(r.phase===i?'aria-current="step"':'')+'>'+(i<r.phase?icon('check'):['①','②','③'][i])+' '+t+'</span>').join('')+'</div>'+tag('Batch '+(state.completed+1)+' / '+batchCount())+'</div>'
function flash(w,r){
 return '<div class="wordline"><h2 class="term '+(w.name.length>12?'long':'')+'">'+w.name+'</h2>'+audio(w)+'</div>'+phon(w)+'<div class="orn"><span></span></div>'+
 (r.reveal?'<p class="meaning">'+w.def+'</p>':'')+example(w)+actions(r.reveal?primary('next',r.pos===r.order.length-1?'Finish flashcards':'Next card '+icon('next')):primary('reveal',icon('eye')+'Reveal meaning'))
}
function question(w,r){
 const a=r.answer,quiz=r.phase===1,n=context(r)
 let out=n<0?tag('Recall the term'):'<p class="gap">'+line(w,n,!a)+'</p>'
 if(!a)out+='<p class="low clue">'+part(w)+' · '+w.def+'</p>'
 if(quiz)out+='<div class="grid">'+options(r,w).map((id,i)=>btn('choose:'+id,'<span>'+'ABCD'[i]+'</span>'+words[id].name,'option '+(a?(id===w.id?'right':+a.value===id?'wrong':''):''),'',a?'disabled':'')).join('')+'</div>'
 else if(!a)out+='<form id="typeform"><input aria-label="Missing term" id="answer" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="120" required placeholder="Type the term"><button class="primary">Check answer</button></form>'+btn('pass','I don’t know','quiet')
 if(canRetire(r,w.id))out+=actions(btn('known:'+w.id,'I already know this','outline'))
 if(!a)return out
 const other=quiz&&!a.ok?words[+a.value]:null
 let msg=''
 if(!a.ok)msg=other?'<p><b>'+other.name+'</b> · '+other.def+'</p>':a.value?'<p>You typed “'+esc(a.value)+'”.</p>':''
 if(r===review)msg+=note(!a.ok?'Try this word again tomorrow.':stat(w.id).stage===4?'Mastered · All four reviews complete.':'Next review on '+dateLabel(stat(w.id).due)+'.')
 if(!a.ok&&r===state.round)msg+=note(quiz?'You’ll type this term in the next round and review it tomorrow.':'This word will return at the end of typing and again tomorrow.')
 return out+'<div role="status" class="feedback '+(a.ok?'good':'bad')+'"><div class="flex"><b>'+(a.ok?'Correct':'Answer')+' · '+w.name+'</b>'+audio(w)+'</div><p>'+w.def+'</p>'+msg+'</div>'+actions(primary('next',r.pos===r.order.length-1&&r.mode!=='free'?'Continue':'Next word '+icon('next')))
}
function card(r){
 const w=words[current(r)],n=r.pos+1,free=r.mode==='free'
 let label=r.retry?'Correction':r.phase?'Question':'Card'
 if(r===review)label=(context(r)===-1?'Recovery':'Day '+offsets[context(r)-3])+' · Review'
 const help=r.answer?'Enter to continue':!r.phase?'Space to '+(r.reveal?'continue':'reveal'):r.phase===1?'A – D to answer':'Enter to check'
 return (free?note('Question '+(r.total+(r.answer?0:1))+' · '+r.good+' correct'):meter(label+' '+n,n,r.order.length))+
 '<section class="card '+(r.reveal?'back':'')+'"><div class="wrapline"><span class="badge">'+icon(w.t>=9?'pick':'temple')+topics[w.t]+'</span>'+star(w)+'</div>'+
 (r.phase===0?flash(w,r):question(w,r))+'</section><div class="wrapline under"><span class="low">'+(r===state.round?'Progress saved after each answer':r===review?'Typed recall':'Exploration')+'</span><span class="cue">'+help+'</span></div>'
}
function completion(){
 const last=state.last,ids=state.groups[state.completed-1],soon=Math.min(...ids.filter(i=>!stat(i).known).map(i=>stat(i).due).filter(Boolean))
 return panel(unlocked()?'Exploration unlocked':'Batch '+state.completed+' complete',
 'Quiz '+last.quiz+'/'+ids.length+' · Typing '+last.typed+'/'+ids.length+' on the first attempt.<br>'+totalDone()+' of 500 terms completed.'+(Number.isFinite(soon)?' Next review for this batch on '+dateLabel(soon)+'.':''),
 actions(primary(unlocked()?'nav:explore':'begin',unlocked()?'Open Exploration':'Start next batch'),btn('finish','Finish for today','outline')),'All three rounds complete')
}
function learn(){
 const r=state.round
 if(r){
   if(current(r)==null)return phaseBar(r)+panel(stages[r.phase]+' complete',r.phase===0?'Choose the right term for each of the same words in a new sentence.':r.quiz+' of '+r.ids.length+' correct. Now type the same terms from memory in fresh sentences.',actions(primary('advance',r.phase===0?'Start quiz':'Start typing')))
   return phaseBar(r)+card(r)
 }
 if(due().length)return panel('You have '+due().length+' reviews due','Complete your scheduled recall before adding new words.',actions(primary('nav:reviews','Open reviews')),'Today')
 if(unlocked())return panel('All 500 terms completed','Your scheduled reviews will continue. Explore the full collection whenever you like.',actions(primary('nav:explore','Open Exploration')),'Course complete')
 if(state.last?.date===dateNum()&&!state.last.finished)return completion()
 const today=state.last?.date===dateNum(),n=state.completed,size=Math.min(10,words.length-totalDone())
 return '<div class="wrapline">'+tag('Batch '+(n+1)+' of '+batchCount())+'<span class="low">'+totalDone()+' / 500 terms</span></div>'+
 '<section class="card welcome">'+tag(today?'Daily goal reached':'Today’s practice')+'<h2>'+(today?'You’re done for today':(size===10?'Ten words':size+' term'+(size===1?'':'s'))+', three rounds')+'</h2>'+
 note(today?'Your next batch is ready whenever you are.':'Follow the same terms through three different sentences each.')+creditLine()+
 '<div class="road">'+[['cards','Flashcards','Learn the meaning'],['quiz','Quiz','Choose the term'],['keyboard','Typing','Recall it unaided']].map(([i,t,s])=>'<div>'+icon(i)+'<b>'+t+'</b><small>'+s+'</small></div>').join('')+'</div>'+
 actions(primary('begin',(n?'Start next batch':'Start batch 1')+icon('next')))+note('One batch a day · Reviews on days 3, 7, 14 and 30')+'</section>'
}
function reviews(){
 if(review&&current(review)!=null)return tag('Scheduled review')+card(review)
 let ids=due(),coming=all.filter(i=>!stat(i).known&&stat(i).due>Date.now()),days=unique(coming.map(i=>stat(i).due)).sort((a,b)=>a-b)
 return panel(ids.length?ids.length+' due today':'All caught up',review?[(review.order.length?review.good+' of '+review.order.length+' correct':''),
 (review.known?review.known+' marked Known':''),(review.good<review.order.length?'Missed words return tomorrow.':'')].filter(Boolean).join(' · '):'Type each term from memory. Reviews mix due words across batches.',
 actions(ids.length?primary('review','Start review · '+Math.min(10,ids.length)):primary('nav:learn','Return to Learn')),'Reviews')+
 '<section class="panel"><h3>Coming up</h3>'+note('Reviews fall 3, 7, 14 and 30 days after a batch. A mistake adds a next-day check for that word. Pass the final review to earn mastery.')+
 (days.length?days.slice(0,8).map(d=>'<div class="wrapline schedule"><span>'+dateLabel(d)+'</span><strong>'+coming.filter(i=>stat(i).due===d).length+' due</strong></div>').join(''):note('No upcoming reviews.'))+'</section>'
}
const topicChoices=()=>topics.map((t,i)=>[i,t])
function creditLine(){
 const countShared=count(credited)
 return countShared?note(countShared+' learned in IELTS or GRE · already credited. No repeat practice required.'):''
}
const labels=['Unseen','Learning','Awaiting review','Mastered','Known','Learned elsewhere']
function bank(){
 return '<h2>Word bank</h2>'+note('Search all 500 terms. Looking up a word leaves your practice schedule unchanged.')+
 '<div class="bankbar"><input type="search" aria-label="Search terms" placeholder="Search words and definitions" id="search" value="'+esc(query)+'">'+
 select('topic','Topic',[['all','All topics'],...topicChoices()],topic,'filter')+select('filter','Status',['all','Saved','Due',...labels].map(t=>[t,t==='all'?'All words':t]),filter,'layers')+'</div><div id="results"></div>'
}
function results(){
 const dueIds=filter==='Due'?new Set(due()):null
 const list=words.filter(w=>(topic==='all'||w.t===+topic)&&(filter==='all'||filter===status(w.id)||filter==='Saved'&&marked(w.id)||dueIds?.has(w.id))&&norm(w.name+' '+w.def+' '+topics[w.t]).includes(norm(query))).sort((a,b)=>a.name.localeCompare(b.name))
 $('#results').innerHTML=note(list.length+' matching terms')+list.map(w=>'<details data-word="'+w.id+'"><summary><b>'+w.name+'</b>'+(marked(w.id)?icon('save'):'')+'<span class="low">'+(credited(w.id)?'Known · '+external.get(w.id):status(w.id))+'</span>'+icon('down')+'</summary><div class="entry">'+tag(topics[w.t])+'<div class="flex">'+audio(w)+phon(w)+'</div><p>'+w.def+'</p>'+example(w)+star(w)+(stat(w.id).known?btn('restore:'+w.id,'Restore to reviews','outline'):'')+'</div></details>').join('')
}
function totals(table){
 const rows=Object.values(table),sum=f=>rows.reduce((n,r)=>n+r[f],0)
 return sum('correct')+' / '+sum('tries')+' correct'
}
function progress(){
 const n=totalDone()
 return '<h2>Your progress</h2>'+meter(n+' terms',n,500)+
 '<div class="stats">'+labels.filter(t=>t!=='Learned elsewhere'||count(credited)).map(t=>'<div class="stat"><b>'+count(i=>status(i)===t)+'</b>'+t+'</div>').join('')+'</div>'+
 '<section class="panel"><h3>'+state.completed+' of '+batchCount()+' batches complete</h3>'+creditLine()+note('Course · '+totals(state.stats)+' on first attempts and scheduled reviews.')+
 note('Exploration · '+totals(state.explored)+' &nbsp;·&nbsp; Reading · '+totals(state.reading))+
 (Object.keys(state.previous).length?note('Earlier practice · '+Object.keys(state.previous).length+' words · '+totals(state.previous)+'. Your bookmarks and streak carry over. Complete all three new stages for course credit.'):'')+
 actions(primary('nav:reviews','Reviews · '+due().length+' due'),btn('saved',icon('save')+'Saved · '+state.stars.length,'outline'),count(i=>stat(i).known)?btn('knownList','Known · '+count(i=>stat(i).known),'outline'):'')+'</section>'+
 '<section class="panel"><h3>Completed by topic</h3>'+topics.map((t,i)=>{
 const ids=all.filter(id=>words[id].t===i),done=ids.filter(complete).length
 return '<div class="topicrow"><span>'+t+'</span><span class="track"><i style="width:'+100*done/ids.length+'%"></i></span><span>'+done+' / '+ids.length+'</span></div>'
 }).join('')+'</section>'+note('Progress stays in this browser. Use Settings to transfer a backup.')
}
function passage(){
 const r=reading,story=readings[r.id],q=story.qs[r.pos]
 if(!q)return panel(story.title,r.good+' of '+story.qs.length+' correct.',actions(primary('exit','Back to Exploration')),'Reading complete')
 const [prompt,items,correct,explanation]=q
 return '<article class="panel prose">'+tag(story.kind)+'<h2>'+story.title+'</h2>'+story.text.map(p=>'<p>'+p+'</p>').join('')+'</article>'+
 '<section class="panel">'+tag('Question '+(r.pos+1)+' of '+story.qs.length)+'<h3>'+prompt+'</h3>'+items.map((t,i)=>btn('readanswer:'+i,t,'option '+(r.answer==null?'':i===correct?'right':i===r.answer?'wrong':''),'',r.answer==null?'':'disabled')).join('')+
 (r.answer==null?'':'<div class="feedback '+(correct===r.answer?'good':'bad')+'">'+explanation+'</div>'+actions(primary('readnext','Continue')))+'</section>'+actions(btn('exit','Exit passage','outline'))
}
function exploration(){
 if(!unlocked())return panel('Exploration unlocks at 500','Complete three rounds for all remaining terms to unlock free exploration, Random 20, topic practice, weak words and reading. You can keep doing scheduled reviews afterwards.',meter(totalDone()+' terms',totalDone(),500)+actions(primary('nav:learn','Continue learning')),'Exploration · Locked')
 if(reading)return passage()
 if(explore){
   if(current(explore)==null)return panel('Set complete',explore.good+' of '+explore.total+' correct.',actions(primary('exit','Back to Exploration')))
   return '<div class="wrapline">'+tag(modeNames[explore.mode])+btn('exit','End session','outline')+'</div>'+card(explore)
 }
 const size=practicePool().length
 const practice=size?panel('Free exploration','Shuffled questions exclude Known words and terms credited from other decks.',actions(primary('mix:free','Start exploring'),btn('mix:twenty','Random '+Math.min(20,size),'outline')),size+' terms available')+
 '<section class="panel"><h3>Focused practice</h3>'+note('Choose one topic or practise your 20 least accurate words in random order.')+
 '<div class="focus">'+select('chosen','Practice topic',topicChoices(),chosenTopic)+btn('mix:topic','Practise topic','outline')+btn('mix:weak','Weak words','outline')+'</div></section>':panel('All terms known','Restore a word in Word bank to practise it again.',actions(primary('nav:bank','Word bank')))
 return practice+
 '<section class="panel"><h3>Reading exploration</h3>'+note('Read each fictional account and answer three questions about language and evidence.')+readings.map((story,i)=>btn('read:'+i,story.title+icon('next'),'schedule')).join('')+'</section>'
}
function settings(){
 popup.innerHTML='<div class="wrapline"><h2>Settings</h2>'+btn('close',icon('x'),'icon','Close')+'</div><label for="speed">Pronunciation speed</label>'+select('speed','Speech speed',[[.7,'Slow'],[.88,'Steady'],[1,'Normal']],state.speed)+note('Audio uses a voice installed on this device.')+
 '<label for="theme">Appearance</label>'+select('theme','Appearance',[['light','Light'],['dark','Dark']],document.documentElement.hasAttribute('data-fn-dark')?'dark':'light')+
 '<div class="backup"><h3>Transfer progress</h3>'+note('This browser saves your place. Export a backup before switching devices. Import keeps your furthest batch and combines bookmarks.')+
 actions(btn('export','Export','outline'),btn('import','Import','outline'))+'<input hidden id="file" type="file" accept=".json"><p id="backupmsg" role="status"></p></div>'
 popup.showModal()
}
function backup(){
 const blob=new Blob([JSON.stringify({...state,format:key})],{type:'application/json'})
 const a=document.createElement('a')
 a.href=URL.createObjectURL(blob);a.download='Fieldnotes-progress.json';a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),3000)
 $('#backupmsg').textContent='Backup prepared. Keep the JSON file to import on another device.'
}
function mergeData(data){
 if(data.format!==key)throw Error()
 const x=readState(data)
 const rank=s=>100*s.groups.flat().length+(s.round?1+25*s.round.phase+(s.round.retry?12:0)+s.round.pos:0)
 const [ahead,other]=rank(x)>rank(state)?[x,state]:[state,x]
 for(const id of all){
   const row=other.stats[id],old=ahead.stats[id]
   if(row?.done&&old?.done){
     const newer=row.stage>old.stage||row.stage===old.stage&&row.seen>old.seen?row:old
     const choice=(row.knownAt||0)>(old.knownAt||0)?row:old
     ahead.stats[id]={...newer,known:!!choice.known&&!newer.recover&&newer.stage<4,knownAt:choice.knownAt||0}
   }
   for(let field of ['reading','previous','explored'])if((other[field][id]?.tries||0)>(ahead[field][id]?.tries||0))ahead[field][id]=other[field][id]
 }
 ahead.days=unique([...ahead.days,...other.days]);ahead.stars=unique([...ahead.stars,...other.stars])
 state=ahead;reconcile();explore=reading=review=null
}
async function restore(file){
 if(!file)return
 try{
   if(file.size>2000000)throw Error()
   mergeData(JSON.parse(await file.text()))
   popup.close();save();page='learn';render();toast('Progress imported')
 }catch{$('#backupmsg').textContent='Choose a valid Fieldnotes backup.'}
}
function render(){
 header()
 app.innerHTML=({learn,reviews,bank,progress,explore:exploration})[page]()
 if(page==='bank')results()
 if($('#answer'))$('#answer').focus({preventScroll:true})
}
function act(action){
 const [cmd,v]=action.split(':'),id=+v,r=active()
 if(cmd==='play')return speak(id)
 if(cmd==='settings')return settings()
 if(cmd==='export')return backup()
 if(cmd==='import')return $('#file').click()
 if(cmd==='close')return popup.close()
 if(cmd==='nav'){page=v;if(v==='reviews'&&review&&current(review)==null)review=null}
 if(cmd==='known')markKnown(r,id)
 if(cmd==='restore'&&page==='bank')restoreKnown(id)
 if(cmd==='saved'||cmd==='knownList'){filter=cmd==='saved'?'Saved':'Known';topic='all';query='';page='bank'}
 if(cmd==='star'){
   state.stars=marked(id)?state.stars.filter(i=>i!==id):state.stars.concat(id)
   if(page==='bank'){
     save();results();const row=$('[data-word="'+id+'"]');if(row)row.open=true
     return
   }
 }
 if(popup.open)popup.close()
 if(cmd==='begin')startBatch()
 if(cmd==='advance')advanceStage()
 if(cmd==='finish'){state.last.finished=true;page='learn'}
 if(cmd==='review')startReview()
 if(cmd==='reveal'&&r?.phase===0)r.reveal=true
 if(cmd==='choose'&&r?.options?.includes(id))answer(r,id)
 if(cmd==='pass'&&r?.phase===2)answer(r,'')
 if(cmd==='next'&&r){next(r);r.context=null}
 if(cmd==='mix')startExplore(v)
 if(cmd==='exit')explore=reading=null
 if(cmd==='read'&&unlocked())reading={id,pos:0,good:0}
 if(cmd==='readanswer'&&reading&&reading.answer==null){
   const ok=readings[reading.id].qs[reading.pos][2]===id
   reading.answer=id;reading.good+=+ok;score(state.reading,reading.id,ok)
 }
 if(cmd==='readnext'&&reading?.answer!=null){reading.pos++;reading.answer=null}
 render();save()
 if(cmd==='next'&&r&&!state.round&&r.phase===2&&page==='learn'){popup.innerHTML=completion();popup.showModal()}
 if(['nav','begin','advance','review','exit','mix','read'].includes(cmd)&&app.getBoundingClientRect().top<0)app.scrollIntoView({block:'start'})
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-do]')
 if(b&&!b.disabled)act(b.dataset.do)
})
document.addEventListener('submit',e=>{
 if(e.target.id!=='typeform')return
 e.preventDefault()
 const val=$('#answer').value.trim()
 if(val){answer(active(),val);save();render()}
})
document.addEventListener('input',e=>{if(e.target.id==='search'){query=e.target.value;results()}})
document.addEventListener('change',e=>{
 const el=e.target,v=el.value
 if(el.id==='topic'){topic=v;results()}
 if(el.id==='filter'){filter=v;results()}
 if(el.id==='chosen')chosenTopic=+v
 if(el.id==='speed'){state.speed=+v;save()}
 if(el.id==='file')restore(el.files[0])
 if(el.id==='theme'){
   document.documentElement.dataset.theme=v
   document.documentElement.toggleAttribute('data-fn-dark',v==='dark')
   try{localStorage.setItem('english-lab-theme',v)}catch{}
 }
})
document.addEventListener('keydown',e=>{
 if(popup.open||e.repeat||e.ctrlKey||e.metaKey||e.altKey||e.target.matches('input,select,button,summary,a,textarea'))return
 const r=active()
 if(!r||current(r)==null)return
 const index='abcd'.indexOf(e.key.toLowerCase())
 if(r.answer&&e.key==='Enter'){e.preventDefault();act('next')}
 else if(!r.phase&&[' ','Enter'].includes(e.key)){e.preventDefault();act(r.reveal?'next':'reveal')}
 else if(!r.answer&&r.phase===1&&index>=0){e.preventDefault();act('choose:'+r.options[index])}
})
window.addEventListener('storage',e=>{
 if(e.key!==key){if(!e.key||window.WordCredit?.decks[e.key])refreshShared();return}
 if(!e.newValue)return
 try{state=readState(JSON.parse(e.newValue));reconcile();explore=review=reading=null;render()}catch{}
})
window.addEventListener('focus',()=>{if(!state.round&&!active()&&!popup.open&&['learn','reviews'].includes(page))render()})
window.addEventListener('pageshow',refreshShared)
if(reconcile())save()
render()
