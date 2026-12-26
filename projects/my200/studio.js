const $=id=>document.getElementById(id),ids=cards.map((_,i)=>i), pics={
wave:'M3 10v4M7.5 6v12M12 3v18M16.5 8v8M21 10v4',
mic:'M9 5a3 3 0 016 0v7a3 3 0 01-6 0ZM5 11v1a7 7 0 0014 0v-1M12 19v3M9 22h6',
books:'M4 4v16M8 4v16M12 6v14M16 4l5 15',
chart:'M4 20V10M11 20V4M18 20v-7M2 20h20',
help:'M22 12a10 10 0 11-20 0 10 10 0 0120 0M9 9a3 3 0 115 2q-2 1-2 3M12 17h.01',
settings:'M4 6h5m5 0h6M4 17h8m5 0h3M14 6a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0M17 17a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0',
layers:'M2 7l10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5',
save:'M6 3h12a1 1 0 011 1v17l-7-5-7 5V4a1 1 0 011-1Z',
sound:'M3 9h4l5-5v16l-5-5H3ZM16 8q4 4 0 8M19 5q7 7 0 14',
bulb:'M9 18h6M10 21h4M9 15C9 13 5 12 5 8a7 7 0 0114 0c0 4-4 5-4 7M9 8q0-2 2-3',
check:'M4 12l5 5L20 6',x:'M6 6l12 12M6 18L18 6',clock:'M21 13a9 9 0 11-18 0 9 9 0 0118 0M12 8v5l3 2M9 1h6',stop:'M6 6h12v12H6Z',eye:'M2 12Q12 -3 22 12Q12 27 2 12ZM15 12a3 3 0 11-6 0 3 3 0 016 0'
}
function ic(name,n=20){return '<svg aria-hidden="true" width="'+n+'" height="'+n+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="'+pics[name]+'"/></svg>'}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),btn=(action,t,cls='btn',title='')=>'<button class="'+cls+'" data-do="'+action+'" '+(title?'aria-label="'+title+'" title="'+title+'"':'')+'>'+t+'</button>',num=i=>String(i+1).padStart(3,'0')
const key='my200-studio-1',days=[1,3,7,14,30],date=(d=new Date())=>Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000,pretty=n=>new Date(n*86400000).toLocaleDateString('en-GB',{day:'numeric',month:'short',timeZone:'UTC'})
let db={r:{},saved:[],log:[],len:5,mode:'mix',limit:30},volatile=false
try{Object.assign(db,JSON.parse(localStorage.getItem(key))||{})}catch{volatile=true}
db.marks??={}
function cache(){try{localStorage.setItem(key,JSON.stringify(db))}catch{volatile=true}}
function stamp(){return Math.max(Date.now(),(db.stamp||0)+1)}
function store(sessionChanged=true){if(sessionChanged)db.stamp=stamp();cache()}
// A learned frame is final until the learner explicitly reopens it.
// Keep the far-future due value for older offline clients and the dashboard.
const learned=i=>db.r[i]?.last===3,remaining=()=>ids.filter(i=>!learned(i))
const due=i=>db.r[i]&&!learned(i)&&db.r[i].due<=date(),ready=()=>ids.filter(due).sort((a,b)=>db.r[a].due-db.r[b].due),saved=i=>db.saved.includes(i)
const bonus=ids.slice(200),order=[0,2,15,30,8,...bonus,...Array.from({length:10},(_,k)=>Array.from({length:20},(_,j)=>((j*7+6)%20)*10+k)).flat().filter(i=>![0,2,15,30,8].includes(i))]
function shuffled(pool){
 const a=[...pool]
 for(let n=a.length-1;n>0;n--){const j=Math.floor(Math.random()*(n+1));[a[n],a[j]]=[a[j],a[n]]}
 return a
}
function plan(mode=db.mode,avoid=[]){
 if(mode==='due')return ready().slice(0,db.len)
 if(mode==='saved')return db.saved.filter(i=>!learned(i)).slice(0,db.len)
 if(mode==='shuffle')return shuffled(remaining()).slice(0,db.len)
 // Prioritise unseen patterns and leave scheduled reviews in their own queue.
 const fresh=ids.filter(i=>!db.r[i])
 const pool=[...shuffled(fresh.filter(i=>!avoid.includes(i))),...shuffled(fresh.filter(i=>avoid.includes(i))),...shuffled(ready())]
 return pool.slice(0,5)
}
function session(list,daily=false,refill=false){
 list=list.filter(i=>!learned(i))
 db.s={day:date(),list,finished:[],at:list[0]??null,again:[],steps:{},hints:{},extra:{daily,refill}}
 store()
}
function startDay(){
 const old=db.s?.list||[]
 db.mode='mix';db.len=5
 session(plan('mix',old),true)
}
function checkDay(){
 if(db.s.day!==date()&&!document.hidden&&!$('modal').open&&document.activeElement?.id!=='answer'){
  clearNotes();startDay();render()
 }
}
function initialSession(){
 if(!db.s||db.s.day!==date())startDay()
 else{
  // Preserve sessions that have real work in them on upgrade.
  if(db.s.extra?.daily===undefined&&db.mode==='mix'&&db.s.list.length===5){
   if(db.s.at===null||(!db.s.finished.length&&!db.s.again.length&&!Object.keys(db.s.steps).length&&db.s.at===db.s.list[0]))startDay()
   else db.s.extra={daily:true}
  }
  reconcile()
 }
}
function freshSet(){
 clearNotes();db.mode='mix';db.len=5
 session(plan('mix'),true,true);view='practice';render()
}
function topLine(){
 const s=db.s, daily=s.extra?.daily
 const today=new Set(db.log.filter(([day,id,n])=>day===date()&&n===3&&learned(id)).map(x=>x[1])).size
 const heading=daily?(s.list.length===5?'Daily five':'Daily practice'):'Practice'
 const line= s.extra?.refill&&!s.finished.length&&s.at!==null?'Set complete · Next '+s.list.length+' ready':pretty(date())+' · '+today+' learned today'
 return '<div class="dailyHead"><div><span class="dateline" role="status">'+line+'</span><h1>'+heading+'</h1></div><div class="dailyRight">'+btn('learnedLibrary',ids.filter(learned).length+' / 210 learned','tally')+btn('settings',ic('settings',19),'circle','Session settings')+'</div></div>'
}
function practiceTools(){
 return '<div class="practiceTools">'+btn('tools',ic('layers',17)+'Speaking challenges','plain')+btn('errors','My corrections','plain')+(ready().length?btn('dueList',ready().length+' due for review','btn'):'')+'</div>'
}
function finishControls(i,k){
 return '<div class="finishControls">'+btn('rate:3',ic('check',19)+'Learned','primary')+
 (k===0?btn('next',ic('eye',18)+'Hide and recall','btn'):k===3?btn('backStage','Back to question','btn'):btn('rate:1','Review tomorrow','btn'))+
 '</div><div class="learnHint">Tap Learned to move on. Revisit anytime in Library.</div>'
}
let lastLearned=null
function undoLearned(){
 const item=lastLearned;lastLearned=null
 if(!item||db.r[item.i]?.time!==item.time||db.stamp!==item.stamp)return notify('Open Learned in Library to resume this frame.')
 const {i,previous,session:before}=item
 db.s=before;before.steps[i]??=previous?1:0
 if(previous)db.r[i]={...previous,time:stamp()}
 else db.r[i]={last:1,time:stamp(),tries:0,level:0,due:date()}
 reconcile()
 $('toast').hidden=true;store();view='practice';render()
}
function nextPending(s){
 return s.list.find(i=>!s.finished.includes(i)&&!s.again.includes(i)&&!learned(i))??s.again.find(i=>!learned(i))??null
}
function reconcile(){
 const s=db.s
 s.finished=[...new Set([...s.finished,...s.list.filter(learned)])]
 s.again=s.again.filter(i=>!s.finished.includes(i))
 if(s.at==null||s.finished.includes(s.at))s.at=nextPending(s)
}
initialSession()
function learnedLibrary(){
 view='library';topic=-1;query='';kind='learned';render()
}
function donePanel(){
 const s=db.s,n=ids.filter(learned).length,all=n===ids.length
 const active=Object.values(db.r).filter(r=>r.last!==3)
 const next=active.length?Math.min(...active.map(r=>r.due)):null
 const count=s.list.filter(learned).length
 const title=all?'All 210 frames learned':s.list.length?'Session complete':'All caught up'
 const detail=all?'You have finished the entire collection. Revisit a frame whenever you like.':(s.list.length?count+' learned · '+(s.finished.length-count)+' set for review. ':'')+(ready().length?ready().length+' due now.':next!==null?'Next review on '+pretty(next)+'.':'')
 return '<div class="grid"><div class="panel success"><div class="logo">'+ic('check',25)+'</div><h1>'+title+'</h1><p>'+detail+'</p><div class="learnCount">'+n+' of 210 learned</div>'+
 (plan('mix').length?btn('more','Start a random set','primary wide space'):'')+
 (n?btn('learnedLibrary','Revisit learned frames','btn wide space'):'')+btn('progress','See progress','plain wide space')+
 (s.list.length?'<details class="space"><summary>Optional speaking challenge</summary><div id="challenge">'+challenge()+'</div></details>':'')+'</div>'+(s.list.length?queue():'')+'</div>'
}
function revisit(i){
 const d=$('modal');if(d.open)d.close()
 modal('Recall · Frame '+num(i),'<p class="example">'+esc(cards[i][2])+'</p><p class="example">'+esc(cards[i][4])+'</p><p class="small">Try both questions from memory. This frame will stay learned.</p>'+btn('detail:'+i,'Show frame and examples','primary wide'))
}
function reopen(i){
 if(!learned(i))return
 const r=db.r[i]
 db.r[i]={...r,time:Math.max(stamp(),r.time+1),due:date(),level:0,last:1}
 const s=db.s
 if(s.list.includes(i)){
   s.finished=s.finished.filter(j=>j!==i)
   s.steps[i]=0;delete s.hints[i];s.at=i
 }else if(s.at===null)session([i])
 store();$('modal').close();view='practice';render()
 notify(s.list.includes(i)||db.s.at===i?'Back in practice.':'Added to due reviews. Your current session is unchanged.')
}


let bonusLink=new URLSearchParams(location.search).get('set')==='201',view=bonusLink?'library':'practice',interval,notes={},toastTimer,filtered=[]
function notify(t){$('toast').textContent=t;$('toast').hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').hidden=true,3700)}
function stop(){clearInterval(interval);window.speechSynthesis?.cancel()}
function clearNotes(){notes={}}
function step(i){return db.s.steps[i]??(db.r[i]?1:0)}
function gotoCard(i){db.s.at=i;view='practice';store();render()}
function header(){let links=[['practice','mic','Practice'],['library','books','Library'],['progress','chart','Progress']]
$('bar').innerHTML=btn('practice','<img alt="" width="40" height="40" src="./icon192.png?v=4">The Speaking Lab','brand')+'<nav>'+links.map(([v,a,t])=>btn(v,ic(a)+t,view===v?'on':'')).join('')+'</nav><div class="tools flex">'+btn('transfer','Transfer','sync')+btn('devices','Get app','accessBtn')+btn('help',ic('help',22),'muted','How to practise')+'</div>'}
function title(t,b=''){return '<div class="row title"><h1>'+t+'</h1>'+b+'</div>'}
function render(){stop();header();$('app').innerHTML=(volatile?'<p class="hint">Private storage is unavailable. Keep this tab open to retain your progress.</p>':'')+(view==='practice'?practice():view==='library'?library():progress());if(view==='library')filter();window.scrollTo(0,0)}
function bookmark(i){return btn('save:'+i,ic('save'),'circle'+(saved(i)?' marked':''),saved(i)?'Remove bookmark':'Bookmark structure')}
function queue(hide=false){let s=db.s;if(!s.list.length)return '';return '<section class="panel queue"><div class="row"><h2>This set</h2><span class="badge">'+s.finished.length+' of '+s.list.length+'</span></div><div class="track"><i style="width:'+s.finished.length*100/s.list.length+'%"></i></div>'+s.list.map((j,k)=>{let done=s.finished.includes(j),active=j===s.at;return btn('card:'+j,'<span class="num">'+(done?ic('check',16):k+1)+'</span>'+(hide?'Frame '+num(j):cards[j][3])+'<span class="end">'+(active?ic('wave'):learned(j)?'Learned':done?'Review':s.again.includes(j)?'Retry':due(j)?'Due':'')+'</span>','item '+(done?'past':active?'active':''))}).join('')+'</section>'}
function highlight(i){let [p,m]=cards[i];if(i===200)return m.replace('takes issue with is not','<b>takes issue with is not</b>').replace('but our','<b>but</b> our');let a=p.split('…').map(t=>t.trim().replace(/[?.]$/,'')).filter(t=>t.length>=3).sort((a,b)=>b.length-a.length);let b=a.find(t=>m.toLowerCase().includes(t.toLowerCase()));if(!b)return m;let j=m.toLowerCase().indexOf(b.toLowerCase());return m.slice(0,j)+'<b>'+m.slice(j,j+b.length)+'</b>'+m.slice(j+b.length)}
function coach(i,k){let note=k===0?(tips[i]||'Say the example once. Notice which words hold the sentence together and which you can replace.'):k===1?'Finish one complete thought. If a word comes out wrong, repair just that phrase and keep going.':k===2?'Keep the same structure, but change the subject and the details. Try to make it sound like something you’d actually say.':'Check the small words, verb forms and endings. Count a response as independent only if you could use the structure on both topics without a hint.'
return '<div class="panel coach"><h3 class="flex">'+ic('bulb',21)+'Coach’s note</h3><p>'+note+'</p></div>'}
const questions=['Would you take a well-paid job if it left you little time to read?','When should a journalist decide to delay a story?','Should universities reward students for challenging their teachers?','What makes a neighbourhood a good place to grow up?','Should you be allowed to opt out of being photographed in public?','What does a person owe the community they grew up in?','Is giving up a hobby ever a sensible choice?','Do public libraries need to be quiet?','Should an employer care how someone spends their free time?','Which matters more in a crisis, honesty or reassurance?','How can a teacher tell whether students are thinking for themselves?','When does personal ambition become a problem for other people?','What makes you change your mind about someone?','Describe a routine you would defend even if it seemed inefficient.','Is it easier to trust a stranger online or in person?','What would you change about the way people travel in Dhaka?','Do films make reliable history teachers?','Why do intelligent people sometimes share false stories?','Is there a place for competition in a friendship?','Should schools let students choose their own reading lists?']
function challenge(){let s=db.s;return '<div class="meta">One minute · Free speaking</div><h2 class="space">'+questions[(s.challenge??db.log.length)%questions.length]+'</h2><p>Use '+(s.list.length>1?'two structures':'the structure')+' from today if they fit. Speak for a minute, then check which phrases came naturally.</p><details><summary>Reveal today’s patterns</summary>'+s.list.map(i=>'<div class="space">'+cards[i][0]+'</div>').join('')+'</details>'+btn('challenge','Different question','plain') }
function bonusBar(full=false){
 const left=bonus.filter(i=>!learned(i)).length
 const open=db.s.list.length===10&&db.s.list[0]===200&&db.s.at!==null
 return '<section class="newset '+(full?'expanded':'')+'"><div><div class="meta">Bonus · 201–210</div><h3>Disagreeing precisely</h3>'+(full?'<p class="space">“'+cards[200][1]+'”</p><p class="small space">Starting this set replaces the current queue and keeps previous ratings.</p>':'')+'</div>'+btn(full?(left?'trainBonus':'learnedLibrary'):'bonus',full?(!left?'All learned':open?'Resume set':left===10?'Practise all 10':'Practise remaining '+left):'View all 10',full?'primary':'btn')+'</section>'}
function examples(i){return [cards[i][1],...extraExamples[i]]}
function exampleList(i){
 return '<ol class="models">'+examples(i).map((m,j)=>'<li><span>'+(j===0?highlight(i):esc(m))+'</span>'+btn('listen:'+i+'-'+j,ic('sound',18),'circle','Listen to example '+(j+1))+'</li>').join('')+'</ol>'
}
function say(t){
 if(!window.speechSynthesis)return notify('Speech playback is unavailable on this device.')
 window.speechSynthesis.cancel()
 let u=new SpeechSynthesisUtterance(t);u.lang='en-GB';u.rate=.91
 u.onerror=e=>{if(!['canceled','interrupted'].includes(e.error))notify('No voice available.')}
 window.speechSynthesis.speak(u)
}
function frameNav(i,list,action){
 if(list.length===1)return ''
 const at=list.indexOf(i), link=(inc,title)=>btn(action+':'+list[(at+inc+list.length)%list.length],title,'btn')
 return '<div class="frameNav">'+link(-1,'Previous')+'<span>'+(at+1)+' of '+list.length+'</span>'+link(1,'Next')+'</div>'
}
function wording(i,text){
 const clean=x=>x.toLowerCase().replace(/[’']s\b/g,' s').replace(/[’']/g,'').replace(/[^a-z0-9]+/g,' ').trim()
 let words=clean(text).split(' '),a=cards[i][0].split('…').map(clean).filter(Boolean),pos=0
 if(i===200)a=['what','takes issue with is not','but']
 if(i===6)a=['seems to be asking whether']
 if(!clean(text))return 'Type your sentence first, or compare it yourself after speaking.'
 if(!a.length)return 'Compare your answer with the examples.'
 for(let part of a){
  let chunk=part.split(' '),found=false
  for(let k=pos;k+chunk.length<=words.length;k++){
   if(chunk.every((word,n)=>word===words[k+n])){pos=k+chunk.length;found=true;break}
  }
  if(!found)return 'Some fixed words are missing or out of order. Try again or reveal the frame to compare.'
 }
 return 'The fixed words appear in order. Check the meaning and grammar against the examples.'
}
const rounds=[
 'Should schools make financial literacy compulsory?','How would you improve public transport where you live?','Should journalists publish images made with AI?','What makes a book worth rereading?','Is a longer working week ever justified?','Why might a student hesitate to challenge a teacher?','Should museums be free to visit?','What would make a city feel safer after dark?','When is it worth changing your mind in public?','How should a newspaper correct a serious mistake?','Is privacy worth sacrificing for convenience?','Should universities assess teamwork?','Would you trade a higher salary for more free time?','How do you decide whether to trust a stranger?','Should libraries stay open all night?','Does speaking more than one language change how you think?','Describe a habit that saves you time.','Should employers look at applicants’ social media?','Why do some public campaigns fail?','What can local reporting achieve that national news cannot?','What would make you move away from your home town?','When should a teacher let a student fail?','Why can a popular idea be difficult to question?','Does owning fewer things make life easier?'
]
const practiceKey=key+'-challenges',weekKey=()=>date()-((new Date().getDay()+6)%7)
let logbook={errors:[],weeks:[],seen:[]},trial=null,trialTick
try{Object.assign(logbook,JSON.parse(localStorage.getItem(practiceKey))||{})}catch{}
function bookSave(){try{localStorage.setItem(practiceKey,JSON.stringify(logbook))}catch{notify('Keep this page open. Your browser blocked saving.')}}
function toolsMenu(){
 clearInterval(trialTick)
 let week=logbook.weeks.find(x=>x.week===weekKey())
 modal('Speaking challenges','<p>Use a familiar frame on a new topic, combine two ideas, or test yourself without a model.</p>'+btn('trial:1','New topic · one frame','primary wide')+btn('trial:2','Combine two frames','btn wide')+btn('trial:3','Combine three frames','btn wide')+btn('trial:0',(week?'Repeat':'Start')+' weekly test · 2 minutes','btn wide')+'<p class="small">'+(week?'Last self-check this week · '+week.score+'/3':'Weekly test available')+' · Notes stay in this browser.</p>'+(logbook.lastTransfer?'<p>Last transfer · '+logbook.lastTransfer.score+'/3</p>':'')+btn('errors','Personal error log · '+logbook.errors.filter(x=>!x.done).length+' open','btn wide')+'<h3>Weekly self-checks</h3>'+logbook.weeks.slice(0,5).map(x=>'<p>'+esc(pretty(x.day))+' · '+x.score+'/3<br>'+esc(x.q)+'</p>').join(''))
}
function newTrial(n){
 clearInterval(trialTick)
 let pool=rounds.filter(x=>!logbook.seen.includes(x))
 if(!pool.length){pool=rounds;logbook.seen=[]}
 const q=pool[Math.floor(Math.random()*pool.length)]
 logbook.seen.push(q);bookSave()
 const candidates=[...new Set([...(db.s.at==null?[]:[db.s.at]),...db.s.list,...Object.keys(db.r).map(Number),...ids])].filter(i=>!learned(i));
 if(n>candidates.length){modal('Speaking challenge','<p>Choose a smaller challenge or the weekly test. Learned frames stay in your library.</p>'+btn('tools','Back to challenges'));return}
 trial={q,n,picks:candidates.slice(0,n),text:'',seconds:n?60:120}
 modal(n?'Transfer practice':'Weekly speaking test','<p>'+(n?'Study '+(n===1?'this frame':'these frames')+'. The topic appears when you start. Use each frame once.':'Answer an unseen question. State your view, explain it and give a specific example. No frames or notes will be shown.')+'</p>'+trial.picks.map(i=>'<p class="example">'+esc(cards[i][0])+'</p>').join('')+btn('beginTrial','Start · '+trial.seconds+' seconds','primary wide')+(n?btn('swapTrial','Change frames','btn wide'):'')+btn('tools','Back to challenges','plain wide'))
}
function beginTrial(){
 const end=Date.now()+trial.seconds*1000
 modal('Speak from memory','<p class="example">'+esc(trial.q)+'</p><h2 id="trialTime">'+trial.seconds+'s</h2><p>Speak aloud. Add a transcript afterwards if you want feedback.</p>'+btn('finishTrial','Finish and reflect','primary wide'))
 clearInterval(trialTick)
 trialTick=setInterval(()=>{const t=$('trialTime');if(!t||!$('modal').open){clearInterval(trialTick);return}const left=Math.max(0,Math.ceil((end-Date.now())/1000));t.textContent=left?left+'s':'Time is up';if(!left)clearInterval(trialTick)},250)
}
function finishTrial(){
 clearInterval(trialTick)
 modal('Self-check','<p>'+esc(trial.q)+'</p>'+trial.picks.map(i=>'<p>'+esc(cards[i][0])+'</p>').join('')+[trial.n?'I used each frame accurately.':'I stated my position clearly.','I gave a specific example.','I finished without unnecessary restarts.'].map((t,i)=>'<p><label><input type="checkbox" style="width:auto;min-height:auto" id="crit'+i+'"> '+t+'</label></p>').join('')+'<textarea id="transcript" aria-label="Optional transcript" placeholder="Optional transcript or notes"></textarea><p class="small">Copy the prompt into your coaching chat for feedback. No recording or automatic submission.</p>'+btn('copyCoach','Copy feedback prompt','btn wide')+'<p role="status" id="copyResult"></p>'+btn('saveTrial','Save self-check','primary wide'))
}
function errorMenu(){
 const list=logbook.errors
 modal('Personal error log','<label>Category<select id="errorClass"><option>Grammar</option><option>Collocation</option><option>Word choice</option><option>Pronunciation</option><option>Fluency</option></select></label><textarea id="slip" aria-label="Original wording" placeholder="What I said"></textarea><textarea id="repair" aria-label="Correction" placeholder="What I want to say"></textarea>'+btn('saveError','Save correction','primary wide')+'<p class="small">Practise the repair from memory. Saved in this browser.</p>'+list.map((e,i)=>'<div class="block"><b>'+esc(e.cat)+' · '+(e.done?'Reviewed':'Open')+'</b><p>'+esc(e.slip)+'</p><details><summary>Reveal correction</summary><p>'+esc(e.fix)+'</p></details>'+btn('resolve:'+i,e.done?'Practise again':'Mark reviewed','plain')+'</div>').join('')+btn('tools','Back to challenges','btn wide'))
}
function coachAction(a,j){
 if(a==='tools')toolsMenu()
 if(a==='trial')newTrial(j)
 if(a==='swapTrial'){let used=trial.picks;trial.picks=[...shuffled(remaining().filter(i=>!used.includes(i))),...used].slice(0,trial.n);$('modal').querySelectorAll('.example').forEach((p,i)=>p.textContent=cards[trial.picks[i]][0])}
 if(a==='beginTrial')beginTrial()
 if(a==='finishTrial')finishTrial()
 if(a==='copyCoach'){
  let msg='Assess this spontaneous speaking answer for grammar, collocations, coherence and unnecessary restarts. Quote each error and give a natural repair. Ask me to retry on a different topic. Question — '+trial.q+'\nFrames — '+(trial.picks.map(i=>cards[i][0]).join(' / ')||'Free response')+'\nAnswer — '+($('transcript').value||'I will give this aloud.')
  const fallback=()=>{$('copyResult').textContent=msg}
  if(navigator.clipboard)navigator.clipboard.writeText(msg).then(()=>{$('copyResult').textContent='Copied for your coaching chat.'}).catch(fallback);else fallback()
 }
 if(a==='saveTrial'){
  let score=[0,1,2].filter(k=>$('crit'+k).checked).length
  const entry={q:trial.q,score,day:date(),week:weekKey()}
  if(!trial.n)logbook.weeks=[entry,...logbook.weeks].slice(0,52)
  else logbook.lastTransfer=entry
  bookSave();toolsMenu();notify('Self-check saved · '+score+'/3')
 }
 if(a==='errors')errorMenu()
 if(a==='saveError'){
  const slip=$('slip').value.trim(),fix=$('repair').value.trim()
  if(!slip||!fix){(!slip?$('slip'):$('repair')).focus();return}
  logbook.errors.unshift({slip,fix,cat:$('errorClass').value,done:false});bookSave();errorMenu()
 }
 if(a==='resolve'){logbook.errors[j].done=!logbook.errors[j].done;bookSave();errorMenu()}
}

function practice(){let s=db.s,i=s.at,head=topLine()
if(i===null)return head+donePanel()+practiceTools()
let k=step(i),[p,m,q,t,q2]=cards[i],prompt=k===1?q:q2,old=db.r[i]?.tries||0,hide=k===1||k===2
if(old%2)prompt=k===1?q2:q
const nav=frameNav(i,s.list.length===1?ids:s.list,'move')
const pattern='<div class="pattern" aria-label="'+esc(p)+'">'+esc(p).replaceAll('…','<span class="blank"></span>')+'</div>'
let card='<div class="hero '+(k?'compact':'')+'"><div class="row"><span class="pill">'+ic('layers',17)+(hide?'Recall '+k+' of 2':k===3?'Reflect':'Frame '+num(i))+'</span><div class="flex">'+btn('speak',ic('sound'),'circle',hide?'Listen to question':'Listen to example')+bookmark(i)+'</div></div>'+(hide?'<p class="prompt" id="question">'+esc(prompt)+'</p>':pattern)+'</div><div class="inside">'
card+=finishControls(i,k)+nav
if(k===0){
 card+='<div class="row exampleHead"><h2>Five examples</h2>'+btn('rate:1','Review tomorrow','plain')+'</div>'+exampleList(i)+btn('rate:3',ic('check',18)+'Learned','primary wide')+btn('next','Hide and recall','plain wide')
}
if(hide){
 const z=i+'-'+k
 card+='<div class="row wraprow"><h3>'+(k===1?'Say it from memory':'Use it on a new topic')+'</h3><span class="accent timer flex" id="clock">'+(db.limit?ic('clock',17)+db.limit+'s':'')+'</span></div><p class="small space">Answer aloud, or type a sentence to check its wording.</p><div class="row wraprow aids">'+(db.limit?btn('timer','Start timer','btn timer'):'')+btn('hint',ic('eye',17)+'Reveal frame','plain')+'</div><div id="hint" class="hint" hidden></div>'
 card+='<details '+(notes[z]?'open':'')+' class="check"><summary>Check a typed answer</summary><textarea placeholder="Your sentence" aria-label="Your sentence" id="answer">'+esc(notes[z]||'')+'</textarea><div class="row wraprow">'+btn('checkWords','Check wording','btn')+'<small>Fixed words and order only</small></div><p id="result" role="status"></p></details>'
 card+=btn('next',k===1?'Switch topic':'Compare with examples','btn wide')+btn('backStage',k===1?'Back to examples':'Back to first question','plain wide')
}
if(k===3){
 let help=s.hints[i]
 card+=[1,2].map(x=>{let z=i+'-'+x;return notes[z]?'<div class="block"><b>'+(x===1?'First answer':'Second answer')+'</b><p>'+esc(notes[z])+'</p><small>'+wording(i,notes[z])+'</small></div>':''}).join('')
 card+='<div class="meta">Model answer</div><p class="example">'+highlight(i)+'</p><details><summary>Compare all five examples</summary>'+exampleList(i)+'</details>'+'<h2 class="space">Want another review?</h2><p class="small space">'+(help?'You revealed the frame. Try an unaided answer later if you still need practice.':'Choose a reminder only if you want to practise this again.')+'</p>'+btn('rate:0','Try again<small>Repeat this frame later in the session.</small>','btn rating')+btn('rate:1','Still learning<small>I hesitated or needed help. Review tomorrow.</small>','btn rating')+(help?'':btn('rate:2','Spaced review<small>I used it independently. Review in '+delay(i)+' day'+(delay(i)>1?'s':'')+'.</small>','btn rating'))
}
return head+'<div class="grid study"><section class="panel">'+card+'</div></section><aside class="aside">'+queue(hide)+coach(i,k)+(hide||s.list.every(j=>j>=200)?'':bonusBar())+'</aside></div>'+practiceTools()}
function showDetail(j){
 const list=view==='library'?(filtered.includes(j)?filtered:ids):(db.s.list.length>1?db.s.list:ids)
 let d=$('modal')
 stop();if(d.open)d.close()
 modal(cards[j][3],frameNav(j,list,'detail')+'<div class="meta space">Frame '+num(j)+'</div><p class="accent">'+esc(cards[j][0])+'</p><div class="meta">Five examples</div>'+exampleList(j)+(learned(j)?'<p class="small">Learned · No automatic reviews</p>'+btn('revisit:'+j,'Recall once','primary wide')+btn('reopen:'+j,'Resume learning','btn wide space'):'<p class="small">Solo practice replaces your current queue. Ratings are kept.</p>'+btn('single:'+j,'Practise this frame','primary wide')))
 d.scrollTop=0
}
function moveFrame(j){
 if(learned(j))return showDetail(j)
 const s=db.s
 if(s.list.length===1){session([j]);db.s.steps[j]=0;store();render();return}
 if(s.finished.includes(j)){showDetail(j);return}
 gotoCard(j)
}
function help(){modal('How to practise','<p><b>Learned</b> finishes a frame immediately. It stays out of all automatic sessions. Choose Library, then Learned, to recall it once or resume learning.</p><p><b>Hide and recall</b> lets you try both questions. Use Review tomorrow for more practice or choose Spaced review after an unaided attempt.</p><p>Previous and Next let you browse. Neither changes your progress. The optional wording check only tests the order of the fixed words.</p>')}
function delay(i){let r=db.r[i];return r&&!due(i)?r.due-date():days[r&&r.last!==0?Math.min(4,r.level+1):0]}
function rate(n){let s=db.s,i=s.at,r=db.r[i],dt=date(),wasDue=due(i);if(i==null||learned(i))return;if(n===2&&s.hints[i])return
const before=n===3?JSON.parse(JSON.stringify(s)):null
let lvl=n===2&&r?Math.min(4,r.level+(wasDue&&r.last!==0?1:0)):0
db.r[i]={time:Math.max(stamp(),(r?.time||0)+1),tries:(r?.tries||0)+1,level:lvl,due:n===3?100000:n===0?dt:n===2&&r&&!wasDue?r.due:dt+days[lvl],last:n}
db.log.push([dt,i,n,Date.now()+'-'+Math.random().toString(36).slice(2)]);db.log=db.log.slice(-1000);s.again=s.again.filter(a=>a!==i);delete s.hints[i];s.steps[i]=1
if(n){if(!s.finished.includes(i))s.finished.push(i)}else s.again.push(i)
let rest=s.list.filter(a=>!s.finished.includes(a)&&!s.again.includes(a))
for(let k of [1,2]){let z=i+'-'+k;delete notes[z]}
const next=nextPending(s)
if(next===null&&s.extra?.daily&&plan('mix').length)freshSet()
else gotoCard(next)
if(n===3){
 lastLearned={i,session:before,previous:r,time:db.r[i].time,stamp:db.stamp}
 notify('Frame '+num(i)+' learned.')
 $('toast').innerHTML+=' '+btn('undo','Undo','undo')
}
if(!n)notify(rest.length?'Queued for another try this session.':'Try it once more without the model.')}

function option(v,t,sel){return '<option value="'+v+'" '+(v==sel?'selected':'')+'>'+t+'</option>'}
function modal(h,body){let d=$('modal');d.innerHTML='<div class="row"><h2>'+h+'</h2>'+btn('close',ic('x'),'circle','Close')+'</div>'+body;d.showModal()}
function settings(){modal('Session settings','<label>Practice mode<select id="mode">'+[['mix','Daily five · random'],['due','Due today ('+ready().length+')'],['saved','Bookmarks ('+db.saved.filter(i=>!learned(i)).length+')'],['shuffle','Custom shuffle']].map(([v,t])=>option(v,t,db.mode)).join('')+'</select></label><label>Other modes · set size<select id="len">'+[3,5,10].map(n=>option(n,n,db.len)).join('')+'</select></label><label>Optional timer per answer<select id="limit">'+[0,15,30,45,60].map(n=>option(n,n?n+' seconds':'Untimed',db.limit)).join('')+'</select></label><p class="small">Each day starts with five random frames. Finish them to get another five. Other modes last for one set. Starting a set replaces temporary answers and keeps your ratings and bookmarks.</p><p id="warn" role="status"></p>'+btn('apply','Start new session','primary wide'))}
let query='',topic=bonusLink?20:-1,kind='all'
function library(){return title('Structure library',btn('settings',ic('settings',18)+'New session'))+'<div id="bonusHead">'+bonusBar(topic===20)+'</div><div class="filters"><input id="search" type="search" aria-label="Search structures" placeholder="Search all 210 structures" value="'+esc(query)+'"><select id="topic" aria-label="Topic">'+option(-1,'All topics',topic)+topics.map((t,j)=>option(j,t,topic)).join('')+'</select><select id="kind" aria-label="Status">'+[['all','All structures'],['learned','Learned'],['active','Still learning'],['saved','Bookmarked'],['due','Due now'],['new','New'],['seen','Practised']].map(([v,t])=>option(v,t,kind)).join('')+'</select></div><p class="muted block" id="matches"></p><div id="results" class="panel"></div>'}
function filter(){query=$('search').value;topic=+$('topic').value;kind=$('kind').value
$('bonusHead').innerHTML=bonusBar(topic===20);let list=ids.filter(i=>(topic===-1||Math.floor(i/10)===topic)&&({all:true,learned:learned(i),active:db.r[i]&&!learned(i),saved:saved(i),due:due(i),new:!db.r[i],seen:db.r[i]})[kind]&&[num(i),...cards[i]].join(' ').toLowerCase().replaceAll('’',"'").includes(query.trim().toLowerCase().replaceAll('’',"'")))
filtered=list;$('matches').textContent=list.length+' of 210 structures';$('results').innerHTML=list.map(i=>'<div class="row lib">'+btn('detail:'+i,'<small>'+num(i)+' · '+(learned(i)?'✓ Learned · ':'')+cards[i][3]+'</small>'+cards[i][0],'')+bookmark(i)+'</div>').join('')||'<p class="pad">No matches. Try another topic or filter.</p>'}
function progress(){let r=Object.keys(db.r).length,retained=ids.filter(learned).length,dt=date()
return title('Your progress',btn('learnedLibrary','Revisit learned frames'))+'<div class="stats">'+[[retained+' / 210','Learned'],[r-retained,'Still learning'],[ready().length,'Due now']].map(([n,t])=>'<div class="panel pad"><b>'+n+'</b>'+t+'</div>').join('')+'</div><div class="progress"><section class="panel pad"><h2>Next reviews</h2>'+[...new Set(Object.values(db.r).filter(r=>r.last!==3).map(r=>Math.max(dt,r.due)))].sort((a,b)=>a-b).map(day=>{let list=ids.filter(i=>db.r[i]&&!learned(i)&&Math.max(dt,db.r[i].due)===day);return '<details><summary>'+(dt===day?'Due now':pretty(day))+' · '+list.length+'</summary>'+list.map(i=>btn('detail:'+i,num(i)+' · '+(learned(i)?'✓ Learned · ':'')+cards[i][3],'item')).join('')+'</details>'}).join('')+(r>retained?'':'<p class="muted block">No reviews scheduled.</p>')+'<h2 class="block">Last seven days</h2>'+Array.from({length:7},(_,x)=>{let l=db.log.filter(a=>a[0]===dt-x);return '<div class="row space"><span>'+pretty(dt-x)+'</span><span>'+new Set(l.map(a=>a[1])).size+' practised · '+new Set(l.filter(a=>a[2]===3&&learned(a[1])).map(a=>a[1])).size+' learned</span></div>'}).join('')+'<p class="small block">Based on your own ratings. Saved in this browser. Use Transfer to move your practice history between devices.</p></section><section class="panel pad"><h2>Learned by topic</h2>'+topics.map((t,j)=>{let n=ids.slice(j*10,j*10+10).filter(learned).length;return '<div class="row space"><span>'+t+'</span><small>'+n+'/10</small></div><div class="track"><i style="width:'+n*10+'%"></i></div>'}).join('')+'</section></div>'}
function timer(){clearInterval(interval);let end=Date.now()+db.limit*1000;let b=document.querySelector('[data-do="timer"]');if(!b)return;b.textContent='Restart timer';let tick=()=>{let left=Math.max(0,Math.ceil((end-Date.now())/1000));$('clock').innerHTML=ic('clock',17)+(left?left+'s':'Time’s up');$('clock').classList.toggle('low',left<=5);if(!left)clearInterval(interval)};tick();interval=setInterval(tick,250)}
function newSession(list){clearNotes();session(list);view='practice';render()}
document.addEventListener('input',e=>{if(e.target.id==='answer'){notes[db.s.at+'-'+step(db.s.at)]=e.target.value;$('result').textContent=''}if(['search','topic','kind'].includes(e.target.id))filter()})
document.addEventListener('click',e=>{let b=e.target.closest('button[data-do]');if(!b)return;let [a,x]=b.dataset.do.split(':'),j=+x,s=db.s,i=s.at,d=$('modal')
if(['practice','library','progress'].includes(a)){if(a==='library'&&view!=='library'){topic=-1;kind='all';query=''}view=a;render()}
if(a==='learnedLibrary'){d.close();learnedLibrary();return}
if(a==='revisit')return revisit(j)
if(a==='reopen')return reopen(j)
if(a==='bonus'){view='library';topic=20;query='';kind='all';render()}
if(a==='trainBonus'){if(s.list.length===10&&s.list[0]===200&&s.at!==null){view='practice';render()}else newSession(bonus)}
coachAction(a,j)
if(a==='help')help()
if(a==='devices')devices()
if(a==='transfer')transfer()
if(a==='export')exportFile()
if(a==='restore')restore()
if(a==='selectBackup')$('backup').click()
if(a==='install')installApp()
if(a==='copyLink')copyLink(b)
if(a==='settings')settings()
if(a==='close')clearInterval(trialTick);if(a==='close'){stop();d.close()}
if(a==='apply'){let mode=$('mode').value;if(!plan(mode).length){$('warn').textContent=mode==='saved'?'No unfinished bookmarks. Choose another mode.':'No frames available in this mode. Revisit learned frames in Library.';return}
if(mode==='mix'){d.close();clearNotes();startDay();view='practice';render();return}
db.mode=mode;db.len=+$('len').value;db.limit=+$('limit').value;d.close();newSession(plan())}
if(a==='more')return freshSet()
if(a==='dueList')return newSession(ready().slice(0,5))
if(a==='undo')return undoLearned()
if(a==='save'){if(saved(j))db.saved=db.saved.filter(n=>n!==j);else db.saved.push(j);db.marks[j]={time:stamp(),on:saved(j)};store(false);if(view==='library')filter();else b.outerHTML=bookmark(j);notify(saved(j)?'Saved to bookmarks':'Bookmark removed')}
if(a==='card'){if(s.finished.includes(j)){showDetail(j);return}gotoCard(j)}
if(a==='detail')showDetail(j)
if(a==='single'){if(learned(j))return revisit(j);d.close();clearNotes();session([j]);db.s.steps[j]=0;view='practice';store();render()}
if(a==='move')moveFrame(j)
if(a==='next'&&step(i)<3){s.steps[i]=step(i)+1;store();render()}
if(a==='backStage'&&step(i)>0){if(step(i)===1)s.hints[i]=true;s.steps[i]=step(i)-1;store();render()}
if(a==='checkWords')$('result').textContent=wording(i,$('answer').value)
if(a==='speak')say($('question')?.textContent||cards[i][1])
if(a==='listen'){let [frame,ex]=x.split('-').map(Number);say(examples(frame)[ex])}
if(a==='rate'&&e.detail!==2)rate(j)
if(a==='hint'){let hint=$('hint');hint.hidden=!hint.hidden;hint.textContent=hint.hidden?'':cards[i][0];b.innerHTML=ic('eye',17)+(hint.hidden?'Reveal frame':'Hide frame');if(!hint.hidden){s.hints[i]=true;store()}}
if(a==='challenge'){db.s.challenge=((db.s.challenge??db.log.length)+1)%questions.length;store();$('challenge').innerHTML=challenge()}
if(a==='timer')timer()
})
window.addEventListener('pagehide',stop);render()
document.addEventListener('visibilitychange',checkDay);window.addEventListener('focus',checkDay);setInterval(checkDay,60000)


try{localStorage.setItem('english-lab-last','speaking')}catch{}
