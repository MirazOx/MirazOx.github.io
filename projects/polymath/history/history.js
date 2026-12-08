const DAY = 86400000;
export const KEY = 'polymath-history-practice-v1';
export const rubrics = [
  ['Historical accuracy and chronology', 30], ['Causal reasoning', 25],
  ['Evidence and source criticism', 20], ['Comparison and synthesis', 15], ['Clarity and uncertainty', 10]
];
export const tasks = {
  exam: { title: 'Written assessment', minutes: 75, prompts: [
    'Build a timeline with six turning points from early agriculture to decolonisation. Give approximate periods and explain your choices.',
    'How could agricultural surplus change cooperation, inequality and political power? Explain mechanisms and acknowledge limits.',
    'Explain a connection between industrialisation and imperial expansion using a specific historical case.',
    'Compare decolonisation in two regions. What shared pressures and local differences shaped the outcomes?',
    'A ruler’s account describes a conquest as universally welcomed. How would you evaluate this source and seek corroboration?',
    'Make a qualified argument about whether institutions or individual rulers explain more historical change. Use contrasting examples.'
  ]},
  applied: { title: 'Applied dossier', prompts: [
    'Write a 1,200–1,800 word comparative dossier: how did a material or administrative development change power in two periods or civilisations? Include a thesis, causal mechanisms, six credible sources (including primary sources where available), a counterargument and limitations. Paste the full text and source references here.'
  ]},
  oral: { title: 'Oral-defence record', prompts: [
    'Give a twelve-minute defence of your dossier, ideally with a listener: two-minute thesis, four minutes of fresh questions, three-minute challenge, two-minute response and one-minute uncertainty statement. Record what actually happened: questions, your answers, corrections, listener feedback, duration if measured and whether it was solo practice. Paste a transcript or detailed record; keep recordings locally.'
  ]},
  retention: { title: 'Delayed recall', minutes: 45, prompts: [
    'Without reviewing your earlier answers, reconstruct a timeline connecting writing, empires, print, industrialisation and the post-1945 order.',
    'Explain how taxation and record-keeping could change a state’s relationship with its population. Use an example.',
    'For a revolution you have studied, distinguish long-term conditions, immediate pressures and a trigger.',
    'Compare governance in two empires, explaining both similarities and limitations of the comparison.',
    'Two accounts disagree about the causes of a war. How would you assess their evidence and decide how confident to be?',
    'Connect a technological development to political change in two periods. Explain what technology alone cannot account for.'
  ]}
};
export function passing(attempts, kind) {
  return attempts.find(a => a.kind === kind && !a.timedOut && a.review && a.review.total >= 70);
}
export function retentionAt(attempts) {
  const exam = passing(attempts, 'exam');
  return exam ? Math.max(exam.submittedAt, exam.review.at) + 30 * DAY : null;
}
export function eligible(attempts, kind, now) {
  if (kind !== 'retention') return true;
  const at = retentionAt(attempts);
  return at !== null && now >= at;
}
export function qualified(attempts) {
  return ['exam','applied','oral'].every(k => passing(attempts,k)) && attempts.some(a =>
    a.kind === 'retention' && !a.timedOut && a.review?.total >= 70 &&
    retentionAt(attempts) !== null && a.startedAt >= retentionAt(attempts));
}
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const date = n => new Date(n).toLocaleString();

if (typeof document !== 'undefined') boot();
function boot() {
  const $ = s => document.querySelector(s);
  let state = {version:1, attempts:[], draft:null}, selected = 'exam', writable = true;
  const say = text => { $('#message').textContent = text; };
  try {
    const stored = localStorage.getItem(KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (parsed.version !== 1 || !Array.isArray(parsed.attempts)) throw Error('Unsupported record');
      state = parsed;
      if (state.draft) selected = state.draft.kind;
    }
  } catch {
    writable = false;
    say('Browser storage is unavailable or this saved record could not be read. It has not been overwritten. Allow storage or use another browser to begin.');
  }
  function save(next) {
    if (!writable) return false;
    try { localStorage.setItem(KEY, JSON.stringify(next)); state = next; return true; }
    catch { say('Could not save. Keep this page open and export your record before continuing.'); return false; }
  }
  function exportFile(name, type, content) {
    const url = URL.createObjectURL(new Blob([content], {type}));
    const a = document.createElement('a'); a.href = url; a.download = name; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  function snapshot() { return {project:'The Polymath Project', claim:'Self-assessed browser practice; unverified and editable by the device owner. Not a certificate.', exportedAt:new Date().toISOString(), ...state}; }
  function attemptHtml(a) {
    return `<h3>${esc(tasks[a.kind].title)} · ${a.review ? a.review.total + '/100 (self-scored)' : 'Unscored'}</h3><p>Started: ${esc(date(a.startedAt))}. Submitted: ${esc(date(a.submittedAt))}. ${a.timedOut ? 'Timed out; excluded from practice qualification.' : ''}</p><p>Conditions (self-reported): ${esc(a.conditions)}</p>${a.prompts.map((p,i)=>`<h4>${esc(p)}</h4><div class="answer">${esc(a.answers[i] || '[No answer]')}</div>`).join('')}${a.review ? `<p>Rubric: ${a.review.marks.map((n,i)=>`${esc(rubrics[i][0])}: ${n}/${rubrics[i][1]}`).join('; ')}</p><p>Scoring notes: ${esc(a.review.notes)}</p>` : ''}`;
  }
  $('#export').onclick = () => exportFile('polymath-history-practice.json', 'application/json', JSON.stringify(snapshot(),null,2));
  $('#report').onclick = () => exportFile('polymath-history-practice.html', 'text/html', `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>World History practice record</title><style>body{max-width:850px;margin:40px auto;padding:20px;font:16px/1.6 system-ui}article{border-top:1px solid #aaa;margin-top:40px}.answer{white-space:pre-wrap;overflow-wrap:anywhere}h3{margin-top:30px}</style><h1>World History practice record</h1><p>${esc(snapshot().claim)}</p><p>Exported ${esc(new Date().toISOString())}. Dates use the learner’s device clock. All ${state.attempts.length} locally stored submitted attempts follow.</p>${state.attempts.map(a=>`<article>${attemptHtml(a)}</article>`).join('')}${state.draft?'<p>One unfinished draft is available in the JSON export; it has no result.</p>':''}`);

  function render() {
    const now = Date.now();
    $('#stages').innerHTML = Object.entries(tasks).map(([kind,t])=>`<button class="stage" data-stage="${kind}" aria-pressed="${selected===kind}"><span class="dot ${passing(state.attempts,kind)?'passed':''}" aria-hidden="true"></span><strong>${esc(t.title)}</strong><small>${passing(state.attempts,kind)?'Self-scored ≥70':kind==='retention'&&!eligible(state.attempts,kind,now)?'Waiting for recall date':'Practice available'}</small></button>`).join('');
    $('#summary').textContent = qualified(state.attempts) ? 'Four practice stages passed by self-assessment. This is not independent verification.' : 'Filled stage markers mean a self-scored pass. Original curriculum dots are unchanged.';
    const history = $('#attempts');
    history.innerHTML = state.attempts.length ? state.attempts.map(a=>`<details><summary>${esc(tasks[a.kind].title)} · ${esc(date(a.submittedAt))} · ${a.review ? a.review.total+'/100 self-scored' : a.timedOut?'Timed out':'Awaiting self-score'}</summary>${attemptHtml(a)}${!a.review?reviewForm(a):''}</details>`).join('') : '<p>No submitted attempts yet.</p>';
    if (state.draft) {
      const d = state.draft;
      $('#task').innerHTML = `<h3>${esc(tasks[d.kind].title)}</h3><p>Drafts save on every edit. Resume by reopening this page. ${d.deadline?'The timer continues while you are away.':'No time limit.'}</p><p class="timer" id="timer"></p><form id="answers">${d.prompts.map((p,i)=>`<label>${i+1}. ${esc(p)}<textarea name="a${i}" maxlength="30000">${esc(d.answers[i])}</textarea></label>`).join('')}<button class="primary">Submit answers and keep this attempt</button></form>`;
      $('#answers').oninput = ev => {
        const i = Number(ev.target.name.slice(1)), next = structuredClone(state);
        next.draft.answers[i] = ev.target.value;
        if (!save(next)) {
          state = next;
          say('Your latest answer is only in this open tab because browser storage could not save it. Export JSON now to keep the draft before leaving.');
        }
      };
      $('#answers').onsubmit = ev => {ev.preventDefault(); if (d.deadline && Date.now()>=d.deadline) submit(true); else submit(false);};
    } else {
      const task = tasks[selected]; const at = retentionAt(state.attempts);
      $('#task').innerHTML = `<h3>${esc(task.title)}</h3><p>${task.minutes ? `${task.minutes} minutes. Answer without notes, search, AI or outside help. A timeout preserves saved answers but cannot count as a pass.` : 'Use the task brief and record what you actually did. Declare sources, assistance and feedback.'}</p>${selected==='retention'&&!eligible(state.attempts,selected,now)?`<p>${at ? 'Available from '+esc(date(at))+', thirty days after the qualifying examination was submitted and self-scored.' : 'Submit and self-score the written assessment at 70/100 or above first.'}</p>`:`<form id="start"><label>Conditions and permitted assistance<input name="conditions" type="text" maxlength="600" required placeholder="e.g. closed book, solo, no AI; or sources used, listener present"></label><label><input type="checkbox" required>I understand this is a public practice form with self-assessed results.</label><button class="primary" ${!writable?'disabled':''}>Begin ${esc(task.title.toLowerCase())}</button></form>`}`;
      if ($('#start')) $('#start').onsubmit = ev => {
        ev.preventDefault(); if (!eligible(state.attempts,selected,Date.now())) return;
        const t = tasks[selected], start = Date.now();
        const d = {id:crypto.randomUUID(),kind:selected,startedAt:start,deadline:t.minutes?start+t.minutes*60000:null,prompts:[...t.prompts],answers:t.prompts.map(()=>''),conditions:new FormData(ev.target).get('conditions')};
        if (save({...state,draft:d})) render();
      };
    }
    tick();
  }
  function reviewForm(a) {
    return `<form data-review="${a.id}"><h4>Reflect and score after submission</h4><p>For each criterion: 0 = absent or substantially incorrect; half marks = partly sound but with important gaps; full marks = accurate, specific and well supported. Explain your deductions. These scores are your judgement, not an examiner’s.</p>${rubrics.map(([name,max],i)=>`<label>${esc(name)} / ${max}<input type="number" name="r${i}" min="0" max="${max}" step="1" required></label>`).join('')}<label>Evidence for your marks and next repair task<textarea name="notes" minlength="20" maxlength="4000" required></textarea></label><button>Record self-score</button></form>`;
  }
  function submit(timedOut) {
    if (!state.draft) return;
    const a = {...state.draft,submittedAt:Date.now(),timedOut,review:null};
    if (save({...state,attempts:[...state.attempts,a],draft:null})) {render(); say(timedOut?'Time ended. Saved answers were retained as a timed-out attempt.':'Submitted. Your answers are read-only in this interface. Open the attempt below to self-score.');}
  }
  function tick() {
    const d = state.draft; if (!d?.deadline) return;
    const remaining = d.deadline - Date.now();
    if (remaining<=0) { submit(true); return; }
    if ($('#timer')) $('#timer').textContent = `${Math.floor(remaining/60000)}:${String(Math.floor(remaining/1000)%60).padStart(2,'0')} remaining`;
  }
  document.addEventListener('click',ev=>{
    const stage=ev.target.closest('[data-stage]'); if (!stage) return;
    if (state.draft) {say('Finish the open draft before starting another stage.');return;}
    selected=stage.dataset.stage;render();$('#workspace').scrollIntoView({block:'start'});
  });
  document.addEventListener('submit',ev=>{
    const form=ev.target.closest('[data-review]');if(!form)return;ev.preventDefault();
    const next=structuredClone(state),a=next.attempts.find(x=>x.id===form.dataset.review);if(!a||a.review)return;
    const data=new FormData(form),marks=rubrics.map(([,max],i)=>Number(data.get('r'+i)));
    if(marks.some((n,i)=>!Number.isInteger(n)||n<0||n>rubrics[i][1]))return;
    a.review={at:Date.now(),marks,total:marks.reduce((n,x)=>n+x,0),notes:data.get('notes'),assessor:'self'};
    if(save(next)){render();say('Self-score recorded. Further practice creates another attempt.');}
  });
  render();setInterval(tick,1000);
}
