'use strict'
// Stable ids also identify the reader’s bookmarks, finished works and responses.
const readings = [
  {"id":"wa","group":"Literature & criticism","title":"Economy","author":"Henry David Thoreau","source":"Walden · opening chapter · Project Gutenberg","url":"https://www.gutenberg.org/files/205/205-h/205-h.htm","move":7,"focus":"When a young man inherits a farm, what else does he inherit? Watch Thoreau change the unit of cost from money to years of work.","task":"Distinguish saving that buys freedom from saving that consumes it. Give one example of each."},
  {"id":"orw","group":"Literature & criticism","title":"Politics and the English Language","author":"George Orwell","source":"The Orwell Foundation","url":"https://www.orwellfoundation.com/the-orwell-foundation/orwell/essays-and-other-works/politics-and-the-english-language/","move":5,"focus":"Read the five samples before Orwell diagnoses them. Which fault can you name without his help?","task":"Rewrite a vague official statement so the reader can tell who did what. Flag any detail the original leaves unknown."},
  {"id":"wool","group":"Literature & criticism","title":"Modern Fiction","author":"Virginia Woolf","source":"The Common Reader · find the essay in the contents · Project Gutenberg","url":"https://www.gutenberg.org/cache/epub/64457/pg64457-images.html","move":10,"focus":"Watch what happens to the rules of plot when Woolf asks us to follow a mind through an ordinary day.","task":"Name a convention you expect a novel to follow. Describe a scene that would lose something by obeying it."},
  {"id":"tw","group":"Literature & criticism","title":"A Modest Proposal","author":"Jonathan Swift","source":"Satire · Project Gutenberg","url":"https://www.gutenberg.org/files/1080/1080-h/1080-h.htm","move":12,"focus":"The speaker sounds most reasonable when his proposal is most horrifying. Look for a calculation that produces that effect.","task":"Explain in two sentences what the speaker values and what Swift invites us to question."},
  {"id":"yr","group":"Literature & criticism","title":"Reading and Misreading","author":"Jonathan Culler","source":"The Yale Review","url":"https://yalereview.org/article/jonathan-culler-reading-and-misreading","move":15,"focus":"As Culler moves between books, notice which questions about literary history survive the change of author.","task":"Write a paragraph about two critics. Organise it around one disagreement they share."},
  {"id":"ro2","group":"South Asian voices","title":"Sultana’s Dream","author":"Rokeya Sakhawat Hossain","source":"Short story · Wikisource","url":"https://en.wikisource.org/wiki/Sultana%27s_Dream","move":10,"focus":"In Ladyland, who is expected to stay indoors for safety? Notice which familiar excuse sounds strange once the roles change.","task":"Choose one exchange. State the assumption it exposes, then explain why the reversal works."},
  {"id":"ro4","group":"South Asian voices","title":"Sultana’s Dream: The Brilliant Vision of Rokeya Sakhawat Hossain","author":"Joshua Glenn","source":"The Wire Science","url":"https://science.thewire.in/the-sciences/sultanas-dream-rokeya-sakhawat-hossain-science-fiction-futurism/","move":17,"focus":"Glenn moves between the inventions of Ladyland and Rokeya’s work in girls’ education. Where does biography help him read the story?","task":"Take one image from the story. Give your reading first, then explain what Glenn adds or overlooks."},
  {"id":"amb","group":"South Asian voices","title":"Annihilation of Caste","author":"B. R. Ambedkar","source":"Address · Columbia University · PDF","url":"https://ccnmtl.columbia.edu/projects/mmt/ambedkar/web/readings/aoc_print_2004.pdf","move":7,"focus":"Search for “division of labour”. One small change in the object of that phrase turns an economic defence into a social objection.","task":"Explain how allocating tasks differs from assigning people a permanent place. Why does the distinction matter?"},
  {"id":"essay","group":"South Asian voices","title":"Caste lives on, and on","author":"Prayaag Akbar","source":"Aeon","url":"https://aeon.co/essays/how-india-deludes-itself-that-caste-discrimination-is-dead","move":13,"focus":"Start with the account of a flour mill in Uttarakhand. Find the first point where Akbar asks the incident to carry a wider claim.","task":"Write one claim the incident can support. What additional evidence would a national claim require?"},
  {"id":"tag","group":"South Asian voices","title":"Nationalism in India","author":"Rabindranath Tagore","source":"Nationalism · find the essay in the contents · Project Gutenberg","url":"https://www.gutenberg.org/files/40766/40766-h/40766-h.htm","move":0,"focus":"Tagore opens by asking whether India’s most pressing problem is social or political. Notice what this framing puts first.","task":"Frame an education debate twice, once around access and once around authority. Which questions disappear in each version?"},
  {"id":"roy","group":"South Asian voices","title":"The End of Imagination","author":"Arundhati Roy","source":"Outlook India","url":"https://www.outlookindia.com/national/the-end-of-imagination-news-205932","move":10,"focus":"Roy makes the abstract language of nuclear deterrence answer to an individual speaker. Find a point where her tone shifts.","task":"Write down a premise on which deterrence depends. Ask what would follow if it failed."},
  {"id":"pl","group":"Rights & dissent","title":"Apology","author":"Plato","source":"Translated by Benjamin Jowett · MIT Classics","url":"https://classics.mit.edu/Plato/apology.html","move":4,"focus":"Before answering his accusers, Socrates separates the old stories about him from the formal charges.","task":"Give a critic’s precise objection in one sentence. In the next, separate it from a popular caricature."},
  {"id":"mm","group":"Rights & dissent","title":"Of the Liberty of Thought and Discussion","author":"John Stuart Mill","source":"On Liberty · chapter II · Project Gutenberg","url":"https://www.gutenberg.org/files/34901/34901-h/34901-h.htm","move":9,"focus":"Follow the argument after Mill grants that an unpopular opinion might be false. What value can disagreement still have?","task":"Concede the strongest point against a classroom debate, then give one reason to hold it anyway."},
  {"id":"wh","group":"Rights & dissent","title":"A Vindication of the Rights of Woman","author":"Mary Wollstonecraft","source":"Introduction · Project Gutenberg","url":"https://www.gutenberg.org/cache/epub/3420/pg3420-images.html","move":14,"focus":"Wollstonecraft makes education a rival explanation for traits her contemporaries treat as natural.","task":"Give two explanations for differences in class participation. Name an observation that could distinguish them."},
  {"id":"doug","group":"Rights & dissent","title":"What to the Slave Is the Fourth of July?","author":"Frederick Douglass","source":"Speech · excerpt · Teaching American History","url":"https://teachingamericanhistory.org/document/what-to-the-slave-is-the-fourth-of-july-2/","move":12,"focus":"Track the pronouns Douglass uses for himself and his audience. Who can claim the anniversary as their own?","task":"Choose a public celebration and explain whose experience complicates the word “we”."},
  {"id":"king","group":"Rights & dissent","title":"Letter from Birmingham Jail","author":"Martin Luther King Jr.","source":"Letter · excerpts · Teaching American History","url":"https://teachingamericanhistory.org/library/document/letter-from-birmingham-city-jail-excerpts/","move":9,"focus":"Read the answer to those who urge patience. Where does a question about timing become a question about who bears the cost?","task":"Acknowledge one reason to postpone a reform. Identify the people who would pay for the delay."},
  {"id":"dub","group":"Rights & dissent","title":"Of Our Spiritual Strivings","author":"W. E. B. Du Bois","source":"The Souls of Black Folk · chapter I · Project Gutenberg","url":"https://www.gutenberg.org/cache/epub/408/pg408-images.html","move":2,"focus":"Trace the path from a childhood encounter to the idea of double consciousness. What can the term explain that the anecdote alone cannot?","task":"Start with a moment of seeing yourself through another person’s eyes. Define the experience without repeating the story."},
  {"id":"pa","group":"Narrative & reporting","title":"A Letter to My Nephew","author":"James Baldwin","source":"The Progressive","url":"https://progressive.org/magazine/letter-nephew/","move":1,"focus":"Baldwin addresses one young reader. Mark a sentence where that private relationship makes a public claim more urgent.","task":"Explain a public issue to one person it affects. Keep one precise detail when you recast it as an essay opening."},
  {"id":"el","group":"Narrative & reporting","title":"Shooting an Elephant","author":"George Orwell","source":"The Orwell Foundation","url":"https://www.orwellfoundation.com/the-orwell-foundation/orwell/essays-and-other-works/shooting-an-elephant/","move":12,"focus":"Watch the crowd grow behind the armed narrator. When does he begin to describe himself as the person under orders?","task":"Use a detail from the scene to explain the gap between formal authority and freedom to act."},
  {"id":"ir","group":"Narrative & reporting","title":"Segregation Now: The Resegregation of America’s Schools","author":"Nikole Hannah-Jones","source":"ProPublica","url":"https://www.propublica.org/article/segregation-now-the-resegregation-of-americas-schools","move":8,"focus":"Three generations of one family give the reader a way to compare schools across time. Follow what changes in Tuscaloosa.","task":"Compare two generations on a single measure. Identify one change that a family history alone cannot explain."},
  {"id":"cam","group":"Narrative & reporting","title":"Revealed: 50 million Facebook profiles harvested for Cambridge Analytica in major data breach","author":"Carole Cadwalladr & Emma Graham-Harrison","source":"The Observer · The Guardian","url":"https://www.theguardian.com/news/2018/mar/17/cambridge-analytica-facebook-influence-us-election","move":4,"focus":"Distinguish the whistleblower’s account from what documents establish and what the company confirms.","task":"Summarise the opening in three sentences. Give every claim a source and choose each reporting verb carefully."},
  {"id":"press","group":"Narrative & reporting","title":"How technology disrupted the truth","author":"Katharine Viner","source":"The Guardian","url":"https://www.theguardian.com/media/2016/jul/12/how-technology-disrupted-the-truth","move":6,"focus":"Viner begins with a startling story about a politician. Trace how her question shifts from accuracy to circulation.","task":"Describe how a rumour travels from a single account to a newsroom. Mark the step where you lack evidence."},
  {"id":"data","group":"Numbers & evidence","title":"How is literacy measured?","author":"Esteban Ortiz-Ospina & Diana Beltekian","source":"Our World in Data","url":"https://ourworldindata.org/how-is-literacy-measured","move":2,"focus":"Compare asking someone whether they can read with asking them to read a passage. Which abilities disappear from each measure?","task":"Define digital literacy for a survey. Give a task that tests your definition and one skill it leaves out."},
  {"id":"data3","group":"Numbers & evidence","title":"Life expectancy: what does this actually mean?","author":"Esteban Ortiz-Ospina","source":"Our World in Data","url":"https://ourworldindata.org/life-expectancy-how-is-it-calculated-and-how-should-it-be-interpreted","move":7,"focus":"Watch how a period estimate and the lifetime experience of a birth cohort answer different questions.","task":"Explain to a newspaper reader why today’s life expectancy cannot predict exactly how long a baby will live."},
  {"id":"data2","group":"Numbers & evidence","title":"Famines","author":"Bastian Herre, Veronika Samborska, Joe Hasell & Max Roser","source":"Our World in Data","url":"https://ourworldindata.org/famines","move":11,"focus":"Find a historical death estimate and follow it back to its source. Which part of the figure requires judgement?","task":"Write a caption that conveys both the scale of a disaster and a specific reason for uncertainty."},
  {"id":"inf","group":"Numbers & evidence","title":"What are the safest and cleanest sources of energy?","author":"Hannah Ritchie","source":"Our World in Data","url":"https://ourworldindata.org/safest-sources-of-energy","move":8,"focus":"Notice the unit of electricity used to compare death rates. How would raw totals change the question?","task":"Compare two transport systems by deaths per journey and per kilometre. Explain why rankings could change."},
  {"id":"stats","group":"Numbers & evidence","title":"The world is awful. The world is much better. The world can be much better.","author":"Max Roser","source":"Our World in Data","url":"https://ourworldindata.org/much-better-awful-can-be-better","move":15,"focus":"Each claim in the title uses a different standard of comparison. Find the benchmark behind each one.","task":"Write three sentences on school attendance covering present hardship, historical progress and an attainable improvement."},
  {"id":"sf","group":"Numbers & evidence","title":"When the monsoon goes away","author":"Sunil Amrith","source":"Aeon","url":"https://aeon.co/essays/the-life-and-possible-death-of-the-great-asian-monsoon","move":17,"focus":"Mark a transition from the physical behaviour of the monsoon to a human decision about water.","task":"Connect a change in rainfall to a policy choice. Make clear where the physical explanation ends."},
  {"id":"news","group":"AI & investigations","title":"Machine Bias","author":"Julia Angwin, Jeff Larson, Surya Mattu & Lauren Kirchner","source":"ProPublica","url":"https://www.propublica.org/article/machine-bias-risk-assessments-in-criminal-sentencing","move":5,"focus":"Read the opening pair of cases. Where do the reporters move from individual errors to a pattern across defendants?","task":"Explain what the comparison makes vivid and what only a larger dataset could establish."},
  {"id":"liu","group":"AI & investigations","title":"How We Analyzed the COMPAS Recidivism Algorithm","author":"Jeff Larson, Surya Mattu, Lauren Kirchner & Julia Angwin","source":"ProPublica · methods","url":"https://www.propublica.org/article/how-we-analyzed-the-compas-recidivism-algorithm","move":11,"focus":"Find the outcome the journalists counted and the time window they used. Which behaviours might go unrecorded?","task":"Return to Machine Bias. Narrow one claim until it describes exactly what the reporters measured."},
  {"id":"dig","group":"AI & investigations","title":"The Secret Bias Hidden in Mortgage-Approval Algorithms","author":"Emmanuel Martinez & Lauren Kirchner","source":"The Markup","url":"https://themarkup.org/denied/2021/08/25/the-secret-bias-hidden-in-mortgage-approval-algorithms","move":13,"focus":"Separate the comparisons the journalists can make from the information lenders say is missing.","task":"Write a careful headline about an observed disparity. Add a sentence explaining what remains uncertain about its cause."},
  {"id":"ai","group":"AI & investigations","title":"Gender Shades: Intersectional Accuracy Disparities in Commercial Gender Classification","author":"Joy Buolamwini & Timnit Gebru","source":"PMLR · research paper with PDF","url":"https://proceedings.mlr.press/v81/buolamwini18a.html","move":8,"focus":"Compare overall performance with the error rates for subgroups. Which errors would a single average conceal?","task":"Describe one contrast from a table. Limit your claim to the systems, task and population tested."},
  {"id":"lm","group":"AI & investigations","title":"Climbing towards NLU: On Meaning, Form, and Understanding in the Age of Data","author":"Emily M. Bender & Alexander Koller","source":"ACL Anthology · research paper with PDF","url":"https://aclanthology.org/2020.acl-main.463/","move":7,"focus":"Find the octopus thought experiment. What can the observer learn from messages alone, and what is it missing?","task":"Invent a different example of someone reproducing a pattern without understanding its purpose."},
  {"id":"alg","group":"AI & investigations","title":"Data Statements for Natural Language Processing: Toward Mitigating System Bias and Enabling Better Science","author":"Emily M. Bender & Batya Friedman","source":"ACL Anthology · research paper with PDF","url":"https://aclanthology.org/Q18-1041/","move":16,"focus":"Notice how a general concern about bias becomes a proposal for documenting the people represented in data.","task":"Choose a corpus of student essays. Which two details about its writers would affect where you could apply your findings?"},
  {"id":"ed","group":"Education & research","title":"Why Don’t Students Like School?","author":"Daniel T. Willingham","source":"American Educator · PDF","url":"https://www.aft.org/sites/default/files/WILLINGHAM%282%29.pdf#page=1","move":0,"focus":"Willingham sets the pleasure of solving a problem beside the effort of thinking. How does that puzzle organise the opening?","task":"Open an essay about why curious students might avoid a difficult assignment. Keep two explanations alive."},
  {"id":"his","group":"Education & research","title":"Why Study History?","author":"Peter N. Stearns","source":"American Historical Association","url":"https://www.historians.org/resource/why-study-history-1998/","move":1,"focus":"Stearns faces a reader who wants to know what a subject is good for. Compare the uses he offers.","task":"Defend studying literature to a sceptical employer. Give one concrete example of a transferable skill."},
  {"id":"meta","group":"Education & research","title":"Ten simple rules for structuring papers","author":"Brett Mensh & Konrad Kording","source":"PLOS Computational Biology","url":"https://journals.plos.org/ploscompbiol/article?id=10.1371/journal.pcbi.1005619","move":17,"focus":"Follow the authors’ advice on context, content and conclusion from a whole paper down to a single paragraph.","task":"Label those three jobs in a paragraph you wrote. Repair the transition where the reader has to guess most."},
  {"id":"tak","group":"Education & research","title":"Ten Simple Rules for Writing a Literature Review","author":"Marco Pautasso","source":"PLOS Computational Biology","url":"https://journals.plos.org/ploscompbiol/article?id=10.1371%2Fjournal.pcbi.1003149","move":15,"focus":"Find the rule on criticism and consistency. What makes a review useful to someone who has already read the papers?","task":"Group three papers by a shared unresolved question. Write the opening sentence without naming any author."},
  {"id":"io","group":"Education & research","title":"Why Most Published Research Findings Are False","author":"John P. A. Ioannidis","source":"PLOS Medicine","url":"https://journals.plos.org/plosmedicine/article?id=10.1371/journal.pmed.0020124","move":3,"focus":"Compare the title with the assumptions inside the model. Which conditions make a positive result less convincing?","task":"Rewrite the title as a conditional thesis that names one feature of the research setting."},
  {"id":"io2","group":"Education & research","title":"Most Published Research Findings Are False—But a Little Replication Goes a Long Way","author":"Ramal Moonesinghe, Muin J. Khoury & A. Cecile J. W. Janssens","source":"PLOS Medicine · response","url":"https://journals.plos.org/plosmedicine/article?id=10.1371/journal.pmed.0040028","move":9,"focus":"Identify what the authors accept from Ioannidis before they introduce replication. Where does their conclusion diverge?","task":"Write a reply that keeps one premise from the earlier paper and changes one condition."},
  {"id":"at","group":"Public arguments","title":"No one is self-made","author":"Christine Abigail L Tan","source":"Aeon","url":"https://aeon.co/essays/zhuangzi-and-the-case-against-meritocracy","move":10,"focus":"Follow the move from Zhuangzi to modern claims about merit. What does a story of individual achievement leave out?","task":"Describe one achievement twice, first from the individual’s perspective, then through the institutions that made it possible."},
  {"id":"cl","group":"Public arguments","title":"Another, more beautiful America is rising. Trump will be resisted","author":"Rebecca Solnit","source":"The Guardian · opinion","url":"https://www.theguardian.com/commentisfree/2016/dec/29/america-trump-californian-senate","move":18,"focus":"Read this as an argument made in 2016. Separate the signs Solnit could see then from the future she expected.","task":"Choose one prediction. Judge how well the evidence available at the time supported it."},
  {"id":"add","group":"Public arguments","title":"Why our future depends on libraries, reading and daydreaming","author":"Neil Gaiman","source":"The Guardian · lecture","url":"https://www.theguardian.com/books/2013/oct/15/neil-gaiman-future-libraries-reading-daydreaming","move":16,"focus":"Find the point where a claim about what reading does for children becomes a duty for adults.","task":"Turn one benefit of school libraries into a policy recommendation. State the missing premise."},
  {"id":"arendt","group":"Public arguments","title":"Truth and Politics","author":"Hannah Arendt","source":"The New Yorker · access may vary","url":"https://www.newyorker.com/magazine/1967/02/25/truth-and-politics","move":7,"focus":"Look for the point where Arendt separates factual truth from opinion. Why does political argument need that boundary?","task":"Take a disputed news story. Identify a verifiable event and two competing judgements about it."},
  {"id":"son","group":"Further reading","title":"Against Interpretation","author":"Susan Sontag"},
  {"id":"said","group":"Further reading","title":"Reflections on Exile","author":"Edward W. Said"},
  {"id":"did","group":"Further reading","title":"On Keeping a Notebook","author":"Joan Didion"},
  {"id":"ach","group":"Further reading","title":"An Image of Africa: Racism in Conrad’s Heart of Darkness","author":"Chinua Achebe"},
  {"id":"hooks","group":"Further reading","title":"Teaching to Transgress","author":"bell hooks"},
  {"id":"room","group":"Further reading","title":"A Room of One’s Own","author":"Virginia Woolf"},
  {"id":"ghosh","group":"Further reading","title":"The Great Derangement","author":"Amitav Ghosh"},
  {"id":"berger","group":"Further reading","title":"Ways of Seeing","author":"John Berger"}
]

const readingPairs = [
  ['Story and criticism', 'ro2', 'ro4', 'Which detail in Ladyland would you use to challenge or extend Glenn’s reading?'],
  ['Argument and reportage', 'amb', 'essay', 'How much of Ambedkar’s argument can one incident in Akbar’s essay illustrate?'],
  ['Investigation and methods', 'news', 'liu', 'Choose one claim in Machine Bias. Trace it to a decision about how to count reoffending.'],
  ['Paper and response', 'io', 'io2', 'State one point the papers agree on before describing how replication changes the conclusion.']
]
const shelf={query:'',group:'',status:'all',pair:-1}
const readingGroups=[...new Set(readings.map(r=>r.group))]
function anthology(){
  S.reading??={}
  const finished=readings.filter(r=>S.reading[r.id]?.done).length
  return `<section class="dark readerIntro">
    <div><div class="eyebrow">The anthology</div><h2>Read like a writer</h2>
    <p>Choose a passage. Notice how the writer makes a claim, then close the text and try the same move on a new subject.</p></div>
    <div><span id="readProgress">${finished} of ${readings.length} read</span>${bar(finished,readings.length)}
    <small>${readings.filter(r=>r.url).length} linked readings · ${readings.filter(r=>!r.url).length} library titles</small></div>
  </section>
  <section aria-label="Find a reading" class="readerFilters">
    <input type="search" id="findReading" aria-label="Search readings" placeholder="Search by title, author or skill" value="${esc(shelf.query)}">
    <select id="collection" aria-label="Collection or reading pair">
      ${option('','All collections',shelf.group)}
      <optgroup label="Read together">${readingPairs.map(([name],i)=>option('pair'+i,name,'pair'+shelf.pair)).join('')}</optgroup>
      <optgroup label="Collections">${readingGroups.map(g=>option(g,g,shelf.group)).join('')}</optgroup>
    </select>
    <select id="readFilter" aria-label="Reading list">${Object.entries({all:'All readings',linked:'Read online',saved:'Saved',done:'Finished',unread:'Unread',writing:'My responses'}).map(([k,v])=>option(k,v,shelf.status)).join('')}</select>
  </section>
  <div id="pairNote"></div><div class="between capline"><small role="status" id="readCount"></small>${btn('clearRead','Clear filters','quiet smallbtn')}</div>
  <div class="readerGrid" id="readings"></div>`
}
function readingButton(r,key){
  const active=!!S.reading[r.id]?.[key]
  const label=key==='saved'?(active?'★ Saved':'☆ Save'):(active?'✓ Read':'Mark read')
  return btn('reading:'+r.id+':'+key,label,'smallbtn','aria-pressed="'+active+'" aria-label="'+label+' · '+esc(r.title)+'"')
}
function readingCard(r){
  const state=S.reading[r.id]||{}
  return `<article class="card reading">
    <div class="eyebrow">${esc(r.group)}</div>
    <h3>${esc(r.title)}</h3><div class="byline">${esc(r.author)}</div>
    ${r.url?`<small>${esc(r.source)}</small>
      <p>${esc(r.focus)}</p>
      <details class="sheet"><summary>Write a response${state.response?.trim()?' · draft':''}</summary>
        <label for="note-${r.id}">${esc(r.task)}</label>
        <textarea data-response="${r.id}" id="note-${r.id}" placeholder="Write here. Saved in this browser.">${esc(state.response)}</textarea>
        ${btn('card:'+r.move*15,'Practise in Studio · '+moves[r.move].title,'quiet')}
      </details>`:''}
    <div class="row">${r.url?`<a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer" aria-label="Read ${esc(r.title)} in a new tab">Read ↗</a>`:'<small>Library title</small>'}
    ${readingButton(r,'saved')}${readingButton(r,'done')}</div>
  </article>`
}
function filterReadings(){
  const pair=readingPairs[shelf.pair],words=clean(shelf.query).split(' ').filter(Boolean)
  const results=readings.filter(r=>{
    const state=S.reading[r.id]||{}
    if(pair&&!pair.slice(1,3).includes(r.id))return false
    if(shelf.group&&shelf.group!==r.group)return false
    const flags={all:true,linked:r.url,saved:state.saved,done:state.done,unread:!state.done,writing:state.response?.trim()}
    const haystack=clean([r.title,r.author,r.group,r.source,r.focus,r.task,moves[r.move]?.title].join(' '))
    return flags[shelf.status]&&words.every(w=>haystack.includes(w))
  })
  $('#pairNote').innerHTML=pair?`<div class="note"><b>Read together</b><p>${esc(pair[3])}</p>${results.length<2?btn('both','Show both readings','smallbtn'):''}</div>`:''
  $('#readCount').textContent=results.length+(results.length===1?' work':' works')+(pair?'':' · Choose a pair under “Read together” to compare two texts.')
  $('#readings').innerHTML=results.map(readingCard).join('')||'<p>No matches. Clear the filters to browse all readings.</p>'
}
function toggleReading(id,key,button){
  const r=readings.find(item=>item.id===id)
  const state=S.reading[id]??={}
  state[key]=!state[key]
  save()
  if(shelf.status===key||key==='done'&&shelf.status==='unread'){
    filterReadings()
    $('#readFilter').focus({preventScroll:true})
  }else{
    const row=button.parentElement
    button.outerHTML=readingButton(r,key)
    row.querySelector('[data-do="reading:'+id+':'+key+'"]').focus({preventScroll:true})
  }
  const n=readings.filter(r=>S.reading[r.id]?.done).length
  $('#readProgress').textContent=n+' of '+readings.length+' read'
  $('.readerIntro .bar i').style.width=100*n/readings.length+'%'
}
document.addEventListener('input',e=>{
  const t=e.target
  if(t.id==='findReading'){shelf.query=t.value;filterReadings()}
  if(t.dataset.response){
    const state=S.reading[t.dataset.response]??={}
    state.response=t.value
    t.closest('details').querySelector('summary').textContent='Write a response'+(t.value.trim()?' · draft':'')
    save()
  }
})
document.addEventListener('change',e=>{
  const t=e.target
  if(t.id==='collection'){
    shelf.pair=t.value.startsWith('pair')?Number(t.value.slice(4)):-1
    shelf.group=shelf.pair<0?t.value:''
    if(shelf.pair>=0){
      shelf.status=$('#readFilter').value='all'
      shelf.query=$('#findReading').value=''
    }
    filterReadings()
  }
  if(t.id==='readFilter'){shelf.status=t.value;filterReadings()}
})
