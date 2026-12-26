const address='https://mirazhossain.com/projects/my200/'
const onlineStudio='https://my200-speaking-studio-mh.realchord257.chatgpt.site/'
let installPrompt,pendingFile
function devices(){
 modal('Get The Speaking Lab','<div class="deviceLink space"><img src="./qr.svg" width="146" height="146" alt="Scan to open The Speaking Lab on your phone"><div><b>Open on your phone</b><p class="small">Scan with your camera or copy the link.</p>'+btn('copyLink','Copy link')+'</div></div>'+(installPrompt?btn('install','Install The Speaking Lab','primary wide space'):'')+'<p><b>Mac</b><br>In Safari, choose File, then Add to Dock on macOS Sonoma or later. Start practising in the Dock app to keep your history there.</p><p><b>Android</b><br>Open in Chrome. Tap ⋮ and choose Install or Add to Home screen. It may be under Install and create shortcut.</p><p class="small">This link opens local practice. For automatic sync, open the <a href="'+onlineStudio+'">synced app</a> on both devices. Typed answers stay on the device where you made them.</p>')
}
async function copyLink(b){try{await navigator.clipboard.writeText(address);b.textContent='Copied'}catch{b.outerHTML='<input aria-label="App link" readonly value="'+address+'" style="width:100%">'}}
async function installApp(){if(installPrompt){await installPrompt.prompt();installPrompt=null;$('modal').close()}}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e})
function transfer(){
 pendingFile=null
 modal('Move your progress','<p>This version saves progress in your browser. To use your phone and PC together, save a progress file and open the <a href="'+onlineStudio+'">synced Speaking Lab</a>. Sign in, wait for Synced, then choose Get app and Import website progress. Or load a backup locally below.</p>'+btn('export','Save progress file','primary wide')+btn('selectBackup','Load progress file','btn wide space')+'<input type="file" accept=".json,application/json" hidden id="backup"><div id="preview" role="status"></div><p class="small">Files include learned frames, ratings, review dates, bookmarks and your current session. Written answers stay private on this device.</p><hr><h3>Prefer automatic sync?</h3><p class="small">Use the <a href="'+onlineStudio+(topic===20?'?set=201':'')+'" target="_blank" rel="noopener noreferrer">synced Speaking Lab</a> on both devices with the same ChatGPT account. It has a separate progress history.</p>')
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
 a.download='My200-'+new Date().toISOString().slice(0,10)+'.json'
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
  const r=d.r[i]
  if(r)out.r[i]={tries:n(r.tries),level:n(r.level,4),due:n(r.due,100000),last:n(r.last,3),time:n(r.time||0)}
  if(s.steps[i]!=null)out.s.steps[i]=n(s.steps[i],3)
  if(s.hints[i])out.s.hints[i]=true
 }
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

