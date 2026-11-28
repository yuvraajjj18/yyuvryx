/* YUVRYX — runs fully in the browser. Data is saved in localStorage on this device. */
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
{s:'Physics',q:'A ball is thrown straight up at 20 m/s (g = 10 m/s²). Maximum height?',o:['10 m','20 m','30 m','40 m'],a:1},
{s:'Physics',q:'The SI unit of impulse is:',o:['N·m','N·s','J','W'],a:1},
{s:'Physics',q:'Dimensional formula of force:',o:['MLT⁻²','ML²T⁻²','MLT⁻¹','ML⁻¹T⁻²'],a:0},
{s:'Physics',q:'Acceleration due to gravity at the centre of the Earth is:',o:['g','g/2','0','infinite'],a:2},
{s:'Chemistry',q:'Moles in 36 g of water (M = 18 g/mol)?',o:['1','2','3','4'],a:1},
{s:'Chemistry',q:'Hybridisation of carbon in methane:',o:['sp','sp²','sp³','dsp²'],a:2},
{s:'Chemistry',q:'pH of a neutral solution at 25 °C:',o:['0','7','14','1'],a:1},
{s:'Chemistry',q:'Atomic number of carbon:',o:['4','6','8','12'],a:1},
{s:'Mathematics',q:'d/dx (sin x) equals:',o:['−cos x','cos x','−sin x','tan x'],a:1},
{s:'Mathematics',q:'Sum of the roots of x² − 5x + 6 = 0:',o:['6','5','−5','1'],a:1},
{s:'Mathematics',q:'∫ 2x dx equals:',o:['x² + C','2x² + C','x + C','2 + C'],a:0},
{s:'Mathematics',q:'log₁₀ 1000 equals:',o:['2','3','10','100'],a:1},
{s:'Biology',q:'The main site of ATP production in a cell:',o:['Ribosome','Mitochondria','Golgi body','Lysosome'],a:1},
{s:'Biology',q:'Chromosomes in a human somatic cell:',o:['23','44','46','48'],a:2},
{s:'Biology',q:'The basic unit of heredity:',o:['Chromosome','Gene','Cell','Protein'],a:1},
{s:'Biology',q:'Photosynthesis takes place in:',o:['Mitochondria','Chloroplast','Nucleus','Ribosome'],a:1}];
const RES={
Physics:['v = u + at','s = ut + ½at²','v² = u² + 2as','F = ma','W = F·d·cosθ'],
Chemistry:['n = m / M','PV = nRT','pH = −log[H⁺]','ΔG = ΔH − TΔS'],
Mathematics:['(a+b)² = a² + 2ab + b²','d/dx(xⁿ) = nxⁿ⁻¹','∫xⁿ dx = xⁿ⁺¹/(n+1) + C','x = (−b ± √(b²−4ac)) / 2a'],
Biology:['Mitochondria: ATP production','DNA → RNA → Protein','Photosynthesis: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂','Mendel: dominance, segregation, independent assortment']};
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
const cname=id=>{const [s,i]=id.split('|');return s+' · '+SYL[s][i]};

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
 <div class="c"><span class="t">Today's targets</span>${tk.length?tk.map(t=>`<div class="${t.x?'done':''}">${t.x?'✓':'•'} ${esc(t.t)}</div>`).join(''):'<p class="m">No tasks for today.</p>'}<a href="#planner">Open Planner</a></div></div>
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
 if(T.res){const r=T.res;return `<div><span class="t">Assessments</span><h1>Test analysis</h1></div><div class="g s"><div class="c"><span class="t">Marks</span><div class="big">${r.marks}/${r.n*4}</div><p class="m">+4 correct, −1 wrong</p></div><div class="c"><span class="t">Correct</span><div class="big">${r.ok}</div></div><div class="c"><span class="t">Incorrect</span><div class="big">${r.bad}</div></div><div class="c"><span class="t">Unattempted</span><div class="big">${r.un}</div></div><div class="c"><span class="t">Accuracy</span><div class="big">${r.acc}%</div></div><div class="c"><span class="t">Time</span><div class="big">${r.time}s</div></div></div>
 <div class="c"><span class="t">Topic-wise</span>${Object.entries(r.by).map(([s,v])=>`<div class="row"><span>${s}</span><span class="m">${v[0]}/${v[1]} correct</span></div>${bar(pct(v[0],v[1]),'p')}`).join('')}<p class="${r.weak?'est':'m'}">${r.weak?'Needs work: '+r.weak+' (lowest score in this test).':'Great: no weak subject in this test.'}</p></div><button class="btn" data-a="retest">Take another test</button>`}
 if(!T.on)return `<div><span class="t">Assessments</span><h1>Mock test</h1><p class="m">${qs.length} questions, timed, +4 for correct and −1 for wrong.</p></div><button class="btn" data-a="starttest">Start test</button>`;
 return `<div class="row"><h1>Test in progress</h1><span class="chip" id="tt">0s</span></div>${qs.map(([q,i])=>`<div class="c"><span class="t">${q.s}</span><div>${esc(q.q)}</div>${q.o.map((o,j)=>`<button class="opt ${T.ans[i]===j?'sel':''}" data-ta="${i}|${j}">${esc(o)}</button>`).join('')}</div>`).join('')}<button class="btn" data-a="submittest">Submit test</button>`};

V.analytics=()=>{
 const sc=subs().map(s=>[s,subPct(s)]).sort((a,b)=>b[1]-a[1]),days=[6,5,4,3,2,1,0].map(i=>addDays(today(),-i));
 const mt={};S.att.filter(x=>x.t).forEach(x=>mt[x.t]=(mt[x.t]||0)+1);
 const planned=S.tasks.filter(t=>t.d===today()).length,done=S.tasks.filter(t=>t.d===today()&&t.x).length;
 return `<div><span class="t">Analytics</span><h1>Performance analysis</h1></div>
 <div class="g"><div class="c"><span class="t">Completion by subject</span>${sc.map(([s,p])=>`<div class="row"><span>${s}</span><span class="m">${p}%</span></div>${bar(p)}`).join('')}<p class="data">Strongest: ${sc[0][0]} · Weakest: ${sc[sc.length-1][0]}</p></div>
 <div class="c"><span class="t">Accuracy by subject</span>${subs().map(s=>{const a=acc(s);return `<div class="row"><span>${s}</span><span class="m">${a==null?'no data':a+'%'}</span></div>${bar(a||0,'p')}`}).join('')}</div></div>
 <div class="g"><div class="c"><span class="t">Study minutes, last 7 days</span>${days.map(d=>`<div class="row"><span class="m">${d.slice(5)}</span><span class="m">${mins(d)} min</span></div>${bar(Math.min(100,pct(mins(d),S.user.hours*60)))}`).join('')}</div>
 <div class="c"><span class="t">Mistake types</span>${Object.keys(mt).length?Object.entries(mt).map(([k,v])=>`<div class="row"><span>${k}</span><span class="m">${v}</span></div>`).join(''):'<p class="m">Classify wrong answers in Practice Arena to see patterns.</p>'}
 <span class="t">Planned vs actual (today)</span><p class="m">Tasks done: ${done}/${planned} · Study: ${mins(today())} of ${S.user.hours*60} min planned</p></div></div>`};

V.planner=()=>{const ds=[...new Set([today(),...S.tasks.map(t=>t.d)])].sort();
 return `<div><span class="t">Planner</span><h1>Daily and weekly plan</h1></div>
 <form class="c" data-f="task"><div class="row"><label class="f" style="flex:1 1 220px">Task<input name="t" required placeholder="e.g. Solve 20 kinematics questions"></label><label class="f">Date<input type="date" name="d" value="${today()}"></label><button class="btn">Add task</button></div></form>
 ${ds.map(d=>`<div class="c"><h3>${d===today()?'Today':d}</h3>${S.tasks.map((t,i)=>t.d===d?`<div class="row"><label style="display:flex;gap:10px;align-items:center;min-height:36px"><input type="checkbox" data-tk="${i}" ${t.x?'checked':''}><span class="${t.x?'done':''}">${esc(t.t)}</span></label><button class="chip" data-del="${i}" aria-label="Delete task">Delete</button></div>`:'').join('')||'<p class="m">No tasks.</p>'}</div>`).join('')}`};

V.revision=()=>{const dl=dueList(),rp=chs().filter(c=>stat(c.id)===ST[4]),wrong=S.att.filter(x=>!x.ok);
 return `<div><span class="t">Revision Hub</span><h1>Spaced revision</h1><p class="m">Completing a chapter schedules revisions after 1, 3, 7, 14 and 30 days.</p></div>
 <div class="g"><div class="c"><span class="t">Scheduled</span>${dl.length?dl.map(r=>`<div class="row"><span>${esc(cname(r.id))}<br><span class="m">Due ${r.due}${r.due<=today()?' · due now':''}</span></span><button class="chip" data-rv="${r.id}">Mark revised</button></div>`).join(''):'<p class="m">Mark a chapter COMPLETED in Academics to start its cycle.</p>'}</div>
 <div class="c"><span class="t">Weak-topic revision</span>${rp.length?rp.map(c=>`<div>${esc(c.s+' · '+c.n)}</div>`).join(''):'<p class="m">No chapters marked REVISION PENDING.</p>'}<span class="t">Previously incorrect</span><p class="m">${wrong.length} question(s) answered wrong so far.</p></div></div>`};

V.resources=()=>`<div><span class="t">Resources</span><h1>Formula sheets and quick notes</h1></div><div class="g">${subs().map(s=>`<div class="c"><h3>${s}</h3>${RES[s].map(x=>`<div style="padding:6px 0;border-top:1px solid #1c2030">${esc(x)}</div>`).join('')}</div>`).join('')}</div>`;

let F=null;
V.focus=()=>`<div><span class="t">Focus Mode</span><h1>Study timer</h1></div><div class="c"><div class="timer" id="ft">00:00</div><div class="row"><label class="f">Subject<select id="fs">${subs().map(s=>`<option>${s}</option>`).join('')}</select></label>${F?'<button class="btn o" data-a="fstop">Stop and save</button>':'<button class="btn" data-a="fstart">Start session</button>'}</div></div>
<div class="c"><span class="t">Session history</span>${S.sess.length?S.sess.slice(-8).reverse().map(x=>`<div class="row"><span>${x.s}</span><span class="m">${x.d} · ${x.m} min</span></div>`).join(''):'<p class="m">No sessions yet.</p>'}</div>`;

V.performance=()=>{const done=chs().filter(c=>stat(c.id)===ST[5]).length,tm=S.sess.reduce((t,x)=>t+x.m,0),ms=[['First chapter completed',done>=1],['Five chapters completed',done>=5],['Ten questions answered',S.att.length>=10],['One hour of focused study',tm>=60],['Half the syllabus done',allPct()>=50]];
 return `<div><span class="t">Performance</span><h1>Goals and milestones</h1></div><div class="g s"><div class="c"><span class="t">Chapters done</span><div class="big">${done}</div></div><div class="c"><span class="t">Questions</span><div class="big">${S.att.length}</div></div><div class="c"><span class="t">Focus time</span><div class="big">${Math.round(tm)} min</div></div></div>
 <div class="c"><span class="t">Milestones</span>${ms.map(([n,ok])=>`<div class="${ok?'data':'m'}">${ok?'✓':'○'} ${n}</div>`).join('')}</div>`};

V.community=()=>`<div><span class="t">Community</span><h1>Peer discussion</h1><p class="m">Posts here are saved only on this device. Shared community needs the Supabase backend from Phase 6.</p></div>
<form class="c" data-f="post"><label class="f">Share a doubt or tip<textarea name="p" required style="min-height:80px;padding:10px"></textarea></label><button class="btn" style="align-self:flex-start">Post</button></form>
${S.posts.length?S.posts.slice().reverse().map(p=>`<div class="c"><span class="m">${esc(p.n)} · ${p.d}</span><div>${esc(p.p)}</div></div>`).join(''):empty('No posts yet. Start the conversation.')}`;

V.jarvis=()=>`<div><span class="t" style="color:#a78bfa">JARVIS</span><h1>Your academic assistant</h1><p class="m">Answers use your saved data and label it <span class="data">Your data</span> or <span class="est">AI estimate</span>. A live AI model for solving doubts must be connected through a server (see README).</p></div>
<div class="chat">${S.chat.length?S.chat.map(m=>`<div class="${m.r}">${m.r==='me'?esc(m.t):m.t}</div>`).join(''):empty('Try: "Plan my backlog", "What should I revise?", "Analyse my tests", "Plan my day".')}</div>
<div>${['Plan my backlog','What should I revise?','Analyse my tests','Plan my day'].map(x=>`<button class="chip" data-jq="${x}">${x}</button>`).join(' ')}</div>
<form class="row" data-f="jarvis"><label class="f" style="flex:1 1 280px"><span style="position:absolute;left:-9999px">Message JARVIS</span><input name="m" required placeholder="Ask JARVIS..." autocomplete="off"></label><button class="btn v">Send</button></form>`;

function jarvis(m){
 m=m.toLowerCase();const u=S.user,bl=backlog().sort((a,b)=>ST.indexOf(stat(b.id))-ST.indexOf(stat(a.id)));
 const D=t=>`<b class="data">Your data</b><br>${t}`,E=t=>`<br><br><b class="est">AI estimate</b><br>${t}`;
 if(/backlog|pending|priority/.test(m)){if(!bl.length)return D('No pending chapters. Everything is completed.');
  return D(`${bl.length} chapter(s) pending. Closest to finishing:<br>${bl.slice(0,5).map(c=>`• ${esc(c.s+' · '+c.n)} (${stat(c.id)})`).join('<br>')}`)+E('Finish chapters that are nearly done first; they give the fastest drop in backlog.')}
 if(/revis/.test(m)){const d=dueList().filter(r=>r.due<=today()),rp=chs().filter(c=>stat(c.id)===ST[4]);
  return D(d.length||rp.length?`Due now: ${d.map(r=>esc(cname(r.id))).join(', ')||'none'}<br>Marked revision pending: ${rp.map(c=>esc(c.n)).join(', ')||'none'}`:'Nothing is due for revision right now.')+E('Revise the oldest due chapter first, then your weakest subject by accuracy.')}
 if(/test|analy|weak|mistake|accuracy/.test(m)){const a=subs().map(s=>[s,acc(s)]).filter(x=>x[1]!=null).sort((x,y)=>x[1]-y[1]);if(!a.length)return D('No answers recorded yet. Try Practice Arena or Assessments first.');
  const mt={};S.att.filter(x=>x.t).forEach(x=>mt[x.t]=(mt[x.t]||0)+1);const top=Object.entries(mt).sort((x,y)=>y[1]-x[1])[0];
  return D(a.map(x=>`${x[0]}: ${x[1]}% accuracy`).join('<br>')+(top?`<br>Most common mistake: ${top[0]} (${top[1]})`:''))+E(`Prioritise ${a[0][0]} practice; it is your lowest-accuracy subject so far.`)}
 if(/plan|today|schedule|day/.test(m)){const h=u.hours,top=bl[0];
  return D(`Planned study time: ${h} hour(s) per day. Top pending chapter: ${top?esc(top.s+' · '+top.n):'none'}.`)+E(`Suggested split: ${Math.round(h*.5*60)} min learning, ${Math.round(h*.3*60)} min practice, ${Math.round(h*.2*60)} min revision.`)}
 return D(`I can see ${backlog().length} pending chapters and ${S.att.length} recorded answers.`)+E('Ask me to plan your backlog, list revision, analyse your tests, or plan your day.')}

/* ---------- shell ---------- */
function route(){
 const app=$('#app');
 if(!S.user){app.innerHTML=`<div class="auth"><div><div class="brand" style="padding:0">${LOGO}<span>YUVRYX</span></div><h1 class="hero">Beyond preparation.<br><span>Towards mastery.</span></h1><p class="m">One platform for your entire JEE or NEET preparation. Set up your profile to begin.</p></div>
 <div><form data-f="onboard" style="display:flex;flex-direction:column;gap:16px;max-width:460px"><h2>Create your profile</h2>
 <label class="f">Your name<input name="name" required></label>
 <label class="f">Exam<select name="exam"><option>JEE</option><option>NEET</option></select></label>
 <label class="f">Class<select name="cls"><option>Class 11</option><option>Class 12</option><option>Dropper</option></select></label>
 <label class="f">Daily study hours<input name="hours" type="number" min="1" max="16" value="6"></label>
 <label style="display:flex;gap:10px;align-items:center;min-height:44px"><input type="checkbox" name="demo" checked> Start with sample progress</label>
 <button class="btn">Enter Command Center</button></form></div></div>`;return}
 const k=(location.hash.slice(1)||'dashboard');const key=V[k]?k:'dashboard';
 app.innerHTML=`<div class="shell"><nav><div class="brand">${LOGO}<span>YUVRYX</span></div>${NAV.map(([id,n])=>`<a class="n ${id==='jarvis'?'j':''} ${id===key?'on':''}" href="#${id}">${n}</a>`).join('')}</nav><main>${V[key]()}</main></div>`;
 tick()}
function tick(){const e=$('#ft');if(e&&F){const s=Math.floor((Date.now()-F.t)/1000);e.textContent=String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')}
 const t=$('#tt');if(t&&T.on)t.textContent=Math.floor((Date.now()-T.st)/1000)+'s'}
setInterval(tick,1000);
window.addEventListener('hashchange',route);

document.addEventListener('submit',e=>{const f=e.target.dataset.f;if(!f)return;e.preventDefault();const d=Object.fromEntries(new FormData(e.target));
 if(f==='onboard'){S.user={name:d.name.trim(),exam:d.exam,cls:d.cls,hours:Math.max(1,+d.hours||6)};if(d.demo)seed();location.hash='dashboard'}
 if(f==='task')S.tasks.push({t:d.t.trim(),d:d.d||today(),x:false});
 if(f==='post')S.posts.push({n:S.user.name,p:d.p.trim(),d:today()});
 if(f==='jarvis'){S.chat.push({r:'me',t:d.m},{r:'ai',t:jarvis(d.m)});S.chat=S.chat.slice(-30)}
 save();route()});
document.addEventListener('change',e=>{const t=e.target;
 if(t.dataset.ch){S.ch[t.dataset.ch]=t.value;if(t.value===ST[5]&&!S.rev[t.dataset.ch])S.rev[t.dataset.ch]={d:today(),n:0};save();route()}
 if(t.dataset.tk!=null){S.tasks[+t.dataset.tk].x=t.checked;save();route()}});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const D=b.dataset;
 if(D.a==='demo'){seed();save()}
 else if(D.a==='reset'&&confirm('Delete all YUVRYX data on this device?')){localStorage.removeItem('yuvryx2');S={user:null,ch:{},rev:{},tasks:[],sess:[],att:[],chat:[],posts:[]};location.hash='';}
 else if(D.q!=null){const i=+D.q,j=+D.o,q=Q[i],ok=j===q.a;P[i]={c:j};S.att.push({s:q.s,ok,t:null,ts:Date.now()});if(ok)P[i].t=null;P[i].idx=S.att.length-1;save()}
 else if(D.mt){const [i,t]=D.mt.split('|');P[i].t=t;S.att[P[i].idx].t=t;save()}
 else if(D.del!=null)S.tasks.splice(+D.del,1),save();
 else if(D.rv){const r=S.rev[D.rv];r.d=today();r.n++;save()}
 else if(D.jq){S.chat.push({r:'me',t:D.jq},{r:'ai',t:jarvis(D.jq)});save()}
 else if(D.a==='fstart')F={t:Date.now(),s:$('#fs').value};
 else if(D.a==='fstop'){S.sess.push({s:F.s,d:today(),m:Math.max(0.1,Math.round((Date.now()-F.t)/6000)/10)});F=null;save()}
 else if(D.a==='starttest'||D.a==='retest')T={on:true,ans:{},st:Date.now(),res:null};
 else if(D.ta){const [i,j]=D.ta.split('|');T.ans[i]=+j}
 else if(D.a==='submittest'){const qs=Q.map((q,i)=>[q,i]).filter(([q])=>subs().includes(q.s));let ok=0,bad=0,by={};
  qs.forEach(([q,i])=>{by[q.s]=by[q.s]||[0,0];by[q.s][1]++;const a=T.ans[i];if(a==null)return;if(a===q.a){ok++;by[q.s][0]++}else bad++;S.att.push({s:q.s,ok:a===q.a,t:a===q.a?null:'Test mistake',ts:Date.now()})});
  const w=Object.entries(by).sort((x,y)=>x[1][0]/x[1][1]-y[1][0]/y[1][1])[0];
  T={on:false,ans:{},res:{n:qs.length,ok,bad,un:qs.length-ok-bad,marks:ok*4-bad,acc:pct(ok,ok+bad),time:Math.floor((Date.now()-T.st)/1000),by,weak:w&&w[1][0]<w[1][1]?w[0]:''}};save()}
 else return;
 route()});
route();
