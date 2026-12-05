/* ===== Part 1 content: UI strings, chapters, shared drawing helpers ===== */
const UI={
 title:L('G120 Studio · Part 1','G120 स्टूडियो · भाग 1','G120 സ്റ്റുഡിയോ · ഭാഗം 1'),
 lab:L('Lab','लैब','ലാബ്'), replay:L('Replay','दोबारा','വീണ്ടും'), pause:L('Pause','रोकें','നിർത്തുക'), play:L('Play','चलाएँ','പ്ലേ'), slow:L('Slow','धीमा','സാവധാനം'),
 p_theory:L('Theory','सिद्धांत','സിദ്ധാന്തം'), p_where:L('Where used','कहाँ उपयोग','എവിടെ ഉപയോഗം'), p_find:L('Find it','कहाँ मिलेगा','എവിടെ കണ്ടെത്താം'),
 p_deps:L('Depends / affects','निर्भरता / प्रभाव','ആശ്രയം / സ്വാധീനം'), p_wrong:L('If wrong','गलत होने पर','തെറ്റിയാൽ'), p_practice:L('Practice','अभ्यास','പരിശീലനം'),
 play_path:L('Play the IOP-2 path','IOP-2 का रास्ता चलाएँ','IOP-2 വഴി പ്ലേ ചെയ്യുക'),
 factory:L('Factory value','फैक्टरी मान','ഫാക്ടറി മൂല്യം'), range:L('Range','सीमा','പരിധി'), access:L('Access level','एक्सेस स्तर','ആക്സസ് ലെവൽ'),
 changeable:L('Can be changed','बदला जा सकता है','മാറ്റാവുന്നത്'), index:L('Index','इंडेक्स','ഇൻഡക്സ്'), manual:L('Manual','मैनुअल','മാനുവൽ'), fd:L('function diagram','फंक्शन डायग्राम','ഫംഗ്ഷൻ ഡയഗ്രം'),
 codes:L('Codes as in the List Manual: C(1) = only in quick commissioning (p0010 = 1); U = also while running; T = when ready to run (motor off).','कोड लिस्ट मैनुअल जैसे: C(1) = केवल क्विक कमीशनिंग में (p0010 = 1); U = चलते समय भी; T = तैयार अवस्था में (मोटर बंद)।','ലിസ്റ്റ് മാനുവലിലെ കോഡുകൾ: C(1) = ക്വിക്ക് കമ്മീഷനിംഗിൽ മാത്രം (p0010 = 1); U = ഓടുമ്പോഴും; T = റെഡി അവസ്ഥയിൽ (മോട്ടോർ ഓഫ്).'),
 cause:L('Cause','कारण','കാരണം'), see:L('What you see','क्या दिखता है','എന്ത് കാണും'), fix:L('Fix','सुधार','പരിഹാരം'),
 try_lab:L('Show it in the lab','लैब में दिखाएँ','ലാബിൽ കാണിക്കുക'), try_note:L('The lab opens with the wrong setting. Use Lab default to return.','लैब गलत सेटिंग के साथ खुलेगा। वापस लाने के लिए Lab default दबाएँ।','തെറ്റായ സെറ്റിംഗോടെ ലാബ് തുറക്കും. തിരികെ വരാൻ Lab default അമർത്തുക.'),
 reset_task:L('Reset task','कार्य रीसेट','ടാസ്ക് റീസെറ്റ്'), check:L('Check','जाँचें','പരിശോധിക്കുക'), done:L('Done. The drive shows the result.','हो गया। ड्राइव परिणाम दिखा रहा है।','പൂർത്തിയായി. ഡ്രൈവ് ഫലം കാണിക്കുന്നു.'),
 still:L('Still to do:','अभी बाकी:','ഇനി ചെയ്യാനുള്ളത്:'),
 v_drive:L('Drive + IOP-2','ड्राइव + IOP-2','ഡ്രൈവ് + IOP-2'), v_kit:L('Test kit panel','टेस्ट किट पैनल','ടെസ്റ്റ് കിറ്റ് പാനൽ'), v_motor:L('Motor + meters','मोटर + मीटर','മോട്ടോർ + മീറ്ററുകൾ'),
 v_plate:L('Name plate','नेम प्लेट','നെയിം പ്ലേറ്റ്'), v_bico:L('BICO view','BICO दृश्य','BICO കാഴ്ച'), v_plc:L('PLC','PLC','PLC'),
 powercycle:L('Power off / on','पावर बंद / चालू','പവർ ഓഫ് / ഓൺ'), labdefault:L('Lab default','लैब डिफ़ॉल्ट','ലാബ് ഡിഫോൾട്ട്'), close:L('Close','बंद करें','അടയ്ക്കുക'),
 contents:L('Contents','विषय सूची','ഉള്ളടക്കം'), theme:L('Light / dark','लाइट / डार्क','ലൈറ്റ് / ഡാർക്ക്'), home:L('All modules','सभी मॉड्यूल','എല്ലാ മൊഡ്യൂളുകളും'),
 lab_title:L('Simulated lab: G120 test kit','सिम्युलेटेड लैब: G120 टेस्ट किट','സിമുലേറ്റഡ് ലാബ്: G120 ടെസ്റ്റ് കിറ്റ്'),
 load_none:L('No load','बिना लोड','ലോഡ് ഇല്ല'), load_fan:L('Fan','पंखा','ഫാൻ'), load_conveyor:L('Conveyor','कन्वेयर','കൺവെയർ'), load_flywheel:L('Flywheel','फ्लाईव्हील','ഫ്ലൈവീൽ'),
 active:L('Active','सक्रिय','സജീവം'), pick_src:L('Pick a signal source','सिग्नल स्रोत चुनें','സിഗ്നൽ സോഴ്സ് തിരഞ്ഞെടുക്കുക'),
 plc_later:L('PLC control is taught in Part 5. The outline shows where the S7-1200 connects.','PLC नियंत्रण भाग 5 में है। चित्र दिखाता है S7-1200 कहाँ जुड़ता है।','PLC നിയന്ത്രണം ഭാഗം 5-ൽ. S7-1200 എവിടെ ബന്ധിക്കുന്നു എന്ന് ചിത്രം കാണിക്കുന്നു.'),
 calc:L('Live calculation','लाइव गणना','തത്സമയ കണക്ക്')
};
const CHAPTERS={
 '0':{t:L('0 · Siemens system map','0 · सीमेंस सिस्टम मैप','0 · സീമെൻസ് സിസ്റ്റം മാപ്പ്')},
 '0b':{t:L('0b · Meet the lab drive','0b · लैब ड्राइव से परिचय','0b · ലാബ് ഡ്രൈവ് പരിചയം')},
 '1':{t:L('1 · Motor and VFD theory','1 · मोटर और VFD सिद्धांत','1 · മോട്ടോർ, VFD സിദ്ധാന്തം')},
 '2':{t:L('2 · Inside the drive','2 · ड्राइव के अंदर','2 · ഡ്രൈവിനുള്ളിൽ')},
 '3':{t:L('3 · IOP-2 operator panel','3 · IOP-2 ऑपरेटर पैनल','3 · IOP-2 ഓപ്പറേറ്റർ പാനൽ')}
};
/* trilingual SVG label: three <text> elements, CSS shows the right one */
function sl(x,y,o,c,a){if(typeof o==='string')return txt(x,y,o,c,a);return ['en','hi','ml'].map(k=>`<text x="${x}" y="${y}" class="tx sl ${k} ${c||''}" ${a||''}>${esc(o[k])}</text>`).join('')}
/* IOP-2 key steps to a parameter: open Search by number (starts at 1120), dial, OK */
function pSteps(id){const n=+id.slice(1);const st=iopSteps(['Parameters','Search by number']);let d=n-1120;
  const hs=Math.trunc(d/100);for(let i=0;i<Math.abs(hs);i++)st.push(hs>0?'right':'left');d-=hs*100;for(let i=0;i<Math.abs(d);i++)st.push(d>0?'cw':'ccw');st.push('ok');return st}
function findP(id,extra){return Object.assign({path:['Parameters','Search by number',id],steps:()=>pSteps(id),param:id},extra||{})}
/* small text-table builder for side panels (rows of [label,value], label may be trilingual) */
function tbl(rows){return `<table class="tbl">${rows.map(r=>`<tr><td>${tr(r[0])}</td><td>${typeof r[1]==='string'?r[1]:tr(r[1])}</td></tr>`).join('')}</table>`}
/* ---------- reusable animations (each returns an SVG string for time t) ---------- */
const V={
 /* boxes in a row, a dot runs along, the active box glows in turn */
 chain(items,t,o){o=o||{};const n=items.length,W=o.W||900,H=o.H||260,bw=Math.min(170,(W-40)/n-24),gap=(W-40-n*bw)/(n-1||1);const per=o.per||1.4;const k=Math.floor(t/per)%n;let g='';
  items.forEach((it,i)=>{const x=20+i*(bw+gap),y=H/2-45;g+=`<rect x="${x}" y="${y}" width="${bw}" height="90" rx="12" class="${i===k?'defbg':'sf'}"/>`+sl(x+bw/2,y+40,it.t,'m')+(it.s?sl(x+bw/2,y+66,it.s,'m xs'):'');
   if(i<n-1){g+=D.arrow(x+bw+4,H/2,x+bw+gap-4,H/2);}});
  const u=(t%per)/per, i0=k; if(i0<n-1){const x=20+i0*(bw+gap)+bw+4+u*(gap-8);g+=`<circle cx="${x}" cy="${H/2}" r="8" class="glf"/>`}
  if(o.foot)g+=sl(W/2,H-14,o.foot,'m s');return svg(W,H,g)},
 /* good vs wrong side by side */
 compare(t,good,bad,lg,lb){const W=900,H=380;let g=`<rect x="10" y="10" width="430" height="360" rx="14" class="okbg"/><rect x="460" y="10" width="430" height="360" rx="14" class="warnbg"/>`;
  g+=D.tick(40,44)+sl(70,52,lg,'okt')+D.cross(490,44,12)+sl(520,52,lb,'wn');
  g+=`<g transform="translate(20,70)">${good(t)}</g><g transform="translate(470,70)">${bad(t)}</g>`;return svg(W,H,g)},
 /* a machine scene: drive -> motor -> machine, with a label */
 machine(kind,t,lab,x,y,spd){x=x||0;y=y||0;let g=`<g transform="translate(${x},${y})">`+D.drive(50,90,null,0.8)+`<path d="M78 90 L120 90" class="w"/>`+D.motor(170,90,(t*360*(spd==null?1:spd))%360,0.8);
  const m=kind==='conveyor'?D.conveyor(240,100,t*(spd==null?1:spd),160):kind==='fan'?D.fan(300,90,t*(spd==null?1:spd),40):kind==='pump'?D.pump(290,90,t*(spd==null?1:spd)):kind==='hoist'?D.hoist(300,40,t):kind==='mixer'?D.mixer(300,120,t):kind==='crane'?D.crane(310,30,t):D.robot(300,60,t);
  g+=m+(lab?sl(200,200,lab,'m s'):'')+'</g>';return g},
 scene(list,t){const W=900,H=230*Math.ceil(list.length/2);let g='';list.forEach((m,i)=>{g+=V.machine(m.k,t,m.t,(i%2)*450,Math.floor(i/2)*230,m.spd)});return svg(W,H,g)},
 /* simple IOP-2 screen drawing with lines of text; hl = highlighted line */
 iopScr(x,y,title,lines,hl,col){let g=`<rect x="${x}" y="${y}" width="240" height="190" rx="12" class="sf"/><rect x="${x+14}" y="${y+12}" width="212" height="150" rx="6" class="scrfill"/><rect x="${x+14}" y="${y+12}" width="212" height="24" rx="6" fill="${col||'#2b5a8a'}"/>`+`<text x="${x+22}" y="${y+29}" class="tx xs" style="fill:#fff">${esc(title)}</text>`;
  lines.forEach((l,i)=>{g+=(i===hl?`<rect x="${x+16}" y="${y+40+i*19}" width="208" height="18" fill="#3d7bd9"/>`:'')+`<text x="${x+22}" y="${y+54+i*19}" class="tx xs" style="fill:#e8f0ff">${esc(l)}</text>`});
  g+=`<circle cx="${x+120}" cy="${y+176}" r="9" class="sf"/>`;return g},
 /* moving bar meter */
 bar(x,y,w,val,max,lab,red){const u=Math.max(0,Math.min(1,val/max));return `<rect x="${x}" y="${y}" width="${w}" height="20" rx="6" class="sf"/><rect x="${x}" y="${y}" width="${w*u}" height="20" rx="6" class="${red?'warnf':'elf'}"/>`+txt(x,y-6,lab,'xs')}
};
/* drawn wiring builder (used by card 0b.4): terminals as circles, tap two to join */
function wiringBuilder(o){const S={sel:null,links:[]};const T=o.terms;
  const draw=()=>{let g='';o.groups.forEach(gp=>{g+=`<rect x="${gp.x}" y="${gp.y}" width="${gp.w}" height="${gp.h}" rx="10" class="sf"/>`+txt(gp.x+gp.w/2,gp.y+22,gp.t,'m s')});
    S.links.forEach(([a,b])=>{const A=T[a],B=T[b];const my=Math.max(A.y,B.y)+40;g+=`<path d="M${A.x} ${A.y} C ${A.x} ${my} ${B.x} ${my} ${B.x} ${B.y}" class="w wire" style="stroke:${/PE/.test(a+b)?'#2e8b3a':'var(--elec)'}"/>`});
    for(const k in T){const p=T[k];g+=`<g class="term ${S.sel===k?'sel':''}" data-t="${k}" tabindex="0" role="button" aria-label="${k}"><circle cx="${p.x}" cy="${p.y}" r="13" class="sf"/>${txt(p.x,p.y+(p.lb==='u'?-20:34),p.l||k,'m xs')}</g>`}
    return svg(o.W,o.H,g,'wb')};
  return {S,html:()=>`<div class="wbhost">${draw()}</div><div class="ctl"><button type="button" class="btn" data-undo>&#8630; Undo</button></div>`,
   bind(el){const host=el.querySelector('.wbhost');const re=()=>{host.innerHTML=draw();wire()};
    const wire=()=>host.querySelectorAll('[data-t]').forEach(n=>{const f=()=>{const k=n.dataset.t;if(!S.sel)S.sel=k;else if(S.sel===k)S.sel=null;else{const a=S.sel;if(!S.links.find(l=>(l[0]===a&&l[1]===k)||(l[0]===k&&l[1]===a)))S.links.push([a,k]);S.sel=null}re()};n.onclick=f;n.onkeydown=e=>{if(e.key==='Enter')f()}});
    el.querySelector('[data-undo]').onclick=()=>{S.links.pop();re()};S.re=re;wire();},
   has(a,b){return S.links.some(l=>(l[0]===a&&l[1]===b)||(l[0]===b&&l[1]===a))},
   reset(){S.links=[];S.sel=null;S.re&&S.re()}}}
