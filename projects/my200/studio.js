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
function art(){let lines='';for(let i=0;i<32;i++){let z=i/31;lines+='<path d="M-10 '+(37+40*z)+' C125 '+(-52+148*z)+' 177 '+(142-150*z)+' 333 '+(56+20*z)+' S530 '+(-16+155*z)+' 742 '+(72-75*z)+'" stroke="url(#lav)" stroke-opacity="'+(.46-.23*z)+'" stroke-width="1.15" fill="none"/>'}
return '<svg class="wave" viewBox="0 0 720 100" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="lav"><stop stop-color="#9770ff"/><stop offset=".48" stop-color="#b190ff"/><stop offset="1" stop-color="#6255ed"/></linearGradient></defs>'+lines+'</svg>'}
const wave=art(),key='my200-studio-1',days=[1,3,7,14,30],date=(d=new Date())=>Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000,pretty=n=>new Date(n*86400000).toLocaleDateString('en-GB',{day:'numeric',month:'short',timeZone:'UTC'})
let db={r:{},saved:[],log:[],len:5,mode:'mix',limit:30},volatile=false
try{Object.assign(db,JSON.parse(localStorage.getItem(key))||{})}catch{volatile=true}
db.marks??={}
function cache(){try{localStorage.setItem(key,JSON.stringify(db))}catch{volatile=true}}
function stamp(){return Math.max(Date.now(),(db.stamp||0)+1)}
function store(sessionChanged=true){if(sessionChanged)db.stamp=stamp();cache()}
const due=i=>db.r[i]&&db.r[i].due<=date(),ready=()=>ids.filter(due).sort((a,b)=>db.r[a].due-db.r[b].due),saved=i=>db.saved.includes(i)
const bonus=ids.slice(200),order=[0,2,15,30,8,...bonus,...Array.from({length:10},(_,k)=>Array.from({length:20},(_,j)=>((j*7+6)%20)*10+k)).flat().filter(i=>![0,2,15,30,8].includes(i))]
function plan(mode=db.mode){let fresh=order.filter(i=>!db.r[i]),reviews=ready(),rest=ids.filter(i=>db.r[i]&&!due(i)).sort((a,b)=>db.r[a].due-db.r[b].due);let pool=mode==='due'?reviews:mode==='saved'?[...db.saved]:mode==='shuffle'?[...ids]:[...reviews,...fresh,...rest]
if(mode==='shuffle')for(let n=ids.length-1;n>0;n--){let j=Math.floor(Math.random()*(n+1));[pool[n],pool[j]]=[pool[j],pool[n]]}
return pool.slice(0,db.len)}
function session(list){db.s={day:date(),list,finished:[],at:list[0],again:[],steps:{},hints:{},extra:{}};store()}
if(!db.s||db.s.day!==date()){let a=plan();session(a.length?a:plan('mix'))}
let bonusLink=new URLSearchParams(location.search).get('set')==='201',view=bonusLink?'library':'practice',interval,rec,stream,seq=0,clips={},notes={},toastTimer,token=0
function notify(t){$('toast').textContent=t;$('toast').hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').hidden=true,3700)}
function stop(){clearInterval(interval);seq++;window.speechSynthesis?.cancel();if(rec?.state==='recording')rec.stop();stream?.getTracks().forEach(t=>t.stop());rec=stream=null}
function clearClips(){token++;Object.values(clips).forEach(URL.revokeObjectURL);clips={};notes={}}
function step(i){return db.s.steps[i]??(db.r[i]?1:0)}
function gotoCard(i){db.s.at=i;view='practice';store();render()}
function header(){let links=[['practice','mic','Practice'],['library','books','Library'],['progress','chart','Progress']]
$('bar').innerHTML=btn('practice','<span class="logo">'+ic('wave',28)+'</span>My 200','brand')+'<nav>'+links.map(([v,a,t])=>btn(v,ic(a)+t,view===v?'on':'')).join('')+'</nav><div class="tools flex">'+btn('transfer','Transfer','sync')+btn('devices','Get app','accessBtn')+btn('help',ic('help',22),'muted','How to practise')+'</div>'}
function title(t,b=''){return '<div class="row title"><h1>'+t+'</h1>'+b+'</div>'}
function render(){stop();header();$('app').innerHTML=(volatile?'<p class="hint">Private storage is unavailable. Keep this tab open to retain your progress.</p>':'')+(view==='practice'?practice():view==='library'?library():progress());if(view==='library')filter();window.scrollTo(0,0)}
function bookmark(i){return btn('save:'+i,ic('save'),'circle'+(saved(i)?' marked':''),saved(i)?'Remove bookmark':'Bookmark structure')}
function queue(){let s=db.s;return '<section class="panel queue"><div class="row"><h2>Today’s session</h2><span class="badge">'+s.finished.length+' of '+s.list.length+'</span></div><div class="track"><i style="width:'+s.finished.length*100/s.list.length+'%"></i></div>'+s.list.map((j,k)=>{let done=s.finished.includes(j),active=j===s.at;return btn('card:'+j,'<span class="num">'+(done?ic('check',16):k+1)+'</span>'+cards[j][3]+'<span class="end">'+(active?ic('wave'):done?'':s.again.includes(j)?'Retry':due(j)?'Due':'')+'</span>','item '+(done?'past':active?'active':''))}).join('')+'</section>'}
function highlight(i){let [p,m]=cards[i];let a=p.split('…').map(t=>t.trim().replace(/[?.]$/,'')).filter(t=>t.length>=3).sort((a,b)=>b.length-a.length);let b=a.find(t=>m.toLowerCase().includes(t.toLowerCase()));if(!b)return m;let j=m.toLowerCase().indexOf(b.toLowerCase());return m.slice(0,j)+'<b>'+m.slice(j,j+b.length)+'</b>'+m.slice(j+b.length)}
function coach(i,k){let note=k===0?(tips[i]||'Say the example once. Notice which words hold the sentence together and which you can replace.'):k===1?'Finish one complete thought. If a word comes out wrong, repair just that phrase and keep going.':k===2?'Keep the same structure, but change the subject and the details. Try to make it sound like something you’d actually say.':'Check the small words, verb forms and endings. Count a response as independent only if you could use the structure on both topics without a hint.'
return '<div class="panel coach"><h3 class="flex">'+ic('bulb',21)+'Coach’s note</h3><p>'+note+'</p></div>'}
function stages(k){return '<div class="steps">'+['Learn','Recall','Switch','Reflect'].map((t,j)=>(j?'<span class="connector"></span>':'')+'<span class="step '+(j===k?'active':j<k?'past':'')+'"><span class="num">'+(j<k?ic('check',14):j+1)+'</span>'+t+'</span>').join('')+'</div>'}
const questions=['Would you take a well-paid job if it left you little time to read?','When should a journalist decide to delay a story?','Should universities reward students for challenging their teachers?','What makes a neighbourhood a good place to grow up?','Should you be allowed to opt out of being photographed in public?','What does a person owe the community they grew up in?','Is giving up a hobby ever a sensible choice?','Do public libraries need to be quiet?','Should an employer care how someone spends their free time?','Which matters more in a crisis, honesty or reassurance?','How can a teacher tell whether students are thinking for themselves?','When does personal ambition become a problem for other people?','What makes you change your mind about someone?','Describe a routine you would defend even if it seemed inefficient.','Is it easier to trust a stranger online or in person?','What would you change about the way people travel in Dhaka?','Do films make reliable history teachers?','Why do intelligent people sometimes share false stories?','Is there a place for competition in a friendship?','Should schools let students choose their own reading lists?']
function challenge(){let s=db.s;return '<div class="meta">One minute · Free speaking</div><h2 class="space">'+questions[(s.challenge??db.log.length)%questions.length]+'</h2><p>Use '+(s.list.length>1?'two structures':'the structure')+' from today if they fit. Speak for a minute, then check which phrases came naturally.</p><details><summary>Reveal today’s patterns</summary>'+s.list.map(i=>'<div class="space">'+cards[i][0]+'</div>').join('')+'</details>'+btn('challenge','Different question','plain') }
function bonusBar(full=false){
 const open=db.s.list.length===10&&db.s.list[0]===200&&db.s.at!==null
 return '<section class="newset '+(full?'expanded':'')+'"><div><div class="meta">Bonus · 201–210</div><h3>Disagreeing precisely</h3>'+(full?'<p class="space">“'+cards[200][1]+'”</p><p class="small space">Starting this set replaces the current queue and keeps previous ratings.</p>':'')+'</div>'+btn(full?'trainBonus':'bonus',full?(open?'Resume set':'Practise all 10'):'View all 10',full?'primary':'btn')+'</section>'}
function practice(){let s=db.s,i=s.at,head=title('Daily practice',btn('settings',ic('settings',18)+'<span>Session settings</span>','btn','Session settings'))
if(!s.list.every(j=>j>=200))head+=bonusBar();if(i===null)return head+'<div class="grid"><div class="panel success"><div class="logo">'+ic('check',25)+'</div><h1>Session complete</h1><p>You practised '+s.finished.length+' '+(s.finished.length===1?'structure':'structures')+'. '+(ready().length?ready().length+' more due for review.':'Your next review is '+pretty(Math.min(...Object.values(db.r).map(r=>r.due)))+'.')+'</p><div id="challenge">'+challenge()+'</div>'+btn('more','Start another session','primary')+' '+btn('progress','See progress','plain')+'</div>'+queue()+'</div>'
let k=step(i),[p,m,q,t,q2]=cards[i],prompt=k===1?q:q2,old=db.r[i]?.tries||0
if(old%2)prompt=k===1?q2:q
if(k===2&&old>0)prompt+=['',' Speak to a younger student.',' Make it sound natural in a job interview.',' Add a reason in a second sentence.',' Use a personal example.',' Keep your answer under fifteen words.'][1+(old-1)%5]
let card=stages(k)+'<div class="hero '+(k?'compact':'')+'"><div class="row"><span class="pill">'+ic('layers',17)+'Structure '+num(i)+'</span><div class="flex">'+btn('speak',ic('sound'),'circle',k===1||k===2?'Listen to prompt':'Listen to example')+bookmark(i)+'</div></div>'+((!k||k===3)?'<div class="pattern" aria-label="'+p+'">'+p.replaceAll('…','<span class="blank"></span>')+'</div>':'<p class="prompt" id="question">'+prompt+'</p>')+wave+'</div><div class="inside">'
if(k===0)card+='<div class="meta">Example</div><p class="example">'+highlight(i)+'</p>'+btn('next',ic('mic')+'Try from memory','primary wide')
if(k===1||k===2){let z=i+'-'+k;card+='<div class="row wraprow"><h3>'+(k===1?'Recall the structure':'Use it in a new context')+'</h3><span class="accent timer flex" id="clock">'+ic('clock',17)+(db.limit?db.limit+'s':'Untimed')+'</span></div><p class="small space">'+t+' · Speak aloud or type your answer.</p><div class="row block wraprow"><div class="flex wraprow"><button class="btn" id="record" data-do="record">'+ic('mic',18)+'Record</button>'+(db.limit?btn('timer','Start timer','btn timer'):'')+'</div>'+btn('hint',ic('eye',17)+'Hint','plain')+'</div><div id="hint" class="hint" hidden>'+p+'</div><div id="play">'+play(z)+'</div><details '+(notes[z]?'open':'')+'><summary>Write your answer</summary><textarea placeholder="Use your own words…" aria-label="Your answer" id="answer">'+esc(notes[z]||'')+'</textarea></details>'+btn('next',k===1?'Switch topic':'Check my attempt','primary wide')}
if(k===3){let help=s.hints[i];card+='<div class="meta">Compare with the model</div><p class="example">'+highlight(i)+'</p>'+[1,2].map(x=>{let z=i+'-'+x;return clips[z]||notes[z]?'<div class="block"><b>'+(x===1?'Recall':'Switch')+'</b><p>'+esc(notes[z]||'')+'</p>'+play(z)+'</div>':''}).join('')+'<h2>How did it feel?</h2><p class="small space">'+(help?'You used a hint. Try again without it to unlock independent recall.':'Rate your own accuracy on both prompts.')+'</p>'+btn('rate:0','Try again<small>I lost the structure. Repeat it this session.</small>','btn rating')+btn('rate:1','Still learning<small>I hesitated or needed help. Review tomorrow.</small>','btn rating')+(help?'':btn('rate:2','Independent<small>I used it accurately both times. Review in '+delay(i)+' day'+(delay(i)>1?'s':'')+'.</small>','btn rating'))}
return head+'<div class="grid"><section class="panel">'+card+'</div></section><aside class="aside">'+queue()+coach(i,k)+'</aside></div>'}
function play(z){return clips[z]?'<audio controls src="'+clips[z]+'"></audio>':''}
function delay(i){let r=db.r[i];return r&&!due(i)?r.due-date():days[r&&r.last!==0?Math.min(4,r.level+1):0]}
function rate(n){let s=db.s,i=s.at,r=db.r[i],dt=date(),wasDue=due(i);if(n===2&&s.hints[i])return
let lvl=n===2&&r?Math.min(4,r.level+(wasDue&&r.last!==0?1:0)):0
db.r[i]={time:stamp(),tries:(r?.tries||0)+1,level:lvl,due:n===0?dt:n===2&&r&&!wasDue?r.due:dt+days[lvl],last:n}
db.log.push([dt,i,n,Date.now()+'-'+Math.random().toString(36).slice(2)]);db.log=db.log.slice(-1000);s.again=s.again.filter(a=>a!==i);delete s.hints[i];s.steps[i]=1
if(n)s.finished.push(i);else s.again.push(i)
let rest=s.list.filter(a=>!s.finished.includes(a)&&!s.again.includes(a))
for(let k of [1,2]){let z=i+'-'+k;if(clips[z])URL.revokeObjectURL(clips[z]);delete clips[z];delete notes[z]}
gotoCard(rest[0]??s.again[0]??null);if(!n)notify(rest.length?'Queued for another try this session.':'Try it once more without the model.')}

function option(v,t,sel){return '<option value="'+v+'" '+(v==sel?'selected':'')+'>'+t+'</option>'}
function modal(h,body){let d=$('modal');d.innerHTML='<div class="row"><h2>'+h+'</h2>'+btn('close',ic('x'),'circle','Close')+'</div>'+body;d.showModal()}
function settings(){modal('Session settings','<label>Practice mode<select id="mode">'+[['mix','Daily mix · reviews first'],['due','Due today ('+ready().length+')'],['saved','Bookmarks ('+db.saved.length+')'],['shuffle','Random mix']].map(([v,t])=>option(v,t,db.mode)).join('')+'</select></label><label>Structures per session<select id="len">'+[3,5,10].map(n=>option(n,n,db.len)).join('')+'</select></label><label>Optional timer per answer<select id="limit">'+[0,15,30,45,60].map(n=>option(n,n?n+' seconds':'Untimed',db.limit)).join('')+'</select></label><p class="small">Starting a new session replaces this queue and clears temporary answers. Ratings and bookmarks are kept. Short lists use all available cards.</p><p id="warn" role="status"></p>'+btn('apply','Start new session','primary wide'))}
function help(){modal('How to practise','<p><b>Learn.</b> Read the example aloud once. The speaker button plays the example or the current question.</p><p><b>Recall.</b> Build a sentence from memory. Use a hint if you get stuck. Reviews start here.</p><p><b>Switch.</b> Use the same structure on a different topic. You can record, type, or just speak.</p><p><b>Reflect.</b> Compare your attempts with the pattern. Rate yourself honestly. No score is generated.</p><p><b>Come back.</b> Independent answers at scheduled reviews unlock gaps of 1, 3, 7, 14 and 30 days. Early practice keeps the existing review date. Struggling cards repeat today or tomorrow.</p><p class="small">10/10 is your training goal. This browser saves your progress. Use Transfer to move it to another device. Tap Get app to add a shortcut. Recordings and typed answers are temporary and clear when you rate a card, replace the session or reload. Microphone access is optional. Audio prompts use device speech synthesis.</p>')}
let query='',topic=bonusLink?20:-1,kind='all'
function library(){return title('Structure library',btn('settings',ic('settings',18)+'New session'))+'<div id="bonusHead">'+bonusBar(topic===20)+'</div><div class="filters"><input id="search" type="search" aria-label="Search structures" placeholder="Search all 210 structures" value="'+esc(query)+'"><select id="topic" aria-label="Topic">'+option(-1,'All topics',topic)+topics.map((t,j)=>option(j,t,topic)).join('')+'</select><select id="kind" aria-label="Status">'+[['all','All structures'],['saved','Bookmarked'],['due','Due now'],['new','New'],['seen','Practised']].map(([v,t])=>option(v,t,kind)).join('')+'</select></div><p class="muted block" id="matches"></p><div id="results" class="panel"></div>'}
function filter(){query=$('search').value;topic=+$('topic').value;kind=$('kind').value
$('bonusHead').innerHTML=bonusBar(topic===20);let list=ids.filter(i=>(topic===-1||Math.floor(i/10)===topic)&&({all:true,saved:saved(i),due:due(i),new:!db.r[i],seen:db.r[i]})[kind]&&[num(i),...cards[i]].join(' ').toLowerCase().replaceAll('’',"'").includes(query.trim().toLowerCase().replaceAll('’',"'")))
$('matches').textContent=list.length+' of 210 structures';$('results').innerHTML=list.map(i=>'<div class="row lib">'+btn('detail:'+i,'<small>'+num(i)+' · '+cards[i][3]+'</small>'+cards[i][0],'')+bookmark(i)+'</div>').join('')||'<p class="pad">No matches. Try another topic or filter.</p>'}
function progress(){let r=Object.keys(db.r).length,retained=ids.filter(i=>db.r[i]?.level>=2).length,dt=date()
return title('Your progress',btn('settings','New session'))+'<div class="stats">'+[[r+' / 210','Practised'],[ready().length,'Due now'],[retained,'7+ day interval']].map(([n,t])=>'<div class="panel pad"><b>'+n+'</b>'+t+'</div>').join('')+'</div><div class="progress"><section class="panel pad"><h2>Next reviews</h2>'+[...new Set(Object.values(db.r).map(r=>Math.max(dt,r.due)))].sort((a,b)=>a-b).map(day=>{let list=ids.filter(i=>db.r[i]&&Math.max(dt,db.r[i].due)===day);return '<details><summary>'+(dt===day?'Due now':pretty(day))+' · '+list.length+'</summary>'+list.map(i=>btn('detail:'+i,num(i)+' · '+cards[i][3],'item')).join('')+'</details>'}).join('')+(r?'':'<p class="muted block">Rate your first structure to schedule a review.</p>')+'<h2 class="block">Last seven days</h2>'+Array.from({length:7},(_,x)=>{let l=db.log.filter(a=>a[0]===dt-x);return '<div class="row space"><span>'+pretty(dt-x)+'</span><span>'+new Set(l.map(a=>a[1])).size+' practised · '+l.filter(a=>a[2]===2).length+' independent</span></div>'}).join('')+'<p class="small block">Based on your own ratings. Saved in this browser. Use Transfer to move your practice history between devices.</p></section><section class="panel pad"><h2>Topic coverage</h2>'+topics.map((t,j)=>{let n=ids.slice(j*10,j*10+10).filter(i=>db.r[i]).length;return '<div class="row space"><span>'+t+'</span><small>'+n+'/10</small></div><div class="track"><i style="width:'+n*10+'%"></i></div>'}).join('')+'</section></div>'}
function timer(){clearInterval(interval);let end=Date.now()+db.limit*1000;let b=document.querySelector('[data-do="timer"]');if(!b)return;b.textContent='Restart timer';let tick=()=>{let left=Math.max(0,Math.ceil((end-Date.now())/1000));$('clock').innerHTML=ic('clock',17)+(left?left+'s':'Time’s up');$('clock').classList.toggle('low',left<=5);if(!left)clearInterval(interval)};tick();interval=setInterval(tick,250)}
async function record(){if(rec?.state==='recording'){stop();$('record').className='btn';$('record').innerHTML=ic('mic',18)+'Record again';return}
if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)return notify('Recording is unavailable here. You can speak aloud or type your answer.')
let z=db.s.at+'-'+step(db.s.at),t=seq,gen=token,b=$('record');b.disabled=true;window.speechSynthesis?.cancel()
try{let src=await navigator.mediaDevices.getUserMedia({audio:true});if(t!==seq){src.getTracks().forEach(x=>x.stop());return}
stream=src;let m=rec=new MediaRecorder(src),chunks=[];m.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
m.onstop=()=>{src.getTracks().forEach(x=>x.stop());if(gen!==token||!chunks.length)return;if(clips[z])URL.revokeObjectURL(clips[z]);clips[z]=URL.createObjectURL(new Blob(chunks,{type:m.mimeType}));if($('play')&&z===db.s.at+'-'+step(db.s.at))$('play').innerHTML=play(z)}
m.start();b.innerHTML=ic('stop',17)+'Stop recording';b.className='btn recording';if(db.limit)timer()
setTimeout(()=>{if(rec===m&&m.state==='recording')record()},120000)
}catch{stop();notify('Microphone unavailable. Allow access or answer without recording.')}finally{b.disabled=false}}
function newSession(list){clearClips();session(list);view='practice';render()}
document.addEventListener('input',e=>{if(e.target.id==='answer')notes[db.s.at+'-'+step(db.s.at)]=e.target.value;if(['search','topic','kind'].includes(e.target.id))filter()})
document.addEventListener('click',e=>{let b=e.target.closest('button[data-do]');if(!b)return;let [a,x]=b.dataset.do.split(':'),j=+x,s=db.s,i=s.at,d=$('modal')
if(rec?.state==='recording'&&!['record','hint','timer'].includes(a)){notify('Stop recording first so you can replay your answer.');return}
if(['practice','library','progress'].includes(a)){if(a==='library'&&view!=='library'){topic=-1;kind='all';query=''}view=a;render()}
if(a==='bonus'){view='library';topic=20;query='';kind='all';render()}
if(a==='trainBonus'){if(s.list.length===10&&s.list[0]===200&&s.at!==null){view='practice';render()}else newSession(bonus)}
if(a==='help')help()
if(a==='devices')devices()
if(a==='transfer')transfer()
if(a==='export')exportFile()
if(a==='restore')restore()
if(a==='selectBackup')$('backup').click()
if(a==='install')installApp()
if(a==='copyLink')copyLink(b)
if(a==='settings')settings()
if(a==='close')d.close()
if(a==='apply'){let mode=$('mode').value;if(!plan(mode).length){$('warn').textContent=mode==='saved'?'Bookmark a structure in the library first.':'No reviews are due. Try a daily mix.';return}
db.mode=mode;db.len=+$('len').value;db.limit=+$('limit').value;d.close();newSession(plan())}
if(a==='more'){let a=plan();newSession(a.length?a:plan('mix'))}
if(a==='save'){if(saved(j))db.saved=db.saved.filter(n=>n!==j);else db.saved.push(j);db.marks[j]={time:stamp(),on:saved(j)};store(false);if(view==='library')filter();else b.outerHTML=bookmark(j);notify(saved(j)?'Saved to bookmarks':'Bookmark removed')}
if(a==='card'){if(s.finished.includes(j)){showDetail(j);return}gotoCard(j)}
if(a==='detail')showDetail(j)
if(a==='single'){d.close();clearClips();session([j]);db.s.steps[j]=0;view='practice';store();render()}
if(a==='next'){s.steps[i]=step(i)+1;store();render()}
if(a==='rate')rate(j)
if(a==='hint'){s.hints[i]=true;store();$('hint').hidden=!$('hint').hidden;b.innerHTML=ic('eye',17)+($('hint').hidden?'Hint':'Hide hint')}
if(a==='challenge'){db.s.challenge=((db.s.challenge??db.log.length)+1)%questions.length;store();$('challenge').innerHTML=challenge()}
if(a==='record')record()
if(a==='timer')timer()
if(a==='speak'){if(!window.speechSynthesis)return notify('Speech playback is unavailable on this device.');window.speechSynthesis.cancel();let u=new SpeechSynthesisUtterance($('question')?.textContent||cards[i][1]);u.lang='en-GB';u.rate=.91;u.onerror=e=>{if(!['canceled','interrupted'].includes(e.error))notify('No voice available. Try reading the example aloud.')};window.speechSynthesis.speak(u)}
})
function showDetail(j){modal(cards[j][3],'<p class="accent">'+cards[j][0]+'</p><p>'+cards[j][1]+'</p><p class="small">'+topics[Math.floor(j/10)]+' · '+(db.r[j]?'Review '+pretty(db.r[j].due):'New')+'</p><p class="small">Solo practice replaces the current queue. Previous ratings are kept.</p>'+btn('single:'+j,'Practise this structure','primary wide'))}
window.addEventListener('pagehide',stop);render()

