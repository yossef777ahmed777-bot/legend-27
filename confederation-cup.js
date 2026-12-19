(()=> {
const G=[
{name:'A',t:[['اتحاد الجزائر','DZ','#d92d38','#fff'],['الوداد الرياضي','MA','#c92332','#fff'],['شباب بلوزداد','DZ','#d92b37','#fff'],['الزمالك','EG','#fff','#d71920']]},
{name:'B',t:[['دجوليبا المالي','ML','#e7c22b','#17202a'],['مانييما يونيون','CD','#e8b629','#17202a'],['ستيلينبوش','ZA','#173f83','#fff'],['المصري','EG','#1c9c4e','#fff']]},
{name:'C',t:[['أولمبيك آسفي','MA','#15945b','#fff'],['عزام','TZ','#1e9b68','#fff'],['أوتوهو','CG','#e7c22b','#17202a'],['كايزر تشيفز','ZA','#d6b21e','#17202a']]},
{name:'D',t:[['سان بيدرو','CI','#f28c28','#fff'],['نيروبي يونايتد','KE','#1e6b42','#fff'],['سينغيدا بلاك ستارز','TZ','#1c5c9a','#fff'],['زيسكو يونايتد','ZM','#d62c32','#fff']]}
];
const T=G.flatMap((g,gi)=>g.t.map((x,i)=>({id:gi*4+i,name:x[0],country:x[1],a:x[2],b:x[3],g:gi})));
const COUNTRY={EG:'مصر',MA:'المغرب',ML:'مالي',CD:'الكونغو الديمقراطية',ZA:'جنوب إفريقيا',DZ:'الجزائر',TZ:'تنزانيا',CG:'الكونغو',CI:'كوت ديفوار',KE:'كينيا',ZM:'زامبيا'};
const Q=[
['من فاز بكأس العالم 2022؟','الأرجنتين',['فرنسا','البرازيل','ألمانيا']],
['كم لاعبًا يبدأ به كل فريق مباراة كرة القدم؟','11',['10','9','12']],
['أي دولة استضافت كأس العالم 2010؟','جنوب إفريقيا',['مصر','المغرب','غانا']],
['كم نقطة يحصل عليها الفريق عند الفوز في الدوري؟','3',['1','2','4']],
['ما المنتخب الأكثر تتويجًا بكأس أمم إفريقيا؟','مصر',['الكاميرون','نيجيريا','غانا']],
['ما النادي المصري الملقب بزعيم الثغر؟','الاتحاد السكندري',['الإسماعيلي','المصري','سموحة']],
['كم شوطًا في مباراة كرة القدم؟','شوطان',['3 أشواط','4 أشواط','شوط واحد']],
['ما الدولة التي ينتمي إليها نادي الرجاء؟','المغرب',['تونس','الجزائر','السنغال']],
['كم دقيقة زمن المباراة الأصلي؟','90 دقيقة',['80 دقيقة','100 دقيقة','120 دقيقة']],
['ما لون البطاقة التي تعني الطرد؟','الحمراء',['الصفراء','الزرقاء','الخضراء']],
['ما عاصمة زامبيا؟','لوساكا',['كمبالا','دار السلام','مابوتو']],
['ما المنتخب الملقب بمحاربي الصحراء؟','الجزائر',['تونس','المغرب','مصر']],
['ما اسم البطولة الثانية للأندية في إفريقيا؟','كأس الكونفدرالية',['كأس العالم للأندية','السوبر الإفريقي','دوري أبطال أوروبا']]
];
const $=s=>document.querySelector(s), esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const R=n=>Math.floor(Math.random()*n), sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){let j=R(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const tm=id=>T.find(x=>x.id===id), S=()=>D.cafConfedCup||null, saveS=s=>{D.cafConfedCup=s;save()};
let root=null,showDashboard=false,cafTwo=false,cafNames=['اللاعب 1','اللاعب 2'];
function rr(ids){let a=ids.slice(),out=[];for(let r=0;r<3;r++){const pairs=[[a[0],a[3]],[a[1],a[2]]];out.push(pairs);a=[a[0],a[3],a[1],a[2]]}return out.concat(out.map(round=>round.map(([h,a])=>[a,h])))}
function randomGroups(previous){const prev=previous?JSON.stringify(previous):null;for(let attempt=0;attempt<5000;attempt++){const pots=[0,1,2,3].map(p=>sh(G.map((g,gi)=>gi*4+p))),groups=[0,1,2,3].map(i=>pots.map(p=>p[i]));const valid=groups.every(ids=>{const counts={};ids.forEach(id=>counts[tm(id).country]=(counts[tm(id).country]||0)+1);return Object.values(counts).every(n=>n<=2)});if(valid&&JSON.stringify(groups)!==prev)return groups}const base=[[0,1,2,3],[4,5,6,7],[8,9,10,11],[12,13,14,15]],alt=[[0,1,2,3],[4,5,6,7],[8,9,10,15],[12,13,14,11]];return JSON.stringify(base)!==prev?base:alt}
function fresh(id){showDashboard=false;const groups=randomGroups(D.cafConfedCupLastGroups),f=[];D.cafConfedCupLastGroups=groups.map(x=>x.slice());groups.forEach((ids,gi)=>{const rounds=rr(ids);rounds.forEach((rs,r)=>rs.forEach(([h,a])=>f.push({r,g:gi,h,a,hs:null,as:null}))) });return {version:3,team:id,groups,stage:'draw',round:0,fixtures:f,quiz:null,ko:null,position:0,rewarded:false,rewardPending:false,two:cafTwo,nm:[cafNames[0].trim()||'اللاعب 1',cafNames[1].trim()||'اللاعب 2']}}
function table(s,gi){let ids=s.groups?.[gi]||G[gi].t.map((_,i)=>gi*4+i),a=ids.map(id=>({id,p:0,w:0,d:0,l:0,gf:0,ga:0}));s.fixtures.filter(m=>m.g===gi&&m.hs!==null).forEach(m=>{let h=a.find(x=>x.id===m.h),v=a.find(x=>x.id===m.a);h.gf+=m.hs;h.ga+=m.as;v.gf+=m.as;v.ga+=m.hs;if(m.hs>m.as){h.p+=3;h.w++;v.l++}else if(m.hs<m.as){v.p+=3;v.w++;h.l++}else{h.p++;v.p++;h.d++;v.d++}});const h2h=(x,y)=>{const games=s.fixtures.filter(m=>m.g===gi&&m.hs!==null&&((m.h===x.id&&m.a===y.id)||(m.h===y.id&&m.a===x.id)));let xp=0,yp=0,xgf=0,ygf=0,xga=0,yga=0;games.forEach(m=>{const xh=m.h===x.id,xf=xh?m.hs:m.as,yf=xh?m.as:m.hs;xgf+=xf;xga+=yf;ygf+=yf;yga+=xf;if(xf>yf)xp+=3;else if(xf<yf)yp+=3;else{xp++;yp++}});return (yp-xp)||((ygf-yga)-(xgf-xga))||(ygf-xgf)};return a.sort((x,y)=>y.p-x.p||h2h(x,y)||(y.gf-y.ga)-(x.gf-x.ga)||y.gf-x.gf||x.id-y.id)}
function makeTie(h,a){return {legs:[{h,a,hs:null,as:null},{h:a,a:h,hs:null,as:null}],winner:null,loser:null}}
function resolveTie(t){const x=t.legs[0],y=t.legs[1],hg=x.hs+y.as,ag=x.as+y.hs;t.aggregate={home:hg,away:ag};if(hg>ag)t.winner=x.h;else if(ag>hg)t.winner=x.a;else if(y.as>x.as)t.winner=x.h;else if(x.as>y.as)t.winner=x.a;else{t.winner=R(2)?x.h:x.a;t.decidedBy='ركلات الترجيح'}t.loser=t.winner===x.h?x.a:x.h}
function simTie(t){t.legs.forEach(m=>{m.hs=R(4);m.as=R(4)});resolveTie(t)}
function normalizeState(s){if(!s)return false;let changed=false;if(!Array.isArray(s.groups)){s.groups=G.map((g,gi)=>g.t.map((_,i)=>gi*4+i));changed=true}if(!s.ko)s.ko={qf:[],sf:[],final:[]};for(const k of ['qf','sf','final'])if(Array.isArray(s.ko[k]))s.ko[k]=s.ko[k].map(m=>{if(Array.isArray(m.legs))return m;changed=true;const t=makeTie(m.h,m.a);if(m.hs!==null&&m.hs!==undefined){t.legs[0].hs=m.hs;t.legs[0].as=m.as;if(m.winner!==undefined){t.winner=m.winner;t.loser=m.loser}}return t});if(!Number.isInteger(s.koLeg)){s.koLeg=0;changed=true}if(changed)saveS(s);return changed}
function options(s){let q=Q[s.quiz.order[s.quiz.i]];s.quiz.opts=sh([q[1],...q[2]])}
function startQuiz(){let s=S();s.quiz={order:sh(Q.map((_,i)=>i)).slice(0,s.two?6:3),i:0,good:0,goodA:0,goodB:0,opts:[]};options(s);saveS(s);draw()}
function finish(s,pos){s.position=pos;s.stage='done';if(pos>0&&!s.rewarded&&!s.rewardPending){const r={1:[1200,500],2:[800,350],3:[500,250]}[pos],cloud=typeof cloudWalletActive!=='undefined'&&cloudWalletActive;if(cloud){add(r[1],0);s.rewardPending=true;s.pendingCoins=r[0]}else{add(r[1],r[0]);s.rewarded=true}D.cafConfedCupHistory=D.cafConfedCupHistory||[];D.cafConfedCupHistory.unshift({club:tm(s.team).name,position:pos,at:Date.now(),coins:cloud?0:r[0],pendingCoins:cloud?r[0]:0,xp:r[1]});D.cafConfedCupHistory=D.cafConfedCupHistory.slice(0,20)}saveS(s)}
function advancePhase(s){if(s.stage==='qf'){let w=sh(s.ko.qf.map(t=>t.winner));s.ko.sf=[makeTie(w[0],w[1]),makeTie(w[2],w[3])];if(!s.ko.sf.some(t=>t.legs.some(m=>m.h===s.team||m.a===s.team))){finish(s,0);return}s.stage='sf';s.koLeg=0}else if(s.stage==='sf'){let a=s.ko.sf;s.ko.final=[makeTie(a[0].winner,a[1].winner)];if(a.some(t=>t.loser===s.team)){finish(s,3);return}s.stage='final';s.koLeg=0}else if(s.stage==='final')finish(s,s.ko.final[0].winner===s.team?1:2)}

const css=`
#app .coach-screen.eg.caf,.eg-ov.caf-ov{--acc:#d8b65d;--ok:#6fd6a3;--okbg:#10382c;--card:#102c27;--bg2:#0b211c;--line:#28564a;--secbg:#173b33;--opt:#173b33;--bg:#071a16;--txt:#e9f3ed;--mut:#a9c2b7}
html:has(.coach-screen.eg.caf),body:has(.coach-screen.eg.caf),#app:has(.coach-screen.eg.caf){background:linear-gradient(160deg,#041b17,#05110f) fixed!important}
.eg-ov.caf-ov{background:linear-gradient(160deg,#041b17,#05110f);color:var(--txt)}
#app .coach-screen.eg.caf .eg-steps .on{color:#142018}
`;
function mount(){
 if(!$('#cafCupStyle')){const st=document.createElement('style');st.id='cafCupStyle';st.textContent=css;document.head.appendChild(st)}
 document.querySelectorAll('#cafCupOverlay,.eg-ov.caf-ov').forEach(x=>x.remove());
}
function close(){
 document.querySelectorAll('.eg-ov.caf-ov').forEach(x=>x.remove());
 if(typeof coachRender==='function'&&typeof coachRun!=='undefined'&&coachRun)coachRender();
 else if(typeof startCoachChallenge==='function')startCoachChallenge(false);
 else if(typeof go==='function')go('home');
}
const out=h=>{mount();shell('<main class="coach-screen eg caf">'+h+'</main>',false)};
const A=s=>app.querySelector(s);
const crest=(id,s=34)=>{const t=tm(id),n=String(t.name).replace(/^ال/,'');return '<span class="eg-crest" style="--a:'+t.a+';--b:'+t.b+';--t:#fff;width:'+s+'px;height:'+Math.round(s*1.15)+'px;font-size:'+Math.round(s*.46)+'px">'+esc(n[0]||'؟')+'</span>'};
const nm=id=>esc(tm(id).name);
const STAGE={draw:'قرعة البطولة',groups:'مرحلة المجموعات',groupsDone:'حسم المجموعات',qf:'ربع النهائي',sf:'نصف النهائي',third:'المركز الثالث',final:'النهائي',done:'نهاية البطولة'};
function stepper(s){const o=['groups','qf','sf','final'],map={draw:'groups',groups:'groups',groupsDone:'groups',qf:'qf',sf:'sf',third:'final',final:'final',done:'final'},cur=map[s.stage]||'groups',Lb={groups:'المجموعات',qf:'ربع',sf:'نصف',final:'النهائي'};return '<div class="eg-steps">'+o.map(k=>'<span class="'+(k===cur?'on':o.indexOf(k)<o.indexOf(cur)?'done':'')+'">'+Lb[k]+'</span>').join('')+'</div>'}
function head(){return '<div class="coach-head"><button class="sec" id="cafClose">خروج</button><span class="pill eg-pill">LEGEND 27 • CAF CONFEDERATION CUP</span></div>'+(S()?'<div class="eg-cup-nav"><button class="sec" id="cafDashboard">📊 لوحة البطولة</button><button class="sec" id="cafAbandon">إنهاء البطولة وبدء أخرى</button></div>':'')}
const rep=m=>'<div class="coach-report" style="padding:12px;border-bottom:1px solid var(--line)"><span>'+crest(m.h,22)+' '+nm(m.h)+'</span><b style="direction:ltr">'+(m.hs===null?'VS':m.hs+' - '+m.as)+'</b><span>'+nm(m.a)+' '+crest(m.a,22)+'</span></div>';
function tieHTML(t){const x=t.legs[0],y=t.legs[1],agg=t.aggregate?'<p class="eg-note">الإجمالي: '+t.aggregate.home+' - '+t.aggregate.away+'</p>':'';return '<div style="margin:8px 0 14px"><h3>'+crest(x.h,24)+' '+nm(x.h)+' × '+nm(x.a)+' '+crest(x.a,24)+'</h3><p class="eg-note">مباراة الذهاب</p>'+rep(x)+'<p class="eg-note">مباراة الإياب</p>'+rep(y)+agg+'</div>'}
function tbl(s,gi){const hi=s.team;return '<table class="eg-tbl"><tr><th>#</th><th>الفريق</th><th>لعب</th><th>له/عليه</th><th>+/-</th><th>نقاط</th></tr>'+table(s,gi).map((t,k)=>'<tr class="'+(k<2?'egq':'')+' '+(t.id===hi?'egme':'')+'"><td>'+(k+1)+'</td><td>'+crest(t.id,18)+' '+nm(t.id)+'</td><td>'+(t.w+t.d+t.l)+'</td><td>'+t.gf+'/'+t.ga+'</td><td>'+(t.gf-t.ga)+'</td><td><b>'+t.p+'</b></td></tr>').join('')+'</table>'}
function groups(s){return '<div class="eg-groups">'+G.map((g,gi)=>'<div class="eg-gcard"><div class="mini">المجموعة '+g.name+'</div>'+table(s,gi).map((t,k)=>'<div class="eg-mrow '+(k<2?'egq':'')+' '+(t.id===s.team?'egme':'')+'">'+crest(t.id,16)+'<b>'+nm(t.id)+'</b><em>'+t.p+'</em></div>').join('')+'</div>').join('')+'</div><p class="eg-note">أول وثاني كل مجموعة يتأهلان إلى ربع النهائي.</p>'}
function curMatch(s){if(s.stage==='groups')return s.fixtures.find(x=>x.r===s.round&&(x.h===s.team||x.a===s.team));if(['qf','sf','final'].includes(s.stage)){const tie=s.ko[s.stage]?.find(x=>x.legs?.some(y=>y.h===s.team||y.a===s.team));return tie?.legs[s.koLeg||0]}return null}
function dashboard(){
 const s=S();if(!s)return;mount();
 const gi=s.groups.findIndex(ids=>ids.includes(s.team)),rank=table(s,gi),me=rank.find(x=>x.id===s.team),next=s.fixtures.find(m=>m.hs===null&&(m.h===s.team||m.a===s.team));
 let ko='';if(s.ko){for(const k of ['qf','sf','final'])if(s.ko[k]?.length)ko+='<h4>'+({qf:'ربع النهائي',sf:'نصف النهائي',final:'النهائي'}[k])+'</h4><div class="eg-gcard">'+s.ko[k].map(x=>Array.isArray(x.legs)?tieHTML(x):rep(x)).join('')+'</div>'}
 const o=document.createElement('div');o.className='eg-ov caf-ov';
 o.innerHTML='<div class="eg-ovh"><b>📊 لوحة البطولة</b><button class="sec" id="cafDx">إغلاق ✕</button></div><div class="eg-gcard"><div class="mini">ناديك • المجموعة '+G[gi].name+'</div><div class="eg-mrow egme">'+crest(s.team,22)+'<b>'+nm(s.team)+'</b><em>'+me.p+' نقطة</em></div><div class="eg-mrow"><b>الترتيب</b><em>'+(rank.findIndex(x=>x.id===s.team)+1)+'</em></div><div class="eg-mrow"><b>فارق الأهداف</b><em>'+(me.gf-me.ga)+'</em></div><div class="eg-mrow"><b>المرحلة الحالية</b><em>'+esc(STAGE[s.stage]||s.stage)+'</em></div></div>'+(next?'<h4>المباراة القادمة</h4>'+rep(next):'')+'<h4>المجموعات</h4>'+groups(s)+'<h4>مباريات فريقك</h4>'+s.fixtures.filter(m=>m.g===gi&&(m.h===s.team||m.a===s.team)).map(rep).join('')+ko;
 document.body.appendChild(o);const x=o.querySelector('#cafDx');if(x)x.onclick=()=>o.remove();
}
function selectPage(){
 out(head()+'<section class="coach-hero"><div class="coach-ball">🌍🏆</div><div class="mini">LEGEND 27 • CAF CONFEDERATION CUP</div><h1>كأس الكونفدرالية الإفريقية</h1><p>موسم 2025/26 • بطولة إفريقية مستقلة بنظامها وقرعتها ومبارياتها. الشعارات رمزية وغير رسمية.</p><div class="coach-stats"><div><b>4</b><small>مجموعات</small></div><div><b>16</b><small>ناديًا</small></div><div><b>8</b><small>يتأهلون</small></div></div></section>'
 +'<section class="coach-panel"><h3>🎯 نظام الأسئلة التلقائي</h3><p class="eg-note">أسئلة متنوعة تتدرج في الصعوبة خلال البطولة.</p></section>'
 +'<section class="coach-panel"><h3>وضع اللعب</h3><div class="eg-diff eg-2"><button class="sec eg-chip '+(cafTwo?'':'on')+'" id="cafOne">👤 لاعب واحد</button><button class="sec eg-chip '+(cafTwo?'on':'')+'" id="cafTwo">👥 لاعبان (جهاز واحد)</button></div><p class="eg-note">في وضع اللاعبين، يتنافس اللاعبان بالتناوب على نفس الهاتف في كل مباراة.</p></section>'
 +(cafTwo?'<section class="coach-panel"><h3>أسماء اللاعبين</h3><input class="eg-nm" id="cafName1" maxlength="14" value="'+esc(cafNames[0])+'" placeholder="اسم اللاعب 1"><input class="eg-nm" id="cafName2" maxlength="14" value="'+esc(cafNames[1])+'" placeholder="اسم اللاعب 2"></section>':'')
 +'<section class="coach-panel"><h3>اختر فريقك وأكمل به للنهاية</h3><div class="coach-options">'+T.map(t=>'<button class="eg-team-pick" data-team="'+t.id+'">'+crest(t.id,29)+'<span class="eg-team-copy"><b>'+esc(t.name)+'</b><small>'+esc(COUNTRY[t.country]||'إفريقيا')+'</small></span></button>').join('')+'</div></section>');
 bind();
}
function drawPage(s){
 out(head()+'<section class="coach-hero"><div class="coach-ball">🎱</div><div class="mini">CAF CONFEDERATION CUP • GROUP DRAW</div><h1>قرعة المجموعات</h1><p>تم توزيع الأندية على 4 مجموعات عشوائيًا، وبحد أقصى ناديين من الدولة نفسها في المجموعة. راجع القرعة وجدول المواجهات قبل البداية.</p></section><section class="coach-panel"><h3>مجموعات القرعة</h3>'+groups(s)+'</section>'
 +G.map((g,gx)=>'<section class="coach-panel"><h3>جدول المجموعة '+g.name+'</h3>'+[0,1,2,3,4,5].map(rd=>'<p class="eg-note">الجولة '+(rd+1)+'</p>'+s.fixtures.filter(m=>m.g===gx&&m.r===rd).map(rep).join('')).join('')+'</section>').join('')
 +'<button class="play" id="cafStartDraw">اعتماد القرعة وبدء البطولة</button>');
 bind();
}
function groupsPage(s){
 const gi=s.groups.findIndex(ids=>ids.includes(s.team)),m=curMatch(s);
 out(head()+stepper(s)+'<section class="coach-panel coach-event"><div class="mini">دور المجموعات • الجولة '+(s.round+1)+' من 6</div>'+(m?'<h3>'+crest(m.h,28)+' '+nm(m.h)+' × '+nm(m.a)+' '+crest(m.a,28)+'</h3>':'')+'<p>'+(s.two?'كل لاعب 3 أسئلة بالتناوب':'3 أسئلة')+' لحسم نتيجة فريقك • بقية مباريات الجولة تُحاكى تلقائيًا</p></section><section class="coach-panel"><h3>جدول المجموعة '+G[gi].name+'</h3>'+tbl(s,gi)+'</section><section class="coach-panel"><h3>المجموعات</h3>'+groups(s)+'</section><button class="play" id="cafPlay">ابدأ المباراة</button><button class="sec" id="cafSkip" style="width:100%;margin-top:8px">⏭ تخطي المباراة ومحاكاتها</button>');
 bind();
}
function groupsDonePage(s){
 out(head()+stepper(s)+'<section class="coach-hero coach-final"><div class="coach-ball">✅</div><div class="mini">GROUP STAGE COMPLETE</div><h1>انتهى دور المجموعات</h1><p>أول وثاني كل مجموعة يتأهلان إلى ربع النهائي.</p></section><section class="coach-panel"><h3>ترتيب المجموعات</h3>'+groups(s)+'</section><button class="play" id="cafAdvance">اعتماد المتأهلين وبدء ربع النهائي</button>');
 bind();
}
function koPage(s){
 const a=s.ko[s.stage],title={qf:'ربع النهائي',sf:'نصف النهائي',third:'تحديد المركز الثالث',final:'النهائي'}[s.stage];
 out(head()+stepper(s)+'<section class="coach-panel coach-event"><div class="mini">'+title+(s.stage==='third'?'':' • ذهاب وإياب')+'</div><p>'+(s.stage==='third'?'مرحلة نصف النهائي':'المباراة '+((s.koLeg||0)+1)+' من مباراتي الذهاب والإياب')+' • '+(s.two?'كل لاعب 3 أسئلة بالتناوب':'3 أسئلة')+'</p></section><section class="coach-panel"><h3>'+title+'</h3>'+(s.stage==='third'?a.map(rep).join('')+'<h3>نتيجة النهائي</h3>'+tieHTML(s.ko.final[0]):a.map(tieHTML).join('')+(s.stage==='final'?'<p class="eg-note">مكافأة المركز الثالث لطرفي نصف النهائي الخاسرين دون مباراة إضافية.</p>':''))+'</section><button class="play" id="cafPlay">ابدأ المباراة</button>');
 bind();
}
function donePage(s){
 const pos=s.position,r=pos?{1:[1200,500],2:[800,350],3:[500,250]}[pos]:[0,0],med=pos===1?'🥇':pos===2?'🥈':pos===3?'🥉':'🏁',F=s.ko&&s.ko.final&&s.ko.final[0];
 const coins=s.rewardPending?s.pendingCoins:(s.rewarded?r[0]:0);
 out(head()+'<section class="coach-hero coach-final"><div class="coach-ball">'+med+'</div><div class="mini">CAF CONFEDERATION CUP • FULL TIME</div><h1>'+(pos===1?'بطل الكونفدرالية!':pos===2?'وصيف الكونفدرالية':pos===3?'المركز الثالث':'انتهى مشوارك الإفريقي')+'</h1><p>'+crest(s.team,24)+' '+nm(s.team)+'</p><p>'+(s.rewardPending?'تم حفظ نقاط الخبرة. مكافأة '+s.pendingCoins+' عملة تنتظر اعتمادًا آمنًا للمحفظة السحابية.':s.rewarded?'تم تسجيل مكافأتك في حسابك.':'')+'</p><div class="coach-stats"><div><b>+'+r[1]+'</b><small>XP</small></div><div><b>+'+coins+'</b><small>عملات</small></div><div><b>'+(pos?pos:'-')+'</b><small>مركزك</small></div></div></section>'
 +(F&&F.winner!=null?'<section class="coach-panel"><h3>🏅 منصة التتويج</h3><div class="coach-report"><span>🥇 الأول</span><b>'+crest(F.winner,18)+' '+nm(F.winner)+'</b></div><div class="coach-report"><span>🥈 الثاني</span><b>'+crest(F.loser,18)+' '+nm(F.loser)+'</b></div></section>':'')
 +'<button class="play" id="cafNew">بطولة جديدة</button><button class="sec" id="cafBack" style="width:100%;margin-top:8px">العودة لطور المدرب</button>');
 bind();
}
function draw(){
 mount();let s=S();if(s&&s.version!==3){D.cafConfedCup=null;save();s=null}if(s)normalizeState(s);
 if(!s){selectPage();return}
 if(s.quiz){quizPage(s);return}
 if(s.stage==='draw')drawPage(s);
 else if(s.stage==='groups')groupsPage(s);
 else if(s.stage==='groupsDone')groupsDonePage(s);
 else if(['qf','sf','third','final'].includes(s.stage))koPage(s);
 else donePage(s);
}
function matchIntro(){
 const s=S();if(!s)return;const m=curMatch(s);if(!m){startQuiz();return}
 if(typeof sStart==='function')sStart();
 out(head()+stepper(s)+'<section class="coach-hero eg-vs"><div class="mini">'+(s.stage==='groups'?'دور المجموعات • الجولة '+(s.round+1)+' من 6':STAGE[s.stage]+' • مباراة '+((s.koLeg||0)+1)+' من الذهاب والإياب')+(s.two?' • لاعبان':'')+'</div><div class="eg-vsrow"><div>'+crest(m.h,64)+'<b>'+nm(m.h)+'</b></div><span class="eg-vsx">VS</span><div>'+crest(m.a,64)+'<b>'+nm(m.a)+'</b></div></div><p>'+(s.two?'كل لاعب 3 أسئلة بالتناوب':'3 أسئلة')+' لحسم نتيجة المباراة</p></section><button class="play" id="cafKick">⚽ صافرة البداية</button>');
 bind();const b=A('#cafKick');if(b)b.onclick=startQuiz;
}
function quizPage(s){
 const q=Q[s.quiz.order[s.quiz.i]],turn=s.two?s.quiz.i%2:0,who=s.two?(s.nm?.[turn]||('اللاعب '+(turn+1))):'فريقك',m=curMatch(s),total=s.two?6:3;
 const me=m?(m.h===s.team?m.h:m.a):s.team,op=m?(m.h===s.team?m.a:m.h):s.team;
 const sc=s.two?(s.quiz.goodA||0)+' - '+(s.quiz.goodB||0):s.quiz.good+' - ؟';
 out(head()+'<section class="coach-panel eg-score '+(s.two?'eg2':'')+'"><div class="'+(turn===0?'turn':'')+'">'+crest(me,30)+'<small>'+(s.two?esc(s.nm?.[0]||'اللاعب 1'):nm(me))+'</small></div><b>'+sc+'</b><div class="'+(turn===1?'turn':'')+'">'+crest(op,30)+'<small>'+(s.two?esc(s.nm?.[1]||'اللاعب 2'):nm(op))+'</small></div></section><section class="coach-panel"><div class="eg-top"><span class="mini">السؤال '+(s.quiz.i+1)+' من '+total+(s.two?' • دور '+esc(who):'')+'</span></div><h3>'+esc(q[0])+'</h3><div class="coach-answer-list">'+s.quiz.opts.map((a,i)=>'<button class="sec coach-answer" data-answer="'+i+'">'+esc(a)+'</button>').join('')+'</div></section><div class="coach-feedback" id="cafFb" hidden></div><button class="play" id="cafNext" hidden>التالي</button>');
 bind();
}
function reveal(i){
 const s=S();if(!s||!s.quiz)return;const q=Q[s.quiz.order[s.quiz.i]],ok=s.quiz.opts[i]===q[1],turn=s.two?s.quiz.i%2:0;
 app.querySelectorAll('[data-answer]').forEach(b=>{b.disabled=true;if(b.textContent.trim()===String(q[1]).trim())b.classList.add('coach-correct')});
 const f=A('#cafFb');f.hidden=false;f.innerHTML='<b>'+(ok?'✅ إجابة صحيحة!':'❌ إجابة خاطئة')+'</b><p>الإجابة الصحيحة: '+esc(q[1])+'</p>';
 const b=A('.eg-score b');if(b){let ga=s.quiz.goodA||0,gb=s.quiz.goodB||0,g1=s.quiz.good||0;if(ok){if(s.two){if(turn===0)ga++;else gb++}else g1++}b.textContent=s.two?ga+' - '+gb:g1+' - ؟'}
 if(ok){if(typeof sOk==='function')sOk();if(typeof vib==='function')vib(40)}else{if(typeof sNo==='function')sNo();if(typeof vib==='function')vib([30,30,50])}
 const nx=A('#cafNext');nx.hidden=false;nx.onclick=()=>answer(i);
}
function fullTime(x){
 const s=S();if(!s){draw();return}
 const win=x.goals>x.other,drw=x.goals===x.other,ko=x.st!=='groups';
 const title=x.two?(win?'فاز '+esc((x.nm&&x.nm[0])||'اللاعب 1'):drw?'تعادل':'فاز '+esc((x.nm&&x.nm[1])||'اللاعب 2')):win?'فوز!':drw?'تعادل':'خسارة';
 const note=ko?'نتيجة مباراة '+(x.leg?'الإياب':'الذهاب')+' تُحتسب ضمن مجموع المواجهتين.':(x.two?'':win?'3 نقاط في رصيدك.':drw?'نقطة لكل فريق.':'لا نقاط في هذه المباراة.');
 out(head()+'<section class="coach-hero coach-final"><div class="coach-ball">'+(drw?'🤝':win?'🏆':'💔')+'</div><div class="mini">FULL TIME</div><h1>'+title+'</h1><div class="coach-final-score">'+x.goals+' - '+x.other+'</div><p>'+note+'</p></section><button class="play" id="cafGo">متابعة</button>');
 bind();const b=A('#cafGo');if(b)b.onclick=draw;
 if(!x.two){if(win){if(typeof sWin==='function')sWin()}else if(!drw){if(typeof sNo==='function')sNo()}}
}

function answer(i){let s=S(),q=Q[s.quiz.order[s.quiz.i]],correct=s.quiz.opts[i]===q[1],turn=s.two?s.quiz.i%2:0;if(correct){if(s.two){if(turn===0)s.quiz.goodA++;else s.quiz.goodB++}else s.quiz.good++}s.quiz.i++;if(s.quiz.i<s.quiz.order.length){options(s);saveS(s);draw();return}
let goals=s.two?s.quiz.goodA:s.quiz.good,other=s.two?s.quiz.goodB:R(3);s.quiz=null;const info={goals,other,st:s.stage,leg:s.koLeg||0,two:!!s.two,nm:s.nm};
if(s.stage==='groups'){let m=s.fixtures.find(x=>x.r===s.round&&(x.h===s.team||x.a===s.team));if(m){m.hs=m.h===s.team?goals:other;m.as=m.h===s.team?other:goals}s.fixtures.filter(x=>x.r===s.round&&x.hs===null).forEach(x=>{x.hs=R(4);x.as=R(4)});s.round++;if(s.round===6)s.stage='groupsDone'}
else if(s.stage==='third'){let m=s.ko.third[0],h=m.h===s.team?goals:other,v=m.h===s.team?other:goals;m.hs=h;m.as=v;if(h===v){if(R(2))m.hs++;else m.as++}m.winner=m.hs>m.as?m.h:m.a;m.loser=m.winner===m.h?m.a:m.h;advancePhase(s)}
else{let a=s.ko[s.stage],legIndex=s.koLeg||0;for(const t of a){const m=t.legs[legIndex];if(t.legs.some(z=>z.h===s.team||z.a===s.team)){const home=m.h===s.team;m.hs=home?goals:other;m.as=home?other:goals}else{m.hs=R(4);m.as=R(4)}}if(legIndex===0){s.koLeg=1}else{a.forEach(resolveTie);s.koLeg=0;advancePhase(s)}}saveS(s);fullTime(info)}
function skipCurrentMatch(){let s=S();if(!s||!confirm('تخطي المباراة الحالية ومحاكاة نتيجتها تلقائيًا؟'))return;s.quiz=null;
 if(s.stage==='groups'){const m=s.fixtures.find(x=>x.r===s.round&&(x.h===s.team||x.a===s.team));if(!m)return;m.hs=R(4);m.as=R(4);s.fixtures.filter(x=>x.r===s.round&&x.hs===null).forEach(x=>{x.hs=R(4);x.as=R(4)});s.round++;if(s.round>=6)s.stage='groupsDone'}
 else if(s.stage==='third'){const m=s.ko.third[0];if(!m||m.hs!==null)return;m.hs=R(4);m.as=R(4);if(m.hs===m.as)m.hs++;m.winner=m.hs>m.as?m.h:m.a;m.loser=m.winner===m.h?m.a:m.h;advancePhase(s)}
 else if(['qf','sf','final'].includes(s.stage)){const ties=s.ko[s.stage]||[],leg=s.koLeg||0;ties.forEach(t=>{const m=t.legs[leg];if(m&&m.hs===null){m.hs=R(4);m.as=R(4)}});if(leg===0)s.koLeg=1;else{ties.forEach(resolveTie);s.koLeg=0;advancePhase(s)}}else return;saveS(s);draw()}
function advance(){let s=S(),w=[],r=[];G.forEach((g,i)=>{let a=table(s,i);w.push({id:a[0].id,g:i});r.push({id:a[1].id,g:i})});if(!w.some(x=>x.id===s.team)&&!r.some(x=>x.id===s.team)){finish(s,0);draw();return}let perm;for(let z=0;z<500;z++){const p=sh(r);if(w.every((x,i)=>x.g!==p[i].g)){perm=p;break}}if(!perm)perm=sh(r);const ties=sh(w.map((x,i)=>makeTie(perm[i].id,x.id)));s.ko={qf:ties,sf:[],third:[],final:[]};s.koLeg=0;s.stage='qf';saveS(s);draw()}

function bind(){
 const c=A('#cafClose');if(c)c.onclick=close;
 const one=A('#cafOne');if(one)one.onclick=()=>{cafTwo=false;draw()};
 const two=A('#cafTwo');if(two)two.onclick=()=>{cafTwo=true;draw()};
 const n1=A('#cafName1'),n2=A('#cafName2');if(n1)n1.oninput=()=>cafNames[0]=n1.value;if(n2)n2.oninput=()=>cafNames[1]=n2.value;
 const db=A('#cafDashboard');if(db)db.onclick=dashboard;
 const ab=A('#cafAbandon');if(ab)ab.onclick=()=>{if(confirm('هل تريد إنهاء البطولة الحالية دون احتساب نتيجة أو مكافأة، والبدء ببطولة جديدة؟')){D.cafConfedCup=null;save();draw()}};
 app.querySelectorAll('[data-team]').forEach(b=>b.onclick=()=>{const a1=A('#cafName1'),a2=A('#cafName2');if(a1)cafNames[0]=a1.value;if(a2)cafNames[1]=a2.value;saveS(fresh(Number(b.dataset.team)));draw()});
 const d=A('#cafStartDraw');if(d)d.onclick=()=>{let s=S();s.stage='groups';saveS(s);draw()};
 const p=A('#cafPlay');if(p)p.onclick=matchIntro;
 const sk=A('#cafSkip');if(sk)sk.onclick=skipCurrentMatch;
 const a=A('#cafAdvance');if(a)a.onclick=advance;
 const n=A('#cafNew');if(n)n.onclick=()=>{D.cafConfedCup=null;save();draw()};
 const bk=A('#cafBack');if(bk)bk.onclick=close;
 app.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>reveal(Number(b.dataset.answer)));
}
window.startCafConfedCup=draw;
})();
