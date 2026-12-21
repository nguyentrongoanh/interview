'use strict';
const $=s=>document.querySelector(s), root=$('#main');
const h=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Ho_Chi_Minh',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const dt=day=>new Date(day+'T00:00:00Z'), daykey=d=>d.toISOString().slice(0,10);
const add=(day,n)=>daykey(new Date(+dt(day)+86400000*n)), weekday=day=>(dt(day).getUTCDay()+6)%7;
const fmt=(day,opts={month:'short',day:'numeric'})=>dt(day).toLocaleDateString('en-US',{...opts,timeZone:'UTC'});
const pad=n=>String(n).padStart(2,'0');
const start=add(today(),-weekday(today()));
const empty=()=>({schema:'sdet-repositories-1',start,target:add(start,362),done:{},notes:{},attempts:[],proof:{},lc:{},archive:null});
const key='sdet-repositories-1';let local=true, state=empty();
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
const heads=[['home','Overview','home'],['topics','What to learn','target'],['path','Curriculum','roadmap'],['repos','Repositories','branch'],['calendar','Calendar','calendar'],['divider','Practice'],['leetcode','LeetCode','nodes'],['projects','Portfolio','folder'],['assess','Assessments','badge'],['books','Reading list','book']];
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
function sessionList(n){
 let list=sessions(n),nextid=list.find(s=>!s.done)?.id;
 return list.map((s,i)=>'<a class="row lessonrow '+(s.done?'completed':'')+'" href="#'+s.link+'"><span class="day">'+names[s.d]+'</span>'+sym(s.done?'check':s.ic,s.done?2:[0,1,3,4,2,5][i])+'<span class="grow">'+h(s.title)+(nextid===s.id?' <span class="tinyind" title="Up next"></span>':'')+'</span><span class="time">'+s.minutes+' min</span>'+icon('right',16)+'</a>').join('')
}
function pager(route,n,min,max,word){
 return '<div class="pager">'+(n>min?link(route+'/'+(n-1),'Previous '+word,'btn'):'<span></span>')+(n<max?link(route+'/'+(n+1),'Next '+word,'btn'):'')+'</div>';
}
function finish(s){
 let nextLink=s.i<sessions(s.n).length-1?'lesson/'+s.n+'/'+(s.i+1):s.n<56&&s.n!==52?'week/'+(s.n+1):'home';
 return '<div class="actions">'+(s.done?link(nextLink,'Continue','btn primary','play')+btn('undo:'+s.id,'Mark incomplete','btn quiet'):btn('done:'+s.id,'Mark complete','btn primary','check'))+link('home','Back to overview','btn quiet')+'</div>'
}
function codeBox(s,label='Python'){
 return '<div class="code"><div class="codehead">'+icon('code',16)+h(label)+'</div><pre><code>'+h(s)+'</code></pre></div>'
}
const weekDate=n=>add(state.start,(n-1)*7),weekTitle=n=>units[n-1].title;
const drillFor=n=>n>2&&n<=52?drills[Math.floor((n-3)/2)]:null;
const primaryRepo=n=>repoKey(units[n-1].files[0]);
const stageOf=n=>stages[units[n-1].stage];
const distinct=a=>[...new Set(a)];
const weekRepos=n=>distinct(units[n-1].files.map(repoKey));
const repoUnits=k=>units.filter(u=>weekRepos(u.n).includes(k));
const lcPage=d=>'https://leetcode.com/problems/'+d.slug+'/';
const repoTag=k=>link('repo/'+k,h(repositories[k].name),'repotag','branch');
const scoreLabel=n=>sessions(n).filter(x=>x.done).length;
const goalWeeks={python:5,linux:13,api:21,ui:25,qa:19,ml:34,agents:41,dsa:49,interview:48};
const githubMark='<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.82-.26.82-.58v-2.1c-3.34.74-4.04-1.42-4.04-1.42-.55-1.39-1.34-1.76-1.34-1.76-1.1-.75.08-.74.08-.74 1.2.09 1.84 1.25 1.84 1.25 1.08 1.85 2.82 1.32 3.51 1 .1-.78.42-1.31.77-1.61-2.66-.3-5.46-1.34-5.46-5.95 0-1.31.46-2.39 1.24-3.24-.13-.31-.54-1.53.11-3.2 0 0 1.01-.32 3.3 1.24A11.4 11.4 0 0 1 12 6.4c1.02 0 2.04.14 3 .4 2.29-1.56 3.3-1.24 3.3-1.24.65 1.67.24 2.89.12 3.2.77.85 1.24 1.93 1.24 3.24 0 4.63-2.8 5.64-5.47 5.94.43.37.81 1.1.81 2.23v3.15c0 .32.22.7.83.58A12 12 0 0 0 12 .5Z"/></svg>';
glyphs.branch='M6 3v12M6 15a3 3 0 1 0 .01 6 3 3 0 0 0 0-6ZM18 3a3 3 0 1 0 .01 6 3 3 0 0 0 0-6ZM18 9Q18 18 9 18';
const controls=['Read the source','Build the change','Coding practice','Reproduce a failure','Verify the result','Technical review'];
const oneTitles=['Set up Practical Python','Implement the bounce script','Check precision and loop bounds','Reproduce the traceback','Verify both scripts','Write a short defect report'];
function sessions(n){
 const u=units[n-1],p=drillFor(n),d=weekDate(n);
 const exercise=p?(n%2?'Solve #'+p.num+' · '+p.name+' in Python. '+p.check:'Rebuild #'+p.num+' without looking at your first attempt. '+p.variant):n===1?'Check whether rounding the height on every iteration changes later rows. Write down the expected height before running your script. Try nine, ten and eleven iterations.':n===2?'Write a function to calculate the remaining balance after a single payment. Create a table with an exact payoff, one cent left and an overpayment.':'Write a small CPU reference for the week’s operation and check two boundary inputs. Keep hardware-dependent claims separate.';
 const todos=[u.focus,u.build,exercise,u.breakIt,u.proof,u.oral];
 return todos.map((body,i)=>{
   let id=n+'-'+i,title=n===1?oneTitles[i]:i===2&&p?(n%2?'LeetCode #'+p.num+' · '+p.name:'Variation · '+p.topic):controls[i];
   return {id,n,d:i,i,title,ic:['book','code','nodes','bug','badge','mic'][i],body,done:state.done[id]===true,minutes:[60,75,60,75,60,60][i],date:add(d,i),link:'lesson/'+n+'/'+i}
 })
}
const next=()=>{for(let n=1;n<=56;n++){const s=sessions(n).find(s=>!s.done);if(s)return s}return null};
const linkFile=(id,full=false)=>{
 let k=repoKey(id),p=sourcePath(id),name=p.split('/').pop();
 return '<a class="source" href="'+sourceURL(id)+'" target="_blank" rel="noopener noreferrer">'+icon(p.endsWith('.md')||p.endsWith('.rst')?'book':p.endsWith('.csv')||p.endsWith('.sql')?'data':'code',17)+'<span class="grow"><b>'+h(name)+'</b><small>'+h((full?repositories[k].name+' / ':'')+(p.split('/').slice(0,-1).join('/')||'Repository root'))+'</small></span>'+icon('right',15)+'</a>'
};
function sourceCard(n){
 const u=units[n-1];
 return '<section class="panel sourcebox"><div class="paneltop"><h2>Assigned files</h2>'+githubMark+'</div>'+weekRepos(n).map(k=>'<div class="repocap">'+repoTag(k)+'<span class="revision">'+repositories[k].sha.slice(0,7)+'</span></div>'+u.files.filter(id=>repoKey(id)===k).map(id=>linkFile(id)).join('')).join('')+'</section>';
}
function quickGuide(k,expanded=false){
 const [name,desc,setup,cmd]=guides[k],repo=repositories[k],clone=['pytest','flask','pw','docker','torch'].includes(k);
 const commands=clone?'git clone '+rootURL(k)+'.git\ncd '+repo.name.split('/').pop()+'\ngit switch -c sdet-practice '+repo.sha+'\n'+cmd:cmd;
 return '<details class="panel block setup" '+(expanded?'open':'')+'><summary>'+icon('terminal')+'<span class="grow"><span class="over">'+h(name)+'</span><strong>Setup & commands</strong></span>'+icon('right',17)+'</summary><p>'+h(setup)+'</p>'+(commands?codeBox(commands,'Terminal'):'')+
 (k==='api'?'<p>'+ext(rootURL(k)+'/tree/'+repo.sha+'/docs_src/app_testing/app_b','Open the complete app_b folder')+'</p>':'')+
 (k==='py'?'<p>After setup, your working directory should be practical-python/Work. Reopen this folder for each new session. Run the clone command only once. Keep your solutions in your own branch or practice repository.</p>':'')+'</details>'
}
function weekRow(u){
 const n=u.n,tot=scoreLabel(n);
 return '<a href="#week/'+n+'" class="row weekrow"><span class="weekno">W'+pad(n)+'</span><span class="grow"><b>'+h(u.title)+'</b><small>'+h(weekRepos(n).map(k=>repositories[k].name).join(' · '))+'</small></span>'+tag(tot===6?'Complete':tot+' / 6',tot===6?'green':'')+icon('right',16)+'</a>'
}
function stageRows(){
 return stages.map(([a,b,t,desc,goal,ic],i)=>'<a class="row stageitem" href="#path/'+i+'">'+sym(ic,i)+'<span class="grow"><b>'+h(t)+'</b><small>'+h(desc)+'</small></span><span class="weekno">'+(a>52?'Optional · ':'')+'W'+pad(a)+'–'+pad(b)+'</span>'+icon('right',17)+'</a>').join('')
}
function home(){
 const open=next(),s=open||sessions(56).at(-1),n=s.n,u=units[n-1],k=primaryRepo(n),sc=scoreLabel(n),plan=n>52?'Optional GPU labs':'Week '+pad(n)+' / 52';
 const cnt=Object.keys(state.done).filter(x=>Number(x.split('-')[0])<=52).length;
 return pageHeader('NVIDIA SDET curriculum',link('calendar',datestr(),'date','calendar'))+
 `<section class="hero coursehero">${silicon()}<div class="herotext"><div class="eyebrow"><i></i>${plan}<b>·</b> ${h(n<=8?'Python':n>52?'Extension':skills[u.skill].name)}</div>
 <h2>${h(open?u.title:'Review your evidence')}</h2>
 <a href="${sourceURL(u.files[0])}" class="herorepo" target="_blank" rel="noopener noreferrer">${githubMark} ${h(repositories[k].name)}</a>
 <div class="actions">${link(open?'week/'+n:'assess',!open?'Review assessments':sc?'Resume week':'Open assignment','btn primary','book')}${link('path','View curriculum','quietlink')}</div></div></section>
 <div class="dash"><section class="panel listpanel"><div class="paneltop"><div><h2>Weekly work</h2><div class="sm muted">Week ${pad(n)} · ${fmt(weekDate(n))} – ${fmt(add(weekDate(n),5))}</div></div>${link(s.link,sc?'Continue':'Start session','textlink')}</div>
 ${sessionList(n)}<div class="foot"><div class="track"><i style="width:${sc*100/6}%"></i></div>${sc} of 6 complete</div></section>
 <div class="pile">${sourceCard(n)}
 <section class="panel outcome"><div class="eyebrow">${icon('flag',17)} Weekly deliverable</div><p>${h(n===1?'Two running Python scripts, one failing traceback, the repair and a regression check.':u.proof)}</p>${link('lesson/'+n+'/4','Check acceptance criteria','textlink')}</section></div></div>
 <section class="panel sectiongap"><div class="paneltop"><div><h2>What to learn</h2><p class="sm">52 weeks · 16 repositories including the extension · ${cnt} of 312 core sessions complete</p></div>${link('topics','Role map','textlink')}</div>${stageRows()}<a href="#leetcode" class="row stageitem">${sym('nodes',3)}<span class="grow"><b>Coding interviews · parallel practice</b><small>25 Python problems, reference solutions and variations based on QA tasks.</small></span><span class="weekno">W03–52</span>${icon('right',17)}</a></section>`;
}
function curriculum(){
 const n=next()?.n||1,idx=route[1]!==undefined&&stages[+route[1]]?+route[1]:units[n-1].stage;
 let body=stages.map(([a,b,t,desc,goal,ic],i)=>`<details id="stage-${i}" class="panel block" ${i===idx?'open':''}><summary>${sym(ic,i)}<span class="grow"><span class="over">Weeks ${pad(a)}–${pad(b)} ${a>52?'· Optional':''}</span><strong>${h(t)}</strong></span>${icon('right',18)}</summary>
 <p>${h(desc)}</p><p class="stagegoal"><b>Deliverable</b> · ${h(goal)}</p>
 ${units.slice(a-1,b).map(weekRow).join('')}</details>`).join('');
 return pageHeader('Weekly curriculum',link('repos','Repositories','btn','branch'),'Six sessions a week, 60–75 minutes each. Adjust the pace to your experience. Read the assigned code, make a change locally, reproduce a failure and save proof of the repair. Sunday is open for review.')+
 '<div class="pile"><div class="coursebar">'+link('topics','Role requirements','textlink','target')+link('leetcode','25 coding problems','textlink','nodes')+link('calendar','Export schedule','textlink','calendar')+'</div>'+body+'</div>'
}
function topics(){
 let group=(ids)=>ids.map(k=>repoTag(k)).join('');
 let lines=[
 ['Core','Python development','Build command-line tools that parse files, handle errors and turn test data into a reliable report.',1,['py']],
 ['Core','Unix, Linux & shell scripting','Find a failing command, trace its exit status and inspect processes, permissions and logs.',9,['unix']],
 ['Core','Test plans & bug ownership','Turn requirements into risk coverage. Reproduce customer issues, record severity, verify a fix and report remaining risk.',15,['pytest','flask']],
 ['Core','API testing & automation design','Test HTTP contracts, fixtures, invalid inputs, stored data and dependency failures.',21,['api']],
 ['Core','UI testing & failure analysis','Use browser locators, isolate state and correlate a trace with the underlying API response.',24,['pw']],
 ['Core','AI-assisted test development','Use generated tests, inspect their oracles and demonstrate the change in real fault detection.',29,['ai','pytest']],
 ['Core','Model testing','Design evaluation sets, spot leakage, compare error slices and defend metric choices.',31,['ml']],
 ['Core','LLM benchmarking','Test local inference, tool calls and answer quality. Measure speed separately with controlled load.',36,['lm','eval','perf']],
 ['Core','Communication & teamwork','Write a defect report and a release decision in English. Explain evidence, trade-offs and your contribution.',44,['flask','ai']],
 ['Supporting','Delivery & reproducibility','Use Git, SQL, Docker and CI to make results repeatable and problems diagnosable.',27,['unix','docker','ci']],
 ['Interview practice','Data structures & algorithms','Practice arrays, dictionaries, two pointers, stacks, trees, graphs and dynamic programming. These are preparation choices.',3,['lc']],
 ['Advantage','Deep learning & GPU systems','Inspect a PyTorch loop, compare numerical results and test CUDA launch boundaries. Use hardware only when available.',53,['torch','gpu']]
 ];
 return pageHeader('What to learn',ext(JOB,'Read the job posting','btn'),'SWQA Test Developer Engineer, SDET · Ho Chi Minh City · JR2029943')+
 '<section class="panel"><h2>Role requirements and practice</h2><p>Core items come from the reference posting. Supporting tools and study weeks are our curriculum choices. Confirm the current opening and eligibility before applying.</p>'+
 lines.map(([kind,t,desc,n,keys])=>'<div class="requirement"><div class="flex apart"><h3>'+h(t)+'</h3>'+tag(kind,kind==='Core'?'green':'')+'</div><p>'+h(desc)+'</p><div class="repolist">'+group(keys)+link(keys[0]==='lc'?'leetcode':'week/'+n,keys[0]==='lc'?'Coding track':'Week '+pad(n),'textlink')+'</div></div>').join('')+'</section>'+
 '<section class="panel sectiongap"><h2>Application review</h2><p>The reference role asks for relevant education or equivalent experience and at least two years of QA experience. Compare your own work with the posting and ask a reviewer to rerun it. No course score predicts a hiring decision.</p><p>Your review date is '+fmt(state.target,{year:'numeric',month:'long',day:'numeric'})+'. The core schedule ends '+fmt(add(weekDate(52),5),{year:'numeric',month:'long',day:'numeric'})+'. Adjust either in Settings.</p><div class="actions">'+ext(HIRE,'How NVIDIA hires')+link('assess','Review practice evidence','textlink')+'</div></section>';
}
function repos(){
 const cards=Object.entries(repositories).map(([k,{name,sha}],i)=>{
 let ns=repoUnits(k).map(u=>u.n),range=k==='lc'?'W03–52':ns.length===1?'W'+pad(ns[0]):ns.length+' assigned weeks';
 return '<a href="#repo/'+k+'" class="panel repocard" data-search="'+h([name,...guides[k].slice(0,2),...repoUnits(k).map(x=>x.title)].join(' ').toLowerCase())+'"><div class="flex apart">'+githubMark+tag(range)+'</div><h3>'+h(name)+'</h3><p>'+h(guides[k][1])+'</p><div class="repobottom"><code>'+sha.slice(0,7)+'</code><span class="textlink">View assignments</span></div></a>'
 }).join('');
 return pageHeader('GitHub repositories','','Each source is pinned to a reviewed commit. Clone a project when its assignment calls for a local run. For reading and comparison, open the file directly.')+
 '<div class="repoquery"><input type="search" id="findrepo" placeholder="Find a repository, topic or assignment" aria-label="Filter repositories"></div><div class="cards sectiongap" id="repogrid">'+cards+'</div><div class="sm muted sectiongap" id="repoempty" hidden>No matching repositories.</div>';
}
function repoPage(k){
 let r=repositories[k],entries=repoUnits(k);
 return crumb('repos','GitHub repositories')+pageHeader(r.name,ext(rootURL(k)+'/tree/'+r.sha,'Open on GitHub','btn'),guides[k][1])+
 '<div class="pile">'+quickGuide(k,true)+'<section class="panel"><div class="paneltop"><h2>Assignments</h2><code class="revision">'+r.sha.slice(0,7)+'</code></div>'+(k==='lc'?link('leetcode','Open the 25-problem track','textlink'):entries.map(weekRow).join(''))+'</section></div>';
}

function labCheck(n){
 const [question,answer]=labChecks[n-1];
 return '<section class="panel checkcard"><div class="over">Week '+pad(n)+' · Self-check</div><h3>Predict the result</h3><p>'+h(question)+'</p><details class="hint"><summary>'+icon('light',18)+'Check your reasoning</summary><p>'+h(answer)+'</p></details></section>'
}
function codeCheck(i){
 const [sample,hint,answer]=codeChecks[i];
 return '<div class="checkcard"><h3 class="spacetop">Trace this example</h3><p class="samplecase">'+h(sample)+'</p><p>Write the expected output and the steps you used to find it. Try the smallest input that could break your approach.</p><details class="hint"><summary>'+icon('light',18)+'Show a hint</summary><p>'+h(hint)+'</p></details><details class="hint"><summary>'+icon('badge',18)+'Check the expected result</summary><p>'+h(answer)+'</p></details></div>'
}
const sourceButton=id=>ext(sourceURL(id),'Open source file','btn');
function weekPage(n){
 let u=units[n-1],ss=sessions(n),s=ss.find(x=>!x.done)||ss[0],k=primaryRepo(n),p=drillFor(n);
 return crumb('path/'+u.stage,'Weekly curriculum')+'<div class="over">Week '+pad(n)+' · '+stageOf(n)[2]+'</div>'+pageHeader(u.title,link(s.link,scoreLabel(n)?'Resume week':'Start session','btn primary','play'),h(u.focus))+
 '<div class="dash"><div class="pile"><section class="panel"><div class="paneltop"><h2>Sessions</h2><span class="muted sm">'+fmt(weekDate(n))+' – '+fmt(add(weekDate(n),5))+'</span></div>'+sessionList(n)+'</section>'+
 '<section class="panel"><h2>Assignment brief</h2><h3 class="spacetop">Implementation</h3><p>'+h(u.build)+'</p><h3>Failure analysis</h3><p>'+h(u.breakIt)+'</p><h3>Acceptance criteria</h3><p>'+h(u.proof)+'</p><h3>Interview question</h3><p>'+h(u.oral)+'</p></section>'+labCheck(n)+note('week-'+n,'Commit, test output, open questions and lessons to revisit')+'</div><div class="pile">'+sourceCard(n)+quickGuide(k,n===1)+
 (p?'<section class="panel"><div class="over">Coding practice</div><h3>#'+p.num+' · '+p.name+'</h3><p>'+h(n%2?p.topic:p.variant)+'</p>'+link('problem/'+drills.indexOf(p),'Open practice','textlink')+'</section>':'')+
 (n===26?kit:'')+link('assess/'+u.skill,'Related assessment','textlink','badge')+'</div></div>'+pager('week',n,1,56,'week')
}
const outputText=['An environment note, file path and baseline command. Record the observed output or the error you need to resolve.','A runnable change and a small example with an independently calculated expected result.','A working Python implementation, at least three edge cases and a short time and space analysis.','One reproducible failure. Keep a healthy control, change one factor and show the evidence that isolates the cause.','A command or commit reference and a result that satisfies the weekly acceptance criteria.','A two-minute spoken explanation in English, followed by a short written handoff. Name one limitation and one next test.'];
const workSteps=[
 'Start with the first assigned file. Find the exact lines that control this behavior. Write a prediction and one assumption you need to verify before you run anything.',
 'Run the smallest working example before making changes. Save the command, change one behavior and rerun it against a hand-checked input. Compare both outputs.',
 'Trace the calculation on paper before implementing it. Compare a boundary input with a normal one. Keep the exact values that distinguish them.',
 'Record the last known good result. Apply the fault in a disposable copy. Reduce the failing input until removing any additional part would hide the failure. Save that case before restoring the fix.',
 'Apply the same check to both the faulty and the repaired revision. Keep the failing result, the passing result and one neighboring case that should be unaffected.',
 'Give a two-minute answer in English. Lead with your decision, then show one concrete observation, a competing explanation and a test that could change your mind.'
];
const firstSession=`<h3>Set up the working directory</h3><ol class="steps"><li>Open a terminal in a folder where you keep projects. Run the setup commands below one line at a time. If Git or Python is missing, install it from ${ext('https://git-scm.com/downloads','Git')} or ${ext('https://www.python.org/downloads/','Python')} and reopen your terminal.</li><li>Open the Work folder in an editor. The file bounce.py is a starter with comments. Running it before editing should produce no output.</li><li>Read Exercise 1.5 in the assigned chapter. Write down the first two expected bounce heights. In Exercise 1.6, identify the stopping condition before running the example.</li></ol>`;
function lesson(s){
 const n=s.n,u=units[n-1],k=primaryRepo(n),p=s.i===2&&drillFor(n),first=s.i===0&&n===1;
 const showCmd=runs[n]&&(s.i===1||(n===1&&s.i===3));
 let command=n===1&&s.i===1?'python3 bounce.py':n===1&&s.i===3?'python3 sears.py':runs[n];
 let more=n===1?['','Open Work/bounce.py. Use one variable for height and one counter. Each iteration changes the height before printing. Use round only on the displayed value.','Compare the final output with 100 × 0.6 raised to the tenth power. Write an assertion that tolerates floating-point representation error.','Use a new file in Work for the example. Keep the first failed run. Compare the variable used on the right side of the assignment with the one initialized before the loop.','Repeat both scripts from the Work directory. Add one check for the number of rows and another for the final height.','Include the Python version, filename, reproduction command, observed failure, expected behavior, patch and rerun result.'][s.i]:'';
 return crumb('week/'+n,'Week '+pad(n)+' · '+u.title)+'<div class="over">'+names[s.i]+' · '+s.minutes+' min'+(s.done?' · Complete':'')+'</div>'+pageHeader(s.title,'',h(s.body))+
 '<div class="dash"><div class="pile">'+
 (p?codingPanel(p,n):'<section class="panel work">'+(first?firstSession:'<h2>'+['Source review','Implementation','Coding task','Fault isolation','Verification','Interview question'][s.i]+'</h2><p>'+h(more||workSteps[s.i])+'</p>')+
 (showCmd?(practiceFiles[n]?'<p>'+h(practiceFiles[n])+'</p>':'')+codeBox(command,'Run in your lab'):'')+
 (n===26?'<p>Use the starter kit’s local lab server. It handles POST /predict and includes a browser form. Read its README for the test contract.</p><div class="actions">'+kit+'</div>':'')+
 (n===1&&s.i===3?'<details class="hint"><summary>'+icon('light')+'Check the diagnosis after a first attempt</summary><p>The counter starts as day. The failing expression reads days, which does not exist. Use one name consistently. The corrected loop finishes on day 23.</p></details>':'')+
 (n===1&&s.i===2?'<p>Keep the unrounded height for each subsequent calculation. Explain why displaying fewer digits should leave the state unchanged.</p>':'')+
 '<div class="actions">'+sourceButton(u.files[0])+'</div></section>')+
 (s.i===0?quickGuide(k,first||repoUnits(k)[0]?.n===n):'')+
 ([0,4].includes(s.i)?labCheck(n):'')+
 '<section class="panel"><div class="over">Session evidence</div><p>'+h(first?'Record your Python version, the location of bounce.py and the two heights you expect. Save the code and failing traceback in the next sessions.':s.i===2&&n<=2?'Save the experiment and one boundary observation.':outputText[s.i])+'</p>'+finish(s)+'</section>'+note(s.id,'Save your command, expected result, actual result and commit reference. Use only sanitized notes.')+
 '</div><div class="pile">'+sourceCard(n)+'<section class="panel"><div class="eyebrow">End of week</div><p>'+h(u.proof)+'</p>'+link('week/'+n,'All sessions','textlink')+'</section>'+(s.i!==0?quickGuide(k):'')+'</div></div>'
}
function lcList(){
 return pageHeader('Coding interviews',ext(rootURL('lc')+'/tree/'+repositories.lc.sha+'/python','Python reference','btn'),'25 LeetCode problems, one per two weeks. Solve the original first, then compare your reasoning with NeetCode’s Python code. Return the following week for a changed requirement.')+
 '<div class="coursebar">'+icon('nodes')+'<b>'+drills.filter((_,i)=>state.lc[i]?.last).length+' of 25 solved independently</b>'+link('week/3','Start in week 3','textlink')+'</div>'+
 '<section class="panel sectiongap">'+drills.map((p,i)=>{let r=state.lc[i];return '<a class="row weekrow" href="#problem/'+i+'"><span class="weekno">W'+pad(p.week)+'–'+pad(p.week+1)+'</span><span class="grow"><b>#'+p.num+' · '+h(p.name)+'</b><small>'+p.topic+'</small></span>'+tag(r?.due?(r.due<=today()?'Review due':'Review '+fmt(r.due)):r?.last?'Reviewed':r?.read?'Attempted':'Open',r?.last?'green':'')+icon('right',16)+'</a>'}).join('')+'</section>'
}
function codingPanel(p,n){
 const i=drills.indexOf(p),r=state.lc[i]||{};
 return `<section class="panel work"><div class="over">Weeks ${pad(p.week)}–${pad(p.week+1)} · ${h(p.topic)}</div>
 <h2 class="spacetop">#${p.num} · ${h(p.name)}</h2><p>Open the problem in Python 3. Write a direct solution and three edge cases. Before you optimize, explain what stays true after each step. This is the invariant.</p>
 <div class="actions">${ext(lcPage(p),'Open LeetCode','btn primary')}</div>
 ${codeCheck(i)}
 <h3 class="spacetop">What to check</h3><p>${h(p.check)}</p>
 <details class="hint"><summary>${icon('book',18)} Compare with NeetCode after your attempt</summary><p>Compare your data structure, stopping condition and extra space with the repository implementation. Write down one difference. Close the solution and reconstruct it.</p>${linkFile(p.id,true)}</details>
 <h3 class="spacetop">Second week · change the requirement</h3><p>${h(p.variant)}</p>
 <div class="actions">${r.read?tag('Attempt logged','green'):btn('understood:'+i,'Log attempt','btn')}${r.last===today()?tag('Solved today','green'):r.due&&r.due>today()?tag('Review '+fmt(r.due),'green'):btn('solve:'+i,r.last?'Solved again unaided':'Solved independently','btn','check')}</div>
 <p class="sm">Independent solves schedule short reviews after 1, 3 and 7 days. Use the second study week for the variation.</p>
 ${n?link('problem/'+i,'Open coding notes','textlink'):''}</section>`
}
function problem(i){
 const p=drills[i];return crumb('leetcode','Coding interviews')+pageHeader(p.name,'',p.topic+' · Practice in Python')+
 '<div class="dash"><div class="pile">'+codingPanel(p)+note('problem-'+i,'Record your attempt, complexity, counterexample and the differences you found.')+'</div><div class="pile"><section class="panel"><h3>Calendar sessions</h3><p>On the first attempt, use an example to derive the steps. On the second attempt, change the input or contract.</p><div class="actions">'+link('lesson/'+p.week+'/2','Week '+p.week+' · Original','btn')+link('lesson/'+(p.week+1)+'/2','Week '+(p.week+1)+' · Variation','btn')+'</div></section>'+quickGuide('lc')+'</div></div>'+pager('problem',i,0,24,'problem')
}
const portfolio= [
 [8,'Python data audit','code','Build a tested report from the Practical Python datasets.',['Seven records reconcile to the checked total.','Malformed rows have explicit reasons and line numbers.','CLI behavior and exits have regression tests.','A clean checkout reproduces the result with one documented command.']],
 [20,'Regression investigation','bug','Reproduce and close a defect in the Flaskr sample application.',['A risk matrix links rules to tests.','A fresh SQL query validates persisted state.','The failing and corrected commits are identified.','The report explains customer impact, the repair and remaining risk.']],
 [30,'Automation framework','window','Test a local API and browser client in CI.',['Fixtures isolate state and clean up after a failed test.','A trace localizes HTTP and display errors independently.','Failing CI preserves a report and detects empty collections.','AI-assisted coverage is measured against deliberately seeded faults.']],
 [43,'Evaluation benchmark','chart','Compare model quality and live inference performance.',['The test set, scorer and prompt versions are frozen.','Held-out comparisons use matched examples and state their limits.','Logs separate mock data from live model measurements.','The report includes quality by slice, p50, p95, throughput and errors.']],
 [48,'Release decision','folder','Deliver the integrated local inference project.',['One command starts a reproducible test environment.','The manifest identifies the exact service, models and evidence.','A deliberately missing report prevents a release.','A reviewer can reproduce your decision and explain the rollback trigger.']]
].map(([week,name,icon,goal,checks])=>({week,name,icon,goal,checks}));
function projectPage(){
 return pageHeader('Portfolio projects',kit,'Build these in your own practice repository. The optional kit contains a local test service for week 26. Each milestone is self-reported. Save a reference to your own evidence.')+
 '<div class="cards">'+portfolio.map((p,i)=>{
 const r=state.proof[i]||{},ok=r.checks?.length===4&&r.url?.trim();
 return `<section class="panel"><div class="flex apart">${sym(p.icon,i)}${tag(ok?'Evidence logged':'Week '+p.week,ok?'green':'')}</div><h2>${p.name}</h2><p>${p.goal}</p>
 <form data-project="${i}">${p.checks.map((c,j)=>'<label class="check"><input type="checkbox" name="checks" value="'+j+'" '+(r.checks?.includes(j)?'checked':'')+'>'+h(c)+'</label>').join('')}
 <label>Evidence or commit reference<input name="url" value="${h(r.url)}" maxlength="600" placeholder="Commit, report or local file name"></label><div class="actions"><button class="btn">Save evidence</button>${link('week/'+p.week,'Open week','textlink')}</div></form></section>`
 }).join('')+'</div>'
}

const qualifies=a=>a&&skills[a.skill]&&a.marks?.length===5&&a.marks[0]===2&&a.marks.reduce((u,v)=>u+v,0)>=8&&a.fresh&&a.solo&&a.minutes>0&&a.minutes<=skills[a.skill].limit&&a.evidence?.trim()&&a.date<=today();
function level(id){
 let arr=state.attempts.filter(a=>a.skill===id),pass=arr.filter(qualifies);
 if(pass.some(x=>pass.some(y=>Math.abs(dt(x.date)-dt(y.date))>=604800000&&x.task.trim().toLowerCase()!==y.task.trim().toLowerCase())))return 4;
 if(pass.length)return 3;
 if(arr.length)return 2;
 if(units.some(u=>u.skill===id&&sessions(u.n).some(x=>x.done))||id==='dsa'&&Object.values(state.lc).some(x=>x.read))return 1;
 return 0;
}
const levels=['Not assessed','Learning','Practicing','Demonstrated','Repeated pass'];
function assessments(id){
 if(!id)return pageHeader('Skill assessments','','Try an unfamiliar task under time pressure. Record the evidence and repeat on a different prompt at least seven days later.')+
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
 <div class="pile"><section class="panel"><h3>Assessment setup</h3><p>Use the timer or enter your own measured time. Stay on this screen while timing. The kit provides the sample service used by API and UI prompts.</p><div class="actions">${kit}</div><br>${link('week/'+(goalWeeks[k.id]),'Review week '+(goalWeeks[k.id]),'textlink')}</section>
 <section class="panel"><h3>Attempt history</h3>${arr.length?arr.map(a=>'<div class="attempt">'+tag(qualifies(a)?'Pass':'Practice',qualifies(a)?'green':'')+'<p><b>'+h(a.task)+'</b><br>'+h(a.date)+' · '+a.minutes+' min · '+a.marks.reduce((x,y)=>x+y,0)+'/10</p><p>'+h(a.evidence)+'</p><p>'+h(a.reflection)+'</p>'+btn('delete:'+a.i,'Delete entry','textlink')+'</div>').join(''):'<p>No attempts recorded yet.</p>'}</section></div></div>`
}
function books(){
 let topics=['Recommended',...new Set(shelf.map(s=>s[2])),'Field guides'],idx=ui.filter||0;
 let list=idx===0?[0,1,3,4,6].map(i=>shelf[i]):idx===topics.length-1?Object.values(references).filter(x=>typeof x[0]==='string').map(([t,u,d])=>[t,'Technical reference','','Docs',u,d]):shelf.filter(s=>s[2]===topics[idx]);
 return pageHeader('Reading list','','Optional books and documentation to use alongside the assigned source files.')+
 '<div class="actions filters">'+topics.map((x,i)=>btn('filter:'+i,x,'choice '+(i===idx?'chosen':''))).join('')+'</div><div class="cards sectiongap">'+list.map(([t,a,category,type,u,d])=>{
 let custom=Object.values(references).find(x=>typeof x[0]==='number'&&shelf[x[0]][0]===t);
 return '<section class="panel"><span class="over">'+h(type)+' · '+h(a)+'</span><h3>'+h(t)+'</h3><p>'+h(custom?custom[1]:d)+'</p>'+ext(u,'Open resource')+'</section>'
 }).join('')+'</div>'
}
const eachSession=()=>Array.from({length:56},(_,i)=>sessions(i+1)).flat();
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
 '<section class="panel cal"><div class="paneltop"><h2>'+fmt(first,{month:'long',year:'numeric'})+'</h2><div class="flex">'+btn('month:-1','','iconbtn','left','aria-label="Previous month"')+btn('month:0','Today','btn quiet')+btn('month:1','','iconbtn','right','aria-label="Next month"')+'</div></div><div class="calgrid">'+names.map(x=>'<b>'+x+'</b>').join('')+days+'</div><div class="actions">'+btn('ics:8','First 8 weeks','btn','download')+btn('ics:52','Core calendar','btn','download')+btn('ics:56','Include extension','btn','download')+'</div><p class="sm">Download one calendar (.ics). Sessions begin at 19:30 on weekdays and 09:00 on Saturdays. Importing overlapping calendars may cause duplicates.</p></section>';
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
  lines.push('BEGIN:VEVENT','UID:sdet-repo-'+state.start+'-'+s.id+'@sdet.study','DTSTAMP:'+now,'DTSTART:'+stamp(d),'DTEND:'+stamp(new Date(+d+60000*s.minutes)),'SUMMARY:'+clean('W'+pad(s.n)+' · '+(weekTitle(s.n)+' / '+s.title)),'DESCRIPTION:'+clean(s.body+'\n'+sourceURL(s.i===2&&drillFor(s.n)?drillFor(s.n).id:units[s.n-1].files[0])+'\n'+location.href.split('#')[0]+'#'+s.link),'END:VEVENT');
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
 <section class="panel sectiongap"><h2>Previous edition</h2><p>The repository curriculum has a separate checklist. Open the previous edition on the same browser and device to read your saved sessions or import its backup.</p><div class="actions"><a class="btn" href="previous.html">Open previous edition</a><a class="textlink" href="previous.html#settings">Previous backups</a></div></section>
 ${ar?'<section class="panel sectiongap"><h2>Mastery Edition archive</h2><p>Earlier attempts, provisional levels and week stages are preserved for reference.</p>'+btn('archive','Download original records','btn','download')+'<details class="hint"><summary>View previous records</summary><pre>'+h(JSON.stringify(ar,null,2))+'</pre></details></section>':''}`;
}
function safeState(v){
 const validDate=s=>typeof s==='string'&&/^20\d\d-\d\d-\d\d$/.test(s)&&daykey(dt(s))===s;
 const str=x=>typeof x==='string',num=(x,a,b)=>Number.isInteger(x)&&x>=a&&x<=b;
 const dict=(x,fn)=>x&&typeof x==='object'&&!Array.isArray(x)&&Object.entries(x).every(([k,y])=>!['__proto__','constructor','prototype'].includes(k)&&fn(y,k));
 if(!v||v.schema!=='sdet-repositories-1'||!validDate(v.start)||weekday(v.start)!==0||!validDate(v.target)||!dict(v.notes,str)||!dict(v.done,(b,k)=>b===true&&/^\d{1,2}-[0-5]$/.test(k)&&sessionsForId(k))||
 !dict(v.lc,(r,k)=>num(+k,0,24)&&r&&(!r.last||validDate(r.last))&&(!r.due||validDate(r.due))&&(!r.round||num(r.round,1,10000)))||
 !dict(v.proof,(r,k)=>num(+k,0,4)&&r&&str(r.url)&&Array.isArray(r.checks)&&new Set(r.checks).size===r.checks.length&&r.checks.every(x=>num(x,0,3)))||
 !Array.isArray(v.attempts)||!v.attempts.every(a=>a&&str(a.skill)&&Object.hasOwn(skills,a.skill)&&validDate(a.date)&&a.date<=today()&&str(a.task)&&a.task.trim()&&str(a.reflection)&&str(a.evidence)&&num(a.minutes,1,9999)&&Array.isArray(a.marks)&&a.marks.length===5&&a.marks.every(m=>num(m,0,2))&&typeof a.fresh==='boolean'&&typeof a.solo==='boolean'))return false;
 return true
}
function sessionsForId(k){let [n,i]=k.split('-').map(Number);return n>=1&&n<=56&&i<6}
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
 }catch{toast('Unable to import this file. For an older SDET Lab backup, open Previous backups below.')}
}
function render(keep=false){
 let hash=location.hash.slice(1)||'home';
 if(!keep||hash!==active){ui={};clearInterval(tick);tick=null;active=hash}
 let [page,arg,j]=route=hash.split('/'),n=Number(arg),ok=Number.isInteger(n)&&n>=1&&n<=56;
 currentPage=page;
 document.body.classList.remove('menuopen');
 let pageMap={home,topics,role:topics,path:curriculum,python:curriculum,calendar,projects:projectPage,leetcode:lcList,repos,repo:()=>Object.hasOwn(repositories,arg)?repoPage(arg):repos(),books,settings,assess:()=>assessments(Object.hasOwn(skills,arg)?arg:null),week:()=>ok?weekPage(n):curriculum(),lesson:()=>ok&&Number.isInteger(+j)&&sessions(n)[+j]?lesson(sessions(n)[+j]):home(),problem:()=>Number.isInteger(n)&&drills[n]?problem(n):lcList()};
 shell(({week:'path',lesson:'path',repo:'repos',role:'topics',problem:'leetcode',python:'path'})[page]||page);
 root.innerHTML=Object.hasOwn(pageMap,page)?pageMap[page]():home();
 document.title=$('h1').textContent+' · SDET Lab';
 if(!keep){window.scrollTo(0,0);root.focus({preventScroll:true})}
 if(!keep&&page==='path'&&arg&&+arg>0)document.getElementById('stage-'+Number(arg))?.scrollIntoView();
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
 case 'understood':(state.lc[n]??={}).read=true;save();toast('Attempt logged. Try again without notes.');break;
 case 'solve':{let r=state.lc[n]??={};if(r.last===today()||r.due>today())return;
 r.last=today();r.read=true;r.round=(r.round||0)+1;r.due=r.round<=3?add(today(),[1,3,7][r.round-1]):null;save();toast('Practice day recorded.');break}
 case 'filter':ui.filter=n;break;
 case 'month':{let m=dt(month+'-01');m.setUTCMonth(m.getUTCMonth()+n);month=(n?daykey(m):today()).slice(0,7);break}
 case 'ics':download(makeICS(n),'sdet-'+n+'-weeks.ics','text/calendar');return;
 case 'export':download(JSON.stringify(state,null,2),'sdet-repositories-'+today()+'.json','application/json');return;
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
 for(const form of document.querySelectorAll('form[data-project]')){
 let data=new FormData(form);
 state.proof[form.dataset.project]={url:String(data.get('url')||'').trim(),checks:data.getAll('checks').map(Number)}
 }
 save();render(true);toast('Project evidence saved.')
 }
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.body.classList.remove('menuopen')});

document.addEventListener('input',e=>{
 if(e.target.id!=='findrepo')return;
 const q=e.target.value.trim().toLowerCase();let count=0;
 document.querySelectorAll('[data-search]').forEach(c=>{
 c.hidden=!c.dataset.search.includes(q);if(!c.hidden)count++
 });
 $('#repoempty').hidden=count>0;
});
window.addEventListener('hashchange',()=>render());
render();
