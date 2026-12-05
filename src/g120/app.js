/* ===== app shell: language, cards, six panels, animation control, lab overlay ===== */
const $=(s,r)=>(r||document).querySelector(s), $$=(s,r)=>[...(r||document).querySelectorAll(s)];
function h(tag,cls,html){const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e}
function esc(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
function L(en,hi,ml){return {en,hi,ml}}
/* trilingual span; plain text only (escaped). Use LH for strings that hold simple markup */
function tr(o){if(o==null)return'';if(typeof o==='string')return esc(o);return `<span class="t"><span class="en">${esc(o.en)}</span><span class="hi" lang="hi">${esc(o.hi)}</span><span class="ml" lang="ml">${esc(o.ml)}</span></span>`}
function trh(o){if(typeof o==='string')return o;return `<span class="t"><span class="en">${o.en}</span><span class="hi" lang="hi">${o.hi}</span><span class="ml" lang="ml">${o.ml}</span></span>`}
function T(k){const u=UI[k];return u?tr(u):k}

const PKEY='nsti_g120_p1_v1';
let P={}; try{P=JSON.parse(localStorage.getItem(PKEY)||'{}')}catch(e){P={}}
P.lang=P.lang||'en'; P.done=P.done||{}; P.quiz=P.quiz||{}; P.slide=P.slide|0; P.zoom=P.zoom||1;
function saveP(){try{localStorage.setItem(PKEY,JSON.stringify(P))}catch(e){}}

/* ---------- animation clock ---------- */
const Anim={t:0,paused:false,slow:false,cbs:new Set(),last:0,
  add(f){this.cbs.add(f);return f},del(f){this.cbs.delete(f)},replay(){this.t=0;this.paused=false;syncAnimBtns()},
  tick(now){const dt=Math.min(0.1,(now-(this.last||now))/1000);this.last=now;
    if(!this.paused) this.t+=dt*(this.slow?0.35:1);
    Lab.step(dt); const R=Lab.run; R.ang=((R.ang||0)+R.n_act/1500*540*dt*(this.slow?0.35:1))%360;
    this.cbs.forEach(f=>{try{f(this.t,dt)}catch(e){console.error(e);this.cbs.delete(f)}});
    requestAnimationFrame(n=>this.tick(n));}};
function syncAnimBtns(){const p=$('#a-pause'),s=$('#a-slow');if(p){p.setAttribute('aria-pressed',Anim.paused);p.innerHTML=Anim.paused?'&#9654; '+T('play'):'&#10074;&#10074; '+T('pause')}if(s)s.setAttribute('aria-pressed',Anim.slow)}

/* ---------- panels ---------- */
const PANELS=['theory','where','find','deps','wrong','practice'];
let cur=0, curPanel='theory', live=[];
function clearLive(){live.forEach(f=>Anim.del(f));live=[];iops.forEach(i=>i.stop&&i.stop());iops=[]}
let iops=[];
function render(i,panel){
  clearLive(); cur=Math.max(0,Math.min(CARDS.length-1,i)); P.slide=cur; saveP();
  if(panel) curPanel=panel; const c=CARDS[cur]; const ch=CHAPTERS[c.ch];
  const st=$('#stage'); st.innerHTML='';
  const card=h('article','card');
  card.innerHTML=`<header class="c-head"><span class="tag">${tr(ch.t)}</span><h2 class="term">${c.id}  ${tr(c.title)}</h2>
   <nav class="tabs" role="tablist">${PANELS.map((p,k)=>`<button type="button" role="tab" class="tabb ${p===curPanel?'on':''}" aria-selected="${p===curPanel}" data-p="${p}"><b>${k+1}</b> ${T('p_'+p)}</button>`).join('')}</nav></header>
   <section class="c-body"></section>`;
  st.appendChild(card);
  $$('.tabb',card).forEach(b=>b.onclick=()=>render(cur,b.dataset.p));
  const body=$('.c-body',card);
  PANEL_R[curPanel](c,body);
  $('#cnt').textContent=(cur+1)+' / '+CARDS.length; $('#prog i').style.width=((cur+1)/CARDS.length*100)+'%';
  $$('#menu a').forEach((a,k)=>a.setAttribute('aria-current',k===cur));
  st.scrollTop=0;
}
function twoCol(body,visHTML,sideHTML,wide){const g=h('div','pane2'+(wide?' wide':''));g.innerHTML=`<div class="vis"></div><div class="side">${sideHTML||''}</div>`;body.appendChild(g);const v=$('.vis',g);if(visHTML)v.innerHTML=visHTML;return {vis:v,side:$('.side',g),g}}
function animInto(el,fn){ if(!fn) return; const f=Anim.add(t=>{const s=fn(t);if(s!=null&&s!==el._last){el.innerHTML=s;el._last=s}}); live.push(f); }
function textBlock(arr){return (arr||[]).map(x=>typeof x==='string'?x:`<p>${tr(x)}</p>`).join('')}
const PANEL_R={
 theory(c,body){const p=c.theory;const {vis,side}=twoCol(body,'',`<div class="lead">${tr(p.lead)}</div>${textBlock(p.text)}${p.calc?'<div class="calcbox"></div>':''}`);animInto(vis,p.vis);if(p.calc)p.calc($('.calcbox',side));if(p.bind)p.bind(vis,side)},
 where(c,body){const p=c.where;const {vis,side}=twoCol(body,'',textBlock(p.text));animInto(vis,p.vis)},
 find(c,body){const p=c.find;const {vis,side}=twoCol(body,'','');
   const io=new IOP(vis,{demo:true,small:true});iops.push(io);
   const path=p.path; const steps=(typeof p.steps==='function'?p.steps():p.steps)||iopSteps(path);
   vis.insertAdjacentHTML('beforeend',`<div class="pathline">${path.map(x=>`<span>${esc(x)}</span>`).join('<b>›</b>')}</div><div class="ctl"><button type="button" class="btn" data-play>&#9654; ${T('play_path')}</button></div>`);
   const go=()=>io.play(steps,1);$('[data-play]',vis).onclick=go;go();
   let meta='';
   if(p.param){const id=p.param,t=PT[id]||RT[id];
     meta=`<table class="tbl"><tr><th colspan="2">${id}  ${esc(t.n)}</th></tr>
      ${PT[id]?`<tr><td>${T('factory')}</td><td>${esc(fmtFactory(id))}</td></tr><tr><td>${T('range')}</td><td>${t.mn!=null?esc(t.mn+' … '+t.mx+(t.u?' '+t.u:'')):t.e?esc(Object.keys(t.e).join(', ')):'BICO source'}</td></tr><tr><td>${T('access')}</td><td>${t.al}</td></tr><tr><td>${T('changeable')}</td><td>${esc(t.ch)}</td></tr>${t.ix?`<tr><td>${T('index')}</td><td>${t.ix}</td></tr>`:''}`:''}
      <tr><td>${T('manual')}</td><td>List Manual p. ${t.pg}${t.fd?', '+T('fd')+' '+t.fd:''}</td></tr></table>`;}
   side.innerHTML=`${p.rows?`<table class="tbl">${p.rows.map(r=>`<tr><td>${tr(r[0])}</td><td>${trh(r[1])}</td></tr>`).join('')}</table>`:''}${meta}${textBlock(p.text)}<p class="note">${T('codes')}</p>`;},
 deps(c,body){const p=c.deps;const {vis,side}=twoCol(body,linkMap(p),textBlock(p.text));bindLinkMap(vis)},
 wrong(c,body){const p=c.wrong;const {vis,side}=twoCol(body,'',`<div class="wrongbox"><div><small>${T('cause')}</small>${tr(p.cause)}</div><div><small>${T('see')}</small>${tr(p.see)}</div><div><small>${T('fix')}</small>${tr(p.fix)}</div></div>${p.demo?`<button type="button" class="btn big warnb" data-demo>${T('try_lab')}</button><p class="note">${T('try_note')}</p>`:''}`);
   animInto(vis,p.vis); if(p.demo) $('[data-demo]',side).onclick=()=>{p.demo();openLab(p.demoView||'drive')};},
 practice(c,body){const p=c.practice;const g=h('div','prac');
   g.innerHTML=`<div class="task"><div class="lead">${tr(p.task)}</div>${textBlock(p.steps)}${p.html?'<div class="pextra">'+(typeof p.html==='function'?p.html():p.html)+'</div>':''}<div class="ctl"><button type="button" class="btn" data-setup>${T('reset_task')}</button><button type="button" class="btn on" data-check>${T('check')}</button></div><div class="result" aria-live="polite"></div></div><div class="labmini"></div>`;
   body.appendChild(g); const lm=$('.labmini',g); const vw=p.views||['drive','kit','motor']; if(vw.length) mountLab(lm,vw,true); else {lm.remove();g.classList.add('nolab')} if(p.bind) p.bind($('.pextra',g)||g);
   const res=$('.result',g);
   const check=(quiet)=>{const miss=p.check();if(!miss.length){res.className='result ok';res.innerHTML='✔ '+T('done');if(!P.done[c.id]){P.done[c.id]=1;P.quiz[c.id]=1;saveP()}}else if(!quiet){res.className='result no';res.innerHTML=T('still')+'<ul>'+miss.map(m=>`<li>${tr(m)}</li>`).join('')+'</ul>'}};
   $('[data-check]',g).onclick=()=>check(false); $('[data-setup]',g).onclick=()=>{p.setup&&p.setup();res.innerHTML='';Lab.emit()};
   if(p.setup&&!p.keep) {p.setup();Lab.emit()}
   let kk=0;const f=Anim.add(()=>{if((kk++)%10)return;if(p.auto!==false){const miss=p.check();if(!miss.length&&!res.classList.contains('ok'))check(true)}});live.push(f);}
};
function fmtFactory(id){const t=PT[id];const d=t.d;if(Array.isArray(d))return d.map((x,i)=>'['+i+'] '+x).join('  ');return d+(t.u?' '+t.u:'')+(t.e&&t.e[d]?'  ('+t.e[d]+')':'')}
/* link map: center + nodes around, each with a label; nodes may jump to a card */
function linkMap(p){const n=p.links.length;const W=760,H=420,cx=W/2,cy=H/2;let g='';
  p.links.forEach((l,i)=>{const a=-Math.PI/2+i*2*Math.PI/n;const x=cx+Math.cos(a)*270,y=cy+Math.sin(a)*150;
    g+=`<path d="M${cx} ${cy} L${x} ${y}" class="wire ${l.bico?'conn':''}"/>`;
    const mx=(cx+x)/2,my=(cy+y)/2; if(l.lab) g+=`<rect x="${mx-62}" y="${my-13}" width="124" height="22" rx="6" class="lbl"/>`+txt(mx,my+3,l.lab,'m xs');
    g+=`<g class="lnode ${l.card?'go':''}" ${l.card?`data-card="${l.card}" tabindex="0" role="button"`:''}><rect x="${x-80}" y="${y-22}" width="160" height="44" rx="10" class="sf"/>${txt(x,y+6,l.t,'m s')}</g>`;});
  g+=`<rect x="${cx-95}" y="${cy-28}" width="190" height="56" rx="12" class="center"/>`+txt(cx,cy+7,p.center,'m');
  return svg(W,H,g,'lmap');}
function bindLinkMap(root){$$('[data-card]',root).forEach(el=>{const f=()=>{const k=CARDS.findIndex(c=>c.id===el.dataset.card);if(k>=0)render(k,'theory')};el.onclick=f;el.onkeydown=e=>{if(e.key==='Enter')f()}})}

/* ---------- lab (overlay and embedded) ---------- */
const LAB_VIEWS={
 drive:(el,mini)=>{el.innerHTML=`<div class="drivev"><div class="fr"></div><div class="iophost"></div></div>`;const io=new IOP($('.iophost',el),{small:mini});iops.push(io);
   const fr=$('.fr',el);let k=0;const f=Anim.add(()=>{if((k++)%6===0)io.draw();const s=frontSVG();if(s!==fr._l){fr.innerHTML=s;fr._l=s}});live.push(f);labLive.push(f)},
 kit:(el)=>{const f=Anim.add(()=>{const s=kitSVG();if(s!==el._l){el.innerHTML=s;el._l=s;bindKit(el)}});live.push(f);labLive.push(f)},
 motor:(el)=>{el.innerHTML='<div class="mv"></div><div class="mt"></div><div class="ldsel"></div>';const mv=$('.mv',el),mt=$('.mt',el);
   $('.ldsel',el).innerHTML=['none','fan','conveyor','flywheel'].map(x=>`<button type="button" class="btn ${Lab.s.load===x?'on':''}" data-load="${x}">${T('load_'+x)}</button>`).join('');
   $$('[data-load]',el).forEach(b=>b.onclick=()=>{Lab.s.load=b.dataset.load;Lab.save();$$('[data-load]',el).forEach(x=>x.classList.toggle('on',x===b))});
   let k=0;const f=Anim.add(()=>{if((k++)%2)return;mv.innerHTML=motorSVG();mt.innerHTML=metersSVG()});live.push(f);labLive.push(f)},
 plate:(el)=>{let last='';const f=Anim.add(()=>{const s=plateHTML();if(s!==last&&!el.contains(document.activeElement)){el.innerHTML=s;last=s;bindPlate(el)}});live.push(f);labLive.push(f)},
 bico:(el)=>{let cds=null;const wrap=h('div','bicow');el.appendChild(wrap);const tb=h('div','ctl');tb.innerHTML=`<button type="button" class="btn" data-c="0">CDS0</button><button type="button" class="btn" data-c="1">CDS1</button><button type="button" class="btn" data-c="a">${T('active')}</button>`;el.prepend(tb);
   $$('[data-c]',tb).forEach(b=>b.onclick=()=>{cds=b.dataset.c==='a'?null:+b.dataset.c;wrap._l=''});
   const f=Anim.add(()=>{const s=bicoSVG({cds});if(s!==wrap._l){wrap.innerHTML=s;wrap._l=s;bindBico(wrap,{cds},()=>{wrap._l=''})}});live.push(f);labLive.push(f)},
 plc:(el)=>{el.innerHTML=plcSVG()}
};
let labLive=[];
function mountLab(host,views,mini){const tabs=h('div','labtabs');const area=h('div','labarea');host.appendChild(tabs);host.appendChild(area);
  const show=v=>{labLive.forEach(f=>Anim.del(f));labLive=[];area.innerHTML='';
    if(mini&&views.length>1&&host.clientWidth>900){ /* wide: show first two side by side */ }
    const el=h('div','lv lv-'+v);area.appendChild(el);LAB_VIEWS[v](el,mini);$$('button',tabs).forEach(b=>b.classList.toggle('on',b.dataset.v===v))};
  tabs.innerHTML=views.map(v=>`<button type="button" class="btn" data-v="${v}">${T('v_'+v)}</button>`).join('')+(mini?'':`<span class="sp"></span><button type="button" class="btn" data-x="pc">${T('powercycle')}</button><button type="button" class="btn" data-x="ld">${T('labdefault')}</button>`);
  $$('[data-v]',tabs).forEach(b=>b.onclick=()=>show(b.dataset.v));
  const pc=$('[data-x=pc]',tabs);if(pc)pc.onclick=()=>{Lab.powerCycle()};const ld=$('[data-x=ld]',tabs);if(ld)ld.onclick=()=>{Lab.labDefault()};
  show(views[0]);}
function openLab(view){const sh=$('#labsheet');sh.classList.add('show');const host=$('#labhost');host.innerHTML='';const views=['drive','kit','motor','plate','bico','plc'];
  mountLab(host,[view||'drive'].concat(views.filter(v=>v!==view)),false);}
function closeLab(){$('#labsheet').classList.remove('show');labLive.forEach(f=>Anim.del(f));labLive=[];render(cur,curPanel)}
function sheet(html,bind){const s=$('#sheet');$('.pn',s).innerHTML=html+`<button type="button" class="btn" data-close>${T('close')}</button>`;s.classList.add('show');$('[data-close]',s).onclick=closeSheet;bind&&bind($('.pn',s))}
function closeSheet(){$('#sheet').classList.remove('show')}

/* ---------- init ---------- */
function setLang(l){P.lang=l;document.body.dataset.lang=l;$$('#lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===l));saveP()}
function setZoom(z){P.zoom=Math.max(0.7,Math.min(1.6,z));document.documentElement.style.setProperty('--z',P.zoom);saveP()}
function init(){
  Lab.load();
  document.body.innerHTML=`<div id="app"><div class="bar"><button type="button" class="btn" id="b-menu" aria-label="menu">&#9776;</button><span class="ttl">${T('title')}</span>
   <span class="seg" id="lang" role="group" aria-label="language"><button type="button" data-l="en">EN</button><button type="button" data-l="hi">HI</button><button type="button" data-l="ml">ML</button><button type="button" data-l="all">All</button></span>
   <button type="button" class="btn lab" id="b-lab">${T('lab')}</button>
   <span class="seg anim"><button type="button" id="a-pause"></button><button type="button" id="a-replay">&#8634; ${T('replay')}</button><button type="button" id="a-slow">${T('slow')}</button></span>
   <span class="seg zm"><button type="button" id="z-m" aria-label="zoom out">A&minus;</button><button type="button" id="z-p" aria-label="zoom in">A+</button></span>
   <button type="button" class="btn" id="b-full" aria-label="full screen">&#x26F6;</button></div>
   <div id="prog"><i></i></div><main id="stage"></main>
   <div class="nav"><button type="button" class="btn" id="prev">&larr;</button><span class="cnt" id="cnt"></span><span class="brand">NSTI Calicut</span><button type="button" class="btn" id="next">&rarr;</button></div></div>
   <div class="sheet" id="menus"><div class="pn"><div class="row"><b>${T('contents')}</b><button type="button" class="btn" data-close>${T('close')}</button></div><nav class="menu" id="menu"></nav>
     <div class="row"><button type="button" class="btn" id="t-theme">${T('theme')}</button><a class="btn" href="index.html">${T('home')}</a></div></div></div>
   <div class="sheet" id="sheet"><div class="pn"></div></div>
   <div class="labsheet" id="labsheet"><div class="labbar"><b>${T('lab_title')}</b><button type="button" class="btn" id="labclose">${T('close')}</button></div><div id="labhost"></div></div>`;
  let lastCh=-1;$('#menu').innerHTML=CARDS.map((c,i)=>{let s='';if(c.ch!==lastCh){lastCh=c.ch;s+=`<h4>${tr(CHAPTERS[c.ch].t)}</h4>`}return s+`<a href="#${i+1}" data-i="${i}"><span>${c.id}</span>${tr(c.title)}${P.done[c.id]?' ✔':''}</a>`}).join('');
  $$('#menu a').forEach(a=>a.onclick=e=>{e.preventDefault();$('#menus').classList.remove('show');render(+a.dataset.i,'theory')});
  $('#b-menu').onclick=()=>$('#menus').classList.add('show');$$('#menus [data-close]').forEach(b=>b.onclick=()=>$('#menus').classList.remove('show'));
  $$('#lang button').forEach(b=>b.onclick=()=>setLang(b.dataset.l));
  $('#b-lab').onclick=()=>openLab('drive');$('#labclose').onclick=closeLab;
  $('#a-pause').onclick=()=>{Anim.paused=!Anim.paused;syncAnimBtns()};$('#a-replay').onclick=()=>{Anim.replay();if(curPanel==='find')render(cur,'find')};$('#a-slow').onclick=()=>{Anim.slow=!Anim.slow;syncAnimBtns()};
  $('#z-m').onclick=()=>setZoom(P.zoom-0.1);$('#z-p').onclick=()=>setZoom(P.zoom+0.1);
  $('#b-full').onclick=()=>{const d=document;if(!d.fullscreenElement)(d.documentElement.requestFullscreen||(()=>{})).call(d.documentElement);else d.exitFullscreen()};
  $('#t-theme').onclick=()=>{const o=['auto','light','dark'];P.theme=o[(o.indexOf(P.theme||'auto')+1)%3];saveP();applyTheme()};
  $('#prev').onclick=()=>render(cur-1,'theory');$('#next').onclick=()=>render(cur+1,'theory');
  document.addEventListener('keydown',e=>{const t=e.target;if(t&&/INPUT|SELECT|TEXTAREA/.test(t.tagName))return;
    if(e.key==='ArrowRight'&&e.altKey)render(cur+1,'theory');else if(e.key==='ArrowLeft'&&e.altKey)render(cur-1,'theory');else if(e.key==='Escape'){$$('.sheet').forEach(s=>s.classList.remove('show'));if($('#labsheet').classList.contains('show'))closeLab()}
    else if(/^[1-6]$/.test(e.key)&&!e.ctrlKey)render(cur,PANELS[+e.key-1]);else if(e.key==='PageDown')render(cur+1,'theory');else if(e.key==='PageUp')render(cur-1,'theory')});
  setLang(P.lang);setZoom(P.zoom);applyTheme();syncAnimBtns();
  const hi=parseInt(location.hash.slice(1));render(hi>=1&&hi<=CARDS.length?hi-1:P.slide,'theory');
  requestAnimationFrame(n=>Anim.tick(n));
}
function applyTheme(){const th=P.theme||'auto';if(th==='auto')document.documentElement.removeAttribute('data-theme');else document.documentElement.setAttribute('data-theme',th)}
window.addEventListener('DOMContentLoaded',init);
