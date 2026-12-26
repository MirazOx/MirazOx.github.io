'use strict'
// The same General academic question and case appear in Essays.
const walkCase=8,walkTrack=2,walkEssay=walkTrack*15+walkCase
const walkQuestion=essayBank[walkCase].prompts[walkTrack]
const walkLessons=[
 {
  name:'Read the question',title:'What does “critical” mean?',
  teach:'A critical essay gives a reasoned answer to a question. You weigh evidence, test a competing view and explain why your answer holds up. You can agree with an author and still write critically.',
  shape:'Task word → key term → decision you must make',
  weak:'This essay is about public libraries.',
  why:'That names the example. The question asks you to decide what should count as availability for any public service.',
  try:'Rewrite the question in plain English. Name two answers a reasonable person could give.',
  model:'Should a service count as available whenever the doors are open, or only when its intended users have a realistic chance to use it?',
  explain:'“Define” asks for a boundary. “Should” asks you to defend that boundary. The library will help test the definition you choose.',
  tip:'If the question says “evaluate”, choose a standard for judging. For “compare”, apply the same test to both cases. For “to what extent”, state where the claim holds and where it breaks down.'
 },
 {
  name:'Take a position',title:'Give a provisional answer',
  teach:'The thesis is the claim your essay will defend. Give your answer early, name the reason behind it and say where it applies. You can refine it as you write.',
  shape:'Your answer → reason → limit',
  weak:'Availability is a complex issue with advantages and disadvantages.',
  why:'A reader could agree with every word and still have no idea what you think a library should measure.',
  try:'Write one sentence that answers the question. Include a reason and identify who is affected.',
  model:'A service should measure availability by the time its intended users can realistically use it, because opening hours alone can hide barriers such as the journey home.',
  explain:'The answer proposes a measure, specifies whose time matters and gives a reason to question the familiar measure. Someone who wants a simple, comparable timetable could disagree.',
  tip:'Try the opposite of your thesis. If nobody could reasonably defend it, make your claim more specific.'
 },
 {
  name:'Plan the argument',title:'Give each paragraph a job',
  teach:'Sketch the reasoning before drafting. Put one claim beside the evidence that supports it. If two paragraphs do the same job, combine them or give the second one a new question.',
  shape:'Question → answer → support → challenge → judgement',
  weak:'Introduction. Libraries. Transport. Problems. Conclusion.',
  why:'These headings sort material by topic. They leave the reader to work out how transport affects the answer.',
  try:'Make a short outline. Write each line as a claim you could defend. Include a difficulty for your position.',
  model:'1. Define availability in terms of usable hours.\n2. Show how a bus timetable can shorten a student’s evening.\n3. Test whether the fall in visits could have another cause.\n4. Defend a role for published hours because they are easy to compare.\n5. Recommend reporting both measures for different purposes.',
  explain:'The third paragraph tests the evidence. The fourth tests the proposed definition. Each challenge improves the final recommendation in a different way.',
  tip:'Use these five paragraphs for practice. A longer essay might spend several paragraphs on one reason. Follow the assignment and the argument when choosing the length.'
 },
 {
  name:'Open the essay',title:'Make the question matter',
  teach:'Start close to a specific puzzle. Give only the background needed to understand it, then state your answer. A short essay can do this in three sentences.',
  shape:'Concrete problem → question it raises → thesis',
  weak:'Since the dawn of civilisation, public services have played a vital role in society.',
  why:'A grand historical claim needs evidence and delays the actual question. Start with the choice a student faces.',
  try:'Write the opening paragraph. Show why two people might give different answers to the same question about opening hours.',
  model:'A library can be open for an hour that a student cannot use. If the last bus leaves before closing time, the library and the student have different answers to the question of how long the evening lasts. Public services should judge availability primarily by the time their intended users can realistically use them.',
  explain:'The first sentence creates a puzzle. The second makes the difficulty concrete. The last moves from one library to the broader principle the question asks for.',
  tip:'If you get stuck, draft the body first. Return to the introduction once you know exactly what you can defend.'
 },
 {
  name:'Use evidence',title:'Explain how the evidence supports you',
  teach:'A claim says what you think. Evidence gives the reader something to check. Analysis explains the connection between them. This last part is where a summary becomes an argument.',
  shape:'Claim → evidence → reasoning → link to your thesis',
  weak:'Visits fell after the last bus. Students asked for a shuttle. This proves my point.',
  why:'The reader has two observations and no explanation of why they support a particular definition of availability.',
  try:'Use both details from the case. Add a sentence beginning “This matters because…” and then see whether you still need those opening words.',
  model:'A timetable can overstate the choices available to students who depend on public transport. In the library case, visits fell sharply after the last bus, and students asked for an evening shuttle. A student who needs that bus must allow time to reach the stop. For that student, a later closing time adds no study time unless the journey home also changes.',
  explain:'The second sentence attributes the observations. The third supplies the missing reasoning. The last specifies who is affected and under what condition.',
  tip:'After every quotation or statistic, ask what the reader should infer from it. If you can only repeat the evidence, reconsider the claim.'
 },
 {
  name:'Test your reasoning',title:'How far can the evidence take you?',
  teach:'An observation can fit several explanations. Name the strongest alternative and ask what evidence would help distinguish them. Match the strength of your verbs to what you know.',
  shape:'Observation → rival explanation → test → limit',
  weak:'The last bus caused the fall in attendance, so a shuttle will solve the problem.',
  why:'The timing tells us when visits fell. A request for a shuttle tells us what some students wanted. Neither tells us how many would actually stay.',
  try:'Offer another explanation for the decline and design a simple comparison that could test it.',
  model:'The fall in visits alone cannot tell the council how much extra study time a shuttle would provide. Students might leave early to care for relatives even if a later bus were available. The council could run a shuttle on selected evenings and compare attendance with similar evenings on the same weekdays, keeping opening hours fixed. An increase would strengthen the case for a transport barrier.',
  explain:'The paragraph protects the central claim while leaving the size of the problem open. The trial is a proposal. The writer never presents its imagined result as an observed fact.',
  tip:'Use “reported” for what people said, “was associated with” for a pattern and “may explain” for a plausible cause. Reserve a causal claim for evidence that can support one.'
 },
 {
  name:'Answer an objection',title:'Let a good objection improve your case',
  teach:'Present an objection in terms its supporters would recognise. Concede what it gets right, explain what it misses and refine your answer if necessary.',
  shape:'Strong objection → fair concession → response → refined position',
  weak:'Some people only care about numbers and ignore the needs of real students.',
  why:'This attacks people’s motives. A fair objection would explain why a council might prefer published hours.',
  try:'Defend the usefulness of a timetable before explaining what else a public service should report.',
  model:'Published hours do have one advantage over estimates of usable time. A council can compare the timetables of ten branches without making assumptions about individual journeys. Yet two branches with identical hours may serve neighbourhoods with very different bus services. The council could retain the timetable for comparison and report the last practical departure time for common routes alongside it.',
  explain:'The objection earns a change in the recommendation. The timetable stays, with an additional measure that exposes a difference the timetable conceals.',
  tip:'Try writing the best paragraph for the other side. If it defeats your thesis, revise the thesis. That is a successful piece of critical thinking.'
 },
 {
  name:'Conclude',title:'Show what your argument has earned',
  teach:'Return to the question in language that reflects what you have learned. State your judgement, keep its limits visible and give the reader one implication. Leave fresh evidence for the body.',
  shape:'Answer → qualification → consequence',
  weak:'In conclusion, there are many different opinions and more research is needed.',
  why:'The reader still needs a decision. Explain what a service should do now, even if uncertainty remains.',
  try:'Write two or three sentences that settle the question and show how your answer would change one decision.',
  model:'Opening hours tell the public when a service is offered. Usable hours tell a council how much of that offer reaches the people it intends to serve. Before paying for another hour of staffing, the council should ask how many students would have a way home afterwards.',
  explain:'The conclusion distinguishes the purposes of the two measures and turns the distinction into a decision about spending. It avoids promising that a shuttle will work.',
  tip:'Read your opening and conclusion together. The conclusion should answer the original question more precisely than the introduction could.'
 }
]
const walkSkeletons=[
 ['Evaluate a claim','State the decision and the standard you will use.','Give the strongest supporting evidence and explain it.','Test a rival explanation or a weakness in the evidence.','Answer the best objection and qualify the claim.','Give a judgement and explain one consequence.','For free entry to count as access, a visitor must also be able to reach and use the park.'],
 ['Compare two views','Name both views and the question they answer differently.','Apply one criterion to both views using comparable evidence.','Apply a second criterion to both and explain the trade-off.','Show where one view works better or where they agree.','Decide which view is more convincing under which conditions.','A timed exam makes conditions easier to compare. Coursework gives students more room to show how they revise an idea.'],
 ['Close reading','Identify the passage, the puzzle and your interpretation.','Quote a short detail and explain how the wording creates an effect.','Connect a second detail to a pattern or change in tone.','Test another reading against a detail it struggles to explain.','Show how the passage changes our understanding of the whole work.','In The Yellow Wallpaper, the narrator’s need to hide her writing gives us a reason to question the care she receives.']
]
function skeletonGuide(){
 return `<details class="sheet"><summary>Three essay skeletons</summary><p class="sub">Choose a shape that fits your question. Each line describes a job. Expand or combine paragraphs as needed.</p>${walkSkeletons.map(([name,...parts])=>{
 const example=parts.pop()
 return `<details class="sheet"><summary>${name}</summary><ol>${parts.map(p=>'<li>'+p+'</li>').join('')}</ol><div class="note"><b>Example</b><p>${example}</p></div></details>`
 }).join('')}</details>`
}

const walkChecks=[
 'My first paragraph answers the exact question and gives a reason.',
 'Each body paragraph makes a different claim. I can explain how my evidence supports it.',
 'I identified the source of each borrowed idea, detail or quotation and checked it against the original.',
 'I tested a competing explanation and answered an objection fairly.',
 'My conclusion states a judgement that the evidence can support.',
 'I removed vague openings, checked sentence boundaries and read the draft aloud.'
]
function walkState(){
 return S.walkthrough??={step:0,notes:{},checks:[]}
}
function walkSources(){
 return `<details class="sheet"><summary>How to use and cite a source</summary>
 <p>Keep three things separate in your notes. Record the author’s exact words with their location, restate the idea in your own words, then write your judgement.</p>
 <div class="annot"><b>Paraphrase</b><p>In “Economy”, the opening chapter of <i>Walden</i>, Henry David Thoreau draws attention to the labour that inherited property can demand.</p></div>
 <div class="annot"><b>Your analysis</b><p>That way of measuring cost helps explain why someone can gain land and lose control over their time.</p></div>
 <p>Use quotation marks for exact words. Cite paraphrases too. Follow your course’s citation style, give the page or section from the edition you used, and provide the required reference list. Check every quotation and page number yourself.</p>
 <a href="https://www.gutenberg.org/files/205/205-h/205-h.htm" target="_blank" rel="noopener noreferrer">Check the chapter in Walden ↗</a>
 <p class="sub">The library case in this lesson is fictional. A real assignment needs its own sources.</p></details>`
}
function walkReview(){
 const state=walkState(),parts=walkLessons.slice(3),draft=walkDraft(),missing=parts.map((_,i)=>i+3).filter(i=>!state.notes[i]?.trim())
 return `<div class="eyebrow capline">Step 9 of 9 · Revision</div><h2>Read the essay as a whole</h2>
 <p>Write a short label beside each paragraph saying what it does. Read those labels in order. Where does the argument jump, repeat itself or leave a question unanswered?</p>
 <div class="between"><h3>Your draft</h3><small>${count(draft)} words · ${parts.length-missing.length} of 5 paragraphs</small></div>
 ${missing.length?`<p class="sub">Still to write</p><div class="row">${missing.map(i=>btn('walk:'+i,walkLessons[i].name,'smallbtn')).join('')}</div>`:''}
 ${draft?`<div class="walkDraft">${parts.map((p,i)=>state.notes[i+3]?.trim()?`<p class="prose preserve">${esc(state.notes[i+3].trim())}</p>${btn('walk:'+(i+3),'Edit paragraph '+(i+1),'quiet smallbtn')}`:'').join('')}</div>`:''}
 <details class="sheet model"><summary>Read the complete model essay</summary><p class="sub">One possible answer to the fictional case. Use the notes to trace its reasoning.</p>
 ${parts.map((p,i)=>`<p class="prose">${p.model}</p><details class="sheet"><summary>Why paragraph ${i+1} works</summary><p class="sub">${p.explain}</p></details>`).join('')}</details>
 <div class="sep"><h3>Revise in two passes</h3><p>First check the reasoning. Then edit the language. Try cutting “It is important to note that” from a sentence. If the meaning survives, leave it out.</p>
 <div class="feedback">${walkChecks.map((c,i)=>`<label><input type="checkbox" data-walk-check="${i}" ${state.checks.includes(i)?'checked':''}>${c}</label>`).join('')}</div></div>
 <div class="sep"><h3>Continue in Essays</h3><p>Take your paragraphs into the workshop for editing and feedback. Your notes and the model stay here.</p>
 ${walkTransfer()}
 <p class="sub">For independent practice, try a different question with the same structure. Write your answer before opening the model.</p>
 ${btn('draft:essay:43','Try a new question about park access →','quiet')}</div>`
}
function walkDraft(){
 const state=walkState()
 return walkLessons.slice(3).map((_,i)=>state.notes[i+3]?.trim()).filter(Boolean).join('\n\n')
}
function walkTransfer(){
 const existing=S.drafts['essay/'+walkEssay]?.trim(),draft=walkDraft()
 if(!draft)return btn('walk:3','Write your introduction','primary')
 if(existing&&existing!==draft)return `<p class="sub">You already have a different draft for this question. Copy your lesson draft to keep both versions.</p><div class="row">${btn('walkCopy','Copy lesson draft','primary')}${btn('draft:essay:'+walkEssay,'Open existing essay')}</div>`
 return btn('walkSend',existing?'Open my essay →':'Continue with my draft →','primary')
}
function walkAction(action,n){
 const state=walkState()
 if(action==='walkCopy'){
   const text=walkDraft()
   const manual=()=>{ modal('Your lesson draft',`<textarea class="long" aria-label="Lesson draft" readonly>${esc(text)}</textarea>`);$('#dialog textarea').select() }
   if(!navigator.clipboard)return manual()
   return navigator.clipboard.writeText(text).then(()=>toast('Lesson draft copied.')).catch(manual)
 }
 if(action==='walkSend'){
   const k='essay/'+walkEssay,draft=walkDraft()
   if(!draft||S.drafts[k]?.trim()&&S.drafts[k].trim()!==draft)return render(false)
   if(!S.drafts[k]?.trim()){S.drafts[k]=draft;delete S.completed[k]}
   return goWork('essay',walkEssay)
 }
 state.step=n;save();render()
}
function walkthrough(){
 const state=walkState(),i=state.step,p=walkLessons[i],names=[...walkLessons.map(x=>x.name),'Revise & practise']
 const prior=Object.entries(state.notes).filter(([j,t])=>Number(j)<i&&t.trim())
 return `<section class="dark walkHead"><div class="eyebrow">Essay walkthrough</div>
 <h2>Write your first critical essay</h2>
 <p>Follow one question from first thoughts to a finished essay. For a quick tour, open the examples. For practice, write your version first.</p>
 <label for="walkPick">Jump to a step</label><select id="walkPick">${names.map((t,j)=>option(j,(j+1)+'. '+t,i)).join('')}</select></section>
 <div class="layout walkBody"><section class="card">
 <div class="note walkQuestion"><div class="eyebrow">Your question</div><p class="copy">${esc(walkQuestion)}</p>
 <p><b>Fictional case.</b> A council wants to extend library hours for working students. Visits fall sharply after the last bus. In a survey, students ask for an evening shuttle.</p></div>
 ${p?`<div class="eyebrow capline">Step ${i+1} of 9 · ${p.name}</div><h2>${p.title}</h2><p>${p.teach}</p>
 <p class="walkShape">${p.shape}</p>
 ${i===2?skeletonGuide():''}
 <div class="pair"><div class="eyebrow rust">What falls short</div><p class="copy">${p.weak}</p><p class="reason">${p.why}</p></div>
 ${prior.length?`<details class="sheet"><summary>Your work so far</summary>${prior.map(([j,t])=>`<div class="annot"><b>${names[j]}</b><p class="preserve">${esc(t)}</p></div>`).join('')}</details>`:''}
 <label class="field" for="walkText">${p.try}</label>
 <textarea id="walkText" maxlength="4000" spellcheck="true" placeholder="${i<3?'Jot down your thinking…':'Draft paragraph '+(i-2)+' here…'}">${esc(state.notes[i])}</textarea>
 <small>${i<3?'Planning notes':'Paragraph '+(i-2)+' of 5'} · Saved in this browser</small>
 <details class="sheet model"><summary>Reveal the worked example</summary><p class="prose preserve">${p.model}</p><div class="annot"><b>Why it works</b><p class="sub">${p.explain}</p></div></details>
 <div class="walkTip"><b>Try this</b><p>${p.tip}</p></div>`:walkReview()}
 <div class="actions">${i?btn('walk:'+(i-1),'← Previous'):''}${p?btn('walk:'+(i+1),'Next · '+names[i+1]+' →','primary'):btn('walk:0','Back to the start')}</div>
 </section><aside><section class="card"><h3>Quick reference</h3>
 <details class="sheet"><summary>Plan a short essay</summary><ol><li>Underline the question’s instruction and the term you need to define.</li><li>Write a one-sentence answer that someone could challenge.</li><li>List evidence for it, then find its weakest point.</li><li>Draft the paragraphs and test your conclusion against the question.</li></ol></details>
 ${i===2?'':skeletonGuide()}
 <details class="sheet"><summary>Build a body paragraph</summary><p>Give a reason, show the evidence, explain the connection and qualify the claim where needed.</p><p>Use “because” to test a reason, “however” for a real contrast and “therefore” only when the conclusion follows. A transition cannot supply missing logic.</p></details>
 ${walkSources()}
 <details class="sheet"><summary>Common mistakes</summary><ul><li>Plot summary without interpretation. Pick a detail and explain its significance.</li><li>A quotation left on its own. Explain how the wording supports your point.</li><li>Words such as “always” or “everyone”. Name the group and conditions your evidence covers.</li><li>A conclusion that introduces a new claim. Develop that claim earlier or cut it.</li></ul></details></section>
 <section class="card"><div class="eyebrow">Your progress</div><p id="walkProgress">${Object.values(state.notes).filter(t=>t.trim()).length} of 8 writing tasks attempted</p>
 ${btn('walk:8','Review the whole essay','wide')}</section></aside></div>`
}
document.addEventListener('input',e=>{
 if(e.target.id!=='walkText')return
 const state=walkState()
 state.notes[state.step]=e.target.value
 if(state.step>=3)state.checks=[]
 $('#walkProgress').textContent=Object.values(state.notes).filter(t=>t.trim()).length+' of 8 writing tasks attempted'
 save()
})
document.addEventListener('change',e=>{
 if(e.target.id==='walkPick')walkAction('walk',Number(e.target.value))
 if(e.target.dataset.walkCheck!==undefined){
   const state=walkState(),i=Number(e.target.dataset.walkCheck)
   state.checks=state.checks.filter(n=>n!==i)
   if(e.target.checked)state.checks.push(i)
   save()
 }
})
