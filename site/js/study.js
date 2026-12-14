import { CURRICULUM, COURSE_GUIDE } from './study-content.js';
let firebaseBridge = null;
async function getFirebaseBridge() {
  if (!firebaseBridge) firebaseBridge = await import('./firebase-bridge.js');
  return firebaseBridge;
}

const OFFICIAL_JAMB_SUBJECTS = ["Use of English","Agricultural Science","Arabic","Art","Biology","Chemistry","Christian Religious Studies","Commerce","Computer Studies","Economics","French","Geography","Government","Hausa","History","Home Economics","Igbo","Islamic Religious Studies","Literature in English","Mathematics","Music","Physical and Health Education","Physics","Principles of Accounts","Yoruba"];

const $ = id => document.getElementById(id);
let allQuestions = [], session = [], index = 0, selected = null, revealed = false;
let cardItems = [], cardIndex = 0, cardRevealed = false, activeMode = 'topic';
let uid = 'guest', state = { bookmarks: [], mistakes: [], correct: [], activityDays: [], topicBookmarks: [] };
let activeTopic = null;

const esc = v => String(v ?? '').replace(/[&<>'"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));
const storageKey = () => `jambStudy_${uid}`;
function saveState() { try { localStorage.setItem(storageKey(), JSON.stringify(state)); } catch (_) {} renderLists(); renderMetrics(); }
function notice(text, type='info') { $('studyNotice').textContent = text; $('studyNotice').className = `status-msg ${type}`; }
function shuffle(a) { const x=[...a]; for(let i=x.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[x[i],x[j]]=[x[j],x[i]];} return x; }
function unique(a) { return [...new Set(a.filter(Boolean).map(x=>String(x).trim()).filter(Boolean))].sort((x,y)=>x.localeCompare(y)); }

function renderMetrics() {
  $('bankCount').textContent = allQuestions.length.toLocaleString();
  $('savedCount').textContent = state.bookmarks.length;
  $('mistakeCount').textContent = state.mistakes.length;
  $('masteredCount').textContent = state.correct.length;
}
function renderFilters() {
  const subjects = unique(allQuestions.map(q=>q.subject));
  $('subjectFilter').innerHTML = '<option value="">All subjects</option>' + subjects.map(s=>`<option value="${esc(s)}">${esc(s)}</option>`).join('');
  renderTopics();
}
function renderTopics() {
  const subject = $('subjectFilter').value;
  const topics = unique(allQuestions.filter(q=>!subject||q.subject===subject).map(q=>q.topic));
  $('topicFilter').innerHTML = '<option value="">All topics</option>' + topics.map(t=>`<option value="${esc(t)}">${esc(t)}</option>`).join('');
}
function questionById(id) { return allQuestions.find(q=>q.id===id); }
function renderLists() {
  const render = (ids, target, empty, action) => {
    const items = ids.map(questionById).filter(Boolean);
    $(target).innerHTML = items.length ? items.slice(0,8).map(q=>`<article class="study-list-item"><div><b>${esc(q.subject)}${q.topic?' · '+esc(q.topic):''}</b><p>${esc(q.question)}</p></div><button class="btn ghost" data-study-open="${esc(q.id)}" data-study-mode="${action}">Study</button></article>`).join('') : `<div class="empty">${empty}</div>`;
  };
  render(state.bookmarks,'bookmarkList','Your saved questions will appear here.','saved');
  render(state.mistakes,'mistakeList','No mistakes yet. Practise questions to build your revision list.','revision');
}
function begin(items, mode, title) {
  if (!items.length) { notice('No questions match that selection yet. Try another subject or topic.','error'); return; }
  session=shuffle(items); index=0; selected=null; revealed=false; activeMode=mode;
  $('practicePanel').hidden=false;
  $('practiceTitle').textContent=title;
  $('practiceEyebrow').textContent=mode==='daily'?'DAILY CHALLENGE':mode==='revision'?'MISTAKE REVISION':mode==='saved'?'BOOKMARK REVISION':'TOPIC PRACTICE';
  renderQuestion();
  $('practicePanel').scrollIntoView({behavior:'smooth',block:'start'});
}
function renderQuestion() {
  const q=session[index]; if(!q)return;
  selected=null; revealed=false;
  $('questionPosition').textContent=`${index+1} / ${session.length}`;
  $('studyQuestion').innerHTML=`<div class="tiny muted">${esc(q.subject)}${q.topic?' · '+esc(q.topic):''}</div><h3>${esc(q.question)}</h3>`;
  $('studyOptions').replaceChildren();
  (q.options||[]).forEach((option,i)=>{
    const b=document.createElement('button'); b.type='button'; b.className='study-option';
    b.innerHTML=`<span class="study-letter">${'ABCD'[i]}</span><span>${esc(option)}</span>`;
    b.addEventListener('click',()=>chooseAnswer(i)); $('studyOptions').append(b);
  });
  $('studyFeedback').hidden=true; $('studyFeedback').textContent='';
  $('studyNext').disabled=true; $('studyNext').textContent=index===session.length-1?'Finish practice':'Next question';
  $('studyBookmark').textContent=state.bookmarks.includes(q.id)?'★ Bookmarked':'☆ Bookmark';
}
function chooseAnswer(i) {
  if(revealed)return;
  const today = new Date(); const dayKey = `${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,'0')}-${String(today.getDate()).padStart(2,'0')}`;
  state.activityDays = [...new Set([...(state.activityDays||[]), dayKey])].slice(-90);
  const q=session[index]; selected=i; revealed=true;
  [...$('studyOptions').children].forEach((b,n)=>{
    b.disabled=true;
    if(n===Number(q.answer))b.classList.add('correct');
    if(n===i&&i!==Number(q.answer))b.classList.add('incorrect');
  });
  const correct=i===Number(q.answer);
  const bucket=correct?'correct':'mistakes';
  state[bucket]=[...new Set([...state[bucket],q.id])];
  if(correct) state.mistakes=state.mistakes.filter(id=>id!==q.id);
  else state.correct=state.correct.filter(id=>id!==q.id);
  saveState();
  const fb=$('studyFeedback'); fb.hidden=false;
  fb.innerHTML=`<strong>${correct?'Correct!':'Not quite. The correct answer is '+('ABCD'[Number(q.answer)])+'.'}</strong>
    ${q.explanation?`<p>${esc(q.explanation)}</p>`:'<p>No step-by-step explanation has been supplied for this question yet. The question bank administrator should add a verified explanation.</p>'}
    <div class="answer-review"><b>Option review</b>${(q.options||[]).map((op,n)=>`<div class="${n===Number(q.answer)?'right-option':''}"><strong>${'ABCD'[n]}.</strong> ${esc(op)} ${n===Number(q.answer)?'— Correct answer':''}</div>`).join('')}</div>`;
  $('studyNext').disabled=false;
}
function nextQuestion() {
  if(index<session.length-1){index++;renderQuestion();return;}
  $('practicePanel').hidden=true;
  notice(`Practice completed. You reviewed ${session.length} question${session.length===1?'':'s'}. Your progress has been saved on this device.`,'success');
}
function renderFlashcard() {
  const q=cardItems[cardIndex];
  if(!q){$('flashcard').innerHTML='<div class="empty">No flashcards are available for this selection.</div>';return;}
  $('flashcard').innerHTML=cardRevealed
    ? `<div class="flash-label">ANSWER · ${esc(q.subject)}</div><h3>${esc(q.options?.[Number(q.answer)]||'Answer unavailable')}</h3><p>${esc(q.explanation||'Review the question and options to reinforce your understanding.')}</p>`
    : `<div class="flash-label">${esc(q.subject)}${q.topic?' · '+esc(q.topic):''}</div><h3>${esc(q.question)}</h3><p>Think of your answer, then reveal the answer.</p>`;
  $('flipCard').textContent=cardRevealed?'Show question':'Reveal answer';
  $('prevCard').disabled=cardIndex===0; $('nextCard').disabled=cardIndex>=cardItems.length-1;
}
function loadCards(items) { cardItems=shuffle(items);cardIndex=0;cardRevealed=false;['flipCard','prevCard','nextCard'].forEach(id=>$(id).disabled=!cardItems.length);renderFlashcard(); }


function renderSyllabusSubjects() {
  $('syllabusSubject').innerHTML = OFFICIAL_JAMB_SUBJECTS.map(s=>`<option value="${esc(s)}">${esc(s)}</option>`).join('');
  renderSyllabusTopics();
}
function renderSyllabusTopics() {
  const subject=$('syllabusSubject').value, term=$('syllabusSearch').value.trim().toLowerCase();
  const topics=CURRICULUM[subject]||[];
  const filtered=topics.filter(t=>!term||`${t[0]} ${t[1]} ${t[2]}`.toLowerCase().includes(term));
  $('syllabusTopics').innerHTML=filtered.length?filtered.map((t,i)=>`
   <button type="button" class="syllabus-topic" data-topic-index="${topics.indexOf(t)}">
    <span class="syllabus-topic-number">${String(topics.indexOf(t)+1).padStart(2,'0')}</span>
    <span><strong>${esc(t[0])}</strong><small>${esc(t[1])}</small></span>
    <span class="syllabus-chevron">›</span>
   </button>`).join(''):'<div class="empty">No matching topic. Try another search.</div>';
}
function openTopicNote(topic,subject) {
  activeTopic={topic,subject};
  const saved=state.topicBookmarks.includes(`${subject}::${topic[0]}`);
  $('topicNotes').hidden=false;
  $('topicNotes').innerHTML=`
   <div class="topic-note-head"><div><span class="eyebrow">${esc(subject)}</span><h2>${esc(topic[0])}</h2></div>
   <button type="button" class="btn ghost" id="saveTopic">${saved?'★ Saved topic':'☆ Bookmark topic'}</button></div>
   <h3>What JAMB expects you to know</h3><p>${esc(topic[1])}</p>
   <h3>Short study notes</h3><p>${esc(topic[2])}</p>
   <h3>Key formulas, definitions & facts</h3><div class="formula-note">${esc(topic[3])}</div>
   <div class="study-actions"><button type="button" class="btn primary" id="topicDrill">Practise this topic</button><span class="tiny muted">Up to 15 questions from your published question bank</span></div>`;
  $('saveTopic').addEventListener('click',()=>{
    const key=`${subject}::${topic[0]}`;
    state.topicBookmarks=state.topicBookmarks.includes(key)?state.topicBookmarks.filter(x=>x!==key):[...state.topicBookmarks,key];
    saveState();$('saveTopic').textContent=state.topicBookmarks.includes(key)?'★ Saved topic':'☆ Bookmark topic';
  });
  $('topicDrill').addEventListener('click',()=>{
    const exact=allQuestions.filter(q=>String(q.subject||'').toLowerCase()===subject.toLowerCase()&&String(q.topic||'').toLowerCase()===topic[0].toLowerCase());
    const loose=exact.length?exact:allQuestions.filter(q=>String(q.subject||'').toLowerCase()===subject.toLowerCase()&&String(q.topic||'').toLowerCase().includes(topic[0].toLowerCase()));
    if(!loose.length){notice(`No published ${subject} questions are tagged "${topic[0]}". An administrator needs to tag questions with this topic.`,'error');return;}
    begin(shuffle(loose).slice(0,15),'topic',`${subject} · ${topic[0]}`);
  });
  $('topicNotes').scrollIntoView({behavior:'smooth',block:'nearest'});
}
function renderLiteratureGuide() {
 const topics=CURRICULUM['Literature in English']||[];
 $('literatureTopics').innerHTML=topics.length?topics.map((t,i)=>`
  <button type="button" class="syllabus-topic" data-literature-index="${i}">
   <span class="syllabus-topic-number">${String(i+1).padStart(2,'0')}</span>
   <span><strong>${esc(t[0])}</strong><small>${esc(t[1])}</small></span>
   <span class="syllabus-chevron">›</span>
  </button>`).join(''):'<div class="empty">Literature study notes are being prepared.</div>';
}
function openLiteratureNote(topic) {
 $('literatureNotes').hidden=false;
 $('literatureNotes').innerHTML=`<span class="eyebrow">LITERATURE IN ENGLISH</span>
  <h2>${esc(topic[0])}</h2><h3>Learning objectives</h3><p>${esc(topic[1])}</p>
  <h3>Study notes</h3><p>${esc(topic[2])}</p><h3>Key points</h3><div class="formula-note">${esc(topic[3])}</div>`;
 $('literatureNotes').scrollIntoView({behavior:'smooth',block:'nearest'});
}
function renderCourseGuide() {
 const term=$('courseSearch').value.trim().toLowerCase();
 const rows=COURSE_GUIDE.filter(x=>!term||x.course.toLowerCase().includes(term)||x.subjects.toLowerCase().includes(term));
 $('courseResults').innerHTML=rows.length?rows.map(x=>`<article class="course-guide-item"><strong>${esc(x.course)}</strong><p>${esc(x.subjects)}</p></article>`).join(''):'<div class="empty">No matching course. Try a shorter search.</div>';
}
function updateOfflineStatus() {
 const ready=('serviceWorker' in navigator);
 $('offlineStatus').textContent=ready?'Offline-ready app':'Offline unavailable';
 $('offlineMessage').textContent=ready?'Study guide and bookmarks are available from this device after caching.':'This browser does not support offline caching.';
}


$('subjectFilter').addEventListener('change',renderTopics);
$('syllabusSubject').addEventListener('change',renderSyllabusTopics);
$('syllabusSearch').addEventListener('input',renderSyllabusTopics);
$('syllabusTopics').addEventListener('click',e=>{
 const b=e.target.closest('[data-topic-index]');if(!b)return;
 const subject=$('syllabusSubject').value,topic=(CURRICULUM[subject]||[])[Number(b.dataset.topicIndex)];
 if(topic)openTopicNote(topic,subject);
});
$('courseSearch').addEventListener('input',renderCourseGuide);
$('literatureTopics').addEventListener('click',e=>{
 const b=e.target.closest('[data-literature-index]'); if(!b)return;
 const topic=(CURRICULUM['Literature in English']||[])[Number(b.dataset.literatureIndex)];
 if(topic)openLiteratureNote(topic);
});
$('cacheStudy').addEventListener('click',async()=>{
 try{
  if(!('serviceWorker'in navigator)||!('caches'in window))throw new Error('Offline caching is not supported in this browser.');
  const reg=await navigator.serviceWorker.ready;
  const cache=await caches.open('jamb-prep-cbt-v25-study-materials');
  const urls=['./study.html','./css/main.css','./js/study.js','./js/study-content.js','./manifest.json'];
  await cache.addAll(urls);
  $('offlineMessage').textContent='Study Centre pages and notes saved on this device.';
 }catch(e){$('offlineMessage').textContent=e.message||'Could not save offline files. Open the app online and try again.';}
});

$('startTopic').addEventListener('click',()=>{
  const s=$('subjectFilter').value,t=$('topicFilter').value;
  const items=allQuestions.filter(q=>(!s||q.subject===s)&&(!t||q.topic===t));
  begin(items,'topic',t||s||'All-topic practice');
});
$('dailyChallenge').addEventListener('click',()=>begin(shuffle(allQuestions).slice(0,5),'daily','Daily 5-question challenge'));
$('studyNext').addEventListener('click',nextQuestion);
$('studyBookmark').addEventListener('click',()=>{
  const q=session[index]; if(!q)return;
  state.bookmarks=state.bookmarks.includes(q.id)?state.bookmarks.filter(id=>id!==q.id):[...state.bookmarks,q.id];
  saveState(); $('studyBookmark').textContent=state.bookmarks.includes(q.id)?'★ Bookmarked':'☆ Bookmark';
});
$('showBookmarks').addEventListener('click',()=>begin(state.bookmarks.map(questionById).filter(Boolean),'saved','Bookmarked questions'));
$('showMistakes').addEventListener('click',()=>begin(state.mistakes.map(questionById).filter(Boolean),'revision','Mistake notebook'));
$('bookmarkList').addEventListener('click',e=>{const b=e.target.closest('[data-study-open]');if(b)begin([questionById(b.dataset.studyOpen)].filter(Boolean),b.dataset.studyMode,'Bookmarked question')});
$('mistakeList').addEventListener('click',e=>{const b=e.target.closest('[data-study-open]');if(b)begin([questionById(b.dataset.studyOpen)].filter(Boolean),b.dataset.studyMode,'Mistake revision')});
$('flipCard').addEventListener('click',()=>{cardRevealed=!cardRevealed;renderFlashcard()});
$('prevCard').addEventListener('click',()=>{cardIndex=Math.max(0,cardIndex-1);cardRevealed=false;renderFlashcard()});
$('nextCard').addEventListener('click',()=>{cardIndex=Math.min(cardItems.length-1,cardIndex+1);cardRevealed=false;renderFlashcard()});
$('studyLogout').addEventListener('click',async()=>{
  try { const bridge=await getFirebaseBridge(); await bridge.logout(); } catch (_) {}
  localStorage.removeItem('jambUser'); location.replace('index.html');
});

// Render local study tools immediately. They must never wait for Firestore.
renderSyllabusSubjects();
renderLiteratureGuide();
renderCourseGuide();
updateOfflineStatus();
renderMetrics();
renderLists();
loadCards([]);

(async()=>{
  try {
    const bridge = await getFirebaseBridge();
    const user = await bridge.currentUser();
    if(!user){
      notice('Sign in to sync your practice questions. Your local study guides remain available.','info');
      return;
    }
    uid=user.uid;
    try {
      const stored=JSON.parse(localStorage.getItem(storageKey())||'{}');
      state={...state,...stored};
      for (const key of ['bookmarks','mistakes','correct','activityDays','topicBookmarks']) {
        if(!Array.isArray(state[key])) state[key]=[];
      }
    } catch (_) {}
    renderMetrics(); renderLists();
    notice('Your study guides are ready. Loading practice questions…','info');
    let timeoutId;
    const timeout=new Promise(resolve=>{ timeoutId=setTimeout(()=>resolve({timedOut:true}),12000); });
    const questionLoad=bridge.loadStudyQuestions();
    const first=await Promise.race([questionLoad,timeout]);
    if(first && first.timedOut){
      notice('Study guides are ready. The question bank is taking longer than usual; practice questions will appear when available.','info');
      questionLoad.then(items=>{
        allQuestions=Array.isArray(items)?items:[];
        renderFilters();renderMetrics();renderLists();loadCards(allQuestions);
        notice(allQuestions.length?`${allQuestions.length.toLocaleString()} published questions are ready.`:'No active published questions were found. Your syllabus and course guides are still available.','info');
      }).catch(error=>notice(error.message||'Practice questions could not be loaded. Your study guides remain available.','error'));
      return;
    }
    clearTimeout(timeoutId);
    allQuestions=Array.isArray(first)?first:[];
    renderFilters();renderMetrics();renderLists();loadCards(allQuestions);
    notice(allQuestions.length?`${allQuestions.length.toLocaleString()} published questions are ready.`:'No active published questions were found. Your syllabus and course guides remain available.','info');
  } catch(e) {
    notice('Your study guides are available. Practice questions could not be connected: '+(e?.message||'Please try again later.'),'error');
  }
})();

const syllabusSelect = document.getElementById('syllabusSubject');
if (syllabusSelect) {
  const current = syllabusSelect.value;
  syllabusSelect.innerHTML = OFFICIAL_JAMB_SUBJECTS.map(s=>`<option value="${esc(s)}">${esc(s)}</option>`).join('');
  if (OFFICIAL_JAMB_SUBJECTS.includes(current)) syllabusSelect.value=current;
}
const tutorConversation = document.getElementById('tutorConversation');
const tutorSubject = document.getElementById('tutorSubject');
const tutorQuestion = document.getElementById('tutorQuestion');
const askTutor = document.getElementById('askTutor');
const tutorWelcome = document.getElementById('tutorWelcome');
const tutorStatus = document.getElementById('tutorStatus');
const chatScroll = document.getElementById('geminiChatScroll');
let tutorHasMessages = false;

function tutorScrollToBottom(){ if(chatScroll) chatScroll.scrollTo({top:chatScroll.scrollHeight,behavior:'smooth'}); }
function addTutorMessage(role, content){
  const row=document.createElement('article'); row.className='gemini-message '+(role==='user'?'gemini-user-message':'gemini-ai-message');
  const avatar=document.createElement('span'); avatar.className='gemini-avatar'; avatar.textContent=role==='user'?'You':'✦';
  const body=document.createElement('div'); body.className='gemini-message-body';
  const label=document.createElement('div'); label.className='gemini-message-label'; label.textContent=role==='user'?'You':'AI Tutor';
  const text=document.createElement('div'); text.className='gemini-message-text'; text.textContent=content;
  body.append(label,text); row.append(avatar,body); tutorConversation.append(row);
  tutorHasMessages=true; if(tutorWelcome) tutorWelcome.hidden=true; tutorScrollToBottom(); return text;
}
async function sendTutorMessage(){
  const question=tutorQuestion.value.trim();
  if(!question || askTutor.disabled) return;
  addTutorMessage('user',question); tutorQuestion.value=''; tutorQuestion.style.height='auto';
  askTutor.disabled=true; askTutor.classList.add('is-loading'); askTutor.textContent='…'; tutorStatus.textContent='Thinking';
  const pending=addTutorMessage('assistant','Thinking…'); pending.classList.add('gemini-thinking');
  try {
    const response=await fetch('/api/ai-tutor',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({subject:tutorSubject.value,question})});
    const data=await response.json();
    if(!response.ok) throw new Error(data.error||'Tutor is temporarily unavailable. Please try again.');
    pending.textContent=String(data.answer||'I could not generate an answer. Please try again.'); pending.classList.remove('gemini-thinking');
  } catch(e) { pending.textContent=e.message||'Something went wrong. Please try again.'; pending.classList.remove('gemini-thinking'); pending.classList.add('gemini-error'); }
  finally { askTutor.disabled=false; askTutor.classList.remove('is-loading'); askTutor.textContent='↑'; tutorStatus.textContent=''; tutorQuestion.focus(); tutorScrollToBottom(); }
}
if(askTutor) askTutor.addEventListener('click',sendTutorMessage);
if(tutorQuestion){
  tutorQuestion.addEventListener('input',()=>{tutorQuestion.style.height='auto';tutorQuestion.style.height=Math.min(tutorQuestion.scrollHeight,150)+'px';});
  tutorQuestion.addEventListener('keydown',event=>{if(event.key==='Enter'&&!event.shiftKey){event.preventDefault();sendTutorMessage();}});
}
document.querySelectorAll('[data-tutor-prompt]').forEach(button=>button.addEventListener('click',()=>{tutorQuestion.value=button.dataset.tutorPrompt||'';tutorQuestion.focus();tutorQuestion.dispatchEvent(new Event('input'));}));
const newTutorChat=document.getElementById('tutorNewChat');
if(newTutorChat) newTutorChat.addEventListener('click',()=>{tutorConversation.replaceChildren();tutorHasMessages=false;if(tutorWelcome)tutorWelcome.hidden=false;tutorStatus.textContent='';tutorQuestion.value='';tutorQuestion.focus();});
