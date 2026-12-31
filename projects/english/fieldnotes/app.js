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
const words=[],topics=[]
let topic,field
for(const line of vocabulary.split('\n')){
 if(line.startsWith('#')){[field,topic]=line.slice(1).split('|');topics.push(topic);continue}
 const [name,ipa,def,sentence]=line.split('|')
 const id=words.length
 const use=['Renaissance','Reformation','Enlightenment'].includes(name)?name:name.toLowerCase()
 words.push({id,name,ipa,def,sentence,topic,field,use})
}
const modes=[['cards','Flashcards'],['quiz','Quiz'],['keyboard','Typing']]
const key='fieldnotes-history-v1',day=86400000
let state={stats:{},stars:[],days:[],mode:0,filter:'all',size:10,speed:0.88,session:null}
try{Object.assign(state,JSON.parse(localStorage.getItem(key)||'{}'))}catch{}
let page='practice',revealed=false,hint=false,draft='',bankFilter='all',bankStatus='all',query='',timer
function toast(t){clearTimeout(timer);$('#notice').textContent=t;timer=setTimeout(()=>$('#notice').textContent='',2700)}
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{toast('Storage unavailable. Progress will last for this visit only.')}}
const stat=id=>state.stats[id]||{tries:0,correct:0,stage:0,due:0,miss:false,seen:0}
const isDue=id=>stat(id).tries>0&&stat(id).due<=Date.now()
const marked=id=>state.stars.includes(id)
const count=f=>words.filter(w=>f(w.id)).length
const dateNum=()=>{let d=new Date();return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/day}
function streak(){let n=0,i=dateNum();if(!state.days.includes(i))i--;while(state.days.includes(i--))n++;return n}
const filters=()=>[['all','All topics'],['History','History'],['Archaeology','Archaeology'],...topics.map(t=>[t,t]),['saved','Saved ('+state.stars.length+')'],['mistakes','Mistakes ('+count(i=>stat(i).miss)+')'],['due','Due for review ('+count(isDue)+')']]
const matches=(w,k)=>k==='all'||k===w.field||k===w.topic||(k==='saved'&&marked(w.id))||(k==='mistakes'&&stat(w.id).miss)||(k==='due'&&isDue(w.id))
function random(a){let b=a.slice();for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
const session=()=>state.session
const current=()=>words[session().ids[session().pos]]
const reset=()=>{revealed=false;hint=false;draft=''}
function start(filter=state.filter,ids=null,shuffle=false){
 state.filter=filter
 if(!ids){
  let pool=words.filter(w=>matches(w,filter)).map(w=>w.id)
  // Interleave topics so the initial mixed round samples all ten.
  pool.sort((a,b)=>a%20-b%20||a-b)
  if(shuffle)pool=random(pool)
  const rank=id=>isDue(id)?0:stat(id).tries?2:1
  if(!shuffle)pool.sort((a,b)=>rank(a)-rank(b)||stat(a).due-stat(b).due)
  ids=pool.slice(0,state.size)
 }
 state.session={ids,pos:0,answers:{},options:{},done:false}
 page='practice';reset();save();render()
}
function header(){
 $('#head').innerHTML='<a class="brand" href="../vocab/" title="Back to Vocabulary" aria-label="Fieldnotes · Back to Vocabulary">'+icon('temple')+'Fieldnotes</a><nav aria-label="Main">'+[['practice','cards','Practice'],['bank','book','Word bank'],['progress','chart','Progress']].map(([p,i,l])=>btn('nav:'+p,icon(i)+l,p===page?'on':'','',p===page?'aria-current="page"':'')).join('')+'</nav><div class="tools"><div class="streak" title="Consecutive days of practice">'+icon('flame')+streak()+' day streak</div><span class="divider"></span>'+btn('settings',icon('settings'),'icon','Settings')+'</div>'
}
function badge(w){let h=w.field==='History';return '<span class="badge '+(h?'hist':'')+'">'+icon(h?'temple':'pick')+w.field+'</span>'}
const star=w=>btn('save:'+w.id,icon('save'),'icon save '+(marked(w.id)?'saved':''),marked(w.id)?'Remove from saved':'Save word','aria-pressed="'+marked(w.id)+'"')
const audio=w=>btn('play:'+w.id,icon('sound'),'icon sound','Hear '+w.name)
const phon=w=>'<div class="phon">/'+w.ipa+'/<span class="dot"></span><i>'+(w.name==='In situ'?'adverbial phrase':w.name==='Reparations'?'plural noun':'noun')+'</i></div>'
const example=w=>'<p class="example">“'+w.sentence.replace('+','<b>'+w.use+'</b>')+'”</p>'
function record(ok,answer='',assisted=false){
 let s=session(),w=current()
 if(!w||s.answers[w.id])return
 let a=stat(w.id)
 let pass=ok&&!assisted
 a.tries++;if(pass)a.correct++
 a.stage=pass?Math.min(a.stage+1,5):0
 a.miss=!pass
 a.seen=Date.now()
 a.due=a.seen+[0,1,3,7,14,30][a.stage]*day
 state.stats[w.id]=a
 window.labTrack?.(w.id,pass)
 s.answers[w.id]={ok:pass,answer,assisted:assisted&&ok}
 if(!state.days.includes(dateNum()))state.days.push(dateNum())
 save()
 if(state.mode===0)move(1)
 else render()
}
function move(d){
 let s=session()
 if(!s.ids.length||s.pos+d<0)return
 if(s.pos+d>=s.ids.length){s.done=true}
 else s.pos+=d
 reset();save();render()
}
function flash(w,a){
 let open=revealed||a
 return '<div class="wordline"><h2 class="term '+(w.name.length>12?'long':'')+'">'+w.name+'</h2>'+audio(w)+'</div>'+phon(w)+'<div class="orn"><span></span></div>'+
 (open?'<p class="meaning">'+w.def+'</p>':'')+example(w)+'<div class="actions">'+
 (!open?btn('reveal',icon('eye')+'Reveal meaning','primary'):a?'<span class="low">'+(a.ok?'Marked known':'Added to review')+'</span>'+btn('next','Continue','primary'):btn('again',icon('again')+'Review again','rating miss')+btn('known',icon('check')+'I know it','primary'))+'</div>'
}
function choices(w){
 let s=session()
 if(!s.options[w.id]){
  let other=words.filter(q=>q.topic===w.topic&&q!==w)
  s.options[w.id]=random([...random(other).slice(0,3).map(q=>q.id),w.id]);save()
 }
 return s.options[w.id]
}
const norm=t=>t.trim().normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[\s‐‑–-]+/g,'').replaceAll('isation','ization').replaceAll('aeo','eo')
function check(w,t){
 let alt={'Artefact':['artifact'],'Baulk':['balk'],'Sherd':['shard','potsherd'],'Palaeography':['paleography'],'Corvée':['corvee labour','corvee labor'],'Ground-penetrating radar':['GPR'],'Terracotta':['terra cotta'],'Stele':['stela'],'Isotope analysis':['isotopic analysis'],'Radiocarbon dating':['carbon dating','carbon-14 dating'],'Reparations':['reparation'],'Coup':['coup d’état',"coup d'etat"]}[w.name]||[]
 return [w.name,...alt].some(x=>norm(x)===norm(t))
}
function quiz(w,a){
 let typing=state.mode===2
 let out='<p class="gap">'+w.sentence.replace('+',a?'<b>'+w.use+'</b>':'<span class="blank" aria-label="missing term"></span>')+'</p>'
 if(!typing)out+='<div class="grid">'+choices(w).map((id,n)=>btn('choose:'+id,'<span>'+'ABCD'[n]+'</span>'+words[id].name,'option '+(a?(id===w.id?'right':a.answer===id?'wrong':''):''),'',a?'disabled':'')).join('')+'</div>'
 else if(!a)out+='<p class="low">'+w.def+'</p><form id="typeform"><input aria-label="Missing term" name="answer" id="answer" autocomplete="off" autocapitalize="none" spellcheck="false" required placeholder="Type the missing term" value="'+esc(draft)+'"><button class="primary">Check answer</button></form><div class="flex center" style="justify-content:center">'+(hint?'<span class="low">'+w.use.split(' ').map(n=>n[0]+'·'.repeat(n.length-1)).join(' ')+'</span>':btn('hint','Show hint','outline'))+btn('giveup','Show answer','outline')+'</div>'
 if(a){
  let other=typing?null:words[a.answer]
  out+='<div role="status" class="feedback '+(a.ok?'good':'bad')+'"><div class="flex"><b>'+(a.ok?'Correct':a.assisted?'Correct with a hint':'Review')+' · '+w.name+'</b>'+audio(w)+'</div><p>'+w.def+'</p>'+(other&&other!==w?'<small><b>'+other.name+'</b> · '+other.def+'</small>':typing&&!a.ok&&a.answer?'<small>Your answer was “'+esc(a.answer)+'”.</small>':'')+'</div><div class="actions">'+btn('next',session().pos===session().ids.length-1?'See results':'Next word','primary')+'</div>'
 }
 return out
}
function summary(){
 let s=session(),n=s.ids.length,known=s.ids.filter(i=>s.answers[i]?.ok),remaining=s.ids.filter(i=>!s.answers[i]?.ok),missed=remaining.filter(i=>s.answers[i])
 return '<section class="panel center"><div class="smallcap">Round complete</div><h2>'+known.length+' of '+n+' '+(state.mode?'correct':'known')+'</h2><p class="note">'+missed.length+' for review · '+(remaining.length-missed.length)+' skipped</p><div class="actions">'+(remaining.length?btn('retry','Practise remaining ('+remaining.length+')','outline'):'')+btn('new','Next round','primary')+'</div></section>'+s.ids.map(id=>entry(words[id],s.answers[id]?.ok?'Known':s.answers[id]?'Review':'Skipped')).join('')
}
function practice(){
 let s=session(),w=current(),a=s.answers[w?.id],total=s.ids.length
 let bar='<div class="bar"><div class="mode" aria-label="Practice mode">'+modes.map(([i,t],j)=>btn('mode:'+j,icon(i)+t,j===state.mode?'on':'','','aria-pressed="'+(j===state.mode)+'"')).join('')+'</div><div class="filters flex">'+select('filter','Choose topic',filters(),state.filter,'filter')+btn('shuffle',icon('shuffle'),'outline icon','Shuffle this round')+'</div></div>'
 if(s.done)return bar+summary()
 if(!total)return bar+'<section class="panel center"><h2>'+(state.filter==='saved'?'No saved words yet':state.filter==='due'?'All caught up':'No mistakes to review')+'</h2><p class="note">'+(state.filter==='saved'?'Use the bookmark on a word to save it here.':'Choose another topic to keep practising.')+'</p><div class="actions">'+btn('topic:all','Practise all topics','primary')+'</div></section>'
 let percent=Math.round((s.pos+1)/total*100)
 return bar+'<div class="meter"><span><strong>'+(state.mode?'Question ':'Card ')+(s.pos+1)+'</strong> of '+total+'</span><div class="track"><i style="width:'+percent+'%"></i></div><span>'+percent+'%</span></div><section class="card '+(state.mode===0&&(revealed||a)?'back':'')+'"><div class="wrapline">'+badge(w)+star(w)+'</div>'+(state.mode?quiz(w,a):flash(w,a))+'</section><div class="wrapline under">'+btn('prev',icon('prev')+'Previous','','',s.pos===0?'disabled':'')+'<span class="cue">'+(a?'<kbd>Enter</kbd> to continue':state.mode===0?revealed?'<kbd>1</kbd> Review again <kbd>2</kbd> I know it':'<kbd>Space</kbd> to reveal':state.mode===1?'<kbd>A</kbd> – <kbd>D</kbd> to answer':'<kbd>Enter</kbd> to check')+'</span>'+btn('next',(s.pos===total-1?'Finish':state.mode&&!a?'Skip':'Next')+icon('next'))+'</div>'
}
function entry(w,status=''){
 return '<details data-word="'+w.id+'"><summary><b>'+w.name+'</b>'+(marked(w.id)?icon('save'):'')+(status?'<span class="low">'+status+'</span>':badge(w))+icon('down')+'</summary><div class="entry"><div class="low">'+w.field+' · '+w.topic+'</div><div class="flex">'+audio(w)+phon(w)+'</div><p>'+w.def+'</p>'+example(w)+'<div class="flex">'+star(w)+btn('study:'+w.id,'Practise this word','outline')+'</div></div></details>'
}
function bank(){
 return '<div class="row"><h2>Word bank</h2>'+btn('bankstart','Practise selection','primary')+'</div><div class="bankbar"><input type="search" id="search" aria-label="Search words and definitions" placeholder="Search words and definitions" value="'+esc(query)+'">'+select('topic','Filter by topic',filters().slice(0,13),bankFilter,'filter')+select('status','Filter by status',[['all','All words'],['new','Unseen'],['learned','Mastered'],...filters().slice(13)],bankStatus,'layers')+'</div><div id="results"></div>'
}
function matching(){
 return words.filter(w=>matches(w,bankFilter)&&(bankStatus==='new'?!stat(w.id).tries:bankStatus==='learned'?stat(w.id).stage>=3:matches(w,bankStatus))&&norm(w.name+' '+w.def+' '+w.topic).includes(norm(query))).sort((a,b)=>a.name.localeCompare(b.name))
}
function results(){
 const list=matching()
 $('[data-do="bankstart"]').disabled=!list.length
 $('#results').innerHTML='<p class="low">'+list.length+' of '+words.length+' terms</p>'+list.map(w=>entry(w)).join('')+(list.length?'':'<p class="panel center">No matching terms. Try a different search or filter.</p>')
}
function progress(){
 const stats=Object.values(state.stats),seen=stats.length,due=count(isDue),mastered=count(i=>stat(i).stage>=3)
 const sum=k=>stats.reduce((a,b)=>a+b[k],0)
 return '<h2>Your progress</h2><div class="stats">'+[[seen+' / 200','Terms practised'],[mastered,'Mastered'],[due,'Due for review'],[seen?Math.round(sum('correct')/sum('tries')*100)+'%':'—','Unaided success']].map(([n,t])=>'<div class="stat"><b>'+n+'</b>'+t+'</div>').join('')+'</div><section class="panel"><h3>Review</h3><p class="note">Missed words and answers with a hint are due immediately. Each unaided success, including “I know it”, schedules a review in 1, 3, 7, 14 and then 30 days. Three consecutive successes earn mastery.</p><div class="actions">'+btn('topic:due','Review due ('+due+')','primary')+btn('topic:mistakes','Mistakes ('+count(i=>stat(i).miss)+')','outline')+btn('saved',icon('save')+'Saved ('+state.stars.length+')','outline')+'</div></section><div class="panel"><h3>Terms practised by topic</h3><p class="note">Select a topic to practise it.</p>'+topics.map(t=>{let n=count(i=>words[i].topic===t&&stat(i).tries);return btn('topic:'+t,'<span>'+t+'</span><span class="track"><i style="width:'+n*5+'%"></i></span><span>'+n+' / 20</span>','topicrow')}).join('')+'</div><p class="low center">Progress is stored in this browser on this device.</p>'
}
function backup(){
 const blob=new Blob([JSON.stringify({format:key,stats:state.stats,stars:state.stars,days:state.days})],{type:'application/json'})
 const a=document.createElement('a')
 a.href=URL.createObjectURL(blob);a.download='Fieldnotes-progress.json';a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),3000)
 $('#backupmsg').textContent='Backup prepared. Keep the JSON file to use on another device.'
}
function mergeData(data){
 const validID=x=>Number.isInteger(x)&&x>=0&&x<words.length
 const validCount=x=>Number.isSafeInteger(x)&&x>=0
 if(!data||data.format!==key||!Array.isArray(data.stars)||!data.stars.every(validID)||!Array.isArray(data.days)||!data.days.every(x=>validCount(x)&&x<=dateNum()+1)||!data.stats||typeof data.stats!=='object')throw Error()
 const merged={...state.stats}
 for(let [k,a] of Object.entries(data.stats)){
  if(!validID(+k)||String(+k)!==k||![a.tries,a.correct,a.stage,a.seen,a.due].every(validCount)||a.correct>a.tries||a.stage>5||typeof a.miss!=='boolean')throw Error()
  if((merged[k]?.seen||0)<a.seen)merged[k]={tries:a.tries,correct:a.correct,stage:a.stage,seen:a.seen,due:a.due,miss:a.miss}
 }
 state.stats=merged;state.days=[...new Set([...state.days,...data.days])];state.stars=[...new Set([...state.stars,...data.stars])]
}
async function restore(file){
 if(!file)return
 try{
  if(file.size>2000000)throw Error()
  mergeData(JSON.parse(await file.text()))
  popup.close();save();render();toast('Progress merged')
 }catch{if($('#backupmsg'))$('#backupmsg').textContent='Choose a valid Fieldnotes progress backup.'}
}

function settings(){
 popup.innerHTML='<div class="wrapline"><h2>Settings</h2>'+btn('close',icon('x'),'icon','Close')+'</div><label for="size">Words per round</label>'+select('size','Round length',[5,10,20,50,100,200].map(n=>[n,n+' words']),state.size)+'<label for="speed">Pronunciation speed</label>'+select('speed','Speech speed',[[0.7,'Slow'],[0.88,'Steady'],[1,'Normal']],state.speed)+'<p class="note">Pronunciation uses an English voice available on your device. Progress is saved in this browser.</p><p class="note">Changing the round length starts a new round. Your word history is kept.</p>'+btn('apply','Save settings','primary')+'<div class="backup"><h3>Progress backup</h3><p class="note">Import keeps the latest result for each word and combines bookmarks and practice days.</p><div class="actions">'+btn('export','Export progress','outline')+btn('import','Import progress','outline')+'</div><input id="backupfile" hidden type="file" accept=".json,application/json"><div role="status" id="backupmsg"></div></div>'
 popup.showModal()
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
function render(){
 header()
 app.innerHTML=page==='practice'?practice():page==='bank'?bank():progress()
 if(page==='bank')results()
 if($('#answer')&&matchMedia('(pointer:fine)').matches)$('#answer').focus({preventScroll:true})
}
function action(command){
 let [op,arg]=command.split(':'),n=Number(arg),s=session(),w=current()
 if(op==='settings')return settings()
 if(op==='export')return backup()
 if(op==='import')return $('#backupfile').click()
 if(op==='close')return popup.close()
 if(op==='apply'){
  let size=+$('#size').value;state.speed=+$('#speed').value;popup.close()
  if(size!==state.size){state.size=size;start()}else save()
  return toast('Settings saved')
 }
 if(op==='play')return speak(n)
 if(op==='save'){
  let saved=marked(n)
  state.stars=saved?state.stars.filter(i=>i!==n):state.stars.concat(n);save()
  let target=$('[data-do="save:'+n+'"]')
  if(target){target.outerHTML=star(words[n])}
  if(page==='bank'||s.done){
   const el=$('[data-word="'+n+'"]')
   if(el){el.outerHTML=entry(words[n],s.done?(s.answers[n]?.ok?'Known':s.answers[n]?'Review':'Skipped'):'');$('[data-word="'+n+'"]').open=true}
   if(page==='bank'&&bankStatus==='saved')results()
  }
  for(let sel of document.querySelectorAll('#filter,#status')){let opt=sel.querySelector('option[value=saved]');if(opt)opt.textContent='Saved ('+state.stars.length+')'}
  toast(saved?'Removed from saved words':'Saved to your word bank');return
 }
 if(op==='saved'){bankFilter='all';query='';bankStatus='saved';page='bank'}
 if(op==='nav'){
  if(arg==='bank'&&page==='bank'){bankFilter=bankStatus='all';query=''}
  page=arg
  if(page==='practice'&&s.ids.length===0)return start()
 }
 if(op==='topic'){start(arg);window.scrollTo(0,0);return}
 if(op==='study'||op==='bankstart'){
  let ids=op==='study'?[n]:matching().map(w=>w.id).slice(0,state.size)
  start(op==='study'?words[n].topic:bankFilter,ids);window.scrollTo(0,0);return
 }
 if(op==='mode'){
  if(n===state.mode)return
  state.mode=n;start(state.filter,s.ids.length?s.ids:null);return
 }
 if(op==='shuffle'){
  const ids=random(s.ids)
  if(ids.length<2)return toast('Choose a topic with more words to shuffle.')
  if(ids[0]===w.id)ids.push(ids.shift())
  start(state.filter,ids);toast('Round shuffled');return
 }
 if(op==='new')return start()
 if(op==='retry')return start(state.filter,s.ids.filter(i=>!s.answers[i]?.ok))
 if(op==='reveal')revealed=true
 if(op==='hint')hint=true
 if(op==='again'||op==='known')return record(op==='known')
 if(op==='choose')return record(n===w.id,n)
 if(op==='giveup')return record(false)
 if(op==='prev'||op==='next')return move(op==='next'?1:-1)
 render()
}
document.addEventListener('click',e=>{const el=e.target.closest('[data-do]');if(el&&!el.disabled)action(el.dataset.do)})
document.addEventListener('change',e=>{
 let el=e.target
 if(el.id==='backupfile')return restore(el.files[0])
 if(el.id==='filter')return start(el.value)
 if(el.id==='topic'){bankFilter=el.value;results()}
 if(el.id==='status'){bankStatus=el.value;results()}
})
document.addEventListener('input',e=>{
 if(e.target.id==='search'){query=e.target.value;results()}
 if(e.target.id==='answer')draft=e.target.value
})
document.addEventListener('submit',e=>{
 e.preventDefault()
 if(e.target.id==='typeform'){let t=$('#answer').value.trim();if(!t)return toast('Enter a term first.');record(check(current(),t),t,hint)}
})
document.addEventListener('keydown',e=>{
 if(popup.open||e.target.closest?.('summary,details,a')||page!=='practice'||session().done||!current()||e.repeat||e.metaKey||e.ctrlKey||e.altKey||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return
 let k=e.key.toLowerCase(),a=session().answers[current().id],cmd=''
 if((k===' '||k==='enter')&&e.target.tagName==='BUTTON')return
 if(k==='arrowleft')cmd='prev'
 if(k==='arrowright'||(a&&k==='enter'))cmd='next'
 if(!a&&state.mode===0){
  if(k===' '&&!revealed)cmd='reveal'
  if(revealed&&['1','2'].includes(k))cmd=k==='1'?'again':'known'
 }
 if(!a&&state.mode===1&&/^[a-d]$/.test(k))cmd='choose:'+choices(current())[k.charCodeAt(0)-97]
 if(cmd){e.preventDefault();action(cmd)}
})
$('#sub').innerHTML=icon('book')+words.length+' terms<span class="dot"></span>'+topics.length+' topics'
if(!session())start();else render()
