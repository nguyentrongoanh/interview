'use strict';
const $=s=>document.querySelector(s), root=$('#main');
const h=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Ho_Chi_Minh',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const dt=day=>new Date(day+'T00:00:00Z'), daykey=d=>d.toISOString().slice(0,10);
const add=(day,n)=>daykey(new Date(+dt(day)+86400000*n)), weekday=day=>(dt(day).getUTCDay()+6)%7;
const fmt=(day,opts={month:'short',day:'numeric'})=>dt(day).toLocaleDateString('vi-VN',{...opts,timeZone:'UTC'});
const pad=n=>String(n).padStart(2,'0');
const start=add(today(),-weekday(today()));

const empty=()=>({schema:'ai-sdet-2026-v1',start,target:add(start,362),done:{},notes:{},attempts:[],proof:{},lc:{},quiz:{},archive:null});
const key='ai-sdet-2026-v1';
let local=true,state=empty(),oldPlan=false;
try{
 let raw=localStorage.getItem(key);
 oldPlan=!!localStorage.getItem('sdet-repositories-1');
 if(raw){
 let parsed=JSON.parse(raw);
 if(!safeState(parsed))throw new Error('bad backup');
 state=parsed;
 }
}catch{local=false}
let noticeTimer;
function toast(msg){let e=$('#notice');e.textContent=msg;e.classList.add('on');clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>e.classList.remove('on'),3600)}
function save(){if(!local)return;try{localStorage.setItem(key,JSON.stringify(state))}catch{local=false;toast('Không lưu được trên máy. Hãy xuất bản sao trước khi rời trang.')}}
const go=(hash)=>{if(location.hash==='#'+hash)render();else location.hash=hash};
const link=(hash,label,cls='',ic='')=>'<a class="'+cls+'" href="#'+hash+'">'+(ic?icon(ic,18):'')+label+'</a>';
const btn=(action,label,cls='btn',ic='',more='')=>'<button type="button" data-action="'+action+'" class="'+cls+'" '+more+'>'+(ic?icon(ic,17):'')+label+'</button>';
const ext=(url,label,cls='textlink')=>'<a href="'+h(url)+'" class="'+cls+'" rel="noopener noreferrer" target="_blank">'+h(label)+'</a>';
const tag=(s,c='')=>'<span class="tag '+c+'">'+s+'</span>';
const sym=(ic,n=0)=>'<span class="sym c'+(n%6)+'">'+icon(ic)+'</span>';
const kit='<a class="btn" href="sdet-lab.zip" download>'+icon('download',17)+'Lab API và UI (.zip)</a>';
const crumb=(route,title)=>link(route,title,'crumb','left');
const brand='<a href="#home" class="brand"><img src="mark.svg" width="33" height="33" alt=""><span>SDET Lab<small>NVIDIA × AI Engineering</small></span></a>';

const heads=[['home','Tổng quan','home'],['topics','Chuẩn năng lực','target'],['path','Lộ trình','roadmap'],['calendar','Lịch học','calendar'],['divider','Thực hành'],['leetcode','LeetCode','nodes'],['projects','Hồ sơ dự án','folder'],['assess','Đánh giá','badge'],['repos','Kho mã nguồn','branch'],['books','Tài liệu','book']];
const names=['T2','T3','T4','T5','T6','T7','CN'];
let currentPage='home',route=[],month='',ui={},active='',tick;
function shell(page){
 let nav=heads.map(([id,label,ic])=>id==='divider'?'<div class="eyebrow">'+label+'</div>':'<a href="#'+id+'" '+(id===page?'aria-current="page"':'')+'>'+icon(ic,19)+label+'</a>').join('');
 $('#side').innerHTML=brand+'<nav>'+nav+'</nav><div class="sbase"><a href="#settings">'+icon('sliders',19)+'Cài đặt và sao lưu</a><div class="sync">'+icon('save',15)+(local?'Lưu trên máy này':'Chỉ lưu tạm')+'</div></div>';
 $('#mobile').innerHTML=brand+btn('menu','','iconbtn','menu','aria-label="Mở menu"');
}
const datestr=()=>fmt(today(),{weekday:'short',year:'numeric',day:'numeric',month:'short'});
const pageHeader=(title,other='',desc='')=>'<header><div><h1>'+h(title)+'</h1>'+(desc?'<p>'+desc+'</p>':'')+'</div>'+other+'</header>';
const note=(id,txt='Ghi điều cần nhớ')=>'<section class="panel notes"><div class="flex apart"><h3>Ghi chú</h3><span class="muted sm" id="autosave">'+(local?'Tự lưu':'Chỉ lưu tạm')+'</span></div><textarea aria-label="Ghi chú" data-note="'+id+'" maxlength="8000" placeholder="'+h(txt)+'">'+h(state.notes[id])+'</textarea></section>';
function sessionList(n){
 let list=sessions(n),nextid=list.find(s=>!s.done)?.id;
 return list.map((s,i)=>'<a class="row lessonrow '+(s.done?'completed':'')+'" href="#'+s.link+'"><span class="day">'+names[s.d]+'</span>'+sym(s.done?'check':s.ic,s.done?2:[0,1,3,4,2,5][i])+'<span class="grow">'+h(s.title)+(nextid===s.id?' <span class="tinyind" title="Tiếp theo"></span>':'')+'</span><span class="time">'+s.minutes+' phút</span>'+icon('right',16)+'</a>').join('')
}
function pager(route,n,min,max,word){
 return '<div class="pager">'+(n>min?link(route+'/'+(n-1),word+' trước','btn'):'<span></span>')+(n<max?link(route+'/'+(n+1),word+' sau','btn'):'')+'</div>';
}
function codeBox(s,label='Python'){
 return '<div class="code"><div class="codehead">'+icon('code',16)+h(label)+'</div><pre><code>'+h(s)+'</code></pre></div>'
}
const distinct=a=>[...new Set(a)];
const weekRepos=n=>distinct(labs[n-1].ids.map(repoKey));
const repoUnits=k=>labs.filter(u=>weekRepos(u.n).includes(k));
const lcPage=d=>'https://leetcode.com/problems/'+d.slug+'/';
const repoTag=k=>link('repo/'+k,h(repositories[k].name),'repotag','branch');
const scoreLabel=n=>sessions(n).filter(x=>x.done).length;
const githubMark='<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.82-.26.82-.58v-2.1c-3.34.74-4.04-1.42-4.04-1.42-.55-1.39-1.34-1.76-1.34-1.76-1.1-.75.08-.74.08-.74 1.2.09 1.84 1.25 1.84 1.25 1.08 1.85 2.82 1.32 3.51 1 .1-.78.42-1.31.77-1.61-2.66-.3-5.46-1.34-5.46-5.95 0-1.31.46-2.39 1.24-3.24-.13-.31-.54-1.53.11-3.2 0 0 1.01-.32 3.3 1.24A11.4 11.4 0 0 1 12 6.4c1.02 0 2.04.14 3 .4 2.29-1.56 3.3-1.24 3.3-1.24.65 1.67.24 2.89.12 3.2.77.85 1.24 1.93 1.24 3.24 0 4.63-2.8 5.64-5.47 5.94.43.37.81 1.1.81 2.23v3.15c0 .32.22.7.83.58A12 12 0 0 0 12 .5Z"/></svg>';
glyphs.branch='M6 3v12M6 15a3 3 0 1 0 .01 6 3 3 0 0 0 0-6ZM18 3a3 3 0 1 0 .01 6 3 3 0 0 0 0-6ZM18 9Q18 18 9 18';
const linkFile=(id,full=false)=>{
 let k=repoKey(id),p=sourcePath(id),name=p.split('/').pop();
 return '<a class="source" href="'+sourceURL(id)+'" target="_blank" rel="noopener noreferrer">'+icon(p.endsWith('.md')||p.endsWith('.rst')?'book':p.endsWith('.csv')||p.endsWith('.sql')?'data':'code',17)+'<span class="grow"><b>'+h(name)+'</b><small>'+h((full?repositories[k].name+' / ':'')+(p.split('/').slice(0,-1).join('/')||'Thư mục gốc'))+'</small></span>'+icon('right',15)+'</a>'
};
function sourceCard(n){
 const u=labs[n-1];
 return '<section class="panel sourcebox"><div class="paneltop"><h2>Mã nguồn tuần này</h2>'+githubMark+'</div>'+weekRepos(n).map(k=>'<div class="repocap">'+repoTag(k)+'<span class="revision">'+repositories[k].sha.slice(0,7)+'</span></div>'+u.ids.filter(id=>repoKey(id)===k).map(id=>linkFile(id)).join('')).join('')+'</section>';
}
function quickGuide(k,expanded=false){
 const [name,desc,setup,cmd]=guides[k],repo=repositories[k],clone=['pytest','flask','pw','docker','torch'].includes(k);
 const commands=clone?'git clone '+rootURL(k)+'.git\ncd '+repo.name.split('/').pop()+'\ngit switch -c sdet-practice '+repo.sha+'\n'+cmd:cmd;
 return '<details class="panel block setup" '+(expanded?'open':'')+'><summary>'+icon('terminal')+'<span class="grow"><span class="over">'+h(name)+'</span><strong>Thiết lập và lệnh mẫu</strong></span>'+icon('right',17)+'</summary><p>'+h(setup)+'</p>'+(commands?codeBox(commands,'Terminal'):'')+
 (k==='api'?'<p>'+ext(rootURL(k)+'/tree/'+repo.sha+'/docs_src/app_testing/app_b','Mở thư mục app_b')+'</p>':'')+
 (k==='py'?'<p>Chỉ clone một lần. Làm bài của David Beazley trong practical-python/Work. Làm bài log dự đoán trong thư mục ai-sdet.</p>':'')+'</details>'
}


const kitAI='<a class="btn" href="ai-sdet.zip" download>'+icon('download',17)+'Lab Python (.zip)</a>';
const mini=(r,t,ic='right')=>link(r,t,'textlink',ic);
const groupName=i=>i<12?'Tháng '+pad(i+1):'Tự chọn';
const wk=n=>'Tuần '+pad(n), weekDate=n=>add(state.start,(n-1)*7),weekTitle=n=>labs[n-1].title;
const needReview=p=>state.lc[p.num]?.due&&state.lc[p.num].due<=today();
const taskFor=num=>tasks.find(x=>x.num===num);
const verifyCount=n=>sessions(n).filter(s=>s.done).length;
const extraLinks=n=>n>=53?[5,9]:n>=49?[0,10]:n>=46?[1,2,3]:n>=44?[4,5,6]:n>=40?[3,7,8]:n>=38?[6,8]:n>=35?[5,9]:n>=31?[9]:n>=27?[1,6]:n===21?[8]:[];
const assigned=n=>weekProblems[n-1]||[];

const prep={
 1:['Gõ lại first.py mà không nhìn mẫu. Thử một danh sách rỗng, một dự đoán đúng bằng 0 và một dự đoán sai.','Vẽ bảng mỗi dòng gồm expected, actual, correct và wrong. Viết một câu giải thích điều kiện rẽ nhánh.'],
 2:['Viết hàm normalize(" a ,0") và kiểm tra ba trường hợp thiếu dữ liệu. Dùng danh sách, split và strip trước khi đổi kiểu.','Đọc lại một dòng không hợp lệ và giải thích vì sao cần kiểm tra rỗng trước khi ép kiểu.'],
 53:['Viết hàm chọn device theo danh sách có sẵn, test fallback và trạng thái bỏ qua.','Giải thích vì sao một lần chạy CPU không xác minh được thiết bị khác.'],
 54:['Tính sai số lớn nhất của hai vector. Kiểm tra số gần 0 và NaN trước khi so tolerance.','Bảo vệ ngưỡng sai số bằng một ví dụ có hai nhãn gần bằng nhau.'],
 55:['Mô phỏng chỉ số theo block và thread. Viết assert cho 255, 256 và 257 phần tử.','Trình bày ảnh hưởng của kích thước block và kiểm tra biên.'],
 56:['Đối chiếu kết quả nhân ma trận bất đối xứng với một cài đặt CPU độc lập.','Nêu số đo bạn còn thiếu để kết luận về tăng tốc.']
};
function sessions(n){
 const u=labs[n-1],nums=assigned(n),p=taskFor(nums[0]),b=taskFor(nums[1]),part=pathways[u.part],finalWeek=n===part[1];
 const first=p?'Tự giải #'+p.num+' bằng Python trong 45 phút. Dùng 30 phút còn lại thử thêm một biên và quay lại lab.':prep[n][0];
 const second=b?'Dành 45 phút cho #'+b.num+'. ':p?(finalWeek?'Dành 45 phút cho đề tự thi của tháng hoặc làm lại #'+p.num+' không xem mẫu. ':'Dành 45 phút cho biến thể #'+p.num+' không xem mẫu. '):prep[n][1]+' ';
 const titles=[n===1?'Cài đặt và đọc log mẫu':'Đọc mã và dự đoán',n===1?'Viết bộ đếm bằng Python':'Viết phiên bản đầu',p?'#'+p.num+' · '+p.name:'Tự viết và kiểm tra',n===1?'Tìm lỗi mà tổng số che mất':'Tái hiện và cô lập lỗi','Đối chiếu kết quả',b?'#'+b.num+' · Phỏng vấn':finalWeek?'Bảo vệ kết quả tháng':'Biến thể và phỏng vấn'];
 const bodies=[u.concept,u.build,first,u.fault,u.proof,second+'Dành 30 phút giải thích bằng tiếng Anh. '+u.oral];
 return titles.map((title,i)=>({n,i,d:i,id:n+'-'+i,title,body:bodies[i],ic:['book','code','nodes','bug','badge','mic'][i],minutes:75,problem:i===2?nums[0]:i===5?(nums[1]||nums[0]):null,date:add(weekDate(n),i),done:!!state.done[n+'-'+i],link:'lesson/'+n+'/'+i}))
}
function next(){
 for(let n=1;n<=52;n++){let s=sessions(n).find(s=>!s.done);if(s)return s}
 return null
}
function standardLinks(ids){
 return '<details class="panel block sources"><summary>'+icon('book')+'<b class="grow">Tài liệu tham chiếu</b>'+icon('right')+'</summary>'+ids.map(i=>'<div class="refitem">'+ext(standards[i][1],standards[i][0])+'<p class="sm">'+h(standards[i][2])+'</p></div>').join('')+'</details>';
}
function home(){
 const s=next(),n=s?.n||52,u=labs[n-1],i=u.part,count=Object.keys(state.done).filter(id=>+id.split('-')[0]<=52).length;
 const due=tasks.filter(needReview),solved=tasks.filter(p=>state.lc[p.num]?.last).length;
 return pageHeader('NVIDIA SDET × AI Engineering',link('calendar',datestr(),'date','calendar'))+
 `<section class="hero coursehero">${silicon()}<div class="herotext"><div class="eyebrow"><i></i>${groupName(i)}<b>·</b>${wk(n)} / 52</div>
 <h2>${s?h(u.title):'Đánh giá hồ sơ kỹ thuật'}</h2>
 <p>${s?names[s.i]+' · '+h(s.title)+' · 75 phút':'Đã ghi nhận 312 buổi. Kiểm tra các kỹ năng cần thi lại.'}</p>
 <div class="actions">${link(s?s.link:'projects',s?(count?'Tiếp tục học':'Bắt đầu buổi 1'):'Xem dự án','btn primary','play')}${link('week/'+n,'Xem bài tuần này','quietlink')}</div></div></section>
 <div class="rail">${[['path',count+' / 312','buổi đã học','roadmap'],['leetcode',solved+' / 80',due.length?due.length+' bài đến hạn ôn':'bài tự giải','nodes'],['projects',pathways.slice(0,12).filter((_,j)=>projectLevel(j)>=4).length+' / 12','dự án đạt mức 4+','folder']].map(([r,a,b,ic])=>link(r,icon(ic,21)+'<span><b>'+a+'</b><small>'+b+'</small></span>','railitem')).join('')}</div>
 <div class="dash"><section class="panel"><div class="paneltop"><div><h2>Lịch tuần ${pad(n)}</h2><div class="sm muted">${fmt(weekDate(n))} – ${fmt(add(weekDate(n),5))}</div></div>${mini('calendar','Lịch học','calendar')}</div>${sessionList(n)}
 <div class="foot"><div class="track"><i style="width:${scoreLabel(n)*100/6}%"></i></div>${scoreLabel(n)} / 6 buổi</div></section>
 <div class="pile"><section class="panel outcome"><div class="eyebrow">${icon('target',17)} Đầu ra tuần này</div><p>${h(u.proof)}</p>${mini('project/'+i,'Hồ sơ tháng '+(i+1))}</section>
 <section class="panel"><h2>${Object.keys(state.quiz).length===8?'Kết quả đầu vào':'Kiểm tra đầu vào'}</h2><p>8 tình huống từ Python đến vận hành AI. Xem phần cần ưu tiên trước khi chọn điểm bắt đầu.</p><div class="actions">${link('entry','Mở bài kiểm tra','btn','badge')}${mini('topics','Chuẩn năng lực')}</div></section>
 ${oldPlan?'<section class="panel"><h3>Bạn đã học bản trước?</h3><p>Tiến độ cũ nằm ở giáo trình 16 repo trên trình duyệt này.</p><a class="textlink" href="repository-edition.html">Mở bản trước</a></section>':''}
 </div></div>
 <section class="panel sectiongap"><div class="paneltop"><h2>12 tháng thực hành</h2>${mini('path','Toàn bộ lộ trình')}</div>
 ${pathways.map(([a,b,t,d,g],j)=>link('path/'+j,sym(d,j)+'<span class="grow"><b>'+t+'</b><small>'+g+'</small></span><span class="weekno">'+(j===12?'GPU · ':'')+pad(a)+'–'+pad(b)+'</span>'+icon('right',16),'row stageitem')).join('')}</section>`
}
function weekRow(u){
 let done=scoreLabel(u.n);
 return link('week/'+u.n,'<span class="weekno">T'+pad(u.n)+'</span><span class="grow"><b>'+h(u.title)+'</b><small>'+h(weekRepos(u.n).map(k=>repositories[k].name.split('/').pop()).join(' · '))+'</small></span>'+tag(done+' / 6',done===6?'green':'')+icon('right',16),'row weekrow')
}
function curriculum(){
 let idx=pathways[Number(route[1])]?Number(route[1]):labs[(next()?.n||52)-1].part;
 return pageHeader('Lộ trình 52 tuần',link('calendar','Tải lịch học','btn','calendar'),'6 buổi × 75 phút mỗi tuần, khoảng 390 giờ chính. Chủ nhật để nghỉ hoặc bù bài. 4 tuần GPU mở rộng được tính riêng.')+
 `<div class="pile"><div class="coursebar">${mini('topics','Yêu cầu và minh chứng','target')}${mini('entry','Đánh giá đầu vào','badge')}${mini('repos','20 kho GitHub','branch')}</div>
 ${advancedList()}${pathways.map(([a,b,t,ic,g,pr],i)=>`<details id="stage-${i}" class="panel block" ${idx===i?'open':''}><summary>${sym(ic,i)}<span class="grow"><span class="over">${groupName(i)} · Tuần ${a}–${b}</span><strong>${t}</strong></span>${icon('right',17)}</summary><p>${g}</p><p class="stagegoal"><b>Dự án</b> · ${pr}</p>${labs.slice(a-1,b).map(weekRow).join('')}<div class="actions">${link('project/'+i,'Tiêu chí dự án','btn','folder')}${mini('assess/'+focusKeys[i],'Đề thi tháng','badge')}</div></details>`).join('')}</div>`
}
function topics(){
 return pageHeader('Chuẩn năng lực',ext(standards[0][1],'Xem JD NVIDIA','btn'),'SWQA Test Developer Engineer · TP.HCM · JR2029943')+
 `<div class="pile"><section class="panel"><h2>Phạm vi ứng tuyển</h2><p>Vị trí tham chiếu yêu cầu từ 2 năm QA và bằng phù hợp hoặc kinh nghiệm tương đương về CS, EE, CE. Chuẩn bị một ví dụ công việc có thể xác minh cho từng năng lực. Trình bày rõ đóng góp cá nhân và phần có AI hỗ trợ.</p>
 <p>Nhóm AI Engineer tham khảo Google Cloud và Microsoft Learn. Mốc tuần và thang đánh giá do giáo trình đề xuất, không phải tiêu chí chấm tuyển dụng của NVIDIA.</p></section>
 ${['NVIDIA','AI Engineer','Phỏng vấn','Lợi thế'].map((label,i)=>`<section class="panel"><h2>${['Yêu cầu từ JD','AI Engineer ứng dụng','Luyện phỏng vấn','Điểm cộng cho hồ sơ'][i]}</h2>${requirements.filter(r=>r[0]===label).map(([k,t,desc,ns,id])=>`<div class="requirement"><h3>${t}</h3><p>${desc}</p><div class="repolist">${ns.map(n=>link('week/'+n,wk(n),'tag green')).join('')}${mini(id==='dsa'?'leetcode':'assess/'+id,id==='dsa'?'Luyện code':'Xem đề thi')}</div></div>`).join('')}</section>`).join('')}
 ${advancedList()}${standardLinks([0,1,2,3,10])}</div>`
}
function entry(){
 const len=Object.keys(state.quiz).length,wrong=diagnostics.filter((q,i)=>state.quiz[i]!==q[3]),n=wrong[0]?.[5];
 return crumb('home','Tổng quan')+pageHeader('Bài kiểm tra đầu vào',tag(len+' / 8'),'Chọn một đáp án cho mỗi tình huống. Kết quả giúp định hướng ôn tập. Hãy tự viết code để kiểm tra năng lực thực hành.')+
 `<div class="pile">${len===8?`<section class="panel outcome"><h2>Đúng ${8-wrong.length} / 8 câu</h2><p>${n?'Ưu tiên phần '+wrong[0][0]+' rồi so với các bài chưa vững bên dưới.':'Hoàn thành một bài Python có bấm giờ trước khi quyết định học nhanh hơn.'}</p><div class="actions">${link(n?'week/'+n:'assess/python',n?'Ôn tuần '+n:'Thi Python','btn primary') }${btn('quizReset','Làm lại','btn')}</div></section>`:''}
 ${diagnostics.map(([topic,q,opts,j,why,w],i)=>`<section class="panel"><div class="over">${pad(i+1)} · ${topic}</div><h3>${q}</h3>${opts.map((a,k)=>`<label class="check"><input type="radio" data-quiz="${i}" name="q${i}" value="${k}" ${state.quiz[i]===k?'checked':''} ${state.quiz[i]!==undefined?'disabled':''}>${h(a)}</label>`).join('')}${state.quiz[i]!==undefined?`<p class="stagegoal"><b>${state.quiz[i]===j?'Chính xác.':'Đáp án đúng là “'+opts[j]+'”.'}</b> ${why}</p>${mini('week/'+w,wk(w))}`:''}</section>`).join('')}
 <div class="actions">${len===8?link('entry','Xem kết quả','btn primary'):mini('week/1','Học từ tuần 1')}${len?btn('quizReset','Làm lại','btn'):''}</div></div>`
}


const predictions=n=>`<section class="panel checkcard"><div class="over">Tự kiểm tra · ${wk(n)}</div><h3>${h(labs[n-1].ask)}</h3><details class="hint"><summary>${icon('light',17)} Kiểm tra lập luận</summary><p>${h(labs[n-1].answer)}</p></details></section>`;
const guideByWeek={
 1:'python3 --version\ngit --version\npython3 baseline.py\npython3 check.py baseline',
 2:'python3 -i first.py',3:'python3 pcost.py',4:'python3 check.py audit',5:'python3 -m venv .venv\nsource .venv/bin/activate\npython -m pip install -e .\npython -m unittest discover -v',
 6:'python3 generate.py 10000 10 > small.jsonl\npython3 generate.py 100000 10 > repeat.jsonl\npython3 generate.py 100000 100000 > distinct.jsonl',
 7:'python3 -m unittest discover -v',8:'python3 -m auditlab --help\ngit diff --staged\ngit log --oneline',9:'pwd\nid\nfind . -name "*.jsonl" -print\nset -o pipefail',
 10:'python3 server.py\n# Terminal khác\ncurl -v http://127.0.0.1:8766/health\ncurl -i http://127.0.0.1:8766/missing\ncurl --max-time 0.1 http://127.0.0.1:8766/slow',
 11:'python3 -m cProfile -s cumulative compare.py',12:'python3 -m pip install httpx\npython3 server.py\n# Terminal khác, sau khi tạo client.py\npython3 client.py',13:'python3 -m unittest -v test_client',
 14:'python3 -c "import sqlite3; print(sqlite3.sqlite_version)"',15:'python -m pip install fastapi httpx pytest uvicorn\npython -m pytest app_b/test_main.py -v',16:'python -m pytest tests/test_blog.py -v',17:'python -m pytest -k pagination -vv',18:'python -m pytest tests/test_math.py tests/test_accum.py -v',19:'python -m pytest -k contract -vv',20:'python -m pip install pytest-xdist\npython -m pytest -n 2 -vv',21:'python -m pip install coverage\npython -m coverage run --branch -m pytest\npython -m coverage report -m',22:'python -m pytest mvctests/test_new_todo.py --tracing retain-on-failure',
 23:'python3 service.py --mode clean\n# Dừng bằng Ctrl+C trước khi chuyển mode\npython3 service.py --mode threshold\npython3 service.py --mode stale',
 24:'docker compose config\ndocker compose up -d --build\ndocker compose ps\ndocker compose logs api',25:'python -m pytest -q --junitxml=report.xml',26:'git log --oneline -n 5\npython -m pytest --durations=10',
 27:'python -m pip install numpy scikit-learn matplotlib\npython -c "from sklearn.datasets import load_digits; print(load_digits().images[:12].shape)"',
 28:'python plot_digits_classification.py',29:'python plot_precision_recall.py',30:'python -m pip install scipy\npython -m pytest -k paired -v',
 31:'python -m pip install torch\npython -c "import torch; w=torch.tensor(1., requires_grad=True); ((2*w-4)**2).backward(); print(w.grad)"',
 32:'python -m pip install torch scikit-learn\npython train.py',33:'python -m pytest -k checkpoint -v',34:'python -m pip install torch transformers\npython -c "import torch; print(torch.nn.Embedding(32,8)(torch.zeros(2,12,dtype=torch.long)).shape)"',35:'python -m pytest -k attention -v',
 36:'ollama list\nollama --version',37:'ollama ps',38:'lm-eval ls tasks',39:'python3 check.py grade\nnpx promptfoo eval -c local.yaml --no-cache',
 40:'python -m pip install scikit-learn\npython -c "from sklearn.feature_extraction.text import TfidfVectorizer; print(TfidfVectorizer().fit_transform([\'qa lab\',\'qa event\']).shape)"',
 41:'python -m pip show mcp',42:'python -m pytest -k trace -v',43:'python -m pytest -k privacy -v',44:'ollama list\naiperf profile --help',45:'python3 benchmark.py --help',46:'mlflow ui --host 127.0.0.1 --port 5001',47:'docker compose config\ndocker compose up -d --build\ndocker compose ps',48:'docker compose logs --tail 50\ndocker compose ps',49:'python3 generate.py 10000 100 > practice.jsonl',
 50:'docker compose ps\ndocker compose logs --tail 50',51:'python -m pytest --collect-only -q',52:'git status --short\ngit rev-parse HEAD\npython -m pytest -q --junitxml=report.xml',53:'python -c "import torch; print(torch.__version__, torch.cuda.is_available())"',54:'python -m pytest -k tolerance -v',55:'python3 simulate.py',56:'python3 reference.py'
};
function setup(n){
 const desc=n===1?'Tải và giải nén bộ lab Python. Trong Terminal mở thư mục ai-sdet, chạy từng dòng bên dưới. Dùng Python 3.12 và Git. Kết quả đầu là (2, 1), sau đó 3 test OK.':n===3?'Tạo pcost.py trong Work của Practical Python. Xem thiết lập repo và các file dữ liệu ở dưới.':n===23||n===45?'Chạy trong thư mục sdet-lab đã giải nén. File README hướng dẫn mẫu local.':([4,6,10,12,39,49].includes(n)?'Bắt đầu trong thư mục ai-sdet đã giải nén. '+(n===39?'Chạy Promptfoo riêng trong thư mục có local.yaml. ':''):'Dùng thư mục thực hành của tuần và môi trường riêng nếu cần. ')+'Các tên file hoặc test bạn tự viết là ví dụ. Đổi theo project của bạn trước khi chạy.';
 return `<section class="panel"><h3>${n===1?'Bắt đầu trên Mac hoặc Linux':'Lệnh thực hành'}</h3><p>${desc}</p>
 ${n===1?'<p>Nếu chưa có công cụ, cài '+ext('https://www.python.org/downloads/','Python')+' và '+ext('https://git-scm.com/downloads','Git')+'. Có thể gõ cd và một dấu cách, kéo thư mục đã giải nén vào Terminal rồi nhấn Enter.</p>':''}
 <div class="actions">${[1,2,4,5,6,7,8,9,10,11,12,13,39,49].includes(n)?kitAI:''}${[23,44,45].includes(n)?kit:''}</div>
 ${codeBox(guideByWeek[n], 'Terminal · '+wk(n))}
 ${n===1?'<details class="hint"><summary>Khởi tạo Git cho thư mục lab riêng</summary><p>Thực hiện một lần trong thư mục ai-sdet mới giải nén, bên ngoài các repo đang dùng. Chỉ thêm các file bạn đã xem.</p>'+codeBox('git init\ngit switch -c practice\ngit add baseline.py check.py student.py\ngit diff --staged\ngit commit -m "Add first label checks"','Git')+'</details>':''}</section>`
}
function materials(n){
 const keys=weekRepos(n),refs=extraLinks(n);
 return sourceCard(n)+'<div class="pile">'+keys.map(k=>quickGuide(k)).join('')+'</div>'+(refs.length?standardLinks(refs):'')
}
function weekPage(n){
 const u=labs[n-1],ss=sessions(n),s=ss.find(x=>!x.done)||ss[0],i=u.part,t=pathways[i];
 return crumb('path/'+i,'Lộ trình · '+groupName(i))+'<div class="over">'+wk(n)+' · '+t[2]+'</div>'+pageHeader(u.title,link(s.link,scoreLabel(n)?'Tiếp tục':'Học buổi đầu','btn primary','play'),h(u.concept))+
 `<div class="dash"><div class="pile"><section class="panel"><div class="paneltop"><h2>Sáu buổi thực hành</h2>${tag(scoreLabel(n)+' / 6')}</div>${sessionList(n)}</section>
 <section class="panel"><h2>Yêu cầu tuần này</h2><h3 class="spacetop">Thực hiện</h3><p>${h(u.build)}</p><h3>Tạo và phân tích lỗi</h3><p>${h(u.fault)}</p><h3>Điều kiện nghiệm thu</h3><p>${h(u.proof)}</p><h3>Phỏng vấn bằng tiếng Anh</h3><p lang="en">${h(u.oral)}</p>
 <div class="actions">${mini('project/'+i,'Tiêu chí dự án','folder')}${mini('assess/'+focusKeys[i],'Thi thử','badge')}</div></section>
 ${predictions(n)}${further(n)}${note('week-'+n,'Chép lệnh tái hiện, kết quả, lý do và commit. Chỉ lưu dữ liệu đã làm sạch.')}</div>
 <div class="pile">${setup(n)}${materials(n)}</div></div>${pager('week',n,1,56,'Tuần')}`
}
const resultNeeds=['Giải thích cơ chế bằng lời của bạn và ghi dự đoán trước khi mở đáp án.','Lưu tên file, lệnh chạy và output của một mẫu bạn tính tay.','Ghi lại cách giải, ba trường hợp biên và chi phí thời gian, bộ nhớ.','Ghi lại bản lỗi nhỏ nhất và một quan sát giúp loại trừ nguyên nhân khác.','Ghi kết quả thực tế, đối chiếu tiêu chí và dẫn tới bản sửa hoặc báo cáo.','Trả lời trong 2 phút bằng tiếng Anh, sau đó tóm tắt rủi ro cho quản lý trong 30 giây. Lưu câu còn khó giải thích.'];
function lesson(s){
 const n=s.n,i=s.i,u=labs[n-1],m=u.part,done=s.done,following=i<5?'lesson/'+n+'/'+(i+1):n===pathways[m][1]?'project/'+m:'week/'+(n+1),p=taskFor(s.problem);
 return crumb('week/'+n,wk(n)+' · '+u.title)+'<div class="over">Buổi '+(i+1)+' / 6 · 75 phút</div>'+pageHeader(s.title,tag(done?'Đã học':'Thực hành',done?'green':''),h(s.body))+
 `<div class="dash"><div class="pile">
 ${n===1&&i===0?setup(1):''}
 ${i===0?`<section class="panel"><h2>Đọc có mục tiêu</h2><p>${n===1?'Đọc phần biến và vòng lặp trong Exercise 1.5. Trở lại baseline.py và đánh dấu dòng nào thay đổi mỗi bộ đếm. Giữ bản mẫu để làm đối chứng.':'Mở '+h(sourcePath(u.ids[0]).split('/').pop())+'. Tìm một hàm, công thức hoặc cấu hình liên quan tới yêu cầu dưới đây. Ghi dữ liệu vào, kết quả mong đợi và điều kiện khiến kết quả thay đổi.'}</p><p>${h(u.build)}</p><div class="actions">${ext(sourceURL(u.ids[0]),'Đọc trên GitHub','btn')}</div></section>`+predictions(n):''}
 ${p?coding(p,true,i===5&&!assigned(n)[1]):''}
 ${i===1||i===3||i===4?`<section class="panel"><h2>${i===1?'Bản chạy tối thiểu':i===3?'Giữ một mẫu đối chứng':'Chạy lại từ trạng thái sạch'}</h2><p>${h(i===1?u.concept:i===3?u.build:u.fault)}</p><p>${i===1?'Tính tay một đầu ra trước, triển khai một đường chạy nhỏ, sau đó mở rộng sang các biên.':i===3?'Đổi đúng một yếu tố mỗi lần. Chỉ gây lỗi trên bản sao lab. Giữ nguyên file mẫu ban đầu để so sánh.':'Lưu cả lượt thất bại lẫn lượt thành công. Nếu kết quả khác dự đoán, giải thích điểm khác trước khi đóng lỗi.'}</p></section>`:''}
 ${i===4?predictions(n):''}
 ${i===5?`<section class="panel"><h2 lang="en">${h(u.oral)}</h2><p lang="en">I observed … My first hypothesis was … To isolate it, I changed … The result was … I would hold or release because …</p><p>Nhờ reviewer thay một giả định. Ghi rõ điều bạn tự làm và điều chưa kiểm chứng.</p><div class="actions">${mini('project/'+m,'Nộp minh chứng','folder')}${mini('assess/'+focusKeys[m],'Đề thực hành','clock')}</div></section>`:''}
 <section class="panel notes"><div class="flex apart"><h2>Minh chứng buổi học</h2>${tag(local?'Tự lưu':'Lưu tạm')}</div><p>${resultNeeds[i]}</p><textarea data-note="${s.id}" aria-label="Minh chứng" maxlength="8000" placeholder="Kết quả, câu trả lời hoặc mã commit. Không lưu bí mật.">${h(state.notes[s.id])}</textarea>
 <div class="actions">${done?link(following,'Tiếp tục','btn primary','right')+btn('undo:'+s.id,'Mở lại','btn'):btn('done:'+s.id,'Hoàn thành buổi học','btn primary','check')}${mini('week/'+n,'Cả tuần')}</div></section>
 </div><div class="pile"><section class="panel outcome"><div class="eyebrow">Đích tuần ${pad(n)}</div><p>${h(u.proof)}</p></section>${n===1&&i===0?'':setup(n)}${materials(n)}</div></div>`
}


function repos(){
 return pageHeader('20 kho mã nguồn','','Tìm theo repo hoặc chủ đề. Mỗi liên kết mở đúng phiên bản đã chọn. Đọc các nguồn tham khảo trực tuyến, chỉ clone khi bài yêu cầu chạy cục bộ.')+
 '<input type="search" id="findrepo" aria-label="Tìm kho mã" placeholder="Tên repo hoặc nội dung bài học"><div class="cards sectiongap">'+Object.entries(repositories).map(([k,r])=>{
 const weeks=repoUnits(k),range=k==='lc'?'80 bài':weeks.length+' tuần',q=[r.name,...guides[k].slice(0,2),...weeks.map(l=>l.title),k==='lc'?'LeetCode DSA':''].join(' ').toLowerCase();
 return `<a href="#repo/${k}" class="panel repocard" data-search="${h(q)}"><div class="flex apart">${githubMark}${tag(range)}</div><h3>${r.name}</h3><p>${h(guides[k][1])}</p><div class="repobottom"><code>${r.sha.slice(0,7)}</code><span class="textlink">Xem bài học</span></div></a>`
 }).join('')+'</div><p class="sectiongap" id="repoempty" hidden>Không tìm thấy kho phù hợp.</p>'
}
function repoPage(k){
 const r=repositories[k];
 return crumb('repos','Kho mã nguồn')+pageHeader(r.name,ext(rootURL(k)+'/tree/'+r.sha,'Mở GitHub','btn'),h(guides[k][1]))+'<div class="pile">'+quickGuide(k,true)+'<section class="panel"><h2 class="paneltop">Bài thực hành</h2>'+(k==='lc'?mini('leetcode','80 bài LeetCode'):repoUnits(k).map(weekRow).join(''))+'</section></div>'
}
const scheduleTasks=weekProblems.flat().map(taskFor);
function lcList(){
 const filter=ui.lcf||'all',done=tasks.filter(p=>state.lc[p.num]?.last),due=tasks.filter(needReview);
 let visible=scheduleTasks.filter(p=>filter==='due'?needReview(p):filter==='todo'?!state.lc[p.num]?.last:filter==='all'||+filter===p.group);
 return pageHeader('LeetCode bằng Python',link('assess/dsa','Thi thử','btn','clock'),'80 bài theo 12 dạng, từ tuần 3. Thứ Tư làm bài đầu, thứ Bảy làm bài thứ hai hoặc đổi một yêu cầu. Mỗi lượt dành 45 phút.')+
 `<section class="panel"><div class="paneltop"><h2>${done.length} / 80 bài tự giải</h2>${tag(due.length+' cần ôn')}</div><div class="track"><i style="width:${done.length/80*100}%"></i></div>
 <div class="actions">${[['all','Theo lịch'],['due','Đến hạn'],['todo','Chưa tự giải'],...techniques.map(([t],i)=>[String(i),t])].map(([v,t])=>btn('lcfilter:'+v,t,'choice '+(filter===v?'chosen':''))).join('')}</div></section>
 <section class="panel sectiongap">${visible.length?visible.map(p=>{
 let r=state.lc[p.num]||{},status=needReview(p)?'Đến hạn':r.due?'Ôn '+fmt(r.due):r.last?'Tự giải':r.read?'Đã thử':'Mở';
 return link('problem/'+p.num,'<span class="weekno">T'+pad(p.week)+'</span><span class="grow"><b>#'+p.num+' · '+h(p.name)+'</b><small>'+techniques[p.group][0]+'</small></span>'+tag(status,r.last?'green':'')+icon('right',15),'row weekrow')
 }).join(''):'<p>Không có bài thuộc bộ lọc này.</p>'}</section>`
}
function coding(p,inline=false,repeat=false){
 let r=state.lc[p.num]||{},[name,concept,cost,variant]=techniques[p.group];
 return `<section class="panel work checkcard"><div class="over">${wk(p.week)} · ${name}</div><h2 class="spacetop">#${p.num} · ${h(p.name)}</h2><p>${h(concept)}</p>
 <div class="actions">${ext(lcPage(p),'Mở LeetCode','btn primary')}${inline?mini('problem/'+p.num,'Sổ luyện code'):''}</div>
 <h3 class="spacetop">${repeat?'Làm lại không nhìn lời giải':'Tính bằng tay trước khi viết code'}</h3><p class="samplecase">${h(p.input)}</p>
 <p>5 phút đọc hợp đồng, 20 phút tự viết, 10 phút thử ba ca biên, 10 phút giải thích điều luôn đúng sau mỗi bước và độ phức tạp.</p>
 <details class="hint"><summary>${icon('light',17)} Gợi ý</summary><p>${h(p.hint)}</p></details>
 <details class="hint"><summary>${icon('badge',17)} Đối chiếu kết quả</summary><p>${h(p.result)}</p><p>${h(cost)}</p></details>
 <details class="hint"><summary>${icon('code',17)} So với NeetCode sau khi thử</summary><p>Tìm một khác biệt về cấu trúc dữ liệu hoặc điều kiện dừng. Đóng file và viết lại bằng lời của bạn.</p>${linkFile('lc'+p.num,true)}</details>
 <h3 class="spacetop">Biến thể theo chủ đề</h3><p>${h(variant)}</p>
 <div class="actions">${r.read?tag('Đã thử','green'):btn('understood:'+p.num,'Ghi lần thử','btn')}${r.last===today()?tag('Đã giải hôm nay','green'):r.due&&r.due>today()?tag('Ôn '+fmt(r.due),'green'):btn('solve:'+p.num,r.last?'Tự giải lại':'Đã tự giải','btn','check')}</div>
 <p class="sm">Sau mỗi lượt tự giải, lịch ôn kế tiếp cách lần vừa làm 1, 3 rồi 7 ngày. Kết quả do bạn tự ghi nhận.</p></section>`
}
function problem(num){
 const p=taskFor(num),i=scheduleTasks.indexOf(p);
 return crumb('leetcode','Bài tập LeetCode')+pageHeader(p.name,tag(wk(p.week)))+
 '<div class="dash"><div class="pile">'+coding(p)+note('p-'+num,'Ý tưởng, độ phức tạp, ví dụ làm sai và cách sửa.')+'</div><div class="pile"><section class="panel"><h3>Trong lịch học</h3><p>'+h(weekTitle(p.week))+'</p>'+mini('week/'+p.week,wk(p.week))+'</section>'+quickGuide('lc')+'</div></div><div class="pager">'+(i?link('problem/'+scheduleTasks[i-1].num,'Bài trước','btn'):'<span></span>')+(i<79?link('problem/'+scheduleTasks[i+1].num,'Bài sau','btn'):'')+'</div>'
}
function passes(id){return state.attempts.filter(a=>a.skill===id&&qualifies(a))}
function repeated(id){const list=passes(id);return list.some(x=>list.some(y=>Math.abs(dt(x.date)-dt(y.date))>=604800000&&x.task.trim().toLowerCase()!==y.task.trim().toLowerCase()))}
const examLabel=id=>repeated(id)?'Đạt 2 đề':passes(id).length?'Đạt 1 đề':state.attempts.some(a=>a.skill===id)?'Đang luyện':'Chưa thi';
const levelLabels=['Chưa đủ bằng chứng','Hiểu','Tự viết','Tìm và sửa lỗi','Thiết kế','Bảo vệ'];
const proofPrompts=['Giải thích cơ chế bằng một ví dụ đã kiểm tra','Mã commit hoặc file và lệnh chạy độc lập','Case lỗi, nguyên nhân, bản sửa và regression test','Quyết định thiết kế, phương án thay thế và giới hạn'];
function projectLevel(i){
 for(let n=0;n<4;n++)if(!state.notes['proof-'+i+'-'+n]?.trim())return n;
 const r=state.proof[i];
 if(!r||!r.url.trim()||r.checks.length!==3)return 3;
 return repeated(focusKeys[i])?5:4
}
function projectPage(){
 return pageHeader('Hồ sơ dự án',link('assess','Thi thực hành','btn','clock'),'Mỗi tháng tạo một sản phẩm kiểm chứng được. Giữ code, log và báo cáo đã làm sạch trong repo của bạn. Trang chỉ lưu tham chiếu và kết quả tự đánh giá.')+
 `<div class="pile"><section class="panel"><h2>Năm mức thành thạo</h2><p>1 · Hiểu → 2 · Tự viết → 3 · Tìm và sửa lỗi → 4 · Thiết kế → 5 · Bảo vệ. Mức 4 cần đủ minh chứng và ba tiêu chí. Mức 5 cần thêm hai bài thi độc lập, đề khác nhau cách ít nhất 7 ngày.</p><p>Hoàn thành một buổi chỉ cập nhật lịch học. Không tự động cộng mức thành thạo. Bằng chứng và điểm do bạn khai báo, chưa qua xác nhận của nhà tuyển dụng.</p></section>
 <section class="panel">${pathways.map(([a,b,t,ic,g,pr],i)=>link('project/'+i,sym(ic,i)+'<span class="grow"><span class="over">'+groupName(i)+'</span><b>'+pr+'</b><small>'+g+'</small></span>'+tag('Mức '+projectLevel(i)+'/5',projectLevel(i)>=4?'green':'')+icon('right',16),'row')).join('')}</section></div>`
}
function project(i){
 const [a,b,t,ic,g,p,...checks]=pathways[i],r=state.proof[i]||{},lev=projectLevel(i),sk=focusKeys[i];
 return crumb('projects','Hồ sơ dự án')+'<div class="over">'+groupName(i)+' · '+wk(a)+'–'+b+'</div>'+pageHeader(p,tag('Mức '+lev+' · '+levelLabels[lev],lev>=4?'green':''),g)+
 `<div class="dash"><div class="pile"><section class="panel"><h2>Minh chứng theo mức</h2><p>Ghi bằng chứng cụ thể cho từng mức, theo thứ tự. Không nhập khóa hoặc dữ liệu cá nhân. Nếu chỉ có mô phỏng, ghi rõ phần chưa chạy.</p><form data-project="${i}">${proofPrompts.map((q,j)=>`<label>${j+1}. ${q}<textarea data-note="proof-${i}-${j}" maxlength="8000">${h(state.notes['proof-'+i+'-'+j])}</textarea></label>`).join('')}
 <h3 class="spacetop">Nghiệm thu thiết kế</h3>${checks.map((v,j)=>`<label class="check"><input type="checkbox" name="checks" value="${j}" ${r.checks?.includes(j)?'checked':''}>${v}</label>`).join('')}
 <label>Đường dẫn hoặc mã báo cáo<input name="url" maxlength="600" value="${h(r.url)}"></label><button class="btn primary">Lưu đánh giá</button></form></section></div>
 <div class="pile"><section class="panel"><div class="flex apart"><h3>5. Bảo vệ</h3>${tag(examLabel(sk))}</div><p>${h(skills[sk].goal)}</p><p>Hai đề khác nhau, tự làm trong ${skills[sk].limit} phút mỗi đề, cách ít nhất 7 ngày. Trả lời một câu phản biện bằng tiếng Anh, ghi điều cần kiểm chứng lại.</p><div class="actions">${link('assess/'+sk,'Làm bài thi','btn','clock')}</div></section>
 <section class="panel"><h3>Tuần liên quan</h3>${labs.slice(a-1,b).map(weekRow).join('')}</section></div></div>`
}
function examPage(){
 return pageHeader('Đánh giá độc lập',link('entry','Bài đầu vào','btn','badge'),'15 nhóm kỹ năng, mỗi nhóm có hai đề tiếng Anh và ô nhập đề riêng. Có thể dùng buổi thứ Bảy ôn tập hoặc ngày bù để thi. Đề phụ thuộc dự án cần chuẩn bị môi trường trước khi bấm giờ.')+
 '<div class="pile"><section class="panel"><h3>Tiêu chí đạt</h3><p>Đề mới, tự làm trong thời gian quy định, có minh chứng và tự chấm ít nhất 8/10, trong đó tiêu chí đầu phải đạt 2/2. Dùng đề khác sau ít nhất 7 ngày để xác nhận khả năng lặp lại. Bấm giờ chỉ hoạt động khi đang mở đề.</p>'+mini('projects','Xem 5 mức thành thạo')+'</section><section class="panel">'+[...focusKeys.slice(0,12),'dsa','qa','gpu'].map(id=>{const k=skills[id];return link('assess/'+id,sym(k.icon,2)+'<span class="grow"><b>'+k.name+'</b><small>'+k.limit+' phút · '+state.attempts.filter(a=>a.skill===k.id).length+' lần thi</small></span>'+tag(examLabel(id),passes(id).length?'green':'')+icon('right',15),'row')}).join('')+'</section></div>'
}
function settings(){
 return pageHeader('Cài đặt và sao lưu','','Dữ liệu chỉ nằm trên trình duyệt này. Xuất bản sao trước khi đổi máy, đổi trình duyệt hoặc xoá dữ liệu.')+
 `<div class="cards"><section class="panel"><h2>Lịch cá nhân</h2><p>Học 75 phút mỗi buổi. Tự căn ngày đầu về thứ Hai của tuần đã chọn. Đổi ngày giữ nguyên kết quả.</p><form id="dates">
 <label>Tuần 1 bắt đầu<input type="date" name="start" required min="2020-01-01" max="2095-12-31" value="${state.start}"></label>
 <label>Ngày tự đánh giá<input type="date" name="target" required min="2020-01-01" max="2099-12-31" value="${state.target}"></label>
 <button class="btn primary">Lưu lịch</button></form><p>Buổi chính cuối vào ${fmt(add(weekDate(52),5),{day:'numeric',month:'long',year:'numeric'})}.</p></section>
 <section class="panel"><h2>Tiến độ của bạn</h2><p>JSON lưu lịch, ghi chú, minh chứng, đánh giá, bài đầu vào và lịch ôn LeetCode trên phiên bản này.</p><div class="actions">${btn('export','Xuất bản sao','btn','download')}</div><label>Nhập bản sao<input id="import" type="file" accept=".json,application/json"></label><p class="sm">Sau khi xác nhận, dữ liệu mới sẽ thay thế tiến độ hiện tại trên máy này.</p></section></div>
 <section class="panel sectiongap"><h2>Giáo trình trước</h2><p>Các bản cũ có thứ tự tuần và tiêu chí khác. Mở lại trên cùng trình duyệt để đọc ghi chú hoặc nhập bản sao theo đúng phiên bản.</p><div class="actions"><a class="btn" href="repository-edition.html">Bản 16 repo</a><a class="btn" href="previous.html">Bản nền tảng</a></div></section>`
}
async function importFile(file){
 try{
 if(file.size>12000000)throw Error();
 let v=JSON.parse(await file.text());
 if(!safeState(v))throw Error();
 if(!confirm('Thay thế tiến độ hiện tại trên trình duyệt bằng bản sao này?'))return;
 state=v;save();month='';render();toast('Đã nhập bản sao.')
 }catch{toast('Bản sao chưa hợp lệ. Hãy nhập file JSON của đúng phiên bản.')}
}


function further(n){
 let lab=appliedLabs[n];if(!lab)return '';
 return `<section class="panel"><div class="over">Chuyên sâu · ${lab[1]} ngoài lịch chính</div><h3>${h(lab[0])}</h3><p>${h(lab[2])}</p>${ext(lab[4],lab[3])}<label>Bằng chứng mở rộng<textarea data-note="extra-${n}" maxlength="8000" placeholder="Lệnh chạy, môi trường, giới hạn và kết luận">${h(state.notes['extra-'+n])}</textarea></label></section>`
}
function advancedList(){
 return '<details class="panel block"><summary>'+sym('spark',3)+'<span class="grow"><span class="over">Tuỳ chọn · 14 buổi bổ sung</span><strong>6 bài chuyên sâu AI Engineer</strong></span>'+icon('right',18)+'</summary><p>Các bài mở rộng nằm trong tuần tương ứng. Chỉ ghi nhận kinh nghiệm cloud hoặc phần cứng đã thực sự chạy. Có thể dùng ngày bù hoặc học sau chương trình.</p>'+Object.entries(appliedLabs).map(([n,a])=>link('week/'+n,'<span class="grow"><b>'+h(a[0])+'</b><small>'+wk(n)+' · '+a[1]+'</small></span>'+icon('right',16),'row')).join('')+'</details>'
}

const qualifies=a=>a&&skills[a.skill]&&a.marks?.length===5&&a.marks[0]===2&&a.marks.reduce((u,v)=>u+v,0)>=8&&a.fresh&&a.solo&&a.minutes>0&&a.minutes<=skills[a.skill].limit&&a.evidence?.trim()&&a.date<=today();
function assessments(id){
 if(!id)return examPage();
 let k=skills[id],arr=state.attempts.map((a,i)=>({...a,i})).filter(a=>a.skill===id).reverse(),num=ui.q||0;
 return crumb('assess','Đánh giá')+pageHeader(k.name,tag(examLabel(id)),k.goal)+
 `<div class="dash"><div class="pile"><section class="panel work"><div class="flex apart"><h2>Chọn đề</h2>${tag(k.limit+' phút')}</div>
 <div class="actions">${['A','B','Đề riêng'].map((x,i)=>btn('prompt:'+i,x,'choice '+(num===i?'chosen':''))).join('')}</div><p>${h(k.prompts[num]||'Nhờ người khác đổi dữ liệu và yêu cầu. Ghi đề mới bên dưới.')}</p>
 <div class="actions"><span id="timer" role="timer">00:00</span>${btn('timer','Bắt đầu','btn','clock')}${btn('stop','Dừng','btn quiet')}</div>
 </section>
 <section class="panel"><h2>Ghi kết quả</h2><p>Tự chấm từng tiêu chí từ 0 đến 2 tương ứng với chưa làm, một phần và đạt. Cần ít nhất 8/10, tiêu chí đầu đủ 2, đề mới, tự làm trong giờ và có bằng chứng.</p>
 <form id="attempt"><label>Mã đề hoặc nội dung đề riêng<input name="task" required maxlength="800" value="${h(k.prompts[num]?k.name+' · '+(num?'B':'A'):'')}"></label>
 <div class="two"><label>Ngày<input name="date" type="date" required max="${today()}" value="${today()}"></label><label>Thời gian (phút)<input name="minutes" type="number" min="1" max="9999" required placeholder="Số phút thực tế"></label></div>
 ${k.rubric.map((line,i)=>'<label class="score"><span>'+h(line)+'</span><select name="r'+i+'" required><option value="">–</option><option>0</option><option>1</option><option>2</option></select></label>').join('')}
 <label>Bằng chứng<input name="evidence" required maxlength="1000" placeholder="Lệnh, báo cáo hoặc mã commit"></label>
 <label>Cần cải thiện gì?<textarea name="reflection" maxlength="1500" placeholder="Một ca còn thiếu hoặc một việc cần làm lại"></textarea></label>
 <label class="check"><input type="checkbox" name="fresh">Tôi chưa từng làm đề này.</label>
 <label class="check"><input type="checkbox" name="solo">Tôi tự làm, không dùng AI, gợi ý hay hỗ trợ.</label>
 <button class="btn primary">Lưu lượt thi</button></form></section></div>
 <div class="pile"><section class="panel"><h3>Điều kiện thi</h3><p>Chuẩn bị dữ liệu và môi trường trước khi bấm giờ. Giữ trang mở hoặc tự ghi số phút đã đo. Hai đề cách nhau ít nhất 7 ngày để xác nhận khả năng lặp lại.</p><div class="actions">${kit}</div><br>${link('week/'+(goalWeeks[k.id]),'Ôn tuần '+(goalWeeks[k.id]),'textlink')}</section>
 <section class="panel"><h3>Lịch sử thi</h3>${arr.length?arr.map(a=>'<div class="attempt">'+tag(qualifies(a)?'Đạt':'Luyện tập',qualifies(a)?'green':'')+'<p><b>'+h(a.task)+'</b><br>'+h(a.date)+' · '+a.minutes+' phút · '+a.marks.reduce((x,y)=>x+y,0)+'/10</p><p>'+h(a.evidence)+'</p><p>'+h(a.reflection)+'</p>'+btn('delete:'+a.i,'Xoá lượt','textlink')+'</div>').join(''):'<p>Bạn chưa thi nhóm này.</p>'}</section></div></div>`
}
function books(){
 let topics=['Gợi ý',...new Set(shelf.map(s=>s[2])),'Tra cứu'],idx=ui.filter||0;
 let list=idx===0?[0,1,3,4,6].map(i=>shelf[i]):idx===topics.length-1?Object.values(references).filter(x=>typeof x[0]==='string').map(([t,u,d])=>[t,'Technical reference','','Docs',u,d]):shelf.filter(s=>s[2]===topics[idx]);
 return pageHeader('Tủ sách và tài liệu','','Tài liệu bổ trợ bằng tiếng Anh. Đọc theo câu hỏi ở tuần đang học.')+
 standardLinks([0,1,2,3,4,5,6,7,8,9,10])+'<div class="actions filters">'+topics.map((x,i)=>btn('filter:'+i,x,'choice '+(i===idx?'chosen':''))).join('')+'</div><div class="cards sectiongap">'+list.map(([t,a,category,type,u,d])=>{
 let custom=Object.values(references).find(x=>typeof x[0]==='number'&&shelf[x[0]][0]===t);
 return '<section class="panel"><span class="over">'+h(type)+' · '+h(a)+'</span><h3>'+h(t)+'</h3><p>'+h(custom?custom[1]:d)+'</p>'+ext(u,'Mở tài liệu')+'</section>'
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
 return pageHeader('Lịch học',link('settings','Đổi ngày','btn','sliders'),'Theo giờ Việt Nam, thứ Hai đến thứ Bảy. Chọn một ngày để học. Nếu lỡ buổi, trang chủ vẫn giữ bài đang làm.')+
 '<section class="panel cal"><div class="paneltop"><h2>'+fmt(first,{month:'long',year:'numeric'})+'</h2><div class="flex">'+btn('month:-1','','iconbtn','left','aria-label="Tháng trước"')+btn('month:0','Hôm nay','btn quiet')+btn('month:1','','iconbtn','right','aria-label="Tháng sau"')+'</div></div><div class="calgrid">'+names.map(x=>'<b>'+x+'</b>').join('')+days+'</div><div class="actions">'+btn('ics:8','8 tuần đầu','btn','download')+btn('ics:52','52 tuần chính','btn','download')+btn('ics:56','Cả 56 tuần','btn','download')+'</div><p class="sm">Chọn một file .ics để nhập. Lịch bắt đầu lúc 19:30 các ngày thường và 09:00 thứ Bảy, 75 phút mỗi buổi. Tránh nhập trùng lịch cũ.</p></section>';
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
  lines.push('BEGIN:VEVENT','UID:ai-sdet-'+state.start+'-'+s.id+'@sdet.study','DTSTAMP:'+now,'DTSTART:'+stamp(d),'DTEND:'+stamp(new Date(+d+60000*s.minutes)),'SUMMARY:'+clean('W'+pad(s.n)+' · '+(weekTitle(s.n)+' / '+s.title)),'DESCRIPTION:'+clean(s.body+'\n'+sourceURL(s.problem?'lc'+s.problem:labs[s.n-1].ids[0])+'\n'+location.href.split('#')[0]+'#'+s.link),'END:VEVENT');
 }
 lines.push('END:VCALENDAR');let enc=new TextEncoder;
 return lines.map(line=>{let out='',k=0;for(let c of line){let len=enc.encode(c).length;if(len+k>74){out+='\r\n ';k=1}out+=c;k+=len}return out}).join('\r\n')+'\r\n'
}
function safeState(v){
 const validDate=s=>typeof s==='string'&&/^20\d\d-\d\d-\d\d$/.test(s)&&daykey(dt(s))===s;
 const str=x=>typeof x==='string',num=(x,a,b)=>Number.isInteger(x)&&x>=a&&x<=b;
 const dict=(x,fn)=>x&&typeof x==='object'&&!Array.isArray(x)&&Object.entries(x).every(([k,y])=>!['__proto__','constructor','prototype'].includes(k)&&fn(y,k));
 if(!v||v.schema!=='ai-sdet-2026-v1'||!validDate(v.start)||weekday(v.start)!==0||!validDate(v.target)||!dict(v.notes,str)||!dict(v.done,(b,k)=>b===true&&/^\d{1,2}-[0-5]$/.test(k)&&sessionsForId(k))||
 !dict(v.lc,(r,k)=>tasks.some(p=>String(p.num)===k)&&r&&(!r.last||validDate(r.last))&&(!r.due||validDate(r.due))&&(!r.round||num(r.round,1,10000)))||
 !dict(v.proof,(r,k)=>num(+k,0,12)&&r&&str(r.url)&&Array.isArray(r.checks)&&new Set(r.checks).size===r.checks.length&&r.checks.every(x=>num(x,0,2)))||
 !Array.isArray(v.attempts)||!v.attempts.every(a=>a&&str(a.skill)&&Object.hasOwn(skills,a.skill)&&validDate(a.date)&&a.date<=today()&&str(a.task)&&a.task.trim()&&str(a.reflection)&&str(a.evidence)&&num(a.minutes,1,9999)&&Array.isArray(a.marks)&&a.marks.length===5&&a.marks.every(m=>num(m,0,2))&&typeof a.fresh==='boolean'&&typeof a.solo==='boolean'))return false;
 return dict(v.quiz,(a,k)=>num(+k,0,7)&&num(a,0,2))&&Object.keys(v.done).every(k=>v.notes[k]?.trim())&&Object.values(v.notes).every(s=>s.length<=8000)
}
function sessionsForId(k){let [n,i]=k.split('-').map(Number);return n>=1&&n<=56&&i<6}
function render(keep=false){
 let hash=location.hash.slice(1)||'home';
 if(!keep||hash!==active){ui={};clearInterval(tick);tick=null;active=hash}
 let [page,arg,j]=route=hash.split('/'),n=Number(arg),ok=Number.isInteger(n)&&n>=1&&n<=56;
 currentPage=page;
 document.body.classList.remove('menuopen');
 let pageMap={home,topics,entry,role:topics,path:curriculum,python:curriculum,calendar,projects:projectPage,leetcode:lcList,repos,repo:()=>Object.hasOwn(repositories,arg)?repoPage(arg):repos(),books,settings,project:()=>Number.isInteger(n)&&pathways[n]?project(n):projectPage(),assess:()=>assessments(Object.hasOwn(skills,arg)?arg:null),week:()=>ok?weekPage(n):curriculum(),lesson:()=>ok&&Number.isInteger(+j)&&sessions(n)[+j]?lesson(sessions(n)[+j]):home(),problem:()=>n===0?problem(1768):Number.isInteger(n)&&tasks.some(p=>p.num===n)?problem(n):lcList()};
 shell(({entry:'assess',project:'projects',week:'path',lesson:'path',repo:'repos',role:'topics',problem:'leetcode',python:'path'})[page]||page);
 root.innerHTML=Object.hasOwn(pageMap,page)?pageMap[page]():home();
 document.title=$('h1').textContent+' · SDET Lab';
 if(!keep){window.scrollTo(0,0);root.focus({preventScroll:true})}
 if(!keep&&page==='path'&&arg&&+arg>=0)document.getElementById('stage-'+Number(arg))?.scrollIntoView();
}
function clockRead(){let sec=Math.floor((Date.now()-ui.start)/1000);$('#timer').textContent=pad(Math.floor(sec/60))+':'+pad(sec%60);return Math.max(1,Math.ceil((Date.now()-ui.start)/60000))}
document.addEventListener('click',ev=>{
 if(ev.target.closest('.skip')){ev.preventDefault();root.focus();return}
 if(ev.target.id==='veil'||ev.target.closest('#side a'))document.body.classList.remove('menuopen');
 let el=ev.target.closest('[data-action]');if(!el)return;
 let [action,param]=el.dataset.action.split(':'),n=Number(param),j=+route[1];
 switch(action){
 case 'menu':document.body.classList.toggle('menuopen');return;
 case 'done':if(!state.notes[param]?.trim())return toast('Ghi lại kết quả hoặc minh chứng trước khi hoàn thành.');state.done[param]=true;save();toast('Đã ghi nhận buổi học.');break;
 case 'lcfilter':ui.lcf=param;break;
 case 'quizReset':if(!confirm('Làm lại bài đầu vào?'))return;state.quiz={};save();break;
 case 'chapter':ui.seg=n;break;
 case 'undo':delete state.done[param];save();break;
 case 'understood':(state.lc[n]??={}).read=true;save();toast('Đã ghi lần thử. Hãy làm lại khi đã đóng gợi ý.');break;
 case 'solve':{let r=state.lc[n]??={};if(r.last===today()||r.due>today())return;
 r.last=today();r.read=true;r.round=(r.round||0)+1;r.due=r.round<=3?add(today(),[1,3,7][r.round-1]):null;save();toast('Đã ghi nhận lần tự giải.');break}
 case 'filter':ui.filter=n;break;
 case 'month':{let m=dt(month+'-01');m.setUTCMonth(m.getUTCMonth()+n);month=(n?daykey(m):today()).slice(0,7);break}
 case 'ics':download(makeICS(n),'sdet-'+n+'-weeks.ics','text/calendar');return;
 case 'export':download(JSON.stringify(state,null,2),'ai-sdet-'+today()+'.json','application/json');return;
 case 'prompt':{if(ui.q===n)return;if(($('#attempt [name=evidence]').value||tick)&&!confirm('Đổi đề sẽ xoá phần chưa lưu. Tiếp tục?'))return;clearInterval(tick);tick=null;ui={q:n};break}
 case 'timer':if(tick)return;ui.start=Date.now();tick=setInterval(clockRead,500);clockRead();el.disabled=true;return;
 case 'stop':if(tick){$('#attempt [name=minutes]').value=clockRead();clearInterval(tick);tick=null;$('[data-action=timer]').disabled=false}return;
 case 'delete':if(!confirm('Xoá lượt thi này?'))return;state.attempts.splice(n,1);clearInterval(tick);tick=null;save();break;
 }
 render(true)
});

document.addEventListener('input',e=>{
 let k=e.target.dataset.note;
 if(k){state.notes[k]=e.target.value;if(!state.notes[k].trim()&&state.done[k]){delete state.done[k];save();render(true);return}save()}
});
document.addEventListener('change',e=>{
 if(e.target.dataset.quiz!==undefined){state.quiz[e.target.dataset.quiz]=Number(e.target.value);save();render(true)}
});
document.addEventListener('change',e=>{if(e.target.id==='import'&&e.target.files[0]){importFile(e.target.files[0]);e.target.value=''}});
document.addEventListener('submit',e=>{
 e.preventDefault();let f=e.target,fd=new FormData(f),get=k=>String(fd.get(k)||'').trim();
 if(f.id==='dates'){
 if(get('target')<get('start'))return toast('Chọn ngày đánh giá sau ngày bắt đầu.');
 state.start=add(get('start'),-weekday(get('start')));state.target=get('target');month='';save();render(true);toast('Đã cập nhật lịch.');
 }else if(f.id==='attempt'){
 let a={skill:route[1],date:get('date'),minutes:tick?Math.max(clockRead(),Number(get('minutes'))):Number(get('minutes')),task:get('task'),evidence:get('evidence'),reflection:get('reflection'),fresh:fd.has('fresh'),solo:fd.has('solo'),marks:Array.from({length:5},(_,i)=>Number(get('r'+i)))};
 if(!a.task||!a.evidence||a.date>today())return toast('Cần đề thi, bằng chứng và ngày hợp lệ.');
 state.attempts.push(a);save();render();toast(qualifies(a)?'Đã ghi nhận lượt đạt độc lập.':'Đã ghi nhận lượt luyện tập.');

 }else if(f.dataset.project!==undefined){
 state.proof[f.dataset.project]={url:get('url'),checks:fd.getAll('checks').map(Number)};
 save();render(true);toast('Đã lưu đánh giá dự án.');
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
