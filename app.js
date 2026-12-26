(()=>{const C=window.CFG,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const S=$$('.scr'),ID=S.map(s=>s.id),IBA=location.hash==='#vysledky',mem={},TICHO=matchMedia('(prefers-reduced-motion:reduce)').matches;
const g=k=>{try{return localStorage.getItem('snr_'+k)}catch(e){return mem[k]||null}},st=(k,v)=>{mem[k]=v;try{localStorage.setItem('snr_'+k,v)}catch(e){}};
const vib=v=>{try{navigator.vibrate&&navigator.vibrate(v)}catch(e){}},cakaj=t=>new Promise(q=>setTimeout(q,t));
const nb=s=>s.replace(/(^|\s)(\S{1,2}) (?=\S)/g,'$1$2\u00a0').replace(/(^|\s)(\S{1,2}) (?=\S)/g,'$1$2\u00a0');
let i=0,hlasoval=!!g('hlas'),volba='',dojem=g('dojem')||'';
/* obrazovky ako v appke */
const KOL=['swipe','zliat','zotri','titulok','hlas'],seg=$('#seg'),FB={or:'#f85b0d',mo:'#101240',kr:'#fff3ec'};seg.innerHTML=KOL.map(()=>'<i></i>').join('');
const hot=new Set(),vstup={};
const ui=()=>{S.forEach((s,k)=>{s.classList.toggle('akt',k===i);s.classList.toggle('pred',k<i);s.inert=k!==i});const s=S[i],k=KOL.indexOf(s.id),f=FB[['or','mo','kr'].find(x=>s.classList.contains(x))];
 seg.classList.toggle('on',k>=0);seg.classList.toggle('tm',s.classList.contains('kr'));[...seg.children].forEach((e,n)=>e.style.setProperty('--v',n<k||n===k&&hot.has(s.id)?1:n===k?.12:0));document.body.style.background=f;$('meta[name=theme-color]').content=f};
const uk=(k)=>{k=Math.max(0,Math.min(S.length-1,k));if(document.activeElement&&document.activeElement!==document.body)document.activeElement.blur();i=k;ui();S[i].scrollTop=0;const f=vstup[ID[i]];f&&f()};
const go=k=>{if(k===i||ID[k]==='vysledky'&&!hlasoval&&!IBA)return;if(k>i){history.pushState({k},'');uk(k)}else if(history.state&&history.state.k===i&&i-k===1&&i>0)history.back();else{history.replaceState({k},'');uk(k)}vib(6)};
addEventListener('popstate',e=>{if(location.hash==='#vysledky'!==IBA)return location.reload();uk(e.state?e.state.k:0)});
const hotovo=id=>{hot.add(id);const b=$('#'+id+' .dl');b.textContent='Ďalej';b.classList.add('ok');ui()};
$$('.sp').forEach(b=>b.onclick=()=>go(i-1));$$('.dl:not(#znova)').forEach(b=>b.onclick=()=>go(i+1));
$('#hrat').onclick=()=>go(1);$('#kvys').onclick=()=>go(ID.indexOf('vysledky'));
const zac=()=>{$('#kvys').hidden=!hlasoval;$('#hrat').textContent=hlasoval?'Hrať znova':'Hrať'};
addEventListener('keydown',e=>{if(/INPUT|TEXTAREA/.test(e.target.tagName))return;const P=e.key==='ArrowRight',L=e.key==='ArrowLeft';if(!P&&!L)return;e.preventDefault();if(e.repeat)return;if(ID[i]==='swipe'&&hrac())return swip(P);P?ID[i]!=='hlas'&&ID[i]!=='vysledky'&&go(i+1):i&&go(i-1)});
document.addEventListener('gesturestart',e=>e.preventDefault());
/* 1. kolo, swipovanie: 12 coverov, z každej verzie titulku tri */
const POSTY=['popup','charli','doom','mcd','monopoly','shein','supreme','solo'],SABL=['t_rez','t_auto','t_tri','t_dj','t_skate','t_iskra','t_citat','t_kava'],
VER={nm:['Nové písmo','Nové malé'],nv:['Nové písmo','Nové veľké'],sm:['Satoshi','Satoshi malé'],sv:['Satoshi','Satoshi veľké']},VK=Object.keys(VER);
const mix=a=>{a=[...a];for(let k=a.length;k--;){const q=Math.random()*(k+1)|0;[a[k],a[q]]=[a[q],a[k]]}return a};
const kopa=$('#kopa'),tl=$('#tl');let skore={};
const text=o=>VK.map(v=>`${VER[v][1]} ${o[v][0]}/${o[v][1]}`).join(', ');
const cit=t=>{const o={};for(const v of VK){const m=(t||'').match(new RegExp(VER[v][1]+' (\\d+)/(\\d+)'));if(!m)return null;o[v]=[+m[1],+m[2]]}return o};
const hrac=()=>kopa.querySelector('.karta:not(.prec)');
const poloz=()=>{const k=[...kopa.querySelectorAll('.karta:not(.prec)')];k.forEach((c,n)=>{c.style.zIndex=50-n;c.style.transform=n?`translateY(${Math.min(n,2)*3.2}%) scale(${1-Math.min(n,2)*.05})`:'';c.style.opacity=n>2?0:1});const q=$('#kolko');if(q)q.textContent=k.length?`${13-k.length} z 12`:''};
const nova=()=>{let v;do{v=mix([...VK,...VK,...VK])}while(v.some((x,k)=>k&&x===v[k-1]));const c=mix([...mix(POSTY).slice(0,6),...mix(SABL).slice(0,6)]);skore={};VK.forEach(x=>skore[x]=[0,0]);
 kopa.innerHTML=v.map((x,k)=>`<div class="karta" data-v="${x}"><img src="img/${x}_${c[k]}.jpg" alt="Cover ${k+1} z 12" width="750" height="1000" draggable="false"><b class="ano">Áno</b><b class="nie">Nie</b></div>`).join('');tl.className='tl';tl.innerHTML='<button data-s="0">Nie</button><span id="kolko" aria-live="polite"></span><button data-s="1">Áno</button>';poloz()};
const swip=(ano,dy=0)=>{const c=hrac();if(!c)return;vib(ano?12:6);c.classList.remove('drz');c.classList.add('prec');c.querySelector(ano?'.ano':'.nie').style.opacity=1;c.style.zIndex=99;c.style.transform=`translate(${ano?170:-170}%,${dy}px) rotate(${ano?24:-24}deg)`;c.style.opacity=0;const s=skore[c.dataset.v];s[1]++;if(ano)s[0]++;setTimeout(()=>c.remove(),420);poloz();if(!hrac()){dojem=text(skore);st('dojem',dojem);setTimeout(()=>{vysl(skore);vib([10,40,18])},330)}};
const vysl=o=>{const r=[...VK].sort((a,b)=>o[b][0]/o[b][1]-o[a][0]/o[a][1]),n=Math.max(...VK.map(v=>o[v][0])),v=VK.filter(x=>o[x][0]===n&&n>0),jed=v.length===1;
 const nad=!n?'Žiadny match':jed?'Je to match!':'Je to remíza',pod=!n?'Nesadol ti ani jeden titulok. Napíš nám prečo.':jed?`Najviac ti sadlo ${v[0][0]==='n'?'nové písmo':'Satoshi'} ${v[0][1]==='m'?'s malými písmenami':'vo verzálkach'}${v[0]==='sv'?', teda to, čo máme dnes':''}.`:'Viac verzií dostalo rovnako veľa áno.';
 kopa.innerHTML=`<div class="vyh"><div><h3>${nad}</h3><p>${nb(pod)}</p></div><ul class="ver">${r.map(x=>`<li class="${v.includes(x)?'naj':''}"><span class="nz ${x}">${VER[x][0]}</span><span>${o[x][0]} z ${o[x][1]}</span><i style="--w:${o[x][0]/o[x][1]*100}%"></i></li>`).join('')}</ul></div>`;
 tl.className='tl kon';tl.innerHTML='<button data-z="1">Ešte raz</button>';hotovo('swipe')};
tl.onclick=e=>{const b=e.target.closest('button');if(!b)return;b.dataset.z?nova():swip(b.dataset.s==='1')};
let T0=null;kopa.addEventListener('pointerdown',e=>{const c=e.target.closest('.karta');if(!c||c!==hrac())return;T0={x:e.clientX,y:e.clientY,t:e.timeStamp,c,id:e.pointerId,dx:0,dy:0};try{c.setPointerCapture(e.pointerId)}catch(x){}c.classList.add('drz')});
kopa.addEventListener('pointermove',e=>{if(!T0||e.pointerId!==T0.id)return;const w=kopa.offsetWidth,d=T0.dx=e.clientX-T0.x,y=T0.dy=(e.clientY-T0.y)*.5;T0.c.style.transform=`translate(${d}px,${y}px) rotate(${d/w*16}deg)`;const o=Math.min(1,Math.abs(d)/(w*.22));T0.c.querySelector('.ano').style.opacity=d>0?o:0;T0.c.querySelector('.nie').style.opacity=d<0?o:0});
const pust=e=>{if(!T0||e.pointerId!==T0.id)return;const q=T0,w=kopa.offsetWidth,r=Math.abs(q.dx)/Math.max(1,e.timeStamp-q.t);T0=null;q.c.classList.remove('drz');if(e.type==='pointerup'&&(Math.abs(q.dx)>w*.22||r>.55&&Math.abs(q.dx)>30))swip(q.dx>0,q.dy);else{q.c.querySelectorAll('b').forEach(b=>b.style.opacity=0);poloz()}};
kopa.addEventListener('pointerup',pust);kopa.addEventListener('pointercancel',pust);
let navod=false;vstup.swipe=()=>{if(navod||TICHO)return;navod=true;const c=hrac();if(!c)return;const kl=()=>!T0&&c===hrac()&&ID[i]==='swipe';setTimeout(async()=>{for(const d of [9,-9]){if(!kl())return;c.style.transform=`translateX(${d}%) rotate(${d*.45}deg)`;await cakaj(330)}kl()&&poloz()},620)};
/* 2. kolo, zlievanie písmen */
const goo=$('#goo'),gd=$('#gd'),ge=$('#ge'),roz=goo.querySelector('feGaussianBlur'),Z={G:300,g:300,on:false,b:0};
const kresliZ=()=>{const a=Z.wd,b=Z.we,x=500-(a+b+Z.g)/2;gd.setAttribute('x',x);ge.setAttribute('x',x+a+Z.g);const t=Math.max(0,1-Z.g/Z.G);roz.setAttribute('stdDeviation',(2.5+Math.pow(t,1.6)*25).toFixed(1))};
const meraj=()=>{Z.wd=gd.getComputedTextLength();Z.we=ge.getComputedTextLength();Z.G=Math.max(200,960-Z.wd-Z.we);if(!Z.on&&!Z.t)Z.g=Z.G;kresliZ()};
const zlej=()=>{if(Z.on)return;Z.on=true;Z.t=null;Z.g=-14;kresliZ();goo.classList.add('hot');$('#zliat').classList.add('hotfk');vib([14,30,22]);$('#zh').textContent=nb('Presne ako v našom logu');$('#zp').textContent=nb('Satoshi si môže stiahnuť ktokoľvek. Toto písmo by sme mali iba my.');goo.style.cursor='default';hotovo('zliat')};
const anim=(kam,ms,po)=>{const od=Z.g,t0=performance.now(),b=++Z.b,f=t=>{if(b!==Z.b||Z.on)return;const k=Math.min(1,(t-t0)/ms),e=1-Math.pow(1-k,3);Z.g=od+(kam-od)*e;kresliZ();k<1?requestAnimationFrame(f):po&&po()};requestAnimationFrame(f)};
const PRAH=26;
goo.addEventListener('pointerdown',e=>{if(Z.on)return;const r=goo.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*1000;Z.b++;Z.t={x:e.clientX,g:Z.g,s:x>500?-1:1,id:e.pointerId,k:1000/r.width,m:0};try{goo.setPointerCapture(e.pointerId)}catch(q){}});
goo.addEventListener('pointermove',e=>{const t=Z.t;if(!t||e.pointerId!==t.id||Z.on)return;const d=(e.clientX-t.x)*t.k;t.m=Math.max(t.m,Math.abs(d));Z.g=Math.max(0,Math.min(Z.G,t.g-2*d*t.s));kresliZ();if(Z.g<PRAH)zlej()});
const pustZ=e=>{const t=Z.t;if(!t||e.pointerId!==t.id)return;Z.t=null;if(Z.on)return;if(t.m<8&&e.type==='pointerup')anim(PRAH-4,520,zlej);else anim(Z.G,420)};goo.addEventListener('pointerup',pustZ);goo.addEventListener('pointercancel',pustZ);
goo.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();anim(PRAH-4,520,zlej)}});
vstup.zliat=()=>{meraj();if(!Z.on&&!TICHO)setTimeout(()=>{if(!Z.on&&!Z.t&&ID[i]==='zliat')anim(Z.G*.5,560,()=>setTimeout(()=>{if(!Z.on&&!Z.t)anim(Z.G,500)},90))},600)};
/* 3. kolo, zotieranie dnešného titulku */
const ZK=[['popup',[.05,.64,.95,.85]],['shein',[.05,.13,.72,.36]],['shake',[.05,.19,.82,.47]]],zc=$('#zc'),zsw=$('#zsw'),zdl=$('#zotri .dl');let zi=0,zh=false,zctx=null,zcv=null;
const prep=(b,x,f)=>{x.classList.toggle('dnes',f==='s');b.querySelectorAll('button').forEach(q=>q.setAttribute('aria-pressed',q.dataset.f===f))};
const odkry=()=>{if(zh)return;zh=true;vib([10,30,16]);if(zcv){zcv.style.opacity=0;const c=zcv;setTimeout(()=>c.remove(),460);zcv=null}prep(zsw,zc,'n');zsw.classList.add('on');if(zi<ZK.length-1){zdl.textContent='Ďalší post';zdl.classList.add('ok')}else hotovo('zotri')};
const zpost=k=>{zi=k;zh=false;const [n]=ZK[k];$('#zk').textContent=`${k+1} z ${ZK.length}`;zsw.classList.remove('on');zc.className='cv';zc.innerHTML=`<img src="img/nm_${n}.jpg" alt="Post s novým písmom" width="750" height="1000" draggable="false"><img class="dn" src="img/sv_${n}.jpg" alt="Ten istý post s dnešným titulkom" width="750" height="1000" draggable="false">`;zc.classList.add('dnes');
 if(!hot.has('zotri')){zdl.textContent='Preskočiť';zdl.classList.remove('ok')}
 const im=new Image;im.onload=()=>{if(zi!==k||zh)return;const c=document.createElement('canvas');c.width=600;c.height=800;c.tabIndex=0;c.setAttribute('role','button');c.setAttribute('aria-label','Zotrieť dnešný titulok');const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,600,800);x.globalCompositeOperation='destination-out';x.lineCap=x.lineJoin='round';x.lineWidth=118;zc.append(c);zcv=c;zctx=x;zc.classList.remove('dnes');stopy(c,k)};im.src=`img/sv_${n}.jpg`};
const kolkoZ=()=>{const [a,b,c,d]=ZK[zi][1],D=zctx.getImageData(a*600|0,b*800|0,(c-a)*600|0,(d-b)*800|0),w=D.width,h=D.height;let n=0,v=0;for(let y=0;y<h;y+=8)for(let x=0;x<w;x+=8){v++;if(D.data[(y*w+x)*4+3]<90)n++}return n/v};
const stopy=(c,k)=>{let p=null,n=0,dot=false;const b=e=>{const r=c.getBoundingClientRect();return [(e.clientX-r.left)/r.width*600,(e.clientY-r.top)/r.height*800]},car=(a,z)=>{zctx.beginPath();zctx.moveTo(...a);zctx.lineTo(z[0]+.01,z[1]);zctx.stroke()};
 c.onpointerdown=e=>{dot=true;try{c.setPointerCapture(e.pointerId)}catch(q){}p=b(e);car(p,p)};c.onpointermove=e=>{if(!p)return;const L=e.getCoalescedEvents?e.getCoalescedEvents():[];for(const q of L.length?L:[e]){const z=b(q);car(p,z);p=z}if(++n%5===0){if(n%10===0)vib(3);if(kolkoZ()>.62)odkry()}};c.onpointerup=c.onpointercancel=()=>{p=null;if(zcv===c&&kolkoZ()>.5)odkry()};c.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();odkry()}};
 if(k===0&&!TICHO){const [x0,y0,,y1]=ZK[0][1],a=[x0*600+30,(y0+y1)/2*800],t0=performance.now()+650;let l=a;const f=t=>{if(dot||zcv!==c)return;if(ID[i]!=='zotri')return;const q=Math.max(0,Math.min(1,(t-t0)/620)),z=[a[0]+q*170,a[1]+Math.sin(q*9)*34];if(q>0){car(l,z);l=z}if(q<1)requestAnimationFrame(f)};c.ukaz=()=>requestAnimationFrame(f);if(ID[i]==='zotri')c.ukaz()}};
zsw.onclick=e=>{const b=e.target.closest('button');if(b&&zh){prep(zsw,zc,b.dataset.f);vib(6)}};
zdl.onclick=()=>{if(zh&&zi<ZK.length-1){vib(6);zpost(zi+1)}else go(i+1)};
let zz=false;vstup.zotri=()=>{if(!zz){zz=true;zpost(0)}};
/* 4. kolo, vlastný titulok */
const O='#f85b0d',N='#101240',K='#fff3ec',RAM=['11.667%','20.833%','76.667%','828/640'],CELA=['0','0','100%','1080/860'],
PO=[['Sám doma v McDonald’s','mcd',N,K,O,O,RAM,'62.6%','film',0],['Charli XCX ukradla pieseň?','charli',O,K,K,K,CELA,'63.6%','hudba',0],['Doomsday láme rekordy','doom',N,O,K,O,CELA,'63.6%','film',1],['Heated Rivalry Monopoly','monopoly',O,K,K,K,RAM,'62.6%','film',1]];
const T=$('#tit'),post=$('#post'),bx=$('#bx'),tsw=$('#tsw');let pi=0,moj=false;
const pis=()=>{const f=post.dataset.f;bx.textContent=nb(T.value.trim()||PO[pi][0]);let v=f==='s'?10.4:12.2;bx.style.fontSize=v+'cqw';const w=post.offsetWidth;if(!w)return;while(v>5&&(bx.offsetHeight>w*.345||bx.scrollWidth>bx.clientWidth+1))bx.style.fontSize=(v-=.4)+'cqw'};
const tf=f=>{post.dataset.f=f;tsw.querySelectorAll('button').forEach(q=>q.setAttribute('aria-pressed',q.dataset.f===f));pis()};
const pst=k=>{pi=k;const [t,n,bg,ti,ic,sn,r,ty,ik,rd]=PO[k],s=post.style;[['--bg',bg],['--ti',ti],['--ic',ic],['--ic2',sn],['--fx',r[0]],['--fy',r[1]],['--fw',r[2]],['--fa',r[3]],['--ty',ty],['--fo',`url(img/f_${n}.jpg)`]].forEach(q=>s.setProperty(...q));$('#pics').className='ics'+(rd?' rd':'');$('#pics').innerHTML=C.ik.carousel+C.ik[ik];if(!moj)T.value=t;pis()};
const hr4=()=>{if(!hot.has('titulok')){hot.add('titulok');ui()}};T.oninput=()=>{moj=!!T.value.trim();hr4();pis()};T.onfocus=()=>{if(!moj)T.select()};T.onkeydown=e=>{if(e.key==='Enter')T.blur()};
tsw.onclick=e=>{const b=e.target.closest('button');if(b){hr4();tf(b.dataset.f);vib(6)}};$('#iny').onclick=()=>{hr4();vib(6);pst((pi+1)%PO.length)};
pst(0);tf('n');document.fonts.ready.then(()=>{pis();meraj()});let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{pis();meraj()},60)});
let ot=false;vstup.titulok=()=>{pis();if(ot||TICHO)return;ot=true;setTimeout(()=>ID[i]==='titulok'&&!moj&&tf('s'),900);setTimeout(()=>ID[i]==='titulok'&&!moj&&tf('n'),1900)};
/* klávesnica na mobile: hra sa zmestí nad ňu */
const vv=window.visualViewport;if(vv){const kb=()=>{const h=Math.max(0,innerHeight-vv.height),a=h>120&&/INPUT|TEXTAREA/.test((document.activeElement||{}).tagName||'');document.body.classList.toggle('pise',a);document.body.style.setProperty('--kb',(a?h:0)+'px');if(a)scrollTo(0,0);setTimeout(pis,30)};vv.addEventListener('resize',kb);addEventListener('focusout',()=>setTimeout(kb,60))}
$('#preco').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();e.target.blur()}};
/* hlas */
const F=$('#form'),V=$$('.vb button');V.forEach(b=>b.onclick=()=>{vib(12);volba=b.dataset.h;F.classList.add('vol');V.forEach(x=>x.setAttribute('aria-checked',x===b));$('#err').textContent=''});
$('#meno').value=g('meno')||'';
const kod=g('kod')||'k'+Math.random().toString(36).slice(2,10);st('kod',kod);
const NM=s=>(s||'').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' ');
F.onsubmit=async e=>{e.preventDefault();const m=$('#meno').value.trim(),p=$('#preco').value.replace(/\s+/g,' ').trim(),er=$('#err');
 if(!volba){er.textContent=nb('Ešte vyber, či si za, alebo proti.');return}if(!m){er.textContent='Ešte doplň meno.';return $('#meno').focus()}if(!p){er.textContent='Napíš aspoň krátko prečo.';return $('#preco').focus()}
 er.textContent='';const b=$('#posli');b.disabled=true;b.textContent='Odosielam';if(document.activeElement)document.activeElement.blur();
 const d=new URLSearchParams();d.set(C.f.meno,m);d.set(C.f.hlas,volba);d.set(C.f.preco,p);d.set(C.f.dojem,dojem||'Bez swipovania');d.set(C.f.kod,kod);
 try{await fetch(`https://docs.google.com/forms/d/e/${C.form}/formResponse`,{method:'POST',mode:'no-cors',body:d});
  let ok=false;for(let k=0;k<9&&!ok;k++){await cakaj(k?1500:900);const z=await nac().catch(()=>null);ok=!!z&&z.some(x=>x.kod===kod&&x.hlas===volba&&(x.preco===p||!x.preco))}
  if(!ok)throw 0;st('meno',m);st('hlas',volba);hlasoval=true;hot.add('hlas');zac();b.textContent='Zmeniť hlas';b.disabled=false;go(ID.indexOf('vysledky'));vib([16,50,30]);konf()}
 catch(x){er.textContent=nb('Hlas sa nepodarilo uložiť. Skontroluj internet a skús to znova.');b.disabled=false;b.textContent='Odoslať hlas'}};
if(hlasoval)$('#posli').textContent='Zmeniť hlas';
$('#znova').onclick=()=>{nova();hot.clear();history.pushState({k:0},'');uk(0)};
/* písmenkové konfety */
const konf=()=>{if(TICHO)return;const c=$('#konf'),r=Math.min(2,devicePixelRatio||1),w=innerWidth,h=innerHeight,x=c.getContext('2d');c.width=w*r;c.height=h*r;c.style.display='block';const L='SideNote',P=Array.from({length:Math.min(90,40+w/16|0)},(_,k)=>({t:L[k%8],x:w/2+(Math.random()-.5)*w*.3,y:h*.42,vx:(Math.random()-.5)*w*.024,vy:-(6+Math.random()*13)*Math.sqrt(h/800),r:Math.random()*6,vr:(Math.random()-.5)*.24,s:18+Math.random()*30,c:Math.random()<.62?O:N}));const t0=performance.now();let l=t0;
 const f=t=>{const d=Math.min(3,(t-l)/16.7);l=t;x.setTransform(r,0,0,r,0,0);x.clearRect(0,0,w,h);let z=0;for(const p of P){p.vy+=.34*d;p.x+=p.vx*d;p.y+=p.vy*d;p.r+=p.vr*d;if(p.y<h+60)z++;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.font=`${p.s}px SN`;x.textAlign='center';x.fillText(p.t,0,p.s*.35);x.restore()}if(z&&t-t0<6000)requestAnimationFrame(f);else c.style.display='none'};requestAnimationFrame(f)};
/* výsledky naživo */
let cn=0;const nac=()=>new Promise((ok,zle)=>{const f='snr'+(++cn),s=document.createElement('script'),t=setTimeout(()=>{kon();zle()},9000),kon=()=>{clearTimeout(t);s.remove();window[f]=()=>{}};
 window[f]=o=>{kon();if(!o||!o.table)return zle();const M=new Map();o.table.rows.map(x=>x.c.map(c=>c&&c.v!=null?String(c.f&&typeof c.v!=='string'?c.f:c.v):'')).forEach(c=>{const v={meno:c[1],hlas:c[2],preco:c[3],dojem:c[4],kod:c[5]};if(!v.meno||!/^(Za|Proti)$/.test(v.hlas))return;const k=(v.kod||'')+'|'+NM(v.meno);M.delete(k);M.set(k,v)});data=[...M.values()];kresli();ok(data)};
 s.onerror=()=>{kon();zle()};s.src=`https://docs.google.com/spreadsheets/d/${C.sheet}/gviz/tq?gid=${C.gid}&headers=1&tqx=responseHandler:${f}&_=${Date.now()}`;document.head.append(s)});
let data=[],pred='',zname=null;const sk=(k,a,b,c)=>k===1?a:k>1&&k<5?b:c;
const kresli=()=>{const j=JSON.stringify(data);if(j===pred)return;pred=j;const za=data.filter(x=>x.hlas==='Za').length,pr=data.length-za,s=data.length;
 $('#nza').textContent=za;$('#npr').textContent=pr;$('#pza').style.width=s?za/s*100+'%':0;$('#ppr').style.width=s?pr/s*100+'%':0;
 const sw=data.map(x=>cit(x.dojem)).filter(Boolean),sv=$('#swv');$('#sum').textContent=s?nb(`${s} ${sk(s,'hlas','hlasy','hlasov')}.`+(sw.length?' Pri swipovaní dostali áno:':'')):nb('Zatiaľ nikto nehlasoval.');
 sv.hidden=!sw.length;if(sw.length){const pc=v=>{const a=sw.reduce((q,o)=>q+o[v][0],0),b=sw.reduce((q,o)=>q+o[v][1],0);return b?Math.round(a/b*100):0},mx=Math.max(...VK.map(pc));sv.innerHTML=VK.map(v=>`<div class="${pc(v)===mx&&mx?'naj':''}"><span class="nz ${v}">${VER[v][0]}</span><em>${pc(v)} %</em><i style="--w:${pc(v)}%"></i></div>`).join('')}
 const ul=$('#dov');ul.textContent='';[...data].reverse().forEach(x=>{const l=document.createElement('li'),b=document.createElement('b'),t=document.createElement('span'),k=x.meno+x.hlas+x.preco;if(x.hlas==='Proti')l.className='p';if(zname&&!zname.has(k))l.classList.add('nov');b.textContent=x.meno+', '+x.hlas.toLowerCase();t.textContent=nb(x.preco);l.append(b,t);ul.append(l)});zname=new Set(data.map(x=>x.meno+x.hlas+x.preco))};
let bezi=false;const tik=async()=>{if(bezi)return;bezi=true;const z=$('#ziv');try{while(ID[i]==='vysledky'){if(!document.hidden){try{await nac();z.classList.remove('off');z.textContent='naživo'}catch(e){z.classList.add('off');z.textContent='bez spojenia'}}await cakaj(4000)}}finally{bezi=false}};vstup.vysledky=tik;
/* štart */
nova();zac();if(IBA){document.body.classList.add('v0');i=ID.indexOf('vysledky');ui();tik()}else{history.replaceState({k:0},'');ui()}
/* obrázky ďalších kôl si pripraví vopred */
setTimeout(()=>[...ZK.flatMap(([n])=>['nm_'+n,'sv_'+n]),...PO.map(p=>'f_'+p[1])].forEach(n=>{new Image().src=`img/${n}.jpg`}),2500);
})();
