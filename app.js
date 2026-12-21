'use strict';
const $=s=>document.querySelector(s), root=$('#main');
const h=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Ho_Chi_Minh',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const dt=day=>new Date(day+'T00:00:00Z'), daykey=d=>d.toISOString().slice(0,10);
const add=(day,n)=>daykey(new Date(+dt(day)+86400000*n)), weekday=day=>(dt(day).getUTCDay()+6)%7;
const fmt=(day,opts={month:'short',day:'numeric'})=>dt(day).toLocaleDateString('en-US',{...opts,timeZone:'UTC'});
const pad=n=>String(n).padStart(2,'0');
const start=add(today(),-weekday(today()));
const empty=()=>({schema:'sdet-lab-3',start,target:'2027-10-16',done:{},notes:{},attempts:[],proof:{},lc:{},archive:null});
const key='sdet-lab-3';let local=true, state=empty();
try{let s=localStorage.getItem(key);if(s)state=JSON.parse(s)}catch{local=false}
let noticeTimer;
function toast(msg){let e=$('#notice');e.textContent=msg;e.classList.add('on');clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>e.classList.remove('on'),3600)}
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{local=false;toast('Storage unavailable. Export a backup before leaving this page.')}}
save();
const go=(hash)=>{if(location.hash==='#'+hash)render();else location.hash=hash};
const link=(hash,label,cls='',ic='')=>'<a class="'+cls+'" href="#'+hash+'">'+(ic?icon(ic,18):'')+label+'</a>';
const btn=(action,label,cls='btn',ic='',more='')=>'<button type="button" data-action="'+action+'" class="'+cls+'" '+more+'>'+(ic?icon(ic,17):'')+label+'</button>';
const ext=(url,label,cls='textlink')=>'<a href="'+h(url)+'" class="'+cls+'" rel="noopener noreferrer" target="_blank">'+h(label)+'</a>';
const tag=(s,c='')=>'<span class="tag '+c+'">'+s+'</span>';
const sym=(ic,n=0)=>'<span class="sym c'+(n%6)+'">'+icon(ic)+'</span>';
const kit='<a class="btn" href="sdet-lab.zip" download>'+icon('download',17)+'Starter kit (.zip)</a>';
const crumb=(route,title)=>link(route,title,'crumb','left');
const brand='<a href="#home" class="brand"><img src="mark.svg" width="33" height="33" alt=""><span>SDET Lab<small>NVIDIA interview prep</small></span></a>';
const heads=[['home','Overview','home'],['path','Learning path','roadmap'],['calendar','Calendar','calendar'],['divider','Practice'],['python','Python basics','code'],['leetcode','LeetCode','layers'],['projects','Projects','folder'],['assess','Assessments','badge'],['divider','Resources'],['books','Reading list','book'],['role','Role guide','target']];
const names=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
let currentPage='home',route=[],month='',ui={},active='',tick;
function shell(page){
 let nav=heads.map(([id,label,ic])=>id==='divider'?'<div class="eyebrow">'+label+'</div>':'<a href="#'+id+'" '+(id===page?'aria-current="page"':'')+'>'+icon(ic,19)+label+'</a>').join('');
 $('#side').innerHTML=brand+'<nav>'+nav+'</nav><div class="sbase"><a href="#settings">'+icon('sliders',19)+'Settings & backup</a><div class="sync">'+icon('save',15)+(local?'Saved in this browser':'No local storage')+'</div></div>';
 $('#mobile').innerHTML=brand+btn('menu','','iconbtn','menu','aria-label="Open navigation"');
}
const datestr=()=>fmt(today(),{weekday:'short',year:'numeric',day:'numeric',month:'short'});
const pageHeader=(title,other='',desc='')=>'<header><div><h1>'+h(title)+'</h1>'+(desc?'<p>'+desc+'</p>':'')+'</div>'+other+'</header>';
const note=(id,txt='What did you notice?')=>'<section class="panel notes"><div class="flex apart"><h3>My notes</h3><span class="muted sm" id="autosave">'+(local?'Saved on this device':'Session only')+'</span></div><textarea aria-label="My notes" data-note="'+id+'" maxlength="8000" placeholder="'+h(txt)+'">'+h(state.notes[id])+'</textarea></section>';
const weekDate=n=>add(state.start,7*(n-1)), weekTitle=n=>n<=9?foundations[n-1][0]:weeks[n-10].title;
const plabel=n=>n<=9?'Python foundations':phases[weeks[n-10].phase][2];
function sessions(n){
 const foundation=n<=9,w=weeks[n-10],day=weekDate(n);
 let rows=foundation?[...lessons.slice((n-1)*4,n*4).map((x,i)=>[x.title,x.story,['code','terminal','layers','bug'][i],+foundations[n-1][1]]),['Practice in your own words',foundations[n-1][2],'mic',+foundations[n-1][1]+5]]:
 [['Design the test',w.design,'layers',75],['Build a working version',w.build,'code',75],['Practice a coding pattern',w.drill,'nodes',75],['Reproduce a failure',w.fault,'bug',75],['Verify the result',w.pass,'badge',75],['Explain your decision',w.oral,'mic',90]];
 return rows.map(([title,body,ic,minutes],i)=>{
  let d=foundation&&i===4?5:i,id=n+'-'+i;
  return {n,i,d,id,title,body,ic,minutes,date:add(day,d),done:!!state.done[id],link:'lesson/'+n+'/'+i};
 });
}
function next(){
 for(let n=1;n<=61;n++){let s=sessions(n).find(s=>!s.done);if(s)return s}
 return null;
}
function sessionList(n){
 let list=sessions(n),nextid=list.find(s=>!s.done)?.id;
 return list.map((s,i)=>'<a class="row lessonrow '+(s.done?'completed':'')+'" href="#'+s.link+'"><span class="day">'+names[s.d]+'</span>'+sym(s.done?'check':s.ic,s.done?2:[0,1,3,4,2,5][i])+'<span class="grow">'+h(s.title)+(nextid===s.id?' <span class="tinyind" title="Up next"></span>':'')+'</span><span class="time">'+s.minutes+' min</span>'+icon('right',16)+'</a>').join('')
}
function home(){
 let a=next(),s=a||sessions(61)[5],n=s.n,l=sessions(n),done=l.filter(x=>x.done).length;
 let title=n<=9?s.title:weekTitle(n),sub=n<=9?s.body:weeks[n-10].goal;
 let fdone=Array.from({length:9},(_,i)=>sessions(i+1)).flat().filter(z=>z.done).length;
 let due=duePattern(),j=due>=0?due:Math.max(0,patterns.findIndex((x,i)=>!state.lc[i]?.read)),p=patterns[j];
 let total=n<=9?45:n<=52?258:54,worked=n<=9?fdone:Object.keys(state.done).filter(k=>n<=52?+k.split('-')[0]<=52:+k.split('-')[0]>52).length;
 return pageHeader('Study overview',link('calendar',datestr(),'date','calendar'))+
 `<section class="hero">${silicon()}<div class="herotext"><div class="eyebrow"><i></i> ${n<=9?'Python foundations':'Engineering lab'} <b> / </b> Week ${pad(n)}</div>
 <h2>${a?h(title):'Your review is ready'}</h2><p>${a?h(sub):'Revisit your project evidence and choose a skill to practice again.'}</p>
 <div class="actions">${link(a?s.link:'assess',a?(state.notes[s.id]?'Resume lesson':n<=9?'Start lesson':'Start session'):'Review skills','btn primary','play')} <span class="flex">${icon('clock',16)} ${s.minutes} min</span></div></div></section>
 <div class="dash"><section class="panel listpanel"><div class="paneltop"><div><h2>This week</h2><div class="muted sm">Week ${pad(n)} <span class="sep">·</span> ${fmt(l[0].date)} – ${fmt(l.at(-1).date)}</div></div>${link('week/'+n,'View week','textlink')}</div>
 ${sessionList(n)}<div class="foot"><div class="track"><i style="width:${done*100/l.length}%"></i></div><span>${done} of ${l.length} complete</span></div></section>
 <div class="pile"><section class="panel progress"><div class="paneltop"><h2>Your progress</h2>${link('path','View path','textlink')}</div>
 <div class="ringrow"><div class="ring" style="--angle:${worked/total*360}deg"><div><b>${Math.round(100*worked/total)}%</b></div></div>
 <div><h3>${n<=9?'Python foundations':n<=52?'Core plan':'Extension'}</h3><p class="sm">${worked} of ${total} sessions complete</p><span class="stepinfo">${n<=9?'Week '+n+' of 9':plabel(n)}</span></div></div></section>
 <a class="panel lccard" href="#problem/${j}"><div class="flex apart"><span class="eyebrow"><span class="lcicon">${icon('layers',18)}</span> LeetCode practice</span>${icon('right',18)}</div><h2>${p.name}</h2><p>${due>=0?'Ready for another try. Cover the code and explain the idea.':j===0?'Can you spot the same guest ID twice? Try a guided example, no timer needed.':p.story}</p><span class="textlink">${due>=0?'Review problem':'Try walkthrough'}</span></a>
 </div></div>`;
}
const allPhases=[[1,9,'Python foundations','Start with one small QA check. Learn at your own pace using examples that run without installing anything.'],...phases.map(([a,b,t,d])=>[a+9,b+9,t,d])];
function pathPage(basic){
 let n=next()?.n||61;
 return pageHeader(basic?'Python basics':'Learning path',link('settings','Schedule','btn','calendar'),basic?'Four small examples and a practice session each week. Start with the first one and repeat it whenever you want.':'The dates are a guide. Repeat a week until you can explain its main task. Weeks 53–61 are optional.')+
 '<div class="pile">'+allPhases.slice(0,basic?1:8).map(([a,b,t,d],k)=>`<details class="panel block" ${basic||(n>=a&&n<=b)?'open':''}><summary>${sym(['code','terminal','layers','window','chart','bug','mic','chip'][k],k)}<span class="grow"><span class="over">Weeks ${pad(a)}–${pad(b)} ${k===7?' · Optional':''}</span><strong>${t}</strong></span>${icon('right',19)}</summary><p>${d}</p>${Array.from({length:b-a+1},(_,i)=>{let wn=i+a,ss=sessions(wn),z=ss.filter(s=>s.done).length;return '<a href="#week/'+wn+'" class="row"><span class="weekno">'+pad(wn)+'</span><span class="grow">'+h(weekTitle(wn))+'</span>'+(wn===n?tag('Up next','green'):tag(z+'/'+ss.length))+icon('right',16)+'</a>'}).join('')}</details>`).join('')+'</div>';
}
function refCard(id){
 let [name,url,desc]=references[id];
 if(typeof name==='number'){desc=url;url=shelf[name][4];name=shelf[name][0]}
 return '<section class="panel"><div class="eyebrow">Reading for this week</div><h3>'+ext(url,name)+'</h3><p>'+h(desc)+'</p></section>';
}
function weekPage(n){
 let ss=sessions(n),s=ss.find(x=>!x.done)||ss[0],w=weeks[n-10],f=foundations[n-1];
 let j=patterns.findIndex(p=>p.week===n);
 return crumb('path','Learning path')+'<div class="over">Week '+pad(n)+' · '+h(plabel(n))+'</div>'+pageHeader(weekTitle(n),link(s.link,ss.every(x=>x.done)?'Review':'Continue','btn primary','play'),w?w.goal:'Take one idea at a time. If you get stuck, use the hint and change just one value.')+
 '<div class="dash"><div class="pile"><section class="panel"><div class="paneltop"><h2>Study sessions</h2><span class="sm muted">'+fmt(ss[0].date)+' – '+fmt(ss.at(-1).date)+'</span></div>'+sessionList(n)+'</section>'+note('week-'+n,'What is still confusing? Save a question to revisit.')+'</div><div class="pile">'+
 '<section class="panel"><div class="eyebrow">Before moving on</div><h3>'+(w?'Show your work':'Explain it simply')+'</h3><p>'+h(w?w.pass:f[3])+'</p>'+(w?link('assess/'+w.skill,'Practice a related skill','textlink'):link(ss.at(-1).link,'Try the recap','textlink'))+'</section>'+
 (j>=0?'<section class="panel"><div class="eyebrow">Optional LeetCode</div><h3>'+patterns[j].name+'</h3>'+link('problem/'+j,'Try the guided example','textlink')+'</section>':'')+
 refCard(w?w.ref:'py')+(w||n===9?kit:'')+'</div></div>'+pager('week',n,1,61,'week');
}
function pager(route,n,min,max,word){
 return '<div class="pager">'+(n>min?link(route+'/'+(n-1),'Previous '+word,'btn'):'<span></span>')+(n<max?link(route+'/'+(n+1),'Next '+word,'btn'):'')+'</div>';
}
function finish(s){
 let nextLink=s.i<sessions(s.n).length-1?'lesson/'+s.n+'/'+(s.i+1):s.n<61?'week/'+(s.n+1):'home';
 return '<div class="actions">'+(s.done?link(nextLink,'Continue','btn primary','play')+btn('undo:'+s.id,'Mark incomplete','btn quiet'):btn('done:'+s.id,'Mark complete','btn primary','check'))+link('home','Back to overview','btn quiet')+'</div>'
}
function codeBox(s,label='Python'){
 return '<div class="code"><div class="codehead">'+icon('code',16)+h(label)+'</div><pre><code>'+h(s)+'</code></pre></div>'
}
function lesson(s){
 const n=s.n,w=weeks[n-10],x=lessons[(n-1)*4+s.i],guided=n<=9&&s.i<4;
 let intro=crumb('week/'+n,'Week '+pad(n)+' · '+weekTitle(n))+'<div class="over">'+(w?'Lab session':'Lesson')+' '+(s.i+1)+' · '+s.minutes+' min'+(s.done?' · Completed':'')+'</div>'+pageHeader(s.title,'',h(n===1&&s.i===0?s.body.replace('2 RSVPs',String(x.ins[ui.input||0])+' RSVPs'):s.body));
 if(guided){
 let i=ui.input||0,selected=ui.pick!=null,right=selected&&x.choices[ui.pick]===x.out[i],code=x.code.replace('@',x.ins[i]);
 return intro+`<div class="dash"><div class="pile"><section class="panel work">${codeBox(code)}
 <p class="mobileex">${h(x.ex)}</p><div class="inputpick"><strong>${h(x.field)}</strong><div class="actions">${x.ins.map((z,j)=>btn('input:'+j,h(z||'Empty'),'choice '+(i===j?'chosen':''),'','aria-pressed="'+(i===j)+'"')).join('')}</div></div>
 <h3>What will Python show?</h3><p class="sm">Make a guess, then change the input and try again.</p>
 <div class="actions">${x.choices.map((z,j)=>btn('pick:'+j,h(z),'choice output '+(ui.pick===j?'chosen':''))).join('')}</div>
 <div aria-live="polite">${selected?'<div class="result '+(right?'good':'')+'"><b>'+(right?'That’s right.':'Let’s trace it.')+'</b> Python shows <code>'+h(x.out[i])+'</code>.<p>'+h((n===1&&s.i===0)?'The page shows '+x.ins[i]+'. The list has 3. '+(i===1?'They match, so the answer is True.':'They differ, so the answer is False.'):x.hint)+'</p></div>':''}</div>
 <details class="hint" ${ui.hint?'open':''}><summary>${icon('light',18)} Need a hint?</summary><p>${h(x.hint)}</p></details>
 ${right||s.done?finish(s):''}</section>${note(s.id,'Explain this check in your own words.')}</div>
 <div class="pile"><section class="panel wideex"><div class="eyebrow">How to read it</div><h3>${n===1&&s.i===0?'One sign or two?':'The idea'}</h3><p>${h(x.ex)}</p></section>
 <section class="panel light"><h3>Try one change</h3><p>${h(x.tryit)}</p>${btn('downloadExample','Save Python example','textlink','download')}</section>
 <p class="sm minor">These examples use outputs recorded with Python 3.12. Pick any input above to explore the result. No setup needed.</p></div></div>`
 }
 const guidance=w?[
 'Write down the smallest useful input, the expected output and two things that could go wrong. Read the linked section only as needed.',
 'Work in small steps. First run the simplest valid case, then a boundary. Save the command that someone else could run.',
 'Describe a direct solution in words, trace a tiny input, then implement it. If this feels out of reach, revisit a guided problem today instead.',
 'Keep the healthy input fixed. Change one thing and record the difference. Revert it and verify that the failure disappears.',
 'Collect a command, output and a limitation. A passing check deserves a negative control that fails for the expected reason.',
 'Explain the situation, the evidence and the decision in English. Record a second, shorter version after listening once.'][s.i]:miniGuides[n-1];
 return intro+'<div class="dash"><div class="pile"><section class="panel work"><h2>'+(w?'Approach':'Practice without pressure')+'</h2><p>'+h(guidance)+'</p>'+(n===5?ext('https://www.python.org/downloads/','Python downloads'):'')+
 ((n===4||w&&s.i===2)?link('leetcode','Open guided problems','btn','layers'):'')+
 (w&&n===10&&s.i===0?'<p>Extract the starter kit, open the README and predict the counts first. Take as long as you need.</p>'+kit+codeBox('cd sdet-lab\npython3 -m unittest -v','Terminal'):'')+
 '<h3>'+(w?'Weekly acceptance check':'Can you explain it?')+'</h3><p>'+h(w?w.pass:foundations[n-1][3])+'</p>'+finish(s)+'</section>'+note(s.id,'Save a command, a result or a question for next time.')+'</div><div class="pile">'+refCard(w?w.ref:'py')+(n>=9?kit:'')+'<section class="panel"><h3>In this week</h3>'+sessionList(n)+'</section></div></div>';
}
function duePattern(){return patterns.findIndex((p,i)=>state.lc[i]?.due&&state.lc[i].due<=today())}
function lcList(){
 return pageHeader('LeetCode, step by step','','Start with the story. Move to code once you can predict the answer. You can try a walkthrough now and wait until week 4 to write a solution.')+
 '<section class="panel light"><h2>One problem at a time</h2><p>Say the idea aloud, walk through the example, then write it from memory. On a hard day, tracing one example is enough. Come back after 1, 3 and 7 days to try a different input.</p>'+link('week/3','Practice lists and loops','textlink')+'</section>'+
 '<section class="panel sectiongap">'+patterns.map((p,i)=>{
  let r=state.lc[i]||{},t=r.due?(r.due<=today()?'Review due':'Review '+fmt(r.due)):r.round>=4?'Reviewed':r.read?'Try without hints':'Week '+p.week;
  return '<a href="#problem/'+i+'" class="row">'+sym(['layers','chart','code','data','chart','nodes','layers','target'][i],i)+'<span class="grow"><b>'+p.name+'</b><small>#'+p.num+' · '+p.topic+'</small></span>'+tag(t,r.read?'green':'')+icon('right',16)+'</a>'
 }).join('')+'</section>';
}
function problem(j){
 const p=patterns[j],r=state.lc[j]||{},i=ui.idx??-1,answered=ui.ans!=null,correct=answered&&ui.ans===p.answer;
 return crumb('leetcode','LeetCode')+'<div class="over">#'+p.num+' · '+p.topic+' · No timer</div>'+pageHeader(p.name,'',p.story)+
 `<div class="dash"><div class="pile"><section class="panel work"><h2>Walk through it</h2><p>${p.hint}</p>
 <div class="tiles">${p.items.map((v,k)=>'<span class="'+(i===k?'hot':i>k?'past':'')+'">'+h(v)+'</span>').join('')}</div>
 <div class="trace" aria-live="polite">${i<0?'Make a guess first. Then step through the example.':h(p.trace[i])}</div><div class="actions">
 ${btn('step:'+(i+1>=p.items.length?-1:i+1),i<0?'Start walkthrough':i+1===p.items.length?'Start over':'Next step','btn primary',i+1===p.items.length?'repeat':'play')}
 ${i>0?btn('step:'+(i-1),'Previous step','btn quiet'):''}</div></section>
 <section class="panel work"><h2>Try a new input</h2><p>${h(p.ask)}</p><div class="actions">${p.choices.map((v,k)=>btn('answer:'+k,h(v),'choice '+(ui.ans===k?'chosen':''))).join('')}</div>
 ${answered?'<div role="status" class="result '+(correct?'good':'')+'"><b>'+(correct?'You’ve got the idea.':'Let’s check it together.')+'</b><p>'+h(p.reason)+'</p></div>':''}
 </section>${fillGap(j,p)}<section class="panel work"><h2>Put it together</h2><p>Try writing the whole function in your notes first. Compare it with the solution when you’re ready.</p><details class="hint" ${ui.solution?'open':''}><summary>${icon('code',18)} See the Python solution</summary>${codeBox(p.code)}<p>${h(p.why)}</p><p><b>Cost</b> · ${h(p.cost)}</p></details>
 ${correct?btn('understood:'+j,r.read?'Walkthrough complete':'Save walkthrough','btn','check'):''}</section>
 ${note('lc-'+j,'Write the steps in plain English first. Then try Python from memory.')}</div>
 <div class="pile"><section class="panel light"><div class="eyebrow">When you feel ready</div><h3>Try it on LeetCode</h3><p>Choose Python 3. Keep the supplied class and function name. Write the body without looking. Run the sample cases before submitting. If you get stuck, use one hint and try again.</p>
 ${ext('https://leetcode.com/problems/'+p.slug+'/','Open problem #'+p.num,'btn')}</section>
 <section class="panel"><h3>Make it your own</h3><p>${h(p.variant)}</p><p class="sm">After you solve it without help, record a practice day. Reviews are spaced 1, 3 and 7 days apart.</p>
 ${r.round?'<p class="sm"><b>'+r.round+' independent '+(r.round===1?'solve':'solves')+'</b><br>'+(r.due?'Next review '+fmt(r.due):'Review cycle complete')+'</p>':''}
 ${r.last===today()?tag('Recorded today','green'):r.due&&r.due>today()?tag('Review scheduled'):btn('solve:'+j,'I solved it unaided','btn','check')}</section>
 ${link('week/'+p.week,'Related study week','textlink','book')}</div></div>`+pager('problem',j,0,patterns.length-1,'problem')
}
function projectPage(){
 return pageHeader('Portfolio projects',kit,'Use synthetic data in a separate practice repository. The starter kit includes a Python challenge, a local API with a browser UI and a replayable benchmark. Save evidence here when you reach the labs.')+
 '<details class="panel block"><summary>'+icon('terminal')+'<b class="grow">How to run the starter kit</b>'+icon('right')+'</summary><p>Unzip the file. With Python 3.10 or newer, open a terminal in the folder containing sdet-lab. Read README.md before starting. The tests fail until you implement audit.py.</p>'+codeBox('cd sdet-lab\npython3 -m unittest -v\npython3 service.py --mode clean','Terminal')+'<p>Open http://127.0.0.1:8765/ after the server starts. Stop with Ctrl+C. Other modes are threshold, stale and slow. Keep these exercises local.</p>'+codeBox('python3 benchmark.py --out replay.jsonl','Synthetic replay')+'<p>The replay has 21 exact matches in 24 cases. For a real benchmark, follow the README with a local model. The replay cannot establish model performance.</p></details>'+
 '<div class="cards sectiongap">'+projects.map((p,i)=>{
  let r=state.proof[i]||{},ok=r.checks?.length===4&&r.url?.trim();
  return `<section class="panel"><div class="flex apart">${sym(p.icon,i)}${tag(ok?'Evidence logged':'Week '+(p.week+9),ok?'green':'')}</div><h2>${p.name}</h2><p>${p.goal}</p>
  <form data-project="${i}">${p.checks.map((c,j)=>'<label class="check"><input type="checkbox" name="checks" value="'+j+'" '+(r.checks?.includes(j)?'checked':'')+'>'+h(c)+'</label>').join('')}
  <label>Evidence or commit reference<input name="url" value="${h(r.url)}" maxlength="600" placeholder="Commit, report or local file name"></label><div class="actions"><button class="btn">Save evidence</button>${link('week/'+(p.week+9),'Open week','textlink')}</div></form></section>`
 }).join('')+'</div>';
}
const qualifies=a=>a&&skills[a.skill]&&a.marks?.length===5&&a.marks[0]===2&&a.marks.reduce((u,v)=>u+v,0)>=8&&a.fresh&&a.solo&&a.minutes>0&&a.minutes<=skills[a.skill].limit&&a.evidence?.trim()&&a.date<=today();
function level(id){
 let arr=state.attempts.filter(a=>a.skill===id),pass=arr.filter(qualifies);
 if(pass.some(x=>pass.some(y=>Math.abs(dt(x.date)-dt(y.date))>=604800000&&x.task.trim().toLowerCase()!==y.task.trim().toLowerCase())))return 4;
 if(pass.length)return 3;
 if(arr.length)return 2;
 if(weeks.some((w,i)=>w.skill===id&&sessions(i+10).some(x=>x.done))||id==='python'&&Object.keys(state.done).some(x=>+x.split('-')[0]<=9)||id==='dsa'&&Object.values(state.lc).some(x=>x.read))return 1;
 return 0;
}
const levels=['Not assessed','Learning','Practicing','Demonstrated','Repeated pass'];
function assessments(id){
 if(!id)return pageHeader('Skill assessments','','These are optional until the basics feel comfortable. Start with a practice attempt. A timed pass is a later milestone.')+
 '<details class="panel block"><summary>'+icon('badge')+'<b class="grow">How practice is scored</b>'+icon('right')+'</summary><p>These are self-reported training standards, independent of NVIDIA. Learning begins when you complete a related session. A logged attempt counts as practice. To demonstrate a skill, earn at least 8/10 with full marks on the first requirement, stay within the time limit, use a new prompt without assistance and record evidence. Two such passes on different prompts at least seven days apart earn a repeated pass.</p><p>Use AI for directed experiments and review. During an independent assessment, close the hints and all outside assistants. Always follow the recruiter’s actual rules.</p></details>'+
 '<section class="panel sectiongap">'+Object.values(skills).map(k=>'<a class="row" href="#assess/'+k.id+'">'+sym(k.icon,2)+'<span class="grow">'+k.name+'<small>'+k.limit+' min · '+state.attempts.filter(x=>x.skill===k.id).length+' attempts</small></span>'+tag(levels[level(k.id)],level(k.id)>=3?'green':'')+icon('right',17)+'</a>').join('')+'</section>';
 let k=skills[id],arr=state.attempts.map((a,i)=>({...a,i})).filter(a=>a.skill===id).reverse(),num=ui.q||0;
 return crumb('assess','Assessments')+pageHeader(k.name,tag(levels[level(id)]),k.goal)+
 `<div class="dash"><div class="pile"><section class="panel work"><div class="flex apart"><h2>Choose a prompt</h2>${tag(k.limit+' min')}</div>
 <div class="actions">${['A','B','Custom'].map((x,i)=>btn('prompt:'+i,x,'choice '+(num===i?'chosen':''))).join('')}</div><p>${h(k.prompts[num]||'Ask a peer for an unfamiliar variant and record it below.')}</p>
 <div class="actions"><span id="timer" role="timer">00:00</span>${btn('timer','Start timer','btn','clock')}${btn('stop','Stop','btn quiet')}</div>
 </section>
 <section class="panel"><h2>Log an attempt</h2><p>Give each requirement 0 for missing, 1 for partial or 2 for complete. The first must score 2 to pass.</p>
 <form id="attempt"><label>Prompt or unique task<input name="task" required maxlength="800" value="${h(k.prompts[num]?k.name+' · '+(num?'B':'A'):'')}"></label>
 <div class="two"><label>Date<input name="date" type="date" required max="${today()}" value="${today()}"></label><label>Minutes used<input name="minutes" type="number" min="1" max="9999" required placeholder="Actual minutes"></label></div>
 ${k.rubric.map((line,i)=>'<label class="score"><span>'+h(line)+'</span><select name="r'+i+'" required><option value="">–</option><option>0</option><option>1</option><option>2</option></select></label>').join('')}
 <label>Evidence<input name="evidence" required maxlength="1000" placeholder="Command, test report or commit"></label>
 <label>What needs work?<textarea name="reflection" maxlength="1500" placeholder="One missing check or one thing to retry"></textarea></label>
 <label class="check"><input type="checkbox" name="fresh">The prompt was unfamiliar.</label>
 <label class="check"><input type="checkbox" name="solo">I completed this without AI, hints or other help.</label>
 <button class="btn primary">Save attempt</button></form></section></div>
 <div class="pile"><section class="panel"><h3>Practice first</h3><p>Time yourself only when ready. Start an unfamiliar prompt with the timer or enter your own measured time. Stay on this screen while timing.</p>${link('week/'+(k.week+9),'Review week '+(k.week+9),'textlink')}</section>
 <section class="panel"><h3>Attempt history</h3>${arr.length?arr.map(a=>'<div class="attempt">'+tag(qualifies(a)?'Pass':'Practice',qualifies(a)?'green':'')+'<p><b>'+h(a.task)+'</b><br>'+h(a.date)+' · '+a.minutes+' min · '+a.marks.reduce((x,y)=>x+y,0)+'/10</p><p>'+h(a.evidence)+'</p><p>'+h(a.reflection)+'</p>'+btn('delete:'+a.i,'Delete entry','textlink')+'</div>').join(''):'<p>No attempts recorded yet.</p>'}</section></div></div>`
}
function roleGuide(){
 const rows=[['Python, Bash and Linux','Process large data streams, diagnose a container failure and verify a shell exit code.','10–25','linux'],['Quality planning and defect ownership','Prioritize risks, reproduce a customer issue and track the fix through closure.','14, 32, 42','qa'],['API and UI automation','Build a shared framework, isolate faulty layers and show browser traces.','26–33','ui'],['AI development tools','Review generated tests and compare fault detection with the manual baseline.','31, 45','qa'],['Model testing and LLM benchmarks','Show held-out evaluation, controlled live inference, tool traces and measured uncertainty.','34–41','agents'],['English and collaboration','Give a two-minute technical defense and a short release recommendation.','47–52','interview'],['GPU and parallel programming','Optional extension. Label simulations separately from device runs.','53–61','python']];
 return pageHeader('Role guide','','Independent preparation for NVIDIA’s SWQA Test Developer Engineer, SDET role in Ho Chi Minh City, Vietnam.')+
 '<section class="panel light"><div class="eyebrow">Reference role · JR2029943</div><h2>What the work calls for</h2><p>Use your testing judgment to design coverage, write tools, investigate regressions and communicate evidence. The role also asks for relevant education or equivalent experience and at least two years of QA experience. Confirm the current listing and eligibility before applying.</p><div class="actions">'+ext(JOB,'NVIDIA job description','btn')+ext(HIRE,'How NVIDIA hires','btn')+'</div></section>'+
 '<section class="panel sectiongap"><h2>From requirement to evidence</h2>'+rows.map(([a,b,c,d])=>'<a class="row" href="#assess/'+d+'"><span class="grow"><b>'+a+'</b><small>'+b+'</small></span><span class="sm muted">Weeks '+c+'</span>'+icon('right',17)+'</a>').join('')+'</section>'+
 '<section class="panel sectiongap"><h2>Your review date · '+fmt(state.target,{month:'long',year:'numeric',day:'numeric'})+'</h2><p>Use this date to review progress and get feedback. It is flexible. The core path runs through '+fmt(add(weekDate(52),5),{month:'long',year:'numeric',day:'numeric'})+' at the selected pace. Extend it if you need more practice.</p><p>LeetCode is a way to practice explaining solutions. These exercises, scores and interview rounds are our training choices. They do not predict a hiring result. NVIDIA describes possible coding exercises and prohibits unapproved outside tools during interviews. Check with your recruiter before using assistance.</p>'+link('settings','Adjust dates','textlink')+'</section>'
}
function books(){
 let topics=['Recommended',...new Set(shelf.map(s=>s[2])),'Field guides'],idx=ui.filter||0;
 let list=idx===0?[0,1,3,4,6].map(i=>shelf[i]):idx===topics.length-1?Object.values(references).filter(x=>typeof x[0]==='string').map(([t,u,d])=>[t,'Technical reference','','Docs',u,d]):shelf.filter(s=>s[2]===topics[idx]);
 return pageHeader('Reading list','','Read only what helps you solve the next exercise. Start with one Python example and run it yourself.')+
 '<div class="actions filters">'+topics.map((x,i)=>btn('filter:'+i,x,'choice '+(i===idx?'chosen':''))).join('')+'</div><div class="cards sectiongap">'+list.map(([t,a,category,type,u,d])=>{
 let custom=Object.values(references).find(x=>typeof x[0]==='number'&&shelf[x[0]][0]===t);
 return '<section class="panel"><span class="over">'+h(type)+' · '+h(a)+'</span><h3>'+h(t)+'</h3><p>'+h(custom?custom[1]:d)+'</p>'+ext(u,'Open resource')+'</section>'
 }).join('')+'</div>'
}
const eachSession=()=>Array.from({length:61},(_,i)=>sessions(i+1)).flat();
function calendar(){
 if(!month)month=(next()?.date||state.start).slice(0,7);
 let first=month+'-01',d=dt(first);d.setUTCMonth(d.getUTCMonth()+1);
 let count=dt(add(daykey(d),-1)).getUTCDate(),skip=weekday(first),dict=Object.fromEntries(eachSession().map(s=>[s.date,s]));
 let days=Array.from({length:Math.ceil((count+skip)/7)*7},(_,i)=>{
  let date=add(first,i-skip),s=dict[date],out=date.slice(0,7)!==month,cls='cell '+(out?'off ':'')+(s?'has ':'')+(s?.done?'filled ':'')+(date===today()?'today':'');
  let inner='<b>'+dt(date).getUTCDate()+'</b>'+(s?'<small>'+h(s.title)+'</small>':'');
  return s?'<a class="'+cls+'" href="#'+s.link+'" aria-label="'+fmt(s.date)+' · '+h(s.title)+'">'+inner+'</a>':'<div class="'+cls+'">'+inner+'</div>'
 }).join('');
 return pageHeader('Study calendar',link('settings','Edit dates','btn','sliders'),'A suggested rhythm in Vietnam time. Tap a study day to open it. A missed date never skips a lesson.')+
 '<section class="panel cal"><div class="paneltop"><h2>'+fmt(first,{month:'long',year:'numeric'})+'</h2><div class="flex">'+btn('month:-1','','iconbtn','left','aria-label="Previous month"')+btn('month:0','Today','btn quiet')+btn('month:1','','iconbtn','right','aria-label="Next month"')+'</div></div><div class="calgrid">'+names.map(x=>'<b>'+x+'</b>').join('')+days+'</div><div class="actions">'+btn('ics:9','First 9 weeks','btn','download')+btn('ics:52','Core calendar','btn','download')+btn('ics:61','Include extension','btn','download')+'</div><p class="sm">Download one calendar (.ics). Sessions begin at 19:30 on weekdays and 09:00 on Saturdays. Importing overlapping calendars may cause duplicates.</p></section>';
}
function download(text,name,mime='text/plain'){
 let a=document.createElement('a'),url=URL.createObjectURL(new Blob([text],{type:mime+';charset=utf-8'}));a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500)
}
function makeICS(n){
 const stamp=d=>d.toISOString().replace(/[-:]/g,'').split('.')[0]+'Z',now=stamp(new Date());
 const clean=s=>s.replace(/\\/g,'\\\\').replace(/\n/g,'\\n').replace(/[,;]/g,c=>'\\'+c);
 let lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//SDET Lab//Learning plan//EN','CALSCALE:GREGORIAN'];
 for(let s of eachSession().filter(x=>x.n<=n)){
  let d=dt(s.date);d.setUTCHours(s.d===5?2:12,s.d===5?0:30);
  lines.push('BEGIN:VEVENT','UID:sdet-lab-'+state.start+'-'+s.id+'@sdet.study','DTSTAMP:'+now,'DTSTART:'+stamp(d),'DTEND:'+stamp(new Date(+d+60000*s.minutes)),'SUMMARY:'+clean('W'+pad(s.n)+' · '+(s.n<=9?s.title:weekTitle(s.n)+' / '+s.title)),'DESCRIPTION:'+clean(s.body+'\n'+location.href.split('#')[0]+'#'+s.link),'END:VEVENT');
 }
 lines.push('END:VCALENDAR');let enc=new TextEncoder;
 return lines.map(line=>{let out='',k=0;for(let c of line){let len=enc.encode(c).length;if(len+k>74){out+='\r\n ';k=1}out+=c;k+=len}return out}).join('\r\n')+'\r\n'
}
function settings(){
 let ar=state.archive;
 return pageHeader('Settings & backup','','Progress and notes stay in this browser. Export a backup before switching devices or clearing browser data.')+
 `<div class="cards"><section class="panel"><h2>Study schedule</h2><p>Adjust the start date without losing progress. The plan follows Vietnam time. A start date is aligned to the Monday of that week.</p><form id="dates">
 <label>Week 1 starts<input type="date" name="start" required min="2020-01-01" max="2095-12-31" value="${state.start}"></label>
 <label>Personal review date<input type="date" name="target" required min="2020-01-01" max="2099-12-31" value="${state.target}"></label>
 <button class="btn primary">Save dates</button></form></section>
 <section class="panel"><h2>Your data</h2><p>Save sessions, notes, LeetCode reviews, assessments and project evidence as a JSON file. Use only non-sensitive references.</p>
 ${btn('export','Export backup','btn','download')}<label>Import a backup<input type="file" id="import" accept=".json,application/json"></label><p class="sm">A new-format backup replaces the local plan after confirmation. An original Mastery Edition export is kept as a separate archive. It won’t certify skills or mark the new lessons complete.</p></section></div>
 ${ar?'<section class="panel sectiongap"><h2>Mastery Edition archive</h2><p>Earlier attempts, provisional levels and week stages are preserved for reference.</p>'+btn('archive','Download original records','btn','download')+'<details class="hint"><summary>View previous records</summary><pre>'+h(JSON.stringify(ar,null,2))+'</pre></details></section>':''}`;
}
function safeState(v){
 const validDate=s=>typeof s==='string'&&/^20\d\d-\d\d-\d\d$/.test(s)&&daykey(dt(s))===s;
 const str=x=>typeof x==='string',num=(x,a,b)=>Number.isInteger(x)&&x>=a&&x<=b;
 const dict=(x,fn)=>x&&typeof x==='object'&&!Array.isArray(x)&&Object.entries(x).every(([k,y])=>!['__proto__','constructor','prototype'].includes(k)&&fn(y,k));
 if(!v||v.schema!=='sdet-lab-3'||!validDate(v.start)||weekday(v.start)!==0||!validDate(v.target)||!dict(v.notes,str)||!dict(v.done,(b,k)=>b===true&&/^\d{1,2}-[0-5]$/.test(k)&&sessionsForId(k))||
 !dict(v.lc,(r,k)=>num(+k,0,7)&&r&&(!r.last||validDate(r.last))&&(!r.due||validDate(r.due))&&(!r.round||num(r.round,1,10000)))||
 !dict(v.proof,(r,k)=>num(+k,0,3)&&r&&str(r.url)&&Array.isArray(r.checks)&&new Set(r.checks).size===r.checks.length&&r.checks.every(x=>num(x,0,3)))||
 !Array.isArray(v.attempts)||!v.attempts.every(a=>a&&str(a.skill)&&Object.hasOwn(skills,a.skill)&&validDate(a.date)&&a.date<=today()&&str(a.task)&&a.task.trim()&&str(a.reflection)&&str(a.evidence)&&num(a.minutes,1,9999)&&Array.isArray(a.marks)&&a.marks.length===5&&a.marks.every(m=>num(m,0,2))&&typeof a.fresh==='boolean'&&typeof a.solo==='boolean'))return false;
 return true
}
function sessionsForId(k){let [n,i]=k.split('-').map(Number);return n>=1&&n<=61&&i<(n<=9?5:6)}
async function importFile(file){
 try{
 if(file.size>4000000)throw 0;
 let v=JSON.parse(await file.text());
 if(v?.schema==='nvidia-sdet-mastery-v1'&&v.assessments&&typeof v.assessments==='object'&&!Array.isArray(v.assessments)){
 if(state.archive&&!confirm('Replace the current Mastery Edition archive?'))return;
 state.archive=v;
 }else if(safeState(v)){
 if(!confirm('Replace current local progress with this backup? Export first if you need the current version.'))return;
 state=v;
 }else throw 0;
 save();month='';render();toast('Backup imported.')
 }catch{toast('Unable to import this file. Use a valid SDET Lab or Mastery Edition JSON backup.')}
}
function render(keep=false){
 let hash=location.hash.slice(1)||'home';
 if(!keep||hash!==active){ui={};clearInterval(tick);tick=null;active=hash}
 let [page,arg,j]=route=hash.split('/'),n=Number(arg),ok=Number.isInteger(n)&&n>=1&&n<=61;
 currentPage=page;
 document.body.classList.remove('menuopen');
 let pageMap={home,path:()=>pathPage(false),python:()=>pathPage(true),calendar,projects:projectPage,leetcode:lcList,role:roleGuide,books,settings,assess:()=>assessments(Object.hasOwn(skills,arg)?arg:null),week:()=>ok?weekPage(n):pathPage(false),lesson:()=>ok&&Number.isInteger(+j)&&sessions(n)[+j]?lesson(sessions(n)[+j]):home(),problem:()=>Number.isInteger(n)&&patterns[n]?problem(n):lcList()};
 shell(({week:n<=9?'python':'path',lesson:n<=9?'python':'path',problem:'leetcode'})[page]||page);
 root.innerHTML=Object.hasOwn(pageMap,page)?pageMap[page]():home();
 document.title=$('h1').textContent+' · SDET Lab';
 if(!keep){window.scrollTo(0,0);root.focus({preventScroll:true})}
}
function clockRead(){let sec=Math.floor((Date.now()-ui.start)/1000);$('#timer').textContent=pad(Math.floor(sec/60))+':'+pad(sec%60);return Math.max(1,Math.ceil((Date.now()-ui.start)/60000))}
document.addEventListener('click',ev=>{
 if(ev.target.closest('.skip')){ev.preventDefault();root.focus();return}
 if(ev.target.id==='veil'||ev.target.closest('#side a'))document.body.classList.remove('menuopen');
 let el=ev.target.closest('[data-action]');if(!el)return;
 let [action,param]=el.dataset.action.split(':'),n=Number(param),j=+route[1];
 switch(action){
 case 'menu':document.body.classList.toggle('menuopen');return;
 case 'done':state.done[param]=true;save();if(local)toast('Session complete. Your progress is saved.');break;
 case 'undo':delete state.done[param];save();break;
 case 'input':ui.hint=!!$('.hint[open]');ui.input=n;delete ui.pick;break;
 case 'pick':ui.hint=!!$('.hint[open]');ui.pick=n;break;
 case 'downloadExample':{let x=lessons[(j-1)*4+Number(route[2])];download(x.code.replace('@',x.ins[ui.input||0])+'\n','example.py');return}
 case 'gap':ui.solution=!!$('.hint[open]');ui.gap=n;break;
 case 'step':ui.solution=!!$('.hint[open]');ui.idx=n;break;
 case 'answer':ui.solution=!!$('.hint[open]');ui.ans=n;break;
 case 'understood':(state.lc[n]??={}).read=true;save();toast('Walkthrough saved. Try it on your own when ready.');break;
 case 'solve':{let r=state.lc[n]??={};if(r.last===today()||r.due>today())return;
 r.last=today();r.read=true;r.round=(r.round||0)+1;r.due=r.round<=3?add(today(),[1,3,7][r.round-1]):null;save();toast('Practice day recorded.');break}
 case 'filter':ui.filter=n;break;
 case 'month':{let m=dt(month+'-01');m.setUTCMonth(m.getUTCMonth()+n);month=(n?daykey(m):today()).slice(0,7);break}
 case 'ics':download(makeICS(n),'sdet-'+n+'-weeks.ics','text/calendar');return;
 case 'export':download(JSON.stringify(state,null,2),'sdet-lab-'+today()+'.json','application/json');return;
 case 'archive':download(JSON.stringify(state.archive,null,2),'mastery-archive.json','application/json');return;
 case 'prompt':{if(ui.q===n)return;if(($('#attempt [name=evidence]').value||tick)&&!confirm('Start another prompt? The current unsaved attempt will be cleared.'))return;clearInterval(tick);tick=null;ui={q:n};break}
 case 'timer':if(tick)return;ui.start=Date.now();tick=setInterval(clockRead,500);clockRead();el.disabled=true;return;
 case 'stop':if(tick){$('#attempt [name=minutes]').value=clockRead();clearInterval(tick);tick=null;$('[data-action=timer]').disabled=false}return;
 case 'delete':if(!confirm('Delete this practice entry?'))return;state.attempts.splice(n,1);clearInterval(tick);tick=null;save();break;
 }
 render(true)
});
document.addEventListener('input',e=>{let k=e.target.dataset.note;if(k){state.notes[k]=e.target.value;save()}});
document.addEventListener('change',e=>{if(e.target.id==='import'&&e.target.files[0]){importFile(e.target.files[0]);e.target.value=''}});
document.addEventListener('submit',e=>{
 e.preventDefault();let f=e.target,fd=new FormData(f),get=k=>String(fd.get(k)||'').trim();
 if(f.id==='dates'){
 if(get('target')<get('start'))return toast('Choose a review date after the start date.');
 state.start=add(get('start'),-weekday(get('start')));state.target=get('target');month='';save();render(true);toast('Schedule updated.');
 }else if(f.id==='attempt'){
 let a={skill:route[1],date:get('date'),minutes:tick?Math.max(clockRead(),Number(get('minutes'))):Number(get('minutes')),task:get('task'),evidence:get('evidence'),reflection:get('reflection'),fresh:fd.has('fresh'),solo:fd.has('solo'),marks:Array.from({length:5},(_,i)=>Number(get('r'+i)))};
 if(!a.task||!a.evidence||a.date>today())return toast('Include a task, evidence and a valid date.');
 state.attempts.push(a);save();render();toast(qualifies(a)?'Independent pass recorded.':'Practice recorded. Review your notes before trying again.');
 }else if(f.dataset.project!==undefined){
 state.proof[f.dataset.project]={url:get('url'),checks:fd.getAll('checks').map(Number)};save();render(true);toast('Project evidence saved.')
 }
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.body.classList.remove('menuopen')});
window.addEventListener('hashchange',()=>render());
render();
