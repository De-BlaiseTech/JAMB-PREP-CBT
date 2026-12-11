const $=id=>document.getElementById(id);
const user=JSON.parse(localStorage.getItem('jambUser')||'{}');
$('userName').textContent=user.name||user.email?.split('@')[0]||'Student';
$('mode').textContent='STUDENT';
function localResults(){try{return JSON.parse(localStorage.getItem('resultHistory')||'[]')}catch{return[]}}
function esc(v){return String(v??'').replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]))}
function render(data){
 data=Array.isArray(data)?data:[];
 $('tests').textContent=data.length;
 const scores=data.map(x=>+x.percentage||0);
 $('best').textContent=(scores.length?Math.max(...scores):0)+'%';
 $('avg').textContent=(scores.length?Math.round(scores.reduce((a,b)=>a+b,0)/scores.length):0)+'%';
 const h=$('history');
 if(!data.length){h.className='jamb-history-empty';h.textContent='No completed tests yet. Your results will appear here.'}else{
  h.className='history-list';h.innerHTML=data.slice(0,4).map(r=>{const p=+r.percentage||0;const cls=p>=70?'good':p>=50?'mid':'low';return `<div class="history-item"><div class="history-main"><div class="history-title">${esc(r.examName||'Practice Test')}</div><div class="tiny muted">${Number.isFinite(Date.parse(r.submittedAt))?new Date(r.submittedAt).toLocaleDateString():'Recent attempt'}</div></div><div class="history-score ${cls}">${p}%</div></div>`}).join('')}
 const map={};data.forEach(r=>(r.sections||[]).forEach(s=>{const subject=s.subject||'Other';map[subject]??=[];map[subject].push(+s.percentage||0)}));
 $('subjects').innerHTML=Object.entries(map).sort((a,b)=>a[0].localeCompare(b[0])).map(([s,a])=>{const p=Math.round(a.reduce((x,y)=>x+y,0)/a.length);return `<div class="breakdown-row"><div class="breakdown-head"><span>${esc(s)}</span><strong>${p}%</strong></div><div class="progress-bar"><i style="width:${Math.max(0,Math.min(100,p))}%"></i></div></div>`}).join('')||'<p class="muted tiny">Complete a test to see your subject performance.</p>';
}
function renderSubjects(){
 const selected=JSON.parse(localStorage.getItem('mockSubjects')||'[]');
 const defaults=['English Language','Mathematics','Biology','Chemistry'];
 const names=(Array.isArray(selected)&&selected.length?selected:defaults).slice(0,4);
 $('dashboardSubjects').innerHTML=names.map(name=>`<a href="setup.html" class="jamb-subject"><span>${esc(name.trim().charAt(0).toUpperCase())}</span><b>${esc(name)}</b></a>`).join('');
}
function renderWeekly(days){
 const unique=[...new Set((days||[]).filter(x=>typeof x==='string'))];
 const now=new Date(), start=new Date(now);start.setHours(0,0,0,0);start.setDate(start.getDate()-((start.getDay()+6)%7));
 const count=unique.filter(d=>{const date=new Date(d+'T00:00:00');return date>=start&&date<=now}).length;
 $('studyDays').textContent=Math.min(7,count);
 $('weeklyProgress').style.width=(Math.min(7,count)/7*100)+'%';
 $('progressNote').textContent=count>=7?'Excellent consistency — you reached your weekly study target.':count?`${7-count} more study day${7-count===1?'':'s'} to reach your weekly target.`:'Start a topic practice today to build your weekly progress.';
}
render(localResults());renderSubjects();renderWeekly([]);
(async()=>{
 try{
  const access=await import('./access.js');const state=await access.getMockAccess();
  $('creditBalance').textContent=Number(state.credits||0).toLocaleString();
  $('creditStatus').textContent=state.freePracticeAvailable?'Your one-time free mock is available.':state.credits>=100?'100 credits are used when you start a new mock.':'Your free mock has been used. 100 credits are needed for another mock.';
 }catch(e){$('creditStatus').textContent='Unable to load practice credits.'}
})();
(async()=>{
 try{
  const fb=await import('./firebase-bridge.js');const u=await fb.currentUser();
  if(!u){location.replace('index.html');return}
  const online=await fb.loadResults();const local=localResults();const merged=[...online,...local],seen=new Set();
  const unique=merged.filter(x=>{const k=x.id||x.submittedAt;if(seen.has(k))return false;seen.add(k);return true}).sort((a,b)=>Date.parse(b.submittedAt||0)-Date.parse(a.submittedAt||0));
  localStorage.setItem('resultHistory',JSON.stringify(unique.slice(0,30)));render(unique);
  try{const study=JSON.parse(localStorage.getItem(`jambStudy_${u.uid}`)||'{}');renderWeekly(study.activityDays||[]);$('dashboardSubjects').dataset.uid=u.uid;
    const revision=(study.mistakes||[]).length;$('accountLink').href='account.html';$('accountLink').setAttribute('aria-label',`Account. ${revision} questions to revise`);
  }catch{}
 }catch(e){location.replace('index.html')}
})();
$('logout').onclick=async()=>{const b=$('logout');b.disabled=true;b.textContent='…';try{const fb=await import('./firebase-bridge.js');await fb.logout()}catch(e){}
 localStorage.removeItem('jambUser');localStorage.removeItem('jambMode');localStorage.removeItem('mockSubjects');localStorage.removeItem('examSession');localStorage.removeItem('lastResult');location.replace('index.html')};
