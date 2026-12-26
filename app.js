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
addEventListener('keydown',e=>{if(/INPUT|TEXTAREA/.test(e.target.tagName))return;if(['ArrowRight','ArrowDown','PageDown'].includes(e.key)||(e.key===' '&&e.target.tagName!=='BUTTON')){e.preventDefault();go(i+1)}if(['ArrowLeft','ArrowUp','PageUp'].includes(e.key)){e.preventDefault();go(i-1)}});
addEventListener('resize',()=>S[i]&&deck.scrollTo({top:S[i].offsetTop}));
/* prvý dojem */
const ab=$('#ab'),por=Math.random()<.5?['s','n']:['n','s'];
ab.innerHTML=por.map((f,k)=>`<button data-f="${f}" aria-label="Verzia ${k+1}"><img src="img/${f}_charli.jpg?v=8" alt="Post Charli XCX ukradla pieseň, verzia ${k+1}" width="900" height="1200"><span class="m">${f==='n'?'Nové':'Dnes'}</span></button>`).join('');
const uk=()=>{ab.classList.toggle('hotovo',!!dojem);ab.querySelectorAll('button').forEach(b=>b.classList.toggle('on',(b.dataset.f==='n'?'Nové':'Dnes')===dojem));$('#odp').textContent=dojem?(dojem==='Nové'?nb('Tvoj výber je nové písmo.'):nb('Tvoj výber je to, čo máme dnes.')):''};
ab.onclick=e=>{const b=e.target.closest('button');if(!b||dojem)return;dojem=b.dataset.f==='n'?'Nové':'Dnes';st('dojem',dojem);uk()};uk();
/* posúvač */
const P=$('#por'),r=P.querySelector('input'),px=v=>P.style.setProperty('--x',v+'%');r.oninput=()=>{P.dataset.t=1;px(r.value)};
/* porovnanie */
const rad=$('#rad');rad.innerHTML=['popup','shein','shake','solo'].map((n,k)=>`<div style="--i:${k}"><img src="img/s_${n}.jpg?v=8" alt="Post s dnešným titulkom"><img src="img/n_${n}.jpg?v=8" alt="Ten istý post s novým písmom"></div>`).join('');
const sw=f=>{rad.classList.toggle('nove',f==='n');$$('.sw button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===f))};$$('.sw button').forEach(b=>b.onclick=()=>sw(b.dataset.f));rad.onclick=()=>sw(rad.classList.contains('nove')?'s':'n');
/* vlastný titulok */
const T=$('#tit'),bx=$$('#nah .bx'),pis=()=>{const t=nb(T.value.trim()||'Sám doma v McDonald’s');bx.forEach(b=>{b.textContent=t;let v=b.parentElement.dataset.f==='s'?10.4:12.2;b.style.fontSize=v+'cqw';const h=b.parentElement;while(v>5&&(b.offsetHeight>h.offsetWidth*.37||b.scrollWidth>b.clientWidth+1))b.style.fontSize=(v-=.4)+'cqw'})};T.oninput=pis;document.fonts.ready.then(pis);addEventListener('resize',pis);
/* hlas */
const V=$$('.vb button');V.forEach(b=>b.onclick=()=>{volba=b.dataset.h;V.forEach(x=>x.setAttribute('aria-checked',x===b));$('#err').textContent=''});
$('#meno').value=g('meno')||'';
const kod=g('kod')||Math.random().toString(36).slice(2,10);st('kod',kod);
const N=s=>(s||'').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' ');
$('#form').onsubmit=async e=>{e.preventDefault();const m=$('#meno').value.trim(),p=$('#preco').value.trim(),er=$('#err');
 if(!m){er.textContent='Ešte doplň meno.';return $('#meno').focus()}if(!volba){er.textContent=nb('Ešte vyber, či si za, alebo proti.');return}if(!p){er.textContent='Napíš aspoň krátko prečo.';return $('#preco').focus()}
 er.textContent='';const b=$('#posli');b.disabled=true;b.textContent='Odosielam';
 const d=new URLSearchParams();d.set(C.f.meno,m);d.set(C.f.hlas,volba);d.set(C.f.preco,p);d.set(C.f.dojem,dojem||'Nevybrané');d.set(C.f.kod,kod);
 try{await fetch(`https://docs.google.com/forms/d/e/${C.form}/formResponse`,{method:'POST',mode:'no-cors',body:d});
  let ok=false;for(let k=0;k<9&&!ok;k++){await new Promise(q=>setTimeout(q,k?1500:900));const z=await nac().catch(()=>null);ok=!!z&&z.some(x=>x.kod===kod&&x.hlas===volba&&x.preco===p)}
  if(!ok)throw 0;st('meno',m);st('hlas',volba);hlasoval=true;lim();ui();b.textContent='Zmeniť hlas';b.disabled=false;setTimeout(()=>go(S.length-1),60)}
 catch(x){er.textContent=nb('Hlas sa nepodarilo uložiť. Skontroluj internet a skús to znova.');b.disabled=false;b.textContent='Odoslať hlas'}};
if(hlasoval)$('#posli').textContent='Zmeniť hlas';
/* výsledky */
let n=0;const nac=()=>new Promise((ok,zle)=>{const f='snr'+(++n),s=document.createElement('script'),t=setTimeout(()=>{kon();zle()},9000),kon=()=>{clearTimeout(t);s.remove();window[f]=()=>{}};
 window[f]=o=>{kon();if(!o||!o.table)return zle();const rows=o.table.rows.map(x=>x.c.map(c=>c&&c.v!=null?String(c.f&&typeof c.v!=='string'?c.f:c.v):''));
  const M=new Map();rows.forEach(c=>{const v={meno:c[1],hlas:c[2],preco:c[3],dojem:c[4],kod:c[5]};if(!v.meno||!/^(Za|Proti)$/.test(v.hlas))return;const k=v.kod||N(v.meno);M.delete(k);M.set(k,v)});data=[...M.values()];kresli();ok(data)};
 s.onerror=()=>{kon();zle()};s.src=`https://docs.google.com/spreadsheets/d/${C.sheet}/gviz/tq?gid=${C.gid}&headers=1&tqx=responseHandler:${f}&_=${Date.now()}`;document.head.append(s)});
let data=[],pred='',zname=null;
const sk=(k,a,b,c)=>k===1?a:k>1&&k<5?b:c;
const kresli=()=>{const j=JSON.stringify(data);if(j===pred)return;pred=j;const za=data.filter(x=>x.hlas==='Za').length,pr=data.length-za,s=data.length;
 $('#nza').textContent=za;$('#npr').textContent=pr;$('#pza').style.width=s?za/s*100+'%':0;$('#ppr').style.width=s?pr/s*100+'%':0;
 const dn=data.filter(x=>x.dojem==='Nové').length,dd=data.filter(x=>x.dojem==='Dnes').length,dj=dn+dd;
 $('#sum').textContent=s?nb(`${s} ${sk(s,'hlas','hlasy','hlasov')}.`+(dj?` Na prvý pohľad si nové písmo ${sk(dn,'vybral','vybrali','vybralo')} ${dn} z ${dj}.`:'')):nb('Zatiaľ nikto nehlasoval.');
 const ul=$('#dov');ul.textContent='';[...data].reverse().forEach(x=>{const l=document.createElement('li'),b=document.createElement('b'),t=document.createElement('span'),k=x.meno+x.hlas+x.preco;if(x.hlas==='Proti')l.className='p';if(zname&&!zname.has(k))l.classList.add('nov');b.textContent=x.meno+', '+x.hlas.toLowerCase();t.textContent=nb(x.preco);l.append(b,t);ul.append(l)});zname=new Set(data.map(x=>x.meno+x.hlas+x.preco))};
let bezi=false;const tik=async()=>{if(bezi)return;bezi=true;const z=$('#ziv');try{while(S[i].id==='vysledky'){if(!document.hidden){try{await nac();z.classList.remove('off');z.textContent='naživo'}catch(e){z.classList.add('off');z.textContent='bez spojenia'}}await new Promise(q=>setTimeout(q,4000))}}finally{bezi=false}};
lim();if(IBA){document.body.classList.add('v0');S.slice(0,-1).forEach(s=>s.style.display='none');i=S.length-1;tik()}ui();
addEventListener('hashchange',()=>location.reload());
/* ukážka posúvača pri prvom zobrazení */
new IntersectionObserver((e,o)=>e.forEach(x=>{if(!x.isIntersecting||P.dataset.t)return;o.disconnect();if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const t0=performance.now(),f=t=>{if(P.dataset.t)return;const k=Math.min(1,(t-t0)/2200),v=50+Math.sin(k*Math.PI*2)*32*(1-k*.3);px(v);r.value=v;if(k<1)requestAnimationFrame(f);else{px(50);r.value=50}};requestAnimationFrame(f)}),{root:deck,threshold:.6}).observe(P);
})();
