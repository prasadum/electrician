/* ===== Lab views: front view, test-kit panel, motor + meters, name plate, BICO, PLC ===== */
const SVGNS='http://www.w3.org/2000/svg';
function svg(w,hh,inner,cls){return `<svg viewBox="0 0 ${w} ${hh}" class="${cls||''}" xmlns="${SVGNS}" role="img">${inner}</svg>`}
function txt(x,y,t,c,a){return `<text x="${x}" y="${y}" class="tx ${c||''}" ${a||''}>${esc(t)}</text>`}

/* ---------- front view: CU250S-2 PN on PM240-2 FSA ---------- */
function frontSVG(o){ o=o||{}; const R=Lab.run, S=Lab.s;
  const flt=R.faults.length>0, comm=S.ram.p0010!==0;
  const rdy = flt?'led red fast':comm?'led green slow':'led green';
  const pnUsed = String(Lab.get('p1070')).startsWith('r2050')||String(Lab.get('p0840')).startsWith('r2090');
  const bf = S.plc?'led off':(pnUsed?'led red fast':'led off');
  const lnk = S.plc?'led green':'led off';
  const hl=o.hl||'';
  const H=(k,inner)=>`<g class="part ${hl===k?'hl':''}" data-part="${k}">${inner}</g>`;
  return svg(360,520,`
  ${H('pm',`<rect x="40" y="150" width="280" height="340" rx="10" class="sf"/>
    ${[0,1,2,3,4,5,6,7].map(i=>`<line x1="${70+i*30}" y1="468" x2="${70+i*30}" y2="488" class="w thin"/>`).join('')}
    ${txt(180,440,'PM240-2  FSA','m')}${txt(180,458,'6SL3210-1PB13-8UL0','m xs')}`)}
  ${H('cu',`<rect x="70" y="20" width="220" height="400" rx="10" class="sf cu"/>
    ${txt(180,48,'CU250S-2 PN','m')}`)}
  ${H('iop',`<rect x="105" y="62" width="150" height="190" rx="12" class="sf"/><rect x="118" y="76" width="124" height="82" rx="4" class="scrfill"/>
    <circle cx="180" cy="200" r="26" class="sf"/><circle cx="180" cy="200" r="10" class="sf"/>${txt(180,244,o.noiop?'(panel removed)':'IOP-2','m xs')}`)}
  ${H('led',`<g transform="translate(92,262)">${[['RDY',rdy],['BF',bf],['SAFE','led off'],['LNK1',lnk],['LNK2','led off']].map((l,i)=>`<circle cx="${12+i*38}" cy="10" r="8" class="${l[1]}"/>${txt(12+i*38,32,l[0],'m xs')}`).join('')}</g>`)}
  ${H('pn',`<rect x="110" y="350" width="56" height="30" rx="4" class="sf"/><rect x="194" y="350" width="56" height="30" rx="4" class="sf"/>${txt(138,398,'X150 P1','m xs')}${txt(222,398,'X150 P2','m xs')}`)}
  ${H('term',`<rect x="80" y="308" width="200" height="12" rx="3" class="sf"/>${txt(180,337,'terminals behind the doors','m xs')}`)}
  ${H('mains',`<rect x="60" y="497" width="70" height="18" rx="3" class="sf"/>${txt(95,511,'L1 L2 L3','m xs')}`)}
  ${H('motor',`<rect x="230" y="497" width="70" height="18" rx="3" class="sf"/>${txt(265,511,'U2 V2 W2','m xs')}`)}
  `,'front');}

/* ---------- test-kit front panel ---------- */
const KIT_DI=[0,1,2,3,4,5,6,16,17,18,19,24,25,26,27];
function kitSVG(o){ o=o||{}; const S=Lab.s; const hl=o.hl||[];
  const doLeds=[['DO 0',Lab.bit(S.ram.p0730)],['DO 1',Lab.bit(S.ram.p0731)],['DO 2',Lab.bit(S.ram.p0732)],['DO 24',0],['DO 25',0],['DO 26',0],['DO 27',0]];
  let g='';
  const sw=(x,y,n)=>{const on=Lab.di(n);const lab=n===4||n===5?'F-DI0':'';return `<g class="tgl ${on?'on':''} ${hl.includes('DI'+n)?'hl':''}" data-di="${n}" tabindex="0" role="switch" aria-checked="${!!on}" aria-label="DIN ${n}">
    <rect x="${x-17}" y="${y-30}" width="34" height="60" rx="8" class="sw-bg"/><circle cx="${x}" cy="${on?y-14:y+14}" r="12" class="sw-k"/>
    ${txt(x,y+52,'DIN '+n,'m s')}${lab?txt(x,y-40,lab,'m s warnc'):''}</g>`};
  const row1=[0,1,2,3,4,5,6], row2=[16,17,18,19], row3=[24,25,26,27];
  row1.forEach((n,i)=>g+=sw(60+i*62,90,n));
  row2.forEach((n,i)=>g+=sw(520+i*62,90,n));
  row3.forEach((n,i)=>g+=sw(60+i*62,240,n));
  doLeds.forEach((d,i)=>{g+=`<g class="${hl.includes(d[0].replace(' ',''))?'hl':''}"><circle cx="${330+i*62}" cy="228" r="13" class="led ${d[1]?'amber':'off'}"/>${txt(330+i*62,262,d[0],'m s')}</g>`});
  [0,1].forEach(i=>{const v=S.io.ai[i];const x=600+i*130,y=330;const a=-135+270*v;
    g+=`<g class="pot ${hl.includes('AI'+i)?'hl':''}" data-ai="${i}"><circle cx="${x}" cy="${y}" r="34" class="sf"/><line x1="${x}" y1="${y}" x2="${x+28*Math.cos((a-90)*Math.PI/180)}" y2="${y+28*Math.sin((a-90)*Math.PI/180)}" class="w wt"/>
      ${txt(x,y+56,'AI '+i+'  '+(S.io.aisw[i]==='U'?(v*10).toFixed(1)+' V':(v*20).toFixed(1)+' mA'),'m s')}</g>`});
  g+=`<g class="aisw">${[0,1].map(i=>`<g data-aisw="${i}" class="tglsw" tabindex="0" role="button" aria-label="AI ${i} switch"><rect x="${330+i*110}" y="300" width="90" height="40" rx="8" class="sf"/>${txt(375+i*110,326,'AI'+i+' '+(S.io.aisw[i]==='U'?'U':'I'),'m')}</g>`).join('')}${txt(430,360,'AI switches on the CU (U = voltage, I = current)','m s')}</g>`;
  return svg(840,400,`<rect x="6" y="6" width="828" height="388" rx="16" class="kitbg"/>${txt(24,32,'G120 test kit')}${txt(500,32,'NSTI Calicut','s')}${g}`,'kit');}
function bindKit(root){
  root.querySelectorAll('[data-di]').forEach(el=>{const f=()=>{const n=+el.dataset.di;Lab.s.io.di[n]=!Lab.s.io.di[n];Lab.save();Lab.emit()};el.addEventListener('click',f);el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f()}})});
  root.querySelectorAll('[data-aisw]').forEach(el=>{const f=()=>{const i=+el.dataset.aisw;Lab.s.io.aisw[i]=Lab.s.io.aisw[i]==='U'?'I':'U';Lab.save();Lab.emit()};el.addEventListener('click',f);el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f()}})});
  root.querySelectorAll('[data-ai]').forEach(el=>{
    const set=e=>{const r=el.getBoundingClientRect();let a=Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2)*180/Math.PI+90;if(a>180)a-=360;const v=Math.max(0,Math.min(1,(a+135)/270));Lab.s.io.ai[+el.dataset.ai]=+v.toFixed(3);Lab.save();Lab.emit()};
    el.addEventListener('pointerdown',e=>{el.setPointerCapture(e.pointerId);set(e)});el.addEventListener('pointermove',e=>{if(e.buttons)set(e)});
    el.setAttribute('tabindex','0');el.addEventListener('keydown',e=>{const i=+el.dataset.ai;if(e.key==='ArrowUp'||e.key==='ArrowRight')Lab.s.io.ai[i]=Math.min(1,Lab.s.io.ai[i]+0.05);else if(e.key==='ArrowDown'||e.key==='ArrowLeft')Lab.s.io.ai[i]=Math.max(0,Lab.s.io.ai[i]-0.05);else return;e.preventDefault();Lab.emit()});
  });}

/* ---------- motor, load and meters ---------- */
function meter(x,y,lab,val,max,unit,dp,red){const a=-120+240*Math.max(0,Math.min(1,Math.abs(val)/max));const r=46;
  return `<g transform="translate(${x},${y})"><circle r="${r+8}" class="sf"/><path d="M ${-r*Math.sin(120*Math.PI/180)} ${r*Math.cos(120*Math.PI/180)} A ${r} ${r} 0 1 1 ${r*Math.sin(120*Math.PI/180)} ${r*Math.cos(120*Math.PI/180)}" class="ax"/>
   ${red!=null?`<path d="M ${r*Math.sin((-120+240*red/max)*Math.PI/180)} ${-r*Math.cos((-120+240*red/max)*Math.PI/180)} A ${r} ${r} 0 0 1 ${r*Math.sin(120*Math.PI/180)} ${r*Math.cos(120*Math.PI/180)}" class="redarc"/>`:''}
   <line x1="0" y1="0" x2="${r*Math.sin(a*Math.PI/180)}" y2="${-r*Math.cos(a*Math.PI/180)}" class="needle"/><circle r="4" class="needlec"/>
   ${txt(0,26,(+val).toFixed(dp)+' '+unit,'m')}${txt(0,76,lab,'m s')}</g>`;}
function motorSVG(){const R=Lab.run,S=Lab.s;const ang=(R.ang||0);
  const L=S.load; const pl=S.plate;
  const blade=a=>`<path d="M0 0 L ${40*Math.cos(a)} ${40*Math.sin(a)} L ${40*Math.cos(a+0.5)} ${40*Math.sin(a+0.5)} Z" class="cvf"/>`;
  let load='';
  if(L==='fan') load=`<g transform="translate(470,140) rotate(${ang})">${[0,1,2,3].map(i=>blade(i*Math.PI/2)).join('')}<circle r="8" class="sf"/></g>${txt(470,215,'fan','m s')}`;
  else if(L==='conveyor') load=`<rect x="420" y="120" width="140" height="40" rx="20" class="sf"/>${[0,1,2,3].map(i=>`<rect x="${430+((i*35+ang/3)%120+120)%120}" y="104" width="20" height="16" class="cvf"/>`).join('')}${txt(490,190,'conveyor','m s')}`;
  else if(L==='flywheel') load=`<g transform="translate(470,140) rotate(${ang})"><circle r="44" class="sf"/><line x1="-44" y1="0" x2="44" y2="0" class="w"/></g>${txt(470,215,'flywheel','m s')}`;
  else load=txt(470,145,'no load','m s');
  return svg(600,260,`
   <rect x="120" y="90" width="200" height="110" rx="14" class="sf"/>${[0,1,2,3,4,5,6].map(i=>`<line x1="${140+i*26}" y1="92" x2="${140+i*26}" y2="198" class="gr"/>`).join('')}
   <rect x="320" y="136" width="${L==='none'?60:100}" height="16" class="sf"/>
   <g transform="translate(220,145) rotate(${ang})"><line x1="-30" y1="0" x2="30" y2="0" class="w wt"/></g>
   <rect x="150" y="60" width="60" height="30" rx="4" class="sf"/>${txt(180,80,pl.conn==='D'?'Δ':'Y','m')}
   ${txt(220,230,'1LE7503  0.37 kW  1395 rpm','m s')}
   ${load}
   ${txt(30,40,(R.n_act>=0?'↻ ':'↺ ')+Math.abs(R.n_act).toFixed(0)+' rpm')}`,'motor');}
function metersSVG(){const R=Lab.run,S=Lab.s;
  return svg(600,170,meter(70,70,'speed',R.n_act,1800,'rpm',0)+meter(190,70,'frequency',R.f,60,'Hz',1)+meter(310,70,'current',R.i,6,'A',2,PM.Irated)+meter(430,70,'DC link',R.vdc,450,'V',0,VDC.trip)+meter(540,70,'torque',R.torque,8,'N·m',2),'meters');}

/* ---------- name plate panel (editable, saved on the device) ---------- */
function plateHTML(){const p=Lab.s.plate;const f=(k,l,u,st)=>`<label>${l}<input type="number" step="${st||'any'}" data-pl="${k}" value="${p[k]}">${u||''}</label>`;
  const okd=p.n>0&&p.f>0, poles=okd?Calc.poles(p.f,p.n):NaN, ns=okd?Calc.ns(p.f,poles):NaN, slip=okd?Calc.slip(ns,p.n):NaN, T=okd?Calc.torque(p.p,p.n):NaN; const fx=(v,d)=>isFinite(v)?v.toFixed(d):'—';
  const chk=Calc.checks(p,Lab.s.ram);
  return `<div class="plate"><div class="ph">3~ Mot. 1LE7503-0CB39-0AA4-Z  IEC 60034-1  IM B3  IP55  frame 71  16 kg  Th.Cl.155(F)  IE3</div>
   <div class="pg">${f('u','U','V',1)}<label>Connection<select data-pl="conn"><option value="D" ${p.conn==='D'?'selected':''}>Δ delta</option><option value="Y" ${p.conn==='Y'?'selected':''}>Y star</option></select></label>${f('f','f','Hz',1)}${f('i','I','A',0.01)}${f('p','P','kW',0.01)}${f('pf','cos φ','',0.01)}${f('eff','η','%',0.1)}${f('n','n','rpm',1)}${f('i0','I no-load (measured)','A',0.01)}</div>
   <div class="calc"><span>Poles <b>${fx(poles,0)}</b></span><span>Ns <b>${fx(ns,0)} rpm</b></span><span>Slip <b>${fx(slip,1)} %</b></span><span>Rated torque <b>${fx(T,2)} N·m</b></span><span>DC link no load <b>${Calc.vdc(230).toFixed(0)} V</b></span><span>2 × Ns <b>${fx(2*ns,0)} rpm</b></span></div>
   ${chk.map(c=>`<div class="redline">${esc(c)}</div>`).join('')}</div>`;}
function bindPlate(root){root.querySelectorAll('[data-pl]').forEach(el=>el.addEventListener('change',()=>{const k=el.dataset.pl;Lab.s.plate[k]=el.tagName==='SELECT'?el.value:+el.value;Lab.save();Lab.emit()}))}

/* ---------- BICO view (function-diagram style) ---------- */
const BICO_SINKS=[
 {id:'p0840',x:420,y:60,lab:'ON/OFF1'},{id:'p0844',x:420,y:110,lab:'no OFF2'},{id:'p0848',x:420,y:160,lab:'no OFF3'},{id:'p0852',x:420,y:210,lab:'enable op.'},{id:'p2103',x:420,y:260,lab:'acknowledge'},
 {id:'p1055',x:420,y:310,lab:'jog 1'},{id:'p1056',x:420,y:360,lab:'jog 2'},{id:'p1113',x:420,y:410,lab:'reverse'},{id:'p0810',x:420,y:460,lab:'CDS bit 0'},
 {id:'p1070',x:420,y:520,lab:'main setpoint'},
 {id:'p0730',x:880,y:400,lab:'DO 0'},{id:'p0731',x:880,y:450,lab:'DO 1'},{id:'p0732',x:880,y:500,lab:'DO 2'}];
const BICO_SRCY={'r722.0':60,'r722.1':100,'r722.2':140,'r722.3':180,'r722.4':220,'r722.5':260,'r722.6':300,'r755[0]':370,'r755[1]':410,'r2090.0':470,'r2090.1':490,'r2090.2':510,'r2090.3':530,'r2090.7':550,'r2090.11':570,'r2050[1]':600,'0':640,'1':660};
function bicoSVG(o){o=o||{};const S=Lab.s,cds=o.cds!=null?o.cds:Lab.cds();
  let g='';
  /* source blocks */
  g+=`<rect x="20" y="30" width="150" height="295" rx="8" class="blk"/>${txt(95,24,'DI  (r0722)','m s')}`;
  [0,1,2,3,4,5,6].forEach(n=>{const y=BICO_SRCY['r722.'+n];g+=`<g class="src ${Lab.di(n)?'act':''}"><circle cx="40" cy="${y}" r="7" class="${Lab.di(n)?'led green':'led off'}"/>${txt(56,y+6,'DI '+n,'s')}${txt(165,y+6,'r722.'+n,'s end')}</g>`});
  g+=`<rect x="20" y="350" width="150" height="80" rx="8" class="blk"/>${txt(95,344,'AI  (r0755)','m s')}`;
  [0,1].forEach(i=>{const y=BICO_SRCY['r755['+i+']'];g+=txt(30,y+6,'AI '+i+'  '+Lab.aiPct(i).toFixed(0)+' %','s')+txt(165,y+6,'r755['+i+']','s end')});
  g+=`<rect x="20" y="452" width="150" height="160" rx="8" class="blk"/>${txt(95,446,'PROFINET  STW1 / PZD2','m s')}`;
  [0,1,2,3,7,11].forEach(b=>{const y=BICO_SRCY['r2090.'+b];g+=txt(165,y+5,'r2090.'+b,'s end xs')});
  g+=txt(165,BICO_SRCY['r2050[1]']+5,'r2050[1]','s end');
  g+=txt(165,BICO_SRCY['0']+5,'0','s end')+txt(165,BICO_SRCY['1']+5,'1','s end');
  /* sinks + wires */
  BICO_SINKS.forEach(k=>{const t=PT[k.id];const v=t.ix==='CDS'?S.ram[k.id][cds]:S.ram[k.id];
    const sy=BICO_SRCY[v]; const active = t.t==='bi'?Lab.bit(v):Math.abs(Lab.src(v))>0.5;
    const sx = k.x<600? k.x : k.x;
    if(k.x<600){ if(sy!=null) g+=`<path d="M170 ${sy} C 300 ${sy} 290 ${k.y} ${k.x-6} ${k.y}" class="wire ${active?'live':''} ${t.t==='ci'?'conn':''}"/>`; }
    else { const ry={'r52.3':300,'r52.7':330,'r52.2':360,'r52.8':390,'r52.11':420}[v]; if(ry!=null) g+=`<path d="M780 ${ry} C 830 ${ry} 820 ${k.y} ${k.x-6} ${k.y}" class="wire ${active?'live':''}"/>`; }
    g+=`<g class="sink ${o.hl===k.id?'hl':''}" data-sink="${k.id}" tabindex="0" role="button" aria-label="${k.id}"><rect x="${k.x-6}" y="${k.y-17}" width="${k.x<600?150:110}" height="30" rx="6" class="sinkbox"/>${txt(k.x+2,k.y+4,k.id+(t.ix==='CDS'?'['+cds+']':''),'s')}${txt(k.x+(k.x<600?140:100),k.y+4,k.lab,'s end xs')}</g>`;
    if(sy==null&&k.x<600) g+=txt(k.x-14,k.y+4,String(v),'s end xs warnc');
  });
  /* sequence control, setpoint channel, RFG, motor */
  const R=Lab.run;
  g+=`<rect x="600" y="40" width="170" height="210" rx="8" class="blk"/>${txt(685,34,'sequence control','m s')}${txt(612,70,'state: '+({S1:'switch-on inhibit',S2:'ready',S3:'ready',S4:'operation'}[R.state]),'s')}${txt(612,95,R.faults.length?'fault '+R.faults[0].code:'no fault','s')}`;
  g+=`<path d="M570 60 L 600 60 M570 110 L600 110 M570 160 L600 160 M570 210 L600 210" class="w thin"/>`;
  g+=`<rect x="600" y="490" width="80" height="60" rx="8" class="blk"/>${txt(640,484,'setpoint','m s')}${txt(640,525,(Lab.src(Lab.get('p1070'))||0).toFixed(0)+' %','m s')}`;
  g+=`<path d="M570 520 L600 520" class="w thin"/><path d="M680 520 L700 520" class="w thin"/>`;
  g+=`<rect x="700" y="490" width="90" height="60" rx="8" class="blk"/>${txt(745,484,'RFG p1120/21','m s')}<polyline points="710,540 735,540 765,500 780,500" class="sin"/>`;
  g+=`<path d="M790 520 L820 520" class="w thin"/><circle cx="860" cy="560" r="40" class="sf"/>${txt(860,566,Math.abs(R.n_act).toFixed(0)+' rpm','m s')}${txt(860,615,'motor','m s')}`;
  g+=`<rect x="700" y="280" width="90" height="160" rx="8" class="blk"/>${txt(745,274,'status r0052','m s')}`;
  [['r52.3',300,'fault'],['r52.7',330,'alarm'],['r52.2',360,'op. enabled'],['r52.8',390,'at setpoint'],['r52.11',420,'I limit']].forEach(([s,y,l])=>{g+=`<circle cx="712" cy="${y}" r="6" class="${Lab.bit(s)?'led amber':'led off'}"/>${txt(722,y+5,l,'xs')}${txt(785,y+5,s,'s end xs')}`});
  g+=`<g transform="translate(600,290)">${txt(0,0,'CDS '+cds+(o.cds!=null&&o.cds!==Lab.cds()?' (view)':' (active)'),'s')}</g>`;
  return svg(1000,640,g,'bico');}
function bindBico(root,o,redraw){root.querySelectorAll('[data-sink]').forEach(el=>{const f=()=>{const id=el.dataset.sink;bicoPick(id,o&&o.cds,redraw)};el.addEventListener('click',f);el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f()}})})}
function bicoPick(id,cds,redraw){const t=PT[id];const opts=(t.t==='bi'?BI_SRC:CI_SRC);
  const cur=t.ix==='CDS'?Lab.s.ram[id][cds!=null?cds:Lab.cds()]:Lab.s.ram[id];
  sheet(`<h3>${id}  ${esc(t.n)}</h3><p class="note">${T('pick_src')}</p><div class="opts">${opts.map(([v,n])=>`<button type="button" class="btn ${String(cur)===v?'on':''}" data-v="${v}">${v}<small>${esc(n)}</small></button>`).join('')}</div><div class="msgline"></div>`,
   sh=>sh.querySelectorAll('[data-v]').forEach(b=>b.addEventListener('click',()=>{const w=Lab.write(id,b.dataset.v,t.ix==='CDS'?(cds!=null?cds:Lab.cds()):null);if(w){sh.querySelector('.msgline').textContent=w}else{closeSheet();redraw&&redraw()}})));}

/* ---------- PLC outline (activated in Part 4) ---------- */
function plcSVG(){return svg(600,240,`<rect x="30" y="30" width="260" height="180" rx="8" class="sf"/>${txt(160,60,'S7-1200  CPU 1215C','m')}${txt(160,84,'DC/DC/RLY  6ES7 215-1HG40-0XB0','m s')}
  ${[0,1,2,3,4,5,6,7,8,9,10,11,12,13].map(i=>`<rect x="${44+i*17}" y="40" width="10" height="8" class="sf"/>`).join('')}
  <rect x="60" y="150" width="40" height="30" rx="3" class="sf"/><rect x="110" y="150" width="40" height="30" rx="3" class="sf"/>${txt(105,200,'X1 P1  P2','m s')}
  <path d="M100 165 C 200 260 380 260 430 150" class="wire pn"/>
  <rect x="400" y="60" width="160" height="90" rx="8" class="sf"/>${txt(480,95,'CU250S-2 PN','m')}${txt(480,120,'telegram 1','m s')}
  ${txt(300,232,T('plc_later'),'m s')}`,'plc');}
