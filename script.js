/* YUVRYX â€” runs fully in the browser. Data is saved in localStorage on this device. */
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ST=['NOT STARTED','IN PROGRESS','LEARNING COMPLETE','PRACTICE PENDING','REVISION PENDING','COMPLETED'];
const EX={JEE:['Physics','Chemistry','Mathematics'],NEET:['Physics','Chemistry','Biology']};
const SYL={
Physics:['Units and Measurements','Kinematics','Laws of Motion','Work, Energy and Power','Centre of Mass and Collisions','Rotational Motion','Gravitation','Properties of Solids','Properties of Fluids','Thermal Properties of Matter','Thermodynamics','Kinetic Theory of Gases','Oscillations (SHM)','Waves and Sound','Electrostatics','Current Electricity','Moving Charges and Magnetism','Magnetism and Matter','Electromagnetic Induction','Alternating Current','Electromagnetic Waves','Ray Optics','Wave Optics','Dual Nature of Radiation and Matter','Atoms','Nuclei','Semiconductor Electronics'],
Chemistry:['Some Basic Concepts of Chemistry','Structure of Atom','Classification of Elements and Periodicity','Chemical Bonding','States of Matter','Chemical Thermodynamics','Equilibrium','Redox Reactions','Hydrogen','s-Block Elements','p-Block Elements','d- and f-Block Elements','Coordination Compounds','Metallurgy','Solutions','Electrochemistry','Chemical Kinetics','Surface Chemistry','Purification and Characterisation of Organic Compounds','General Organic Chemistry','Hydrocarbons','Haloalkanes and Haloarenes','Alcohols, Phenols and Ethers','Aldehydes, Ketones and Carboxylic Acids','Amines','Biomolecules','Polymers','Chemistry in Everyday Life'],
Mathematics:['Sets, Relations and Functions','Complex Numbers','Quadratic Equations','Sequences and Series','Permutations and Combinations','Binomial Theorem','Matrices and Determinants','Trigonometric Ratios and Equations','Inverse Trigonometric Functions','Straight Lines','Circles','Parabola','Ellipse','Hyperbola','Limits','Continuity and Differentiability','Application of Derivatives','Indefinite Integrals','Definite Integrals','Area Under Curves','Differential Equations','Vector Algebra','Three Dimensional Geometry','Probability','Statistics','Mathematical Reasoning'],
Biology:['The Living World','Biological Classification','Plant Kingdom','Animal Kingdom','Morphology of Flowering Plants','Anatomy of Flowering Plants','Structural Organisation in Animals','Cell: The Unit of Life','Biomolecules','Cell Cycle and Cell Division','Transport in Plants','Mineral Nutrition','Photosynthesis','Respiration in Plants','Plant Growth and Development','Digestion and Absorption','Breathing and Exchange of Gases','Body Fluids and Circulation','Excretory Products','Locomotion and Movement','Neural Control and Coordination','Chemical Coordination','Sexual Reproduction in Flowering Plants','Human Reproduction','Reproductive Health','Principles of Inheritance and Variation','Molecular Basis of Inheritance','Evolution','Human Health and Disease','Microbes in Human Welfare','Biotechnology: Principles','Biotechnology: Applications','Organisms and Populations','Ecosystem','Biodiversity and Conservation']};
const MT=['Conceptual error','Calculation error','Formula error','Misinterpretation','Time-management issue'];
const Q=[
{s:'Physics',q:'A ball is thrown straight up at 20 m/s (g = 10 m/sÂ²). Maximum height?',o:['10 m','20 m','30 m','40 m'],a:1},
{s:'Physics',q:'The SI unit of impulse is:',o:['NÂ·m','NÂ·s','J','W'],a:1},
{s:'Physics',q:'Dimensional formula of force:',o:['MLTâ»Â²','MLÂ²Tâ»Â²','MLTâ»Â¹','MLâ»Â¹Tâ»Â²'],a:0},
{s:'Physics',q:'Acceleration due to gravity at the centre of the Earth is:',o:['g','g/2','0','infinite'],a:2},
{s:'Chemistry',q:'Moles in 36 g of water (M = 18 g/mol)?',o:['1','2','3','4'],a:1},
{s:'Chemistry',q:'Hybridisation of carbon in methane:',o:['sp','spÂ²','spÂ³','dspÂ²'],a:2},
{s:'Chemistry',q:'pH of a neutral solution at 25 Â°C:',o:['0','7','14','1'],a:1},
{s:'Chemistry',q:'Atomic number of carbon:',o:['4','6','8','12'],a:1},
{s:'Mathematics',q:'d/dx (sin x) equals:',o:['âˆ’cos x','cos x','âˆ’sin x','tan x'],a:1},
{s:'Mathematics',q:'Sum of the roots of xÂ² âˆ’ 5x + 6 = 0:',o:['6','5','âˆ’5','1'],a:1},
{s:'Mathematics',q:'âˆ« 2x dx equals:',o:['xÂ² + C','2xÂ² + C','x + C','2 + C'],a:0},
{s:'Mathematics',q:'logâ‚â‚€ 1000 equals:',o:['2','3','10','100'],a:1},
{s:'Biology',q:'The main site of ATP production in a cell:',o:['Ribosome','Mitochondria','Golgi body','Lysosome'],a:1},
{s:'Biology',q:'Chromosomes in a human somatic cell:',o:['23','44','46','48'],a:2},
{s:'Biology',q:'The basic unit of heredity:',o:['Chromosome','Gene','Cell','Protein'],a:1},
{s:'Biology',q:'Photosynthesis takes place in:',o:['Mitochondria','Chloroplast','Nucleus','Ribosome'],a:1}];
const RES={
Physics:['v = u + at','s = ut + Â½atÂ²','vÂ² = uÂ² + 2as','F = ma','W = FÂ·dÂ·cosÎ¸'],
Chemistry:['n = m / M','PV = nRT','pH = âˆ’log[Hâº]','Î”G = Î”H âˆ’ TÎ”S'],
Mathematics:['(a+b)Â² = aÂ² + 2ab + bÂ²','d/dx(xâ¿) = nxâ¿â»Â¹','âˆ«xâ¿ dx = xâ¿âºÂ¹/(n+1) + C','x = (âˆ’b Â± âˆš(bÂ²âˆ’4ac)) / 2a'],
Biology:['Mitochondria: ATP production','DNA â†’ RNA â†’ Protein','Photosynthesis: 6COâ‚‚ + 6Hâ‚‚O â†’ Câ‚†Hâ‚â‚‚Oâ‚† + 6Oâ‚‚','Mendel: dominance, segregation, independent assortment']};
const NAV=[['dashboard','Command Center'],['academics','Academics'],['jarvis','JARVIS'],['assessments','Assessments'],['practice','Practice Arena'],['analytics','Analytics'],['planner','Planner'],['revision','Revision Hub'],['resources','Resources'],['focus','Focus Mode'],['performance','Performance'],['community','Community']];
const LOGO='<svg width="28" height="28" viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="50" rx="44" ry="18" transform="rotate(-30 50 50)" fill="none" stroke="#22d3ee" stroke-width="3"/><ellipse cx="50" cy="50" rx="44" ry="18" transform="rotate(30 50 50)" fill="none" stroke="#a78bfa" stroke-width="3"/><circle cx="50" cy="50" r="7" fill="#f1f4fa"/><circle cx="14" cy="69" r="5" fill="#22d3ee"/><circle cx="86" cy="31" r="5" fill="#a78bfa"/></svg>';

let S=JSON.parse(localStorage.getItem('yuvryx2')||'null')||{user:null,ch:{},rev:{},tasks:[],sess:[],att:[],chat:[],posts:[]};
const save=()=>localStorage.setItem('yuvryx2',JSON.stringify(S));
const today=()=>new Date().toLocaleDateString('en-CA');
const addDays=(d,n)=>{const x=new Date(d+'T00:00:00');x.setDate(x.getDate()+n);return x.toLocaleDateString('en-CA')};
const subs=()=>EX[S.user.exam];
const chs=()=>subs().flatMap(s=>SYL[s].map((n,i)=>({id:s+'|'+i,s,n})));
const stat=id=>S.ch[id]||ST[0];
const pct=(a,b)=>b?Math.round(a/b*100):0;
const subPct=s=>{const l=chs().filter(c=>c.s===s);return pct(l.filter(c=>stat(c.id)===ST[5]).length,l.length)};
const allPct=()=>{const l=chs();return pct(l.filter(c=>stat(c.id)===ST[5]).length,l.length)};
const backlog=()=>chs().filter(c=>stat(c.id)!==ST[5]);
const acc=s=>{const a=S.att.filter(x=>!s||x.s===s);return a.length?pct(a.filter(x=>x.ok).length,a.length):null};
const mins=d=>Math.round(S.sess.filter(x=>x.d===d).reduce((t,x)=>t+x.m,0));
const bar=(p,c)=>`<div class="bar"><i class="${c||''}" style="width:${p}%"></i></div>`;
const empty=t=>`<div class="empty">${t}</div>`;
const dueList=()=>Object.entries(S.rev).map(([id,r])=>({id,due:addDays(r.d,[1,3,7,14,30][Math.min(r.n,4)]),n:r.n})).filter(r=>r.n<5).sort((a,b)=>a.due<b.due?-1:1);
const cname=id=>{const [s,i]=id.split('|');return s+' Â· '+SYL[s][i]};

function seed(){
 S.ch={};S.rev={};S.sess=[];S.att=[];S.tasks=[];
 subs().forEach((sb,si)=>{const n=SYL[sb].length;SYL[sb].forEach((_,i)=>{const f=i/n+si*.03,id=sb+'|'+i;
  S.ch[id]=f<.2?ST[5]:f<.28?ST[4]:f<.36?ST[3]:f<.44?ST[2]:f<.58?ST[1]:ST[0];
  if(S.ch[id]===ST[5])S.rev[id]={d:addDays(today(),-((i*3)%14)),n:i%4}})});
 [95,60,0,120,75,40,50].forEach((m,k)=>{if(m)S.sess.push({s:subs()[k%3],d:addDays(today(),-(6-k)),m})});
 const base=[7,5,6];for(let k=0;k<30;k++){const sb=subs()[k%3],ok=(k*7+3)%10<base[k%3];S.att.push({s:sb,ok,t:ok?null:MT[k%5],ts:Date.now()})}
 const sb0=subs()[0],sb1=subs()[1];
 S.tasks=[{t:'Watch one '+sb0+' lecture',d:today(),x:true},{t:'Solve 20 '+sb1+' questions',d:today(),x:false},{t:'Clear one backlog chapter',d:today(),x:false},{t:'Revise formula sheet',d:addDays(today(),1),x:false},{t:'Take a chapter test',d:addDays(today(),1),x:false}];
}

/* ---------- views ---------- */
const V={};
V.dashboard=()=>{
 const u=S.user,d=dueList().filter(r=>r.due<=today()),tk=S.tasks.filter(t=>t.d===today()),la=S.att.slice(-5);
 return `<div class="row"><div><span class="t">Command Center</span><h1>Welcome back, ${esc(u.name)}</h1></div><div><span class="chip">${u.exam}</span> <span class="chip">${esc(u.cls)}</span></div></div>
 <div class="g s"><div class="c"><span class="t">Syllabus</span><div class="big">${allPct()}%</div><p class="m">Completed chapters</p></div>
 <div class="c"><span class="t">Backlog</span><div class="big">${backlog().length}</div><p class="m">Pending chapters</p></div>
 <div class="c"><span class="t">Today</span><div class="big">${mins(today())} min</div><p class="m">Goal ${u.hours*60} min</p></div>
 <div class="c"><span class="t">Consistency</span><div class="big">${[0,1,2,3,4,5,6].filter(i=>mins(addDays(today(),-i))>0).length}/7</div><p class="m">Days studied this week</p></div></div>
 <div class="g"><div class="c"><span class="t">Subject progress</span>${subs().map(s=>`<div class="row"><span>${s}</span><span class="m">${subPct(s)}%</span></div>${bar(subPct(s))}`).join('')}</div>
 <div class="c"><span class="t">Today's targets</span>${tk.length?tk.map(t=>`<div class="${t.x?'done':''}">${t.x?'âœ“':'â€¢'} ${esc(t.t)}</div>`).join(''):'<p class="m">No tasks for today.</p>'}<a href="#planner">Open Planner</a></div></div>
 <div class="g"><div class="c"><span class="t">Recent test performance</span>${la.length?`<div class="big">${pct(la.filter(x=>x.ok).length,la.length)}%</div><p class="m">Accuracy over your last ${la.length} answers</p>`:'<p class="m">Attempt a question to see accuracy here.</p>'}<a href="#practice">Go to Practice Arena</a></div>
 <div class="c"><span class="t">Revision reminders</span>${d.length?d.slice(0,4).map(r=>`<div>${esc(cname(r.id))}</div>`).join(''):'<p class="m">Nothing due today.</p>'}<a href="#revision">Open Revision Hub</a></div></div>
 <div class="c" style="border-color:#3b2f66"><span class="t" style="color:#a78bfa">JARVIS</span><p class="m">Ask for a backlog plan, revision list or test analysis.</p><a class="btn v" href="#jarvis" style="align-self:flex-start">Ask JARVIS</a></div>
 <div class="row" style="justify-content:flex-start"><button class="btn o" data-a="demo">Load sample progress</button><button class="btn o" data-a="reset">Reset all data</button></div>`};

V.academics=()=>`<div><span class="t">Academics</span><h1>Chapters</h1><p class="m">Watching lectures alone never marks a chapter complete. Set the status yourself as you progress. Full syllabus list; edit SYL in script.js to customise.</p></div>
${subs().map(s=>`<div class="c"><div class="row"><h3>${s}</h3><span class="m">${subPct(s)}% complete</span></div>${bar(subPct(s))}
${SYL[s].map((n,i)=>{const id=s+'|'+i;return `<div class="row" style="padding:6px 0;border-top:1px solid #1c2030"><span>${n}</span><select data-ch="${id}" aria-label="Status of ${n}">${ST.map(x=>`<option ${x===stat(id)?'selected':''}>${x}</option>`).join('')}</select></div>`}).join('')}</div>`).join('')}`;

let P={};
const qCard=(q,i,mode)=>{const a=P[i];return `<div class="c"><span class="t">${q.s}</span><div>${esc(q.q)}</div>${q.o.map((o,j)=>{let k='opt';if(a&&a.c!=null){if(j===q.a)k+=' ok';else if(j===a.c)k+=' no'}return `<button class="${k}" data-q="${i}" data-o="${j}" ${a&&a.c!=null?'disabled':''}>${esc(o)}</button>`}).join('')}
${a&&a.c!=null&&a.c!==q.a&&!a.t?`<p class="m">Classify your mistake:</p><div>${MT.map(t=>`<button class="chip" data-mt="${i}|${t}">${t}</button>`).join(' ')}</div>`:''}
${a&&a.c===q.a?'<p class="data">Correct.</p>':''}${a&&a.t?`<p class="m">Logged as: ${a.t}</p>`:''}</div>`};
V.practice=()=>`<div><span class="t">Practice Arena</span><h1>Practice</h1><p class="m">Wrong answers go to your Mistake Notebook once you classify them.</p></div>${Q.map((q,i)=>subs().includes(q.s)?qCard(q,i):'').join('')}`;

let T={on:false,ans:{},st:0,res:null};
V.assessments=()=>{
 const qs=Q.map((q,i)=>[q,i]).filter(([q])=>subs().includes(q.s));
 if(T.res){const r=T.res;return `<div><span class="t">Assessments</span><h1>Test analysis</h1></div><div class="g s"><div class="c"><span class="t">Marks</span><div class="big">${r.marks}/${r.n*4}</div><p class="m">+4 correct, âˆ’1 wrong</p></div><div class="c"><span class="t">Correct</span><div class="big">${r.ok}</div></div><div class="c"><span class="t">Incorrect</span><div class="big">${r.bad}</div></div><div class="c"><span class="t">Unattempted</span><div class="big">${r.un}</div></div><div class="c"><span class="t">Accuracy</span><div class="big">${r.acc}%</div></div><div class="c"><span class="t">Time</span><div class="big">${r.time}s</div></div></div>
 <div class="c"><span class="t">Topic-wise</span>${Object.entries(r.by).map(([s,v])=>`<div class="row"><span>${s}</span><span class="m">${v[0]}/${v[1]} correct</span></div>${bar(pct(v[0],v[1]),'p')}`).join('')}<p class="${r.weak?'est':'m'}">${r.weak?'Needs work: '+r.weak+' (lowest score in this test).':'Great: no weak subject in this test.'}</p></div><button class="btn" data-a="retest">Take another test</button>`}
 if(!T.on)return `<div><span class="t">Assessments</span><h1>Mock test</h1><p class="m">${qs.length} questions, timed, +4 for correct and âˆ’1 for wrong.</p></div><button class="btn" data-a="starttest">Start test</button>`;
 return `<div class="row"><h1>Test in progress</h1><span class="chip" id="tt">0s</span></div>${qs.map(([q,i])=>`<div class="c"><span class="t">${q.s}</span><div>${esc(q.q)}</div>${q.o.map((o,j)=>`<button class="opt ${T.ans[i]===j?'sel':''}" data-ta="${i}|${j}">${esc(o)}</button>`).join('')}</div>`).join('')}<button class="btn" data-a="submittest">Submit test</button>`};

V.analytics=()=>{
 const sc=subs().map(s=>[s,subPct(s)]).sort((a,b)=>b[1]-a[1]),days=[6,5,4,3,2,1,0].map(i=>addDays(today(),-i));
 const mt={};S.att.filter(x=>x.t).forEach(x=>mt[x.t]=(mt[x.t]||0)+1);
 const planned=S.tasks.filter(t=>t.d===today()).length,done=S.tasks.filter(t=>t.d===today()&&t.x).length;
 return `<div><span class="t">Analytics</span><h1>Performance analysis</h1></div>
 <div class="g"><div class="c"><span class="t">Completion by subject</span>${sc.map(([s,p])=>`<div class="row"><span>${s}</span><span class="m">${p}%</span></div>${bar(p)}`).join('')}<p class="data">Strongest: ${sc[0][0]} Â· Weakest: ${sc[sc.length-1][0]}</p></div>
 <div class="c"><span class="t">Accuracy by subject</span>${subs().map(s=>{const a=acc(s);return `<div class="row"><span>${s}</span><span class="m">${a==null?'no data':a+'%'}</span></div>${bar(a||0,'p')}`}).join('')}</div></div>
 <div class="g"><div class="c"><span class="t">Study minutes, last 7 days</span>${days.map(d=>`<div class="row"><span class="m">${d.slice(5)}</span><span class="m">${mins(d)} min</span></div>${bar(Math.min(100,pct(mins(d),S.user.hours*60)))}`).join('')}</div>
 <div class="c"><span class="t">Mistake types</span>${Object.keys(mt).length?Object.entries(mt).map(([k,v])=>`<div class="row"><span>${k}</span><span class="m">${v}</span></div>`).join(''):'<p class="m">Classify wrong answers in Practice Arena to see patterns.</p>'}
 <span class="t">Planned vs actual (today)</span><p class="m">Tasks done: ${done}/${planned} Â· Study: ${mins(today())} of ${S.user.hours*60} min planned</p></div></div>`};

V.planner=()=>{const ds=[...new Set([today(),...S.tasks.map(t=>t.d)])].sort();
 return `<div><span class="t">Planner</span><h1>Daily and weekly plan</h1></div>
 <form class="c" data-f="task"><div class="row"><label class="f" style="flex:1 1 220px">Task<input name="t" required placeholder="e.g. Solve 20 kinematics questions"></label><label class="f">Date<input type="date" name="d" value="${today()}"></label><button class="btn">Add task</button></div></form>
 ${ds.map(d=>`<div class="c"><h3>${d===today()?'Today':d}</h3>${S.tasks.map((t,i)=>t.d===d?`<div class="row"><label style="display:flex;gap:10px;align-items:center;min-height:36px"><input type="checkbox" data-tk="${i}" ${t.x?'checked':''}><span class="${t.x?'done':''}">${esc(t.t)}</span></label><button class="chip" data-del="${i}" aria-label="Delete task">Delete</button></div>`:'').join('')||'<p class="m">No tasks.</p>'}</div>`).join('')}`};

V.revision=()=>{const dl=dueList(),rp=chs().filter(c=>stat(c.id)===ST[4]),wrong=S.att.filter(x=>!x.ok);
 return `<div><span class="t">Revision Hub</span><h1>Spaced revision</h1><p class="m">Completing a chapter schedules revisions after 1, 3, 7, 14 and 30 days.</p></div>
 <div class="g"><div class="c"><span class="t">Scheduled</span>${dl.length?dl.map(r=>`<div class="row"><span>${esc(cname(r.id))}<br><span class="m">Due ${r.due}${r.due<=today()?' Â· due now':''}</span></span><button class="chip" data-rv="${r.id}">Mark revised</button></div>`).join(''):'<p class="m">Mark a chapter COMPLETED in Academics to start its cycle.</p>'}</div>
 <div class="c"><span class="t">Weak-topic revision</span>${rp.length?rp.map(c=>`<div>${esc(c.s+' Â· '+c.n)}</div>`).join(''):'<p class="m">No chapters marked REVISION PENDING.</p>'}<span class="t">Previously incorrect</span><p class="m">${wrong.length} question(s) answered wrong so far.</p></div></div>`};

V.resources=()=>`<div><span class="t">Resources</span><h1>Formula sheets and quick notes</h1></div><div class="g">${subs().map(s=>`<div class="c"><h3>${s}</h3>${RES[s].map(x=>`<div style="padding:6px 0;border-top:1px solid #1c2030">${esc(x)}</div>`).join('')}</div>`).join('')}</div>`;

let F=null;
V.focus=()=>`<div><span class="t">Focus Mode</span><h1>Study timer</h1></div><div class="c"><div class="timer" id="ft">00:00</div><div class="row"><label class="f">Subject<select id="fs">${subs().map(s=>`<option>${s}</option>`).join('')}</select></label>${F?'<button class="btn o" data-a="fstop">Stop and save</button>':'<button class="btn" data-a="fstart">Start session</button>'}</div></div>
<div class="c"><span class="t">Session history</span>${S.sess.length?S.sess.slice(-8).reverse().map(x=>`<div class="row"><span>${x.s}</span><span class="m">${x.d} Â· ${x.m} min</span></div>`).join(''):'<p class="m">No sessions yet.</p>'}</div>`;

V.performance=()=>{const done=chs().filter(c=>stat(c.id)===ST[5]).length,tm=S.sess.reduce((t,x)=>t+x.m,0),ms=[['First chapter completed',done>=1],['Five chapters completed',done>=5],['Ten questions answered',S.att.length>=10],['One hour of focused study',tm>=60],['Half the syllabus done',allPct()>=50]];
 return `<div><span class="t">Performance</span><h1>Goals and milestones</h1></div><div class="g s"><div class="c"><span class="t">Chapters done</span><div class="big">${done}</div></div><div class="c"><span class="t">Questions</span><div class="big">${S.att.length}</div></div><div class="c"><span class="t">Focus time</span><div class="big">${Math.round(tm)} min</div></div></div>
 <div class="c"><span class="t">Milestones</span>${ms.map(([n,ok])=>`<div class="${ok?'data':'m'}">${ok?'âœ“':'â—‹'} ${n}</div>`).join('')}</div>`};

V.community=()=>`<div><span class="t">Community</span><h1>Peer discussion</h1><p class="m">Posts here are saved only on this device. Shared community needs the Supabase backend from Phase 6.</p></div>
<form class="c" data-f="post"><label class="f">Share a doubt or tip<textarea name="p" required style="min-height:80px;padding:10px"></textarea></label><button class="btn" style="align-self:flex-start">Post</button></form>
${S.posts.length?S.posts.slice().reverse().map(p=>`<div class="c"><span class="m">${esc(p.n)} Â· ${p.d}</span><div>${esc(p.p)}</div></div>`).join(''):empty('No posts yet. Start the conversation.')}`;

V.jarvis=()=>`<div><span class="t
