const onlineStudio='https://speaking-lab.realchord257.chatgpt.site/'
let installPrompt,pendingFile
function devices(){
 modal('Use on both devices',
  '<div class="deviceLink space"><img src="./qr.svg?v=2" width="164" height="164" alt="Scan to open synced practice on your phone"><div>'+
  '<b>The Speaking Lab</b><p class="small">Use the same ChatGPT account on your phone and computer.</p>'+
  '<a class="primary" href="'+onlineStudio+'">Open synced practice ↗</a>'+btn('copyLink','Copy link','plain')+'</div></div>'+
  '<p class="small">Wait for <b>Synced</b> before switching devices. Your typed answers and corrections stay on this device.</p>'+
  '<p class="small">Already practised here? Use '+btn('transfer','Transfer','sync')+' to take your progress with you.</p>'+
  '<details class="deviceLocal"><summary>Install for local practice</summary><p class="small">Progress stays in this browser or installed app.</p>'+
  (installPrompt?btn('install','Install locally','primary wide'):'')+
  '<p><b>iPhone</b> · In Safari, tap Share, then Add to Home Screen.</p>'+
  '<p><b>Android</b> · In Chrome, tap ⋮, then Add to Home screen.</p>'+
  '<p><b>Mac</b> · In Safari, choose File, then Add to Dock.</p></details>')
}
async function copyLink(b){
 try{await navigator.clipboard.writeText(onlineStudio);b.textContent='Copied'}
 catch{b.outerHTML='<input aria-label="Synced practice link" readonly value="'+onlineStudio+'" style="width:100%">'}
}
async function installApp(){if(installPrompt){await installPrompt.prompt();installPrompt=null;$('modal').close()}}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e})
function transfer(){
 pendingFile=null
 modal('Move your progress',
  '<p>Save your progress here, then open the <a href="'+onlineStudio+'">synced Speaking Lab</a>. Sign in and wait for <b>Synced</b>. Under <b>Get app</b>, choose <b>Import website progress</b>.</p>'+
  btn('export','Save progress file','primary wide')+btn('selectBackup','Load file in this browser','btn wide space')+
  '<input type="file" accept=".json,application/json" hidden id="backup"><div id="preview" role="status"></div>'+
  '<p class="small">The file includes learned frames, reviews, bookmarks and your current set. Written answers stay on this device. Continue in synced practice on both devices after import.</p>')
 $('backup').onchange=async e=>{
  let f=e.target.files[0];if(!f)return
  let stage=$('preview');pendingFile=null
  try{
   if(f.size>600000)throw Error()
   pendingFile=readFile(JSON.parse(await f.text()))
   stage.innerHTML='<p><b>'+Object.keys(pendingFile.r).length+' practised · '+pendingFile.saved.length+' bookmarked</b></p><p>Replace progress in this browser with the file? Save your current progress first if you want to keep it.</p>'+btn('restore','Replace local progress','btn wide')
  }catch{stage.textContent='Choose a valid Speaking Lab progress file.'}
  e.target.value=''
 }
}
function exportFile(){
 let a=document.createElement('a')
 a.download='Speaking-Lab-'+new Date().toISOString().slice(0,10)+'.json'
 a.href=URL.createObjectURL(new Blob([JSON.stringify({format:'my200-v1',state:db})],{type:'application/json'}))
 document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
function readFile(input){
 const n=(x,max=Number.MAX_SAFE_INTEGER)=>{if(!Number.isSafeInteger(x)||x<0||x>max)throw Error();return x}
 const list=a=>{if(!Array.isArray(a)||a.length>ids.length||new Set(a).size!==a.length)throw Error();return a.map(i=>n(i,ids.length-1))}
 const d=input.state,s=d.s
 if(input.format!=='my200-v1'||![3,5,10].includes(d.len)||![0,15,30,45,60].includes(d.limit)||!['mix','due','saved','shuffle'].includes(d.mode))throw Error()
 let out={r:{},marks:{},saved:list(d.saved),len:d.len,mode:d.mode,limit:d.limit,log:[],s:{day:n(s.day,100000),list:list(s.list),finished:list(s.finished),at:s.at,again:list(s.again),steps:{},hints:{},extra:{}}}
 for(let i of ids){
  const mark=d.marks?.[i]
  if(mark&&typeof mark.on==='boolean'&&mark.on===out.saved.includes(i))out.marks[i]={time:n(mark.time),on:mark.on}
  const r=d.r[i]
  if(r)out.r[i]={tries:n(r.tries),level:n(r.level,4),due:n(r.due,100000),last:n(r.last,3),time:n(r.time||0)}
  if(s.steps[i]!=null)out.s.steps[i]=n(s.steps[i],3)
  if(s.hints[i])out.s.hints[i]=true
 }
 if(d.stamp!=null)out.stamp=n(d.stamp)
 out.s.extra={daily:s.extra?.daily===true,refill:s.extra?.refill===true}
 if(s.list.length>10||s.day>date()+1||s.at!==null&&(!s.list.includes(s.at)||s.finished.includes(s.at))||s.at===null&&s.finished.length!==s.list.length||s.finished.some(i=>!out.r[i]||!s.list.includes(i))||s.again.some(i=>!s.list.includes(i)||s.finished.includes(i)))throw Error()
 out.log=d.log.slice(-1000).map(([day,i,r,t])=>[n(day,100000),n(i,ids.length-1),n(r,3),String(t).slice(0,80)])
 return out
}
function restore(){
 if(!pendingFile)return
 clearNotes();db=pendingFile;pendingFile=null;initialSession();store();$('modal').close();view='practice';render();notify('Progress loaded.')
}
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js',{scope:'./'}).catch(()=>{})

