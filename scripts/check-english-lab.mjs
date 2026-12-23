// Data and guidance check for The English Lab. Run from the repo root: node scripts/check-english-lab.mjs
import fs from 'node:fs'
let failed=0
const check=(ok,msg)=>{console.log((ok?'ok    ':'FAIL  ')+msg);if(!ok)failed++}
const duplicates=a=>a.length-new Set(a.map(x=>String(x).toLowerCase().trim())).size
const guide=(name,html)=>{
  const g=html.match(/<details class="[^"]*labGuide[^"]*" id="guide">[\s\S]*?<\/details>/)?.[0]||''
  check(g.includes('<summary>How to get the most out of this trainer</summary>')&&(g.match(/<li>/g)||[]).length===3&&
    ['Learning routine:','Repetition and recall:','Use it in real communication:','Worst way to use it:'].every(t=>g.includes(t)),name+': guidance section complete')
}
for(const n of ['articles','prepositions','collocations','confusables','idioms','phrasal-verbs','vocabulary']){
  const html=fs.readFileSync(`projects/english/${n}/index.html`,'utf8')
  // Same pattern as getBank() in projects/english/menu.js, so this also proves Mixed practice can read the bank.
  const m=html.match(/const (?:_D|BANK)\s*=\s*(\[[\s\S]*?\]);\s*const (?:subject|BY|WORDS)\b/)
  if(!m){check(false,n+': question bank not found');continue}
  const bank=JSON.parse(m[1]),q=bank.map(b=>b.gap||b.q)
  check(bank.length===500,`${n}: ${bank.length} items`)
  check(!duplicates(bank.map((b,i)=>b.id??b.word??i))&&!duplicates(q),n+': no duplicate ids or questions')
  check(q.every(x=>/_{2,}/.test(x||''))&&bank.every(b=>(b.accept||b.a||[b.fit]).every(Boolean)),n+': every item has a gap and an answer')
  guide(n,html)
}
const s=new Function(fs.readFileSync('projects/my200/data.js','utf8')+';return {cards,topics,extraExamples}')()
check(s.cards.length===210&&!duplicates(s.cards.map(c=>c[0])),`speaking: ${s.cards.length} unique frames`)
check(s.cards.every((c,i)=>c.length>=5&&c.every(Boolean)&&s.extraExamples[i]?.length===4),'speaking: every frame has two questions and five examples')
guide('speaking',fs.readFileSync('projects/my200/index.html','utf8'))
if(failed){console.log(`\n${failed} check(s) failed`);process.exit(1)}
console.log('\nAll checks passed')
