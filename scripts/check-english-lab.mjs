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
for(const n of ['articles','prepositions','collocations','confusables','idioms','phrasal-verbs','vocabulary','vocabulary-2','vocabulary-3','ielts-vocabulary']){
  const html=fs.readFileSync(`projects/english/${n}/index.html`,'utf8')
  // Same pattern as getBank() in projects/english/menu.js, so this also proves Mixed practice can read the bank.
  const m=html.match(/const (?:_D|BANK)\s*=\s*(\[[\s\S]*?\]);\s*const (?:subject|BY|WORDS)\b/)
  if(!m){check(false,n+': question bank not found');continue}
  const bank=JSON.parse(m[1]),q=bank.map(b=>b.gap||b.q)
  const expectedCount=n==='vocabulary-2'?600:n==='vocabulary-3'?307:n==='ielts-vocabulary'?540:500
  check(bank.length===expectedCount,`${n}: ${bank.length} items`)
  check(!duplicates(bank.map((b,i)=>b.id??b.word??i))&&!duplicates(q),n+': no duplicate ids or questions')
  check(q.every(x=>/_{2,}/.test(x||''))&&bank.every(b=>(b.accept||b.a||[b.fit]).every(Boolean)),n+': every item has a gap and an answer')
  if(n==='vocabulary'||n==='vocabulary-2'||n==='vocabulary-3'||n==='ielts-vocabulary'){
    const block=html.slice(html.indexOf('const writingTopics ='),html.indexOf('let shown=false;'))
    const {writingTopics, yourTurn}=new Function(block+';return {writingTopics,yourTurn}')()
    const all=bank.flatMap(w=>writingTopics[w.word]||[])
    check(all.length===expectedCount*2&&!duplicates(all)&&bank.every(w=>writingTopics[w.word]?.length===2),
      n+': two distinct writing situations for each headword')
    check(bank.every(({word})=>{
      const prompts=Array.from({length:6},(_,i)=>yourTurn(word,i))
      return !duplicates(prompts)&&prompts.every((p,i)=>p.includes(word)&&p.includes(writingTopics[word][i%2]))
    })&&html.includes('esc(yourTurn(W.word,s.seen))'),n+': prompts rotate by attempts independently of the streak')
    check(bank.every(w=>Array.isArray(w.links)&&w.links.length===3&&w.links.every(x=>typeof x==='string'&&x.trim()&&!x.includes('*'))),n+': word family, collocation and distinction links for all '+expectedCount+' words')
    const minTips=n==='ielts-vocabulary'?540:n==='vocabulary-2'?300:n==='vocabulary-3'?180:130
    check(bank.filter(w=>w.gre).length>=minTips&&bank.every(w=>!(w.gre||'').includes('*')),n+': '+bank.filter(w=>w.gre).length+' tip/trap notes intact (0 asterisks)')
    if(n==='ielts-vocabulary'){
      const hist=bank.filter(w=>w.cat==='History & archaeology').length
      const catSet=new Set(bank.map(w=>w.cat))
      check(catSet.size===13&&hist===100,`ielts-vocabulary: 13 Cambridge Books 1–21 topics with ${hist} History & archaeology terms`)
      check(html.includes('id="browse-cat"')&&html.includes('Books 1–21 Topics'),'ielts-vocabulary: topic filters in Browse and Mock Test')
    }
    check(html.includes('function speakWord(')&&html.includes('data-speak='),n+': one-tap pronunciation audio controls present')
    check(html.includes('id="dlgPlanner"')&&html.includes('id="dlgSettings"')&&html.includes('function runPlanner('),n+': compact dialogs for Settings and Finish-line calculator present')
    check(html.includes('id="v-mock"')&&html.includes('function mockStart(')&&html.includes('id="cap-banner"'),n+': inline Mock Test and daily cap alert present')
    const dm=html.match(/const wordDepth\s*=\s*(\{[\s\S]*?\n\});\s*function loadNext\b/)
    const wordDepth=dm?JSON.parse(dm[1]):null
    const hookLabels=new Set(['Root','Origin','Antonym','Confusable with','Typical use','Purpose'])
    check(!!wordDepth&&Object.keys(wordDepth).length===expectedCount&&bank.every(w=>wordDepth[w.word]),n+': wordDepth covers all '+expectedCount+' headwords')
    if(wordDepth){
      const allExtra=bank.flatMap(w=>wordDepth[w.word]?.ex||[])
      const allOrig=bank.map(w=>w.ex)
      check(bank.every(w=>Array.isArray(wordDepth[w.word]?.ex)&&wordDepth[w.word].ex.length===4&&wordDepth[w.word].ex.every(Boolean))&&!duplicates([...allOrig,...allExtra]),n+': 4 unique extra examples per word ('+(expectedCount*5)+' distinct total)')
      check(bank.every(w=>{const h=wordDepth[w.word]?.hook;return Array.isArray(h)&&h.length===2&&hookLabels.has(h[0])&&Boolean(h[1]?.trim())&&!h[1].includes('*')})&&allExtra.every(s=>!s.includes('*')),n+': valid tailored memory hook for every word')
    }
  }
  guide(n,html)
}
{
  const p1=JSON.parse(fs.readFileSync('projects/english/vocabulary/index.html','utf8').match(/const _D\s*=\s*(\[[\s\S]*?\]);\s*const WORDS\b/)[1])
  const p2=JSON.parse(fs.readFileSync('projects/english/vocabulary-2/index.html','utf8').match(/const _D\s*=\s*(\[[\s\S]*?\]);\s*const WORDS\b/)[1])
  const p3=JSON.parse(fs.readFileSync('projects/english/vocabulary-3/index.html','utf8').match(/const _D\s*=\s*(\[[\s\S]*?\]);\s*const WORDS\b/)[1])
  const pi=JSON.parse(fs.readFileSync('projects/english/ielts-vocabulary/index.html','utf8').match(/const _D\s*=\s*(\[[\s\S]*?\]);\s*const WORDS\b/)[1])
  const allW=[...p1,...p2,...p3,...pi].map(w=>w.word.toLowerCase())
  check(new Set(allW).size===allW.length&&allW.length===1947,'vocabulary cluster: zero headword overlap across GRE I (500) + II (600) + III (307) + IELTS (540) = 1,947')
  const vhub=fs.readFileSync('projects/english/vocab/index.html','utf8')
  check(vhub.includes('/projects/english/vocabulary/')&&vhub.includes('/projects/english/vocabulary-2/')&&vhub.includes('/projects/english/vocabulary-3/')&&vhub.includes('/projects/english/ielts-vocabulary/'),'vocabulary cluster: hub links to all four trainers')
  guide('vocab-hub',vhub)
  const bridge=new Function('window',fs.readFileSync('projects/english/shared-words.js','utf8')+';return window.WordCredit')({})
  const field=new Function(fs.readFileSync('projects/english/fieldnotes/course.js','utf8')+';return words')()
  const canon=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ise$/,'ize')
  const catalog={gre500_v1:p1,gre2_v1:p2,gre3_v1:p3,ielts_vocab_v1:pi}
  const allPairs=Object.values(bridge.decks).flatMap(d=>d.pairs)
  check(allPairs.length===110&&bridge.decks.ielts_vocab_v1.pairs.length===92&&new Set(allPairs.map(p=>p[0])).size===110,'Shared vocabulary: 92 IELTS and 18 GRE terms')
  for(const [key,{pairs}] of Object.entries(bridge.decks)){
    check(pairs.every(([f,i,w])=>catalog[key][i].word===w&&canon(field[f].name)===canon(w)),key+' shared IDs match both banks')
  }
}
const s=new Function(fs.readFileSync('projects/my200/data.js','utf8')+';return {cards,topics,extraExamples}')()
check(s.cards.length===210&&!duplicates(s.cards.map(c=>c[0])),`speaking: ${s.cards.length} unique frames`)
check(s.cards.every((c,i)=>c.length>=5&&c.every(Boolean)&&s.extraExamples[i]?.length===4),'speaking: every frame has two questions and five examples')
guide('speaking',fs.readFileSync('projects/my200/index.html','utf8'))
const writingDir='projects/english/critical-writing/'
const writing=new Function(['cases','frames','workshop','build'].map(name=>fs.readFileSync(writingDir+name+'.js','utf8')).join('\n')+'\nreturn {cards, moves, cases, essayBank}')()
const pairs=writing.cards.flatMap(card=>Array.from({length:5},(_,i)=>card.pair(i)))
check(writing.moves.length===20&&writing.cards.length===300&&!duplicates(writing.cards.map(c=>c.pattern)),'writing: 20 functions, 300 unique patterns')
check(writing.cards.every(c=>new Set(Array.from({length:5},(_,i)=>c.pair(i).c.field)).size===5),'writing: five subject areas per pattern')
for(const k of ['before','after']){
 const values=pairs.map(p=>p[k])
 check(values.length===1500&&!duplicates(values)&&values.every(t=>t&&!/undefined|\$[a-z]/.test(t)),'writing: 1500 complete and distinct '+k+' sentences')
}
check(writing.essayBank.length===15&&writing.essayBank.every(e=>e.paragraphs.length===4&&e.prompts.length===4)&&!duplicates(writing.essayBank.flatMap(e=>e.prompts)),'writing: 15 case essays, 60 prompts')
guide('writing',fs.readFileSync(writingDir+'index.html','utf8'))
const grammarDir='projects/english/grammar/'
const hub=fs.readFileSync(grammarDir+'index.html','utf8')
guide('grammar',hub)
for(const [file,count,rules] of [['Tense-Practice.html',500,20],['Causative-Verbs.html',200,9],['Conditionals.html',500,12],['voice-practice.html',564,29],['Dangling-Modifiers.html',300,10]]){
  const html=fs.readFileSync(grammarDir+file,'utf8')
  const code=html.split('<script>')[1].split('</script>')[0]
  new Function(code)
  const data=code.split(/const icons=|\/\* Answer patterns/)[0]
  const [items,lessons]=new Function(data+';return typeof DATA==="undefined"?[bank,lessons]:[DATA.items,DATA.rules]')()
  check(items.length===count&&lessons.length===rules,file+' has '+count+' exercises and '+rules+' rules')
  check(hub.includes('href="'+file+'"')&&html.includes('href="./index.html"'),file+' navigation')
}
for(const n of ['articles','prepositions','collocations','confusables','idioms','phrasal-verbs','vocabulary','critical-writing','']){
  check(fs.readFileSync('projects/english/'+(n?n+'/':'')+'index.html','utf8').includes('href="/projects/english/grammar/"'),(n||'dashboard')+' links to grammar')
}
{
  const dir='projects/english/fieldnotes/'
  const html=fs.readFileSync(dir+'index.html','utf8')
  guide('fieldnotes',html)
  const text=new Function(fs.readFileSync(dir+'words.js','utf8')+';return vocabulary')()
  const groups=text.split('#').filter(Boolean).map(g=>g.trim().split('\n').slice(1))
  const rows=groups.flat().map(line=>line.split('|'))
  check(groups.length===10&&groups.every(g=>g.length===20),'Fieldnotes legacy bank: ten topics with twenty terms each')
  check(rows.length===200&&!duplicates(rows.map(r=>r[0]))&&rows.every(r=>r.length===4&&r.every(Boolean)&&r[3].split('+').length===2),'Fieldnotes legacy bank: 200 distinct terms with pronunciation, definition and one gap')
  const {words,batches,topics,readings}=new Function(['course','readings'].map(n=>fs.readFileSync(dir+n+'.js','utf8')).join('\n')+';return {words,batches,topics,readings}')()
  check(words.length===500&&!duplicates(words.map(w=>w.name))&&rows.every(([name],i)=>name===words[i].name),'Fieldnotes: 500 distinct terms with original IDs preserved')
  check(topics.length===14&&words.every(w=>topics[w.t]&&w.def&&w.ipa&&w.s.length===7&&w.s.every(x=>x.split('+').length===2))&&!duplicates(words.flatMap(w=>w.s.map(s=>s.replace('+',w.name)))),'Fieldnotes: 14 topics and 3,500 unique examples')
  check(batches.length===50&&batches.every(b=>b.length===10)&&!duplicates(batches.flat())&&batches.flat().every(id=>words[id]),'Fieldnotes: 50 complete batches')
  check(readings.length>=4&&readings.every(r=>r.qs.length===3&&r.text.join(' ').split(/\s+/).length>=150),'Fieldnotes: reading comprehension')
  new Function(fs.readFileSync(dir+'app.js','utf8'))
  const dashboard=fs.readFileSync('projects/english/index.html','utf8')
  const projects=fs.readFileSync('interventions/index.html','utf8')
  check(!dashboard.includes('data-key="fieldnotes"')&&dashboard.includes('href="/projects/english/vocab/"'),'Dashboard groups Fieldnotes under Vocabulary')
  check(!projects.includes('href="/projects/my200/"')&&projects.includes('href="/projects/english/"')&&dashboard.includes('href="/projects/my200/"'),'Projects groups Speaking under The English Lab')
  const lab='projects/english/'
  const pages=['index.html',...fs.readdirSync(lab).map(d=>d+'/index.html').filter(f=>fs.existsSync(lab+f)),...fs.readdirSync(lab+'grammar').filter(f=>f.endsWith('.html')&&f!=='index.html').map(f=>'grammar/'+f),'../my200/index.html']
  check(pages.every(f=>fs.readFileSync(lab+f,'utf8').includes('lab.svg?v=2')),'TEL mark on all '+pages.length+' English Lab pages')
  for(const n of ['vocab','grammar','articles','prepositions','collocations','confusables','idioms','phrasal-verbs','vocabulary','vocabulary-2','vocabulary-3','critical-writing']){
    const page=fs.readFileSync('projects/english/'+(n?n+'/':'')+'index.html','utf8')
    check(page.includes('href="/projects/english/fieldnotes/"'),(n||'dashboard')+' links to Fieldnotes')
  }
}
if(failed){console.log(`\n${failed} check(s) failed`);process.exit(1)}
console.log('\nAll checks passed')
