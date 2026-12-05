/* ===== IOP-2 operator panel (menu tree after IOP-2 OI 06/2020, Figure 4-3) ===== */
function IOP(host, opt){
  opt=opt||{}; const me=this; this.demo=!!opt.demo;
  this.el=h('div','iop'+(opt.small?' small':''));
  this.el.innerHTML=`<div class="iop-body"><div class="iop-brand">IOP-2</div>
   <div class="iop-scr" aria-live="polite"></div>
   <div class="iop-keys">
    <button type="button" class="ik esc" data-k="esc" aria-label="ESC">ESC</button>
    <button type="button" class="ik info" data-k="info" aria-label="INFO">INFO</button>
    <div class="wheel" role="group" aria-label="touch-wheel">
      <button type="button" class="wk up" data-k="up" aria-label="up">&#9650;</button>
      <button type="button" class="wk dn" data-k="down" aria-label="down">&#9660;</button>
      <button type="button" class="wk lt" data-k="left" aria-label="left">&#9664;</button>
      <button type="button" class="wk rt" data-k="right" aria-label="right">&#9654;</button>
      <button type="button" class="wk ok" data-k="ok" aria-label="OK">OK</button>
    </div>
    <button type="button" class="ik ha" data-k="ha" aria-label="HAND/AUTO">HAND<br>AUTO</button>
    <button type="button" class="ik on" data-k="on" aria-label="ON">I</button>
    <button type="button" class="ik off" data-k="off" aria-label="OFF">O</button>
   </div></div>
   ${this.demo?'':`<div class="iop-big">
    <button type="button" class="btn" data-k="ccw">&#8634; wheel</button><button type="button" class="btn" data-k="cw">wheel &#8635;</button>
    <button type="button" class="btn" data-k="ok">OK</button><button type="button" class="btn" data-k="esc">ESC</button>
    <button type="button" class="btn" data-k="escl">ESC &gt;3 s</button><button type="button" class="btn" data-k="info">INFO</button>
    <button type="button" class="btn" data-k="ha">HAND/AUTO</button><button type="button" class="btn on" data-k="on">ON</button>
    <button type="button" class="btn" data-k="off">OFF</button><button type="button" class="btn" data-k="offl">OFF &gt;3 s</button></div>`}`;
  host.appendChild(this.el);
  this.scr=this.el.querySelector('.iop-scr');
  this.stack=[]; this.sel=0; this.msg=''; this.hl=null;
  /* key handling: OFF / ESC long press measured on the drawn keys */
  let downT={};
  this.el.querySelectorAll('[data-k]').forEach(b=>{
    const k=b.dataset.k;
    if(k==='off'||k==='esc'){
      b.addEventListener('pointerdown',()=>{downT[k]=performance.now()});
      b.addEventListener('pointerup',()=>{const d=performance.now()-(downT[k]||performance.now()); me.key(d>3000?k+'l':k)});
      b.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();me.key(k)}});
    } else b.addEventListener('click',()=>me.key(k));
  });
  /* touch-wheel: swipe on the wheel ring */
  const wh=this.el.querySelector('.wheel'); let last=null;
  wh.addEventListener('wheel',e=>{e.preventDefault();me.key(e.deltaY>0?'cw':'ccw')},{passive:false});
  wh.addEventListener('pointermove',e=>{if(e.buttons!==1)return;const r=wh.getBoundingClientRect();const a=Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2);if(last!=null){let d=a-last;if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;if(Math.abs(d)>0.35){me.key(d>0?'cw':'ccw');last=a}}else last=a});
  wh.addEventListener('pointerup',()=>{last=null});
  this.offCount=0; this.offT=0;
  this.draw();
}
IOP.prototype.top=function(){return this.stack[this.stack.length-1]};
IOP.prototype.push=function(scr){if(!this.demo){Lab.run.seen=Lab.run.seen||{};Lab.run.seen[scr.t]=1;}this.stack.push(scr);this.sel=scr.sel||0;this.draw()};
IOP.prototype.pop=function(){const s=this.stack.pop();if(s&&s.onpop)s.onpop();const t=this.top();this.sel=t?(t.sel||0):0;this.draw()};
IOP.prototype.home=function(){this.stack=[];this.sel=0;this.draw()};
IOP.prototype.say=function(m){this.msg=m;this.draw();clearTimeout(this._mt);this._mt=setTimeout(()=>{this.msg='';this.draw()},2600)};
/* menu tree */
IOP.prototype.menu=function(){
  const me=this, NS=t=>({t,act:()=>me.say(t+': '+NOT_SIM)}), P2=t=>({t,act:()=>me.say(t+': taught in Part 2')});
  const plist=(t,ids)=>({t,list:()=>ids().map(id=>({t:me.plabel(id),act:()=>me.editParam(id)}))});
  const show=id=>Lab.s.filter==='exp'||PT[id].al<=2||RT[id];
  const all=()=>Object.keys(PT).filter(show).sort();
  const grp=(t,ids)=>plist(t,()=>ids.filter(id=>PT[id]&&show(id)));
  return {
   Setup:{t:'Setup',kids:[P2('Quick Startup'),P2('Advanced Startup')]},
   Parameters:{t:'Parameters',kids:[
     {t:'Parameter groups',kids:[plist('All parameters',all),grp('Commissioning',['p0010','p0015','p0096','p0100','p0300','p0304','p0305','p0307','p0308','p0309','p0310','p0311','p0335','p0640','p1080','p1082','p1120','p1121','p1135','p1300','p1900']),NS('Commissioning interface'),grp('Saving & reset',['p0970','p0971']),{t:'System information',list:()=>[{t:'r0018  Firmware  4.7 SP10 HF3',act:()=>{}}]},grp('Basic settings',['p0100','p0304','p0305','p0310','p0311','p1080','p1082','p1120','p1121']),grp('Inputs/outputs',['p0730','p0731','p0732','p0756','p0771','p0810']),grp('Setpoint channel',['p1000','p1070','p1113','p1055','p1056','p1058','p1059','p1080','p1082','p1120','p1121','p1135']),grp('Operating mode',['p0096','p1300','p1800','p1900']),grp('Drive functions',['p1280','p0219','p0290']),grp('Communications',['p0922','p2000']),{t:'Diagnostics',list:()=>me.rlist()}]},
     {t:'Search by number',act:()=>me.search()},
     NS('My parameters'),
     {t:'Changed parameters',list:()=>Object.keys(PT).filter(id=>JSON.stringify(Lab.s.ram[id])!==JSON.stringify(PT[id].d)).map(id=>({t:me.plabel(id),act:()=>me.editParam(id)}))},
     {t:'Parameter filter',list:()=>[['std','Standard'],['exp','Expert']].map(([k,n])=>({t:(Lab.s.filter===k?'◉ ':'○ ')+n,act:()=>{Lab.s.filter=k;Lab.save();me.say('Filter: '+n)}}))}]},
   Control:{t:'Control',kids:[
     {t:'Setpoint',act:()=>me.setpoint()},
     {t:'Reverse',list:()=>[['Off',false],['On',true]].map(([n,v])=>({t:(Lab.run.iop.rev===v?'◉ ':'○ ')+n,act:()=>{Lab.run.iop.rev=v;me.say('Reverse '+n)}}))},
     {t:'Jog',list:()=>[['Off',false],['On',true]].map(([n,v])=>({t:(Lab.run.iop.jog===v?'◉ ':'○ ')+n,act:()=>{Lab.run.iop.jog=v;me.say('Jog '+n+(v?': hold ON to jog':''))}}))},
     NS('Custom Hand Mode'),NS('Startup in Hand Mode'),NS('HAND/AUTO Mode')]},
   Diagnostics:{t:'Diagnostics',kids:[
     {t:'Active faults/alarms',list:()=>{const R=Lab.run;const a=(R.faults.length?[{t:'Acknowledge all faults',act:()=>{if(me.demo)return;R.iop.ackp=1;setTimeout(()=>{R.iop.ackp=0},400);me.say('Acknowledge sent')}}]:[]).concat(R.faults.map(f=>({t:f.code+' '+f.txt,cls:'f',act:()=>me.say('Fix the cause, then use Acknowledge all faults or DI 2 (p2104)')}))).concat(R.alarms.map(x=>({t:x[0]+' '+x[1],cls:'a',act:()=>{}})));return a.length?a:[{t:'No active faults or alarms',act:()=>{}}]}},
     {t:'History',list:()=>Lab.run.hist.length?Lab.run.hist.map(x=>({t:x.t+'  '+x.m,act:()=>{}})):[{t:'Empty',act:()=>{}}]},
     {t:'Identification/Maintenance',list:()=>me.ident()},
     {t:'I/O status',list:()=>me.iostat()},
     {t:'Communications status',list:()=>[{t:'PROFINET: '+(Lab.s.plc?'cyclic data':'no controller'),act:()=>{}},{t:'Telegram: standard 1 (p0922 = '+Lab.s.ram.p0922+')',act:()=>{}}]},
     NS('I/O simulations'),
     {t:'Drive enables',list:()=>me.enables()}]},
   'Up/Download':{t:'Up/Download',kids:[NS('Download: panel to drive'),NS('Upload: drive to panel'),NS('Delete panel parameter set'),NS('Drive to memory card'),NS('Memory card to drive'),NS('Rename parameter set')]},
   Support:{t:'Support',kids:[NS('Industry Online Support'),NS('Local Siemens Partner'),NS('Product Registration')]},
   Extras:{t:'Extras',kids:[{t:'Drive identity',list:()=>me.ident()},
     {t:'Parameter settings',kids:[{t:'Drive factory reset',act:()=>me.confirm('Reset all drive parameters to factory settings?',()=>{if(me.demo)return me.say('Demo: no change');if(Lab.run.state==='S4')return me.say('Switch the motor off first');Lab.s.ram.p0010=30;Lab.write('p0970',1);me.say('Factory reset done. p0010 = 1')})},NS('Drive safe factory reset'),NS('Default dataset'),NS('Parameter saving mode'),{t:'Save RAM to ROM',act:()=>{Lab.write('p0971',1);me.say('Saved to ROM (p0971 = 1)')}}]},
     {t:'Panel settings',kids:[{t:'Language',list:()=>[{t:'◉ English',act:()=>{}},{t:'○ Other panel languages: check on the real IOP-2',act:()=>{}}]},NS('Operator panel factory reset'),NS('Display backlight'),NS('Lighting duration'),{t:'Panel identity',list:()=>[{t:'IOP-2 firmware V2.6',act:()=>{}}]}]}]}
  };
};
IOP.prototype.rlist=function(){const R=Lab.run;return [['r0021',R.n_act.toFixed(1)+' rpm'],['r0024',R.f.toFixed(1)+' Hz'],['r0025',R.u.toFixed(0)+' V'],['r0026',R.vdc.toFixed(0)+' V'],['r0027',R.i.toFixed(2)+' A'],['r0722',Lab.r722().toString(2).padStart(8,'0')+' bin'],['r0052',Lab.r52().toString(16).toUpperCase()+' hex']].map(([k,v])=>({t:k+'  '+RT[k].n.replace('CO: ','').replace('CO/BO: ','')+'  '+v,act:()=>{}}))};
IOP.prototype.ident=function(){return ['CU250S-2 PN  6SL3246-0BA22-1FA0','Firmware 4.7 SP10 HF3 (r0018)','PM240-2  6SL3210-1PB13-8UL0','FSA  0.75 kW LO / 0.55 kW HO','IOP-2  V2.6'].map(t=>({t,act:()=>{}}))};
IOP.prototype.iostat=function(){const d=[0,1,2,3,4,5,6,16,17,18,19].map(n=>'DI'+n+(Lab.di(n)?'■':'□')).join(' ');const w=Lab.r52();const dov=[Lab.bit(Lab.s.ram.p0730),Lab.bit(Lab.s.ram.p0731),Lab.bit(Lab.s.ram.p0732)];return [{t:d,act:()=>{}},{t:'AI0 '+Lab.aiPct(0).toFixed(1)+' %   AI1 '+Lab.aiPct(1).toFixed(1)+' %',act:()=>{}},{t:'DO0 '+(dov[0]?'■':'□')+'  DO1 '+(dov[1]?'■':'□')+'  DO2 '+(dov[2]?'■':'□'),act:()=>{}}]};
IOP.prototype.enables=function(){const R=Lab.run,S=Lab.s,r=S.ram;const e=[];const ok=(c,t)=>e.push({t:(c?'☑ ':'☐ ')+t,act:()=>{}});
  ok(r.p0010===0,'Commissioning finished (p0010 = 0)'); ok(!R.faults.length,'No fault'); ok(S.hand||Lab.bitv('p0844'),'OFF2 not active (p0844)'); ok(S.hand||Lab.bitv('p0848'),'OFF3 not active (p0848)'); ok(S.hand||Lab.bitv('p0852'),'Enable operation (p0852)'); ok(R.state!=='S1','No switching-on inhibit (ON must be off once)'); ok(S.hand||Lab.bitv('p0840')||Lab.bitv('p1055')||Lab.bitv('p1056'),'ON command present'); return e};
IOP.prototype.plabel=function(id){const t=PT[id];return id+'  '+t.n.replace(/^(BI|CI): /,'')+'  '+this.fmt(id)};
IOP.prototype.fmt=function(id,ix){const t=PT[id];let v=Lab.get(id,ix);if(v==null)return'';if(t.t==='bi'||t.t==='ci')return String(v);if(t.t==='enum')return v+'';return (t.dp!=null?(+v).toFixed(t.dp):v)+(t.u?' '+t.u:'')};
IOP.prototype.confirm=function(q,fn){this.push({t:'Confirm',list:()=>[{t:'No',act:()=>this.pop()},{t:'Yes',act:()=>{this.pop();fn()}}],note:q})};
IOP.prototype.search=function(){const me=this;let n=this._lastNum||1120;
  this.push({t:'Search by number',kind:'num',get:()=>n,step:(d,fast)=>{n=Math.max(0,Math.min(9999,n+d*(fast?100:1)))},
   ok:()=>{me._lastNum=n;const id='p'+String(n).padStart(4,'0'),rid='r'+String(n).padStart(4,'0');
     if(PT[id]){ if(Lab.s.filter!=='exp'&&PT[id].al>2&&!me.demo) return me.say(id+' needs Parameter filter = Expert'); me.pop();me.editParam(id);}
     else if(RT[rid]){if(!me.demo){Lab.run.seen=Lab.run.seen||{};Lab.run.seen[rid]=1;}me.say(rid+'  '+RT[rid].n+(rid==='r0018'?': 4.7 SP10 HF3':''));}
     else me.say('p'+n+': '+NOT_SIM+' (or no such parameter)');},
   hint:'Wheel: ±1   ◀▶: ±100'});};
IOP.prototype.editParam=function(id,ix){const me=this,t=PT[id];
  const idxs = Array.isArray(Lab.s.ram[id]) && ix==null && t.ix!=='CDS' ? Lab.s.ram[id].map((_,i)=>i) : null;
  if(idxs && t.arr){ return this.push({t:id,list:()=>idxs.map(i=>({t:id+'['+i+']  '+me.fmt(id,i),act:()=>me.editParam(id,i)}))}); }
  const cds = t.ix==='CDS'? (ix!=null?ix:Lab.cds()) : ix;
  if(t.t==='bi'||t.t==='ci'){ const opts=t.t==='bi'?BI_SRC:CI_SRC;
    return this.push({t:id+(t.ix==='CDS'?'['+cds+']':''),note:t.n,list:()=>opts.map(([v,n])=>({t:(String(Lab.get(id,cds))===v?'◉ ':'○ ')+v+'  '+n,act:()=>{if(me.demo)return me.say('demo');const w=Lab.write(id,v,cds);me.say(w||(id+' = '+v))}}))}); }
  if(t.t==='enum'){ return this.push({t:id,note:t.n,list:()=>Object.entries(t.e).map(([v,n])=>({t:(+Lab.get(id,cds)===+v?'◉ ':'○ ')+v+'  '+n,act:()=>{if(me.demo)return me.say('demo');const w=Lab.write(id,+v,cds);me.say(w||(id+' = '+v))}}))}); }
  let v=+Lab.get(id,cds); const st=t.dp>=2?0.01:t.dp===1?0.1:1;
  this.push({t:id,kind:'num',note:t.n,param:id,get:()=>v,fmt:()=>(t.dp!=null?v.toFixed(t.dp):v)+(t.u?' '+t.u:''),step:(d,fast)=>{v=+(v+d*st*(fast?100:1)).toFixed(4)},
   ok:()=>{if(me.demo){me.pop();return me.say('Demo: value not changed');}const w=Lab.write(id,v,cds);if(w)me.say(w);else{me.pop();me.say(id+' = '+v+(t.u?' '+t.u:'')+'  (RAM)')}},
   hint:'Wheel: ±'+st+'   ◀▶: ±'+(st*100)+'\nOK = accept   ESC = discard'});};
IOP.prototype.setpoint=function(){const me=this;this.push({t:'Setpoint',kind:'num',get:()=>Lab.run.iop.sp,fmt:()=>Lab.run.iop.sp.toFixed(0)+' %  = '+(Lab.run.iop.sp/100*Lab.s.ram.p2000).toFixed(0)+' rpm',step:(d,f)=>{Lab.run.iop.sp=Math.max(0,Math.min(100,Lab.run.iop.sp+d*(f?10:1)))},ok:()=>me.pop(),hint:'HAND mode setpoint, % of p2000'})};
const BI_SRC=[['0','fixed 0'],['1','fixed 1'],['r722.0','DI 0'],['r722.1','DI 1'],['r722.2','DI 2'],['r722.3','DI 3'],['r722.4','DI 4'],['r722.5','DI 5'],['r722.6','DI 6'],['r2090.0','PZD1 bit 0 (STW1 ON)'],['r2090.1','STW1 bit 1 (no OFF2)'],['r2090.2','STW1 bit 2 (no OFF3)'],['r2090.3','STW1 bit 3'],['r2090.7','STW1 bit 7 (ack)'],['r2090.11','STW1 bit 11'],['r52.2','ZSW1 operation enabled'],['r52.3','fault present'],['r52.7','alarm present'],['r52.8','at setpoint'],['r52.11','current limit']];
const CI_SRC=[['0','fixed 0'],['r755[0]','AI 0 %'],['r755[1]','AI 1 %'],['r2050[1]','PZD2 NSOLL_A'],['r21','speed smoothed'],['r27','current smoothed']];
IOP.prototype.key=function(k){
  const R=Lab.run,S=Lab.s,me=this; this.flash(k); if(!this.demo){R.keys=(R.keys||[]).concat(k).slice(-60);}
  if(k==='ha'){ if(this.demo) return; S.hand=!S.hand; if(!S.hand){ if(R.state==='S4'&&R.iop.on) R.ev=(R.ev||[]).concat('h2a'); R.iop.on=0; } else { /* fw >= 4.0: running motor keeps running in HAND */ if(R.state==='S4'){R.iop.on=1;R.iop.sp=Math.round(Math.abs(R.n_set)/S.ram.p2000*100)} }
    Lab.save(); this.say(S.hand?'HAND: command source = IOP-2':'AUTO: command source = terminals/fieldbus'); Lab.emit(); return; }
  if(k==='on'){ if(this.demo) return; if(!S.hand) return this.say('AUTO: press HAND/AUTO to control from the panel');
    if(R.iop.jog){ R.iop.jogp=1; clearTimeout(this._jt); this._jt=setTimeout(()=>{R.iop.jogp=0},800); return;} R.iop.on=1; Lab.emit(); return; }
  if(k==='off'||k==='offl'){ if(this.demo) return; const now=performance.now(); this.offCount=(now-this.offT<3000)?this.offCount+1:1; this.offT=now;
    if(!S.hand && k==='off') return this.say('AUTO: command source is AUTO. Use HAND/AUTO to change it. The drive is not stopped.');
    if(k==='offl'||this.offCount>=2){ R.iop.on=0; R.iop.off2=1; setTimeout(()=>{R.iop.off2=0},600); this.say('OFF2: pulses off, motor coasts'); }
    else { R.iop.on=0; this.say('OFF1: ramp down with p1121'); } Lab.emit(); return; }
  if(k==='escl'){ this.home(); return; }
  if(k==='info'){ const t=this.top(); this.say(t&&t.note?t.note:(t?t.t:'Status screen. Wheel down / OK opens the menu bar.')); return; }
  const t=this.top();
  if(!t){ /* status screen: bottom bar */
    const bar=['Setup','Diagnostics','Control','Parameters','Menu'];
    if(k==='cw'||k==='right'||k==='down'){this.sel=(this.sel+1)%bar.length;this.draw();return}
    if(k==='ccw'||k==='left'||k==='up'){this.sel=(this.sel+bar.length-1)%bar.length;this.draw();return}
    if(k==='ok'){ if(R.faults.length&&this.sel===0&&!this._barSeen){ /* OK on a fault acknowledges */ }
      const M=this.menu(); const b=bar[this.sel];
      if(b==='Menu') this.push({t:'Menu',grid:['Setup','Parameters','Diagnostics','Up/Download','Support','Extras'].map(x=>M[x])});
      else this.push(M[b]); return; }
    if(k==='esc'){ if(R.faults.length){ /* fault screen ack via OK in Diagnostics */ } return; }
    return; }
  if(t.kind==='num'){ if(k==='cw'||k==='up') t.step(1); else if(k==='ccw'||k==='down') t.step(-1); else if(k==='right') t.step(1,true); else if(k==='left') t.step(-1,true);
    else if(k==='ok') { t.ok(); return; } else if(k==='esc') { this.pop(); return; } this.draw(); return; }
  const items=this.items(t);
  if(k==='cw'||k==='down'||k==='right'){ this.sel=Math.min(items.length-1,this.sel+(t.grid&&k==='down'?3:1)); t.sel=this.sel; this.draw(); return; }
  if(k==='ccw'||k==='up'||k==='left'){ this.sel=Math.max(0,this.sel-(t.grid&&k==='up'?3:1)); t.sel=this.sel; this.draw(); return; }
  if(k==='esc'){ this.pop(); return; }
  if(k==='ok'){ const it=items[this.sel]; if(!it) return; t.sel=this.sel;
    if(it.kids||it.list||it.grid) this.push(it); else if(it.act){ Lab.readonly=this.demo; try{ it.act(); } finally { Lab.readonly=false; } this.draw(); } }
};
IOP.prototype.items=function(t){ if(t.grid) return t.grid; if(t.kids) return t.kids; if(t.list) return t.list(); return []; };
IOP.prototype.flash=function(k){const b=this.el.querySelector('.iop-body [data-k="'+(k==='cw'?'right':k==='ccw'?'left':k.replace(/l$/,''))+'"]');if(!b)return;b.classList.add('pr');setTimeout(()=>b.classList.remove('pr'),180)};
IOP.prototype.icons=function(){const R=Lab.run,S=Lab.s;let s='';
  s+=`<span class="ic ${S.hand?'hand':'auto'}">${S.hand?'HAND':'AUTO'}</span>`;
  if(R.iop.jog&&S.hand) s+='<span class="ic">JOG</span>';
  s+=`<span class="ic rot ${R.state==='S4'?'spin':''}">✸</span>`;
  if(R.faults.length) s+='<span class="ic flt">F</span>'; if(R.alarms.length) s+='<span class="ic alm">A</span>';
  if(Lab.ramDiffersRom()) s+='<span class="ic ram" title="changes in RAM only">RAM</span>';
  return s;};
IOP.prototype.draw=function(){
  const R=Lab.run,S=Lab.s,t=this.top();
  const col = R.faults.length?'red':(R.state==='S4'?'green':'grey');
  let head=`<div class="ihd ${col}"><span class="ttl">${t?esc(t.t):'Status'}</span><span class="icons">${this.icons()}</span></div>`;
  let body='';
  if(!t){
    const sp = S.hand? R.iop.sp : (Lab.src(Lab.get('p1070'))||0);
    body=`<div class="istat"><div class="big">${R.n_act.toFixed(0)}<small> rpm</small></div><div class="row2"><span>${R.i.toFixed(2)} A</span><span>${R.f.toFixed(1)} Hz</span><span>${R.vdc.toFixed(0)} V</span></div>
     <div class="sbar"><i style="width:${Math.min(100,Math.abs(R.n_act)/S.ram.p1082*100)}%"></i><b style="left:${Math.min(100,Math.abs(sp))}%"></b></div>
     <div class="row2 sm"><span>Setpoint ${(+sp).toFixed(0)} %</span><span>${R.state==='S4'?'Run':R.faults.length?'Fault':R.state==='S1'?'Inhibit':'Ready'}</span></div>
     ${R.faults.length?`<div class="flt">${esc(R.faults[0].code)} ${esc(R.faults[0].txt)}</div>`:R.alarms.length?`<div class="alm">${esc(R.alarms[0][0])} ${esc(R.alarms[0][1])}</div>`:R.info&&R.info.length?`<div class="alm">${esc(R.info[0][1])}</div>`:''}</div>
     <div class="ibar">${['Setup','Diag','Control','Param','Menu'].map((x,i)=>`<span class="${i===this.sel?'sel':''}">${x}</span>`).join('')}</div>`;
  } else if(t.kind==='num'){
    body=`<div class="inum"><div class="nt">${esc(t.note||'')}</div><div class="nv">${esc(t.fmt?t.fmt():String(t.get()))}</div><div class="nh">${esc(t.hint||'')}</div></div>`;
  } else if(t.grid){
    body=`<div class="igrid">${t.grid.map((g,i)=>`<span class="${i===this.sel?'sel':''}">${esc(g.t)}</span>`).join('')}</div>`;
  } else {
    const items=this.items(t); const n=items.length; const top=Math.max(0,Math.min(this.sel-3,n-7));
    body=(t.note?`<div class="inote">${esc(t.note)}</div>`:'')+`<div class="ilist">${items.slice(top,top+7).map((it,j)=>`<div class="${top+j===this.sel?'sel':''} ${it.cls||''}">${esc(it.t)}${(it.kids||it.list)?'<b>›</b>':''}</div>`).join('')}</div>`+(n>7?`<div class="iscroll">${this.sel+1}/${n}</div>`:'');
  }
  if(this.msg) body+=`<div class="imsg">${esc(this.msg)}</div>`;
  this.scr.innerHTML=head+body;
  this.scr.className='iop-scr '+col;
};
/* scripted path for "Find it": list of steps {k:key, n:times} */
IOP.prototype.play=function(steps,speed,done){const me=this;let i=0;clearTimeout(this._pt);this.home();
  const nx=()=>{ if(i>=steps.length){done&&done();return;} const s=steps[i++]; me.key(s); const rep=steps[i]===s&&(s==='cw'||s==='ccw'||s==='left'||s==='right');me._pt=setTimeout(nx,(rep?(Anim.slow?400:160):(Anim.slow?1500:800))/(speed||1)); };
  this._pt=setTimeout(nx,600);};
IOP.prototype.stop=function(){clearTimeout(this._pt)};
/* build key steps to reach a menu path such as ['Menu','Extras','Parameter settings','Save RAM to ROM'] */
function iopSteps(path){
  const bar=['Setup','Diagnostics','Control','Parameters','Menu']; const steps=[];
  const first=path[0]; const bi=bar.indexOf(first); for(let i=0;i<bi;i++) steps.push('cw'); steps.push('ok');
  const tmp=new IOP(document.createElement('div'),{demo:true}); const M=tmp.menu();
  let node = first==='Menu'? {grid:['Setup','Parameters','Diagnostics','Up/Download','Support','Extras'].map(x=>M[x])} : M[first];
  for(let p=1;p<path.length;p++){ const seg=path[p];
    if(/^p\d{4}$/.test(seg)&&node.t==='Search by number'){ break; }
    const items=node.grid||node.kids||(node.list?node.list():[]); const j=items.findIndex(x=>x.t===seg||x.t.indexOf(seg)===0||x.t.replace(/^[◉○] /,'')===seg);
    if(j<0) break; for(let q=0;q<j;q++) steps.push('cw'); steps.push('ok'); node=items[j]; }
  return steps; }
