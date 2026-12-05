/* ===== G120 simulator core: parameters, BICO, drive model =====
   Values from List Manual CU250S-2 09/2020 (FW 4.7 SP13) unless marked SIMPLIFIED.
   Shared lab state key: nsti_g120_lab_v1 */
const LAB_KEY = 'nsti_g120_lab_v1';
const PM = {art:'6SL3210-1PB13-8UL0', frame:'FSA', Irated:4.2, Iho:3.2, Pkw:0.75, Pho:0.55, Uin:230, Iin1:9.6};
/* SIMPLIFIED (not in the manuals): DC-link thresholds for the 200 V class used by the model */
const VDC = {nom:325, vdcmax:395, trip:410, under:200};

/* parameter table: id -> {n:name, al:access level, ch:'changeable', u:unit, mn,mx,d (factory), ix:'CDS'|'DDS'|null,
   t:'num'|'enum'|'bi'|'ci'|'r', e:{value:text}, pg:LM page, fd:function diagram} */
const PT = {};
function defp(id, o){ PT[id] = Object.assign({id, al:1, ch:'T', u:'', t:'num', ix:null, pg:null, fd:null}, o); }
defp('p0003',{n:'Access level',al:1,ch:'C, U, T',mn:3,mx:4,d:3,t:'enum',e:{3:'Expert',4:'Service'},pg:29});
defp('p0010',{n:'Drive commissioning parameter filter',al:1,ch:'C(1), T',mn:0,mx:95,d:1,t:'enum',e:{0:'Ready',1:'Quick commissioning',2:'Power unit commissioning',3:'Motor commissioning',5:'Technological application/units',15:'Data sets',30:'Parameter reset',95:'Safety Integrated commissioning'},pg:30,fd:2800});
defp('p0015',{n:'Macro drive unit',al:1,ch:'C, C(1)',mn:0,mx:999999,d:7,t:'num',pg:30});
defp('p0096',{n:'Application class',al:1,ch:'C(1)',mn:0,mx:2,d:0,t:'enum',e:{0:'Expert',1:'Standard Drive Control (SDC)',2:'Dynamic Drive Control (DDC)'},pg:51,fd:6019});
defp('p0100',{n:'IEC/NEMA Standards',al:1,ch:'C(1, 2)',mn:0,mx:2,d:0,t:'enum',e:{0:'IEC (50 Hz line, SI units)',1:'NEMA (60 Hz line, US units)',2:'NEMA (60 Hz line, SI units)'},pg:52});
defp('p0300',{n:'Motor type selection',al:2,ch:'C(1)',mn:0,mx:10001,d:0,t:'enum',e:{0:'No motor',1:'Induction motor'},pg:66,fd:6310});
defp('p0304',{n:'Rated motor voltage',al:1,ch:'C(1)',u:'V',mn:0,mx:20000,d:0,pg:69,fd:6301,ix:'DDS'});
defp('p0305',{n:'Rated motor current',al:1,ch:'C(1)',u:'A',mn:0,mx:10000,d:0,pg:69,fd:6301,ix:'DDS',dp:2});
defp('p0307',{n:'Rated motor power',al:1,ch:'C(1)',u:'kW',mn:0,mx:100000,d:0,pg:70,ix:'DDS',dp:2});
defp('p0308',{n:'Rated motor power factor',al:1,ch:'C(1)',mn:0,mx:1,d:0,pg:70,ix:'DDS',dp:3});
defp('p0309',{n:'Rated motor efficiency',al:1,ch:'C(1)',u:'%',mn:0,mx:99.9,d:0,pg:70,ix:'DDS',dp:1});
defp('p0310',{n:'Rated motor frequency',al:1,ch:'C(1)',u:'Hz',mn:0,mx:650,d:0,pg:70,fd:6301,ix:'DDS',dp:2});
defp('p0311',{n:'Rated motor speed',al:1,ch:'C(1)',u:'rpm',mn:0,mx:210000,d:0,pg:71,ix:'DDS',dp:1});
defp('p0335',{n:'Motor cooling type',al:2,ch:'C(1), T',mn:0,mx:128,d:0,t:'enum',e:{0:'Natural cooling (self-ventilated)',1:'Forced ventilation',2:'Liquid cooling'},pg:76,ix:'DDS'});
defp('p0640',{n:'Current limit',al:2,ch:'C(1), U, T',u:'A',mn:0,mx:10000,d:0,pg:145,fd:6640,ix:'DDS',dp:2});
defp('p0730',{n:'BI: CU signal source for terminal DO 0',al:1,ch:'U, T',d:'r52.3',t:'bi',pg:150,fd:2242});
defp('p0731',{n:'BI: CU signal source for terminal DO 1',al:1,ch:'U, T',d:'r52.7',t:'bi',pg:150,fd:2242});
defp('p0732',{n:'BI: CU signal source for terminal DO 2',al:1,ch:'U, T',d:'r52.2',t:'bi',pg:151,fd:2242});
defp('p0756',{n:'CU analog inputs type',al:2,ch:'U, T',mn:0,mx:4,d:[4,4],t:'enum',arr:2,e:{0:'Unipolar voltage 0..10 V',1:'Unipolar voltage monitored 2..10 V',2:'Unipolar current 0..20 mA',3:'Unipolar current monitored 4..20 mA',4:'Bipolar voltage -10..10 V'},pg:154,fd:2251});
defp('p0771',{n:'CI: CU analog outputs signal source',al:2,ch:'U, T',d:['r21','r27'],t:'ci',arr:2,pg:157,fd:2261});
defp('p0810',{n:'BI: Command data set selection CDS bit 0',al:2,ch:'T',d:'r722.3',t:'bi',pg:167,fd:8560});
defp('p0840',{n:'BI: ON / OFF (OFF1)',al:3,ch:'T',d:['r2090.0','0'],t:'bi',ix:'CDS',pg:170,fd:2501});
defp('p0844',{n:'BI: No coast-down / coast-down (OFF2) signal source 1',al:3,ch:'T',d:['r2090.1','1'],t:'bi',ix:'CDS',pg:172,fd:2501});
defp('p0848',{n:'BI: No Quick Stop / Quick Stop (OFF3) signal source 1',al:3,ch:'T',d:['r2090.2','1'],t:'bi',ix:'CDS',pg:173,fd:2501});
defp('p0852',{n:'BI: Enable operation/inhibit operation',al:3,ch:'T',d:['r2090.3','1'],t:'bi',ix:'CDS',pg:175,fd:2501});
defp('p0970',{n:'Reset drive parameters',al:1,ch:'C(1, 30)',mn:0,mx:300,d:0,t:'enum',e:{0:'Inactive',1:'Start a parameter reset',5:'Starts a safety parameter reset',100:'Start a BICO interconnection reset'},pg:185});
defp('p0971',{n:'Save parameters',al:1,ch:'U, T',mn:0,mx:30,d:0,t:'enum',e:{0:'Inactive',1:'Save drive object'},pg:186});
defp('p1000',{n:'Speed setpoint selection',al:1,ch:'T',mn:0,mx:200,d:[6,0],t:'num',ix:'CDS',pg:189});
defp('p1055',{n:'BI: Jog bit 0',al:3,ch:'T',d:['0','r722.0'],t:'bi',ix:'CDS',pg:201,fd:3030});
defp('p1056',{n:'BI: Jog bit 1',al:3,ch:'T',d:['0','r722.1'],t:'bi',ix:'CDS',pg:201,fd:3030});
defp('p1058',{n:'Jog 1 speed setpoint',al:2,ch:'T',u:'rpm',mn:-210000,mx:210000,d:150,ix:'DDS',pg:202,fd:3030});
defp('p1059',{n:'Jog 2 speed setpoint',al:2,ch:'T',u:'rpm',mn:-210000,mx:210000,d:-150,ix:'DDS',pg:202,fd:3030});
defp('p1070',{n:'CI: Main setpoint',al:3,ch:'T',d:['r2050[1]','0'],t:'ci',ix:'CDS',pg:203,fd:3030});
defp('p1080',{n:'Minimum speed',al:1,ch:'C(1), T',u:'rpm',mn:0,mx:19500,d:0,ix:'DDS',pg:205,fd:3050});
defp('p1082',{n:'Maximum speed',al:1,ch:'C(1), T',u:'rpm',mn:0,mx:210000,d:1500,ix:'DDS',pg:206,fd:3050});
defp('p1113',{n:'BI: Setpoint inversion',al:3,ch:'T',d:['r2090.11','0'],t:'bi',ix:'CDS',pg:211,fd:3040});
defp('p1120',{n:'Ramp-function generator ramp-up time',al:1,ch:'C(1), U, T',u:'s',mn:0,mx:999999,d:10,ix:'DDS',pg:212,fd:3060,dp:3});
defp('p1121',{n:'Ramp-function generator ramp-down time',al:1,ch:'C(1), U, T',u:'s',mn:0,mx:999999,d:10,ix:'DDS',pg:213,fd:3060,dp:3});
defp('p1135',{n:'OFF3 ramp-down time',al:2,ch:'C(1), U, T',u:'s',mn:0,mx:5400,d:0,ix:'DDS',pg:215,fd:3060,dp:3});
defp('p1280',{n:'Vdc controller configuration (U/f)',al:3,ch:'U, T',mn:0,mx:3,d:1,t:'enum',e:{0:'Inhibit Vdc ctrl',1:'Enable Vdc_max controller',2:'Enable Vdc_min controller (kinetic buffering)',3:'Enable Vdc_min and Vdc_max controller'},ix:'DDS',pg:238,fd:6320});
defp('p1300',{n:'Open-loop/closed-loop control operating mode',al:2,ch:'C(1), T',mn:0,mx:23,d:0,t:'enum',e:{0:'U/f control with linear characteristic',1:'U/f control with linear characteristic and FCC',2:'U/f control with parabolic characteristic',3:'U/f control with parameterizable characteristic',4:'U/f control with linear characteristic and ECO',5:'U/f control for drives requiring a precise freq.',6:'U/f control precise frequency and FCC',7:'U/f control parabolic characteristic and ECO',19:'U/f control with independent voltage setpoint',20:'Speed control (encoderless)',21:'Speed control (with encoder)',22:'Torque control (encoderless)',23:'Torque control (with encoder)'},ix:'DDS',pg:243,fd:6300});
defp('p1800',{n:'Pulse frequency setpoint',al:2,ch:'U, T',u:'kHz',mn:2,mx:16,d:4,pg:302,fd:8021,dp:3});
defp('p1820',{n:'Reverse the output phase sequence',al:2,ch:'T',mn:0,mx:1,d:0,t:'enum',e:{0:'Off',1:'On'},ix:'DDS',pg:305});
defp('p1900',{n:'Motor data identification and rotating measurement',al:2,ch:'C(1), T',mn:0,mx:12,d:0,t:'enum',e:{0:'Inhibited',1:'Identifying motor data and optimizing the speed controller',2:'Identifying motor data (at standstill)',3:'Optimizing the speed controller (in rotating operation)',11:'Motor data ident. and speed controller opt., switch to operation',12:'Motor data identification (at standstill), switch to operation'},ix:'DDS',pg:307});
defp('p0219',{n:'Braking resistor braking power',al:3,ch:'C(1), T',u:'kW',mn:0,mx:20000,d:0,pg:60,dp:2});
defp('p0290',{n:'Power unit overload response',al:3,ch:'T',mn:0,mx:13,d:2,t:'num',pg:63,fd:8021});
defp('p2000',{n:'Reference speed reference frequency',al:2,ch:'T',u:'rpm',mn:6,mx:210000,d:1500,pg:321});
defp('p2103',{n:'BI: 1st acknowledge faults',al:3,ch:'U, T',d:['r2090.7','r722.2'],t:'bi',ix:'CDS',pg:350,fd:2546});
defp('p2104',{n:'BI: 2nd acknowledge faults',al:3,ch:'U, T',d:['r722.2','0'],t:'bi',ix:'CDS',pg:350,fd:2546});
defp('p0922',{n:'PROFIdrive PZD telegram selection',al:1,ch:'C(1), T',mn:1,mx:999,d:1,t:'num',pg:181,fd:2421});
/* read-only */
const RT = {
 r0018:{n:'Control Unit firmware version',pg:31},
 r0021:{n:'CO: Actual speed smoothed',u:'rpm',pg:31},
 r0024:{n:'CO: Output frequency smoothed',u:'Hz',pg:32},
 r0025:{n:'CO: Output voltage smoothed',u:'V',pg:32},
 r0026:{n:'CO: DC link voltage smoothed',u:'V',pg:32},
 r0027:{n:'CO: Absolute actual current smoothed',u:'A',pg:32},
 r0052:{n:'CO/BO: Status word 1',pg:41,fd:2510},
 r0722:{n:'CO/BO: CU digital inputs status',pg:147,fd:2221},
 r0755:{n:'CO: CU analog inputs actual value in percent',u:'%',pg:154,fd:2251},
 r0945:{n:'Fault code',pg:182,fd:8060},
 r0947:{n:'Fault number',pg:183,fd:8060},
 r2050:{n:'CO: PROFIdrive PZD receive word',pg:331,fd:2440},
 r2090:{n:'BO: PROFIdrive PZD1 receive bit-serial',pg:345,fd:2441},
 r0836:{n:'CO/BO: Command Data Set CDS selected',pg:166,fd:8560}
};
const NOT_SIM = 'not simulated';

/* factory set = macro 7 on CU250S-2 PN (LM factory values, OI 4.4.4 p.61) */
function factoryRAM(){
  const r={};
  for(const k in PT){ const d=PT[k].d; r[k]=Array.isArray(d)?d.slice():d; }
  /* PM-dependent motor data after a reset (SIMPLIFIED example values: the real drive loads a 4-pole Siemens motor of the PM rating) */
  Object.assign(r,{p0096:1,p0300:1,p0304:230,p0305:3.2,p0307:0.75,p0308:0.8,p0309:79,p0310:50,p0311:1395,p0640:4.8,p1900:2});
  return r;
}
/* the lab kit as commissioned for the course: name plate entered, macro 7, SDC, saved */
function labRAM(){
  const r=factoryRAM();
  Object.assign(r,{p0010:0,p0304:230,p0305:1.8,p0307:0.37,p0308:0.67,p0309:78,p0310:50,p0311:1395,p0640:2.7,p1900:0,p1120:5,p1121:5});
  return r;
}
/* macros: BICO sets. Only 7 and 12 are simulated in Part 1. */
const MACROS = {
 7:{n:'Switch over between fieldbus and jogging via DI 3',set:{p0840:['r2090.0','0'],p0844:['r2090.1','1'],p0848:['r2090.2','1'],p0852:['r2090.3','1'],p1055:['0','r722.0'],p1056:['0','r722.1'],p1070:['r2050[1]','0'],p1113:['r2090.11','0'],p2103:['r2090.7','r722.2'],p2104:['r722.2','0'],p0810:'r722.3',p1000:[6,0],p0730:'r52.3',p0731:'r52.7',p0732:'r52.2',p0771:['r21','r27']}},
 12:{n:'Two-wire control with method 1',set:{p0840:['r722.0','r722.0'],p0844:['1','1'],p0848:['1','1'],p0852:['1','1'],p1055:['0','0'],p1056:['0','0'],p1070:['r755[0]','r755[0]'],p1113:['r722.1','r722.1'],p2103:['r722.2','r722.2'],p2104:['0','0'],p0810:'0',p1000:[2,2],p0730:'r52.3',p0731:'r52.7',p0732:'r52.2',p0771:['r21','r27']}}
};
const MACRO_LIST=[1,2,3,4,5,7,8,9,12,13,14,15,17,18,19,20,21,22];

/* ---------- lab state ---------- */
const Lab = {
  s:null, run:null, listeners:[],
  load(){
    let j=null; try{ j=JSON.parse(localStorage.getItem(LAB_KEY)||'null'); }catch(e){}
    if(!j||!j.ram||j.v!==1){ const r=labRAM(); j={v:1,ram:r,rom:JSON.parse(JSON.stringify(r)),plate:defaultPlate(),io:{di:{},ai:[0,0],aisw:['U','U']},load:'none',hand:false,filter:'std',resistor:false}; }
    for(const k in PT){ if(!(k in j.ram)) j.ram[k]=JSON.parse(JSON.stringify(PT[k].d)); if(!(k in j.rom)) j.rom[k]=JSON.parse(JSON.stringify(j.ram[k])); }
    this.s=j; this.reset_run(); this.save();
  },
  save(){ try{ localStorage.setItem(LAB_KEY, JSON.stringify(this.s)); }catch(e){} },
  on(fn){ this.listeners.push(fn); },
  emit(){ this.listeners.forEach(f=>{try{f()}catch(e){console.error(e)}}); },
  reset_run(){
    this.run={state:'S1',n_set:0,n_ramp:0,n_act:0,f:0,u:0,i:0,vdc:VDC.nom,torque:0,faults:[],alarms:[],hist:[],
      on_prev:0,ack_prev:0,inhib:true,tmot:0.2,tpm:0.1,jog:0,mop:0,iop:{sp:50,rev:false,jog:false},pzd:{stw1:0,nsoll:0},
      idrun:false,limit:false,vdcctl:false,brake:0,powered:true,t:0};
  },
  /* ---- parameter access ---- */
  cds(){ return this.bit(this.s.ram.p0810)?1:0; },
  get(id,ix){ const v=this.s.ram[id]; if(Array.isArray(v)){ if(ix==null){ const t=PT[id]; ix=(t&&t.ix==='CDS')?this.cds():0; } return v[ix]; } return v; },
  ramDiffersRom(){ return JSON.stringify(this.s.ram)!==JSON.stringify(this.s.rom); },
  /* returns '' on success, or a reason text */
  canWrite(id){
    const t=PT[id]; if(!t) return NOT_SIM;
    const ch=t.ch; const p0010=this.s.ram.p0010; const running=this.run.state==='S4';
    if(id==='p0010'||id==='p0971'||id==='p0003') return running&&id==='p0010'?'Drive running: set p0010 only when the motor is off (T)':'';
    if(id==='p0970') return p0010===30?'':'p0970 needs p0010 = 30 first';
    const onlyC1 = /^C\(1/.test(ch) && !/U|T/.test(ch.replace(/^C\([^)]*\)/,''));
    if(onlyC1 && p0010!==1 && !(id==='p0015'&&p0010===1)) return 'Change only in quick commissioning (p0010 = 1): '+ch;
    if(id==='p0015' && p0010!==1) return 'Macro: set p0010 = 1 first';
    if(running && !/U/.test(ch)) return 'Drive running: this parameter can be changed only when the motor is off ('+ch+')';
    return '';
  },
  write(id,val,ix){
    if(this.readonly) return 'Demo: no change';
    const why=this.canWrite(id); if(why) return why;
    const t=PT[id];
    if(t.t==='num'||t.t==='enum'){
      val=Number(val); if(isNaN(val)) return 'Not a number';
      if(t.mn!=null&&val<t.mn) return 'Below minimum '+t.mn;
      if(t.mx!=null&&val>t.mx) return 'Above maximum '+t.mx;
      if(t.e&&!(val in t.e)&&t.t==='enum') return 'Value not allowed';
    }
    if(id==='p1300'){ const ac=this.s.ram.p0096; if(ac===1&&![0,2].includes(val)) return 'p0096 = 1 (SDC): only p1300 = 0 or 2 allowed'; if(ac===2&&![20,21].includes(val)) return 'p0096 = 2 (DDC): only p1300 = 20 or 21 allowed'; if([21,23].includes(val)) return 'No encoder entered (p0400): encoder modes not possible'; }
    if(id==='p0015'&&!MACROS[val]) return MACRO_LIST.includes(val)?'Macro '+val+': not simulated in Part 1 (use 7 or 12)':'No such macro on CU250S-2';
    const cur=this.s.ram[id];
    if(Array.isArray(cur)){ if(ix==null) ix=(t.ix==='CDS')?this.cds():0; cur[ix]=(t.t==='bi'||t.t==='ci')?String(val):val; }
    else this.s.ram[id]=(t.t==='bi'||t.t==='ci')?String(val):val;
    this.after(id,val); this.save(); this.emit(); return '';
  },
  after(id,val){
    const r=this.s.ram;
    if(id==='p0015'){ const m=MACROS[val]; for(const k in m.set) r[k]=JSON.parse(JSON.stringify(m.set[k])); }
    if(id==='p0096'&&val===1&&![0,2].includes(r.p1300)) r.p1300=0;
    if(id==='p0096'&&val===2) r.p1300=20;
    if(id==='p0096'&&val>0) r.p1900=2;
    if(id==='p0305') r.p0640=+(1.5*val).toFixed(2); /* SIMPLIFIED: calculated limit */
    if(id==='p0970'&&val===1){ const keep={p0100:r.p0100}; this.s.ram=Object.assign(factoryRAM(),keep); this.s.ram.p0010=1; this.reset_run(); this.addHist('Factory reset done'); }
    if(id==='p0971'&&val===1){ this.s.rom=JSON.parse(JSON.stringify(this.s.ram)); this.s.ram.p0971=0; this.s.rom.p0971=0; }
    if(id==='p0010'&&val===0&&this.run.state==='S1'){ /* leaving commissioning: nothing else */ }
  },
  powerCycle(){ this.s.pcCount=(this.s.pcCount|0)+1; this.s.ram=JSON.parse(JSON.stringify(this.s.rom)); this.reset_run(); this.save(); this.emit(); },
  factory(){ this.s.ram=factoryRAM(); this.s.rom=JSON.parse(JSON.stringify(this.s.ram)); this.reset_run(); this.save(); this.emit(); },
  labDefault(){ const r=labRAM(); this.s.ram=r; this.s.rom=JSON.parse(JSON.stringify(r)); this.s.hand=false; this.s.io={di:{},ai:[0,0],aisw:['U','U']}; this.s.load='none'; this.s.resistor=false; this.reset_run(); this.save(); this.emit(); },
  addHist(t){ this.run.hist.unshift({t:new Date().toLocaleTimeString(),m:t}); this.run.hist=this.run.hist.slice(0,8); },
  /* ---- signal sources ---- */
  di(n){ return this.s.io.di[n]?1:0; },
  r722(){ let w=0; [0,1,2,3,4,5,6,16,17,18,19,24,25,26,27].forEach(n=>{ if(this.di(n)) w|=(1<<n); }); return w; },
  r52(){ const R=this.run; let w=0; const b=(i,v)=>{ if(v) w|=(1<<i); };
    b(0,R.state!=='S1'&&!R.faults.length); b(1,R.state==='S3'||R.state==='S4'); b(2,R.state==='S4'); b(3,R.faults.length>0);
    b(4,!(this.bitv('p0844'))); b(5,!(this.bitv('p0848'))); b(6,R.state==='S1'); b(7,R.alarms.length>0);
    b(8,Math.abs(R.n_act-R.n_set)<30); b(9,this.s.hand?0:1); b(10,Math.abs(R.n_act)>=this.get('p1082')-5); b(11,R.limit); b(14,R.n_act>=0);
    return w; },
  aiPct(i){ const v=this.s.io.ai[i]; const ty=this.s.ram.p0756[i]; const sw=this.s.io.aisw[i];
    /* pot gives 0..10 V (U) or 0..20 mA (I). Scaling p0757..p0760 factory: x1=0 y1=0 x2=10 y2=100 */
    let x = sw==='U' ? v*10 : v*20; /* V or mA */
    const cur = ty===2||ty===3; if(cur!==(sw==='I')) x = cur ? 0 : x; /* SIMPLIFIED: wrong switch gives a wrong reading */
    const x2 = cur?20:10; let p = x/x2*100; if(ty===3) p=(x-4)/16*100; if(ty===1) p=(x-2)/8*100;
    return Math.max(ty===4?-100:0,Math.min(100,p)); },
  /* evaluate a BICO source string */
  src(s){
    if(s==null) return 0; s=String(s);
    if(s==='0'||s==='1') return +s;
    let m=s.match(/^r(\d+)(?:\[(\d+)\])?(?:\.(\d+))?$/); if(!m) return 0;
    const p=+m[1], ix=m[2]!=null?+m[2]:0, bit=m[3]!=null?+m[3]:null;
    let word=0;
    if(p===722) word=this.r722();
    else if(p===52) word=this.r52();
    else if(p===2090) word=this.run.pzd.stw1;
    else if(p===2050) return ix===1? this.run.pzd.nsoll/0x4000*100 : this.run.pzd.stw1; /* % */
    else if(p===755) return this.aiPct(ix);
    else if(p===21) return this.run.n_act;
    else if(p===27) return this.run.i;
    else if(p===1050) return this.run.mop;
    return bit==null?word:((word>>bit)&1);
  },
  bit(s){ return this.src(s)?1:0; },
  bitv(id){ return this.bit(this.get(id)); },
  /* ---- step the drive model, dt in s ---- */
  step(dt){
    const R=this.run, r=this.s.ram, S=this.s; R.t+=dt;
    if(!R.powered) return;
    const cds=this.cds();
    /* command source */
    let on, off2, off3, ack, inv, jog1, jog2, setpct;
    if(S.hand){ on=R.iop.on?1:0; off2=R.iop.off2?0:1; off3=1; ack=R.iop.ack?1:0; inv=R.iop.rev?1:0; jog1=R.iop.jogp?1:0; jog2=0; setpct=R.iop.sp; }
    else { on=this.bitv('p0840'); off2=this.bitv('p0844'); off3=this.bitv('p0848'); ack=this.bitv('p2103')||this.bitv('p2104'); inv=this.bitv('p1113'); jog1=this.bitv('p1055'); jog2=this.bitv('p1056'); setpct=this.src(this.get('p1070')); }
    /* acknowledge on rising edge */
    ack = ack || R.iop.ackp;
    if(ack&&!R.ack_prev&&R.faults.length){ R.faults=R.faults.filter(f=>f.still&&f.still()); if(!R.faults.length){ R.state='S1'; R.inhib=true; } }
    R.ack_prev=ack;
    const p2000=r.p2000, nmax=this.get('p1082'), nmin=this.get('p1080');
    /* sequence control (simplified FD 2610) */
    const commissioning = r.p0010!==0;
    if(R.faults.length){ R.state='S1'; }
    else if(!off2){ R.state='S1'; R.inhib=true; }
    else if(commissioning){ R.state='S1'; }
    else {
      const anyOn = on||jog1||jog2;
      if(R.state==='S1'){ if(!anyOn) { R.state='S2'; R.inhib=false; } }
      if(R.state==='S2'&&anyOn){ R.state='S4'; }
      if(R.state==='S4'&&!anyOn&&Math.abs(R.n_ramp)<1){ R.state='S2'; }
      if(R.state==='S4'&&!off3){ R.off3=true; }
    }
    R.on_prev=on;
    /* setpoint */
    let nset=0;
    if(R.state==='S4'){
      if(jog1&&!on) nset=this.get('p1058'); else if(jog2&&!on) nset=this.get('p1059');
      else if(on){ nset=setpct/100*p2000; if(inv) nset=-nset; }
      if(!on&&!jog1&&!jog2) nset=0; /* OFF1 ramp */
      if(!off3) nset=0;
      const a=Math.abs(nset); if(a>nmax) nset=Math.sign(nset)*nmax; if(a<nmin&&(on)) nset=Math.sign(nset||1)*nmin;
    }
    R.n_set=nset;
    /* ramp generator */
    const tup=Math.max(0.01,this.get('p1120')), tdn=Math.max(0.01,(!off3&&R.state==='S4')?Math.max(0.01,this.get('p1135')):this.get('p1121'));
    let rateUp=nmax/tup, rateDn=nmax/tdn;
    const decel = Math.abs(nset)<Math.abs(R.n_ramp);
    R.vdcctl=false;
    const vdcOn = (this.get('p1280')===1||this.get('p1280')===3) && !(r.p0219>0);
    if(decel && vdcOn && R.vdc>=VDC.vdcmax-2 && R.state==='S4'){
      /* Vdc_max controller: only allow the deceleration that losses can absorb */
      const w=Math.max(5,Math.abs(R.n_act)*2*Math.PI/60), Jx=S.load==='flywheel'?0.02:0.0015;
      const Tabs=this.loadTorque(R.n_act)+0.03*this.Tn()+25/w;
      rateDn = Math.min(rateDn, Tabs/Jx*60/(2*Math.PI)); R.vdcctl=true; }
    if(R.state==='S4'||Math.abs(R.n_ramp)>0.5){
      if(R.state!=='S4'){ R.n_ramp=0; } /* OFF2 / fault: pulses off, coast */
      else { const d=nset-R.n_ramp; const lim=(decel?rateDn:rateUp)*dt; R.n_ramp += Math.max(-lim,Math.min(lim,d)); }
    }
    /* current limit: reduce acceleration (simplified U/f current limiting controller) */
    /* motor model */
    const pl=S.plate, ns=this.ns(), pp=this.pp();
    const Tn=this.Tn(), In=+r.p0305||1.8, I0=Math.min(In*0.95,+pl.i0||1.2);
    const pulses = R.state==='S4';
    R.f = pulses ? R.n_ramp*pp/60 : 0;
    const nsync = R.f*60/pp;
    const J = S.load==='flywheel'?0.02:0.0015; /* kg m2, SIMPLIFIED */
    const slipRated = Math.max(1, ns - (+r.p0311||1395));
    let Tm=0;
    if(pulses){
      /* quasi-static motor: speed follows the field minus slip proportional to torque */
      const dsync = (nsync - (R.nsync_prev||0))/dt; R.nsync_prev=nsync;
      const Tacc = J*dsync*2*Math.PI/60;
      const Tl = this.loadTorque(nsync)*Math.sign(nsync||1) + 0.03*Tn*Math.sign(nsync||1);
      Tm = Tl + Tacc;
      const Tmax = 2.6*Tn;
      if(Math.abs(Tm)>Tmax){ Tm=Math.sign(Tm)*Tmax; R.stall=(R.stall||0)+dt; } else R.stall=0;
      R.n_act = Math.abs(nsync)<0.5 ? 0 : nsync - Tm/Tn*slipRated;
      if(R.stall>1.5) this.fault('F07900','Drive: Motor blocked');
    } else {
      R.nsync_prev=0;
      const Tl = this.loadTorque(R.n_act) + 0.03*Tn;
      const dn = Tl/J*dt*60/(2*Math.PI);
      R.n_act = Math.abs(R.n_act)<=dn ? 0 : R.n_act - Math.sign(R.n_act)*dn;
    }
    R.torque=Tm;
    const iTorque = Math.abs(Tm)/Tn*Math.sqrt(Math.max(0,In*In-I0*I0));
    R.i = pulses ? Math.sqrt(I0*I0*Math.min(1,Math.abs(R.f)/50+0.15)+iTorque*iTorque) : 0;
    /* current limit p0640 */
    const ilim=this.get('p0640');
    R.limit = pulses && R.i>ilim;
    if(R.limit){ R.n_ramp -= Math.sign(R.n_ramp)*Math.min(Math.abs(R.n_ramp),rateUp*dt*1.2); }
    /* output voltage, V/f linear or parabolic */
    const fr=+r.p0310||50, ur=+r.p0304||230; const mode=this.get('p1300');
    const x=Math.min(1.1,Math.abs(R.f)/fr); R.u = pulses? ur*((mode===2||mode===7)? Math.max(0.05,x*x):Math.max(0.03,x)) : 0;
    /* DC link */
    const Pmech = Tm*R.n_act*2*Math.PI/60; /* W, negative = regenerating */
    const C = 0.0005; /* F, SIMPLIFIED */
    if(Pmech<0 && pulses){
      R.vdc += (-Pmech - 25)/(C*R.vdc)*dt;
      if(vdcOn && R.vdc>VDC.vdcmax+3) R.vdc=VDC.vdcmax+3;
      if(r.p0219>0 && S.resistor && R.vdc>VDC.vdcmax){ R.vdc = VDC.vdcmax; R.brake=1; } else R.brake=0;
    } else {
      R.brake=0; const sag = Math.abs(Pmech)/800*12; const target=VDC.nom - sag;
      R.vdc += (target-R.vdc)*Math.min(1,dt*3);
    }
    if(R.vdc>VDC.trip) this.fault('F30002','Power unit: DC link voltage overvoltage');
    /* thermal (very simplified) */
    R.tmot += ((R.i/In)**2 - R.tmot)*dt/120; if(R.tmot>1.25) this.fault('F07011','Drive: Motor overtemperature');
    R.tpm += ((R.i/PM.Irated)**2 - R.tpm)*dt/30;
    /* alarms */
    const al=[];
    if(R.vdcctl) al.push(['A07400','Drive: DC link voltage maximum controller active']);
    if(R.limit) al.push(['A07409','Drive: U/f control, current limiting controller active']);
    if(R.tpm>1) al.push(['A07805','Drive: Power unit overload I2t']);
    if(!S.hand && String(this.get('p1070')).startsWith('r2050') && !S.plc) al.push(['A08526','PROFINET: No cyclic connection']);
    if(r.p0010!==0) al.push(['Info','p0010 ≠ 0: commissioning active, drive cannot be switched on']);
    R.alarms=al.filter(a=>a[0]!=='Info'); R.info=al.filter(a=>a[0]==='Info'); R.alseen=R.alseen||{}; R.alarms.forEach(a=>{R.alseen[a[0]]=1});
  },
  fault(code,txt,still){ const R=this.run; if(R.faults.find(f=>f.code===code)) return; R.faults.push({code,txt,still}); R.fseen=R.fseen||{}; R.fseen[code]=1; R.state='S1'; R.n_ramp=0; this.addHist(code+' '+txt); },
  ns(){ const r=this.s.ram; return 60*(+r.p0310||50)/this.pp(); },
  pp(){ const r=this.s.ram; const f=+r.p0310||50, n=+r.p0311||1395; return Math.max(1,Math.round(60*f/n/1)||2) || 2; },
  Tn(){ const r=this.s.ram; const P=(+r.p0307||0.37)*1000, n=+r.p0311||1395; return P*60/(2*Math.PI*n); },
  loadTorque(n){ const Tn=this.Tn(); const L=this.s.load; const a=Math.abs(n);
    if(L==='fan') return 0.9*Tn*(a/1395)**2; if(L==='conveyor') return a>1?0.7*Tn:0.7*Tn*0; if(L==='flywheel') return 0.05*Tn; return 0.02*Tn; }
};
function defaultPlate(){ return {art:'1LE7503-0CB39-0AA4-Z',u:230,conn:'D',i:1.80,p:0.37,pf:0.67,eff:78.0,f:50,n:1395,i0:1.2,frame:71,ip:'IP55',cls:'155 (F)',ie:'IE3',mass:16}; }
/* live calculations from the name plate */
const Calc = {
  ns(f,p){ return 120*f/p; },
  poles(f,n){ return 2*Math.round(60*f/n); },
  slip(ns,n){ return (ns-n)/ns*100; },
  torque(Pkw,n){ return Pkw*1000*60/(2*Math.PI*n); },
  vdc(u){ return Math.SQRT2*u; },
  rpmAtHz(f,poles,slipPct){ return 120*f/poles*(1-(slipPct||0)/100); },
  hzAtRpm(n,poles){ return n*poles/120; },
  checks(pl,ram){ const out=[]; if(!(pl.n>0&&pl.f>0)) return out; const ns=120*pl.f/Calc.poles(pl.f,pl.n);
    if(pl.i>PM.Irated) out.push('Motor current '+pl.i+' A is above the PM rated current 4.2 A');
    if(pl.conn==='Y'&&pl.u<=230) out.push('Motor connected in star (400 V) on a 230 V drive: connect delta');
    if((ram?ram.p0304:pl.u)>PM.Uin) out.push('Motor voltage above the supply voltage 230 V');
    if(ram&&ram.p1082>2*ns) out.push('p1082 = '+ram.p1082+' rpm is above 2 × Ns = '+(2*ns)+' rpm');
    if(ram&&ram.p0640>PM.Irated*1.5) out.push('p0640 is far above the motor current: the motor is not protected');
    return out; }
};
