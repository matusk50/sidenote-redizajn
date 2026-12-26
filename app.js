(()=>{const C=window.CFG,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const deck=$('#deck'),S=$$('.s'),nav=$('#nav'),IBA=location.hash==='#vysledky',mem={};
const g=k=>{try{return localStorage.getItem('snr_'+k)}catch(e){return mem[k]||null}},st=(k,v)=>{mem[k]=v;try{localStorage.setItem('snr_'+k,v)}catch(e){}};
let i=0,hlasoval=!!g('hlas'),volba='',dojem=g('dojem')||'';
const nb=s=>s.replace(/(^|\s)(\S{1,2}) (?=\S)/g,'$1$2\u00a0').replace(/(^|\s)(\S{1,2}) (?=\S)/g,'$1$2\u00a0');
const max=()=>hlasoval?S.length-1:S.length-2;
const lim=()=>{$('#vysledky').style.display=hlasoval||IBA?'':'none'};
const ui=()=>{nav.classList.toggle('tm',S[i].classList.contains('c'));$('#sp').disabled=!i;$('#dl').disabled=i>=max();$('#poc').textContent=(i+1)+' z '+(max()+1);S.forEach((s,k)=>s.classList.toggle('akt',k===i))};
const go=(k,b='smooth')=>{k=Math.max(0,Math.min(max(),k));deck.scrollTo({top:S[k].offsetTop,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':b})};
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){i=S.indexOf(x.target);ui();if(x.target.id==='vysledky')tik()}}),{root:deck,threshold:.55});S.forEach(s=>io.observe(s));
$('#sp').onclick=()=>go(i-1);$('#dl').onclick=()=>go(i+1);$$('[data-go]').forEach(b=>b.onclick=()=>go(+b.dataset.go));
addEventListener('keydown',e=>{if(/INPUT|TEXTAREA/.test(e.target.tagName))return;if(S[i].id==='dojem'&&hrac()&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){e.preventDefault();if(!e.repeat)swip(e.key==='ArrowRight');return}if(['ArrowRight','ArrowDown','PageDown'].includes(e.key)||(e.key===' '&&e.target.tagName!=='BUTTON')){e.preventDefault();go(i+1)}if(['ArrowLeft','ArrowUp','PageUp'].includes(e.key)){e.preventDefault();go(i-1)}});
addEventListener('resize',()=>S[i]&&deck.scrollTo({top:S[i].offsetTop}));
/* swipe hra: každý dostane 12 coverov, z každej verzie titulku tri */
const POSTY=['popup','charli','doom','mcd','monopoly','shein','supreme','solo'],SABL=['t_rez','t_auto','t_tri','t_dj','t_skate','t_iskra','t_citat','t_kava'],
VER={nm:['Nové písmo','Nové malé'],nv:['Nové písmo','Nové veľké'],sm:['Satoshi','Satoshi malé'],sv:['Satoshi','Satoshi veľké']},VK=Object.keys(VER);
const mix=a=>{a=[...a];for(let k=a.length;k--;){const q=Math.random()*(k+1)|0;[a[k],a[q]]=[a[q],a[k]]}return a};
const kopa=$('#kopa'),tl=$('#tl');let balik=[],skore={};
const text=o=>VK.map(v=>`${VER[v][1]} ${o[v][0]}/${o[v][1]}`).join(', ');
const cit=t=>{const o={};for(const v of VK){const m=(t||'').match(new RegExp(VER[v][1]+' (\\d+)/(\\d+)'));if(!m)return null;o[v]=[+m[1],+m[2]]}return o};
const poloz=()=>{const k=[...kopa.querySelectorAll('.karta:not(.prec)')];k.forEach((c,n)=>{const p=n;c.style.zIndex=50-n;c.style.transform=p?`translateY(${Math.min(p,2)*3.2}%) scale(${1-Math.min(p,2)*.05})`:'';c.style.opacity=p>2?0:1});$('#kolko').textContent=k.length?`${13-k.length} z 12`:''};
const nova=()=>{let v,c;do{v=mix([...VK,...VK,...VK])}while(v.some((x,k)=>k&&x===v[k-1]));c=mix([...mix(POSTY).slice(0,6),...mix(SABL).slice(0,6)]);balik=v.map((x,k)=>[x,c[k]]);skore={};VK.forEach(x=>skore[x]=[0,0]);
 kopa.innerHTML=balik.map(([x,y],k)=>`<div class="karta" data-v="${x}"><img src="img/${x}_${y}.jpg" alt="Cover ${k+1} z 12" width="750" height="1000" draggable="false"><b class="ano">Áno</b><b class="nie">Nie</b></div>`).join('');tl.className='tl';tl.innerHTML='<button data-s="0">Nie</button><span id="kolko" aria-live="polite"></span><button data-s="1">Áno</button>';poloz()};
const hrac=()=>kopa.querySelector('.karta:not(.prec)');
const swip=(ano,dy=0)=>{const c=hrac();if(!c)return;c.classList.remove('drz');c.classList.add('prec');c.querySelector(ano?'.ano':'.nie').style.opacity=1;c.style.zIndex=99;c.style.transform=`translate(${ano?170:-170}%,${dy}px) rotate(${ano?24:-24}deg)`;c.style.opacity=0;const s=skore[c.dataset.v];s[1]++;if(ano)s[0]++;setTimeout(()=>c.remove(),420);poloz();if(!hrac()){dojem=text(skore);st('dojem',dojem);setTimeout(()=>vysl(skore),330)}};
const riad=(o,naj)=>[...VK].sort((a,b)=>o[b][0]/o[b][1]-o[a][0]/o[a][1]);
const vysl=o=>{const r=riad(o),n=Math.max(...VK.map(v=>o[v][0])),v=VK.filter(x=>o[x][0]===n&&n>0),jed=v.length===1;
 const nad=!n?'Žiadny match':jed?'Je to match!':'Je to remíza',pod=!n?'Nesadol ti ani jeden titulok. Napíš nám prečo.':jed?`Najviac ti sadlo ${v[0][0]==='n'?'nové písmo':'Satoshi'} ${v[0][1]==='m'?'s malými písmenami':'vo verzálkach'}${v[0]==='sv'?', teda to, čo máme dnes':''}.`:'Viac verzií dostalo rovnako veľa áno.';
 kopa.innerHTML=`<div class="vyh"><div><h3>${nad}</h3><p>${nb(pod)}</p></div><ul class="ver">${r.map(x=>`<li class="${v.includes(x)?'naj':''}"><span class="nz ${x}">${VER[x][0]}</span><span>${o[x][0]} z ${o[x][1]}</span><i style="--w:${o[x][0]/o[x][1]*100}%"></i></li>`).join('')}</ul></div>`;
 tl.className='tl kon';tl.innerHTML='<button data-z="1">Ešte raz</button><button data-d="1">Ďalej</button>'};
tl.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.s)swip(b.dataset.s==='1');else if(b.dataset.z)nova();else go(i+1)};
let T0=null;kopa.addEventListener('pointerdown',e=>{const c=e.target.closest('.karta');if(!c||c!==hrac())return;T0={x:e.clientX,y:e.clientY,t:e.timeStamp,c,id:e.pointerId,dx:0};try{c.setPointerCapture(e.pointerId)}catch(x){}c.classList.add('drz')});
kopa.addEventListener('pointermove',e=>{if(!T0||e.pointerId!==T0.id)return;const w=kopa.offsetWidth,d=T0.dx=e.clientX-T0.x,y=T0.dy=(e.clientY-T0.y)*.35;T0.c.style.transform=`translate(${d}px,${y}px) rotate(${d/w*16}deg)`;const o=Math.min(1,Math.abs(d)/(w*.22));T0.c.querySelector('.ano').style.opacity=d>0?o:0;T0.c.querySelector('.nie').style.opacity=d<0?o:0});
const pust=e=>{if(!T0||e.pointerId!==T0.id)return;const q=T0,w=kopa.offsetWidth,r=Math.abs(q.dx)/Math.max(1,e.timeStamp-q.t);T0=null;q.c.classList.remove('drz');if(e.type==='pointerup'&&(Math.abs(q.dx)>w*.22||r>.55&&Math.abs(q.dx)>30))swip(q.dx>0,q.dy);else{q.c.querySelectorAll('b').forEach(b=>b.style.opacity=0);poloz()}};
kopa.addEventListener('pointerup',pust);kopa.addEventListener('pointercancel',pust);
{const o=cit(dojem);if(o){skore=o;vysl(o)}else{dojem='';nova()}}
new IntersectionObserver((e,o)=>e.forEach(x=>{if(!x.isIntersecting)return;o.disconnect();const c=hrac();if(!c||matchMedia('(prefers-reduced-motion:reduce)').matches)return;setTimeout(()=>{if(T0||c!==hrac())return;c.style.transform='translateX(9%) rotate(4deg)';setTimeout(()=>{if(!T0&&c===hrac())c.style.transform='translateX(-9%) rotate(-4deg)';setTimeout(()=>{if(!T0)poloz()},330)},330)},500)}),{root:deck,threshold:.7}).observe(kopa);
/* posúvač */
const P=$('#por'),r=P.querySelector('input'),px=v=>P.style.setProperty('--x',v+'%');r.oninput=()=>{P.dataset.t=1;px(r.value)};
/* porovnanie */
const rad=$('#rad');rad.innerHTML=['popup','shein','shake','solo'].map((n,k)=>`<div style="--i:${k}"><img src="img/sv_${n}.jpg" alt="Post s dnešným titulkom"><img src="img/nm_${n}.jpg" alt="Ten istý post s novým písmom"></div>`).join('');
const sw=f=>{rad.classList.toggle('nove',f==='n');$$('.sw button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===f))};$$('.sw button').forEach(b=>b.onclick=()=>sw(b.dataset.f));rad.onclick=()=>sw(rad.classList.contains('nove')?'s':'n');
/* vlastný titulok */
const T=$('#tit'),bx=$$('#nah .bx'),pis=()=>{const t=nb(T.value.trim()||'Sám doma v McDonald’s');bx.forEach(b=>{b.textContent=t;let v=b.parentElement.dataset.f==='s'?10.4:12.2;b.style.fontSize=v+'cqw';const h=b.parentElement;while(v>5&&(b.offsetHeight>h.offsetWidth*.37||b.scrollWidth>b.clientWidth+1))b.style.fontSize=(v-=.4)+'cqw'})};T.oninput=pis;document.fonts.ready.then(pis);addEventListener('resize',pis);
/* hlas */
const V=$$('.vb button');V.forEach(b=>b.onclick=()=>{volba=b.dataset.h;V.forEach(x=>x.setAttribute('aria-checked',x===b));$('#err').textContent=''});
$('#meno').value=g('meno')||'';
const kod=g('kod')||'k'+Math.random().toString(36).slice(2,10);st('kod',kod);
const N=s=>(s||'').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' ');
$('#form').onsubmit=async e=>{e.preventDefault();const m=$('#meno').value.trim(),p=$('#preco').value.replace(/\s+/g,' ').trim(),er=$('#err');
 if(!m){er.textContent='Ešte doplň meno.';return $('#meno').focus()}if(!volba){er.textContent=nb('Ešte vyber, či si za, alebo proti.');return}if(!p){er.textContent='Napíš aspoň krátko prečo.';return $('#preco').focus()}
 er.textContent='';const b=$('#posli');b.disabled=true;b.textContent='Odosielam';
 const d=new URLSearchParams();d.set(C.f.meno,m);d.set(C.f.hlas,volba);d.set(C.f.preco,p);d.set(C.f.dojem,dojem||'Bez swipovania');d.set(C.f.kod,kod);
 try{await fetch(`https://docs.google.com/forms/d/e/${C.form}/formResponse`,{method:'POST',mode:'no-cors',body:d});
  let ok=false;for(let k=0;k<9&&!ok;k++){await new Promise(q=>setTimeout(q,k?1500:900));const z=await nac().catch(()=>null);ok=!!z&&z.some(x=>x.kod===kod&&x.hlas===volba&&(x.preco===p||!x.preco))}
  if(!ok)throw 0;st('meno',m);st('hlas',volba);hlasoval=true;lim();ui();b.textContent='Zmeniť hlas';b.disabled=false;setTimeout(()=>go(S.length-1),60)}
 catch(x){er.textContent=nb('Hlas sa nepodarilo uložiť. Skontroluj internet a skús to znova.');b.disabled=false;b.textContent='Odoslať hlas'}};
if(hlasoval)$('#posli').textContent='Zmeniť hlas';
/* výsledky */
let n=0;const nac=()=>new Promise((ok,zle)=>{const f='snr'+(++n),s=document.createElement('script'),t=setTimeout(()=>{kon();zle()},9000),kon=()=>{clearTimeout(t);s.remove();window[f]=()=>{}};
 window[f]=o=>{kon();if(!o||!o.table)return zle();const rows=o.table.rows.map(x=>x.c.map(c=>c&&c.v!=null?String(c.f&&typeof c.v!=='string'?c.f:c.v):''));
  const M=new Map();rows.forEach(c=>{const v={meno:c[1],hlas:c[2],preco:c[3],dojem:c[4],kod:c[5]};if(!v.meno||!/^(Za|Proti)$/.test(v.hlas))return;const k=(v.kod||'')+'|'+N(v.meno);M.delete(k);M.set(k,v)});data=[...M.values()];kresli();ok(data)};
 s.onerror=()=>{kon();zle()};s.src=`https://docs.google.com/spreadsheets/d/${C.sheet}/gviz/tq?gid=${C.gid}&headers=1&tqx=responseHandler:${f}&_=${Date.now()}`;document.head.append(s)});
let data=[],pred='',zname=null;
const sk=(k,a,b,c)=>k===1?a:k>1&&k<5?b:c;
const kresli=()=>{const j=JSON.stringify(data);if(j===pred)return;pred=j;const za=data.filter(x=>x.hlas==='Za').length,pr=data.length-za,s=data.length;
 $('#nza').textContent=za;$('#npr').textContent=pr;$('#pza').style.width=s?za/s*100+'%':0;$('#ppr').style.width=s?pr/s*100+'%':0;
 const sw=data.map(x=>cit(x.dojem)).filter(Boolean),sv=$('#swv');
 $('#sum').textContent=s?nb(`${s} ${sk(s,'hlas','hlasy','hlasov')}.`+(sw.length?' Pri swipovaní dostali áno:':'')):nb('Zatiaľ nikto nehlasoval.');
 sv.hidden=!sw.length;if(sw.length){const pc=v=>{const a=sw.reduce((q,o)=>q+o[v][0],0),b=sw.reduce((q,o)=>q+o[v][1],0);return b?Math.round(a/b*100):0},mx=Math.max(...VK.map(pc));sv.innerHTML=VK.map(v=>`<div class="${pc(v)===mx&&mx?'naj':''}"><span class="nz ${v}">${VER[v][0]}</span><em>${pc(v)} %</em><i style="--w:${pc(v)}%"></i></div>`).join('')}
 const ul=$('#dov');ul.textContent='';[...data].reverse().forEach(x=>{const l=document.createElement('li'),b=document.createElement('b'),t=document.createElement('span'),k=x.meno+x.hlas+x.preco;if(x.hlas==='Proti')l.className='p';if(zname&&!zname.has(k))l.classList.add('nov');b.textContent=x.meno+', '+x.hlas.toLowerCase();t.textContent=nb(x.preco);l.append(b,t);ul.append(l)});zname=new Set(data.map(x=>x.meno+x.hlas+x.preco))};
let bezi=false;const tik=async()=>{if(bezi)return;bezi=true;const z=$('#ziv');try{while(S[i].id==='vysledky'){if(!document.hidden){try{await nac();z.classList.remove('off');z.textContent='naživo'}catch(e){z.classList.add('off');z.textContent='bez spojenia'}}await new Promise(q=>setTimeout(q,4000))}}finally{bezi=false}};
lim();if(IBA){document.body.classList.add('v0');S.slice(0,-1).forEach(s=>s.style.display='none');i=S.length-1;tik()}ui();
addEventListener('hashchange',()=>location.reload());
/* ukážka posúvača pri prvom zobrazení */
new IntersectionObserver((e,o)=>e.forEach(x=>{if(!x.isIntersecting||P.dataset.t)return;o.disconnect();if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const t0=performance.now(),f=t=>{if(P.dataset.t)return;const k=Math.min(1,(t-t0)/2200),v=50+Math.sin(k*Math.PI*2)*32*(1-k*.3);px(v);r.value=v;if(k<1)requestAnimationFrame(f);else{px(50);r.value=50}};requestAnimationFrame(f)}),{root:deck,threshold:.6}).observe(P);
})();
