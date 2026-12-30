// Robot và tháp đèn trên thảo nguyên
KhoHinh.them('robot','Robot và tháp đèn trên thảo nguyên',()=>{
const RC=['#e8edf2','#cfd9e4','#f1e6d2','#c9dfe6','#dcd6ea','#d5e6d2'],RA=['#4aa3e0','#e8483e','#3fbf8f','#8a5fd0','#ffb02e','#22809a','#e07a2a'];
const EY='#6fe3ff';
// mắt robot trên màn hình mặt; dx,dy: hướng nhìn
function reye(m,dx=0,dy=0,c=EY,one=0){const L=-34+dx,R=34+dx,y=-290+dy;const E=(x,k)=>{if(one&&k===1)return l(`M${x-13} ${-290-13}l26 26M${x+13} ${-290-13}l-26 26`,7,'#5a6780');switch(m){case'off':return l(`M${x-15} -290h30`,7,'#46536a');case'sleep':return l(`M${x-16} -292q16 14 32 0`,8,c);case'happy':return l(`M${x-18} ${y+9}q18 -30 36 0`,10,c);case'big':return c_(x,y,25,c,0)+c_(x,y,11,'#1c2433',0);case'angry':return c_(x,y+4,19,c,0)+f(k?`M${x-26} ${y+7}L${x+26} ${y-19}V${y-34}H${x-26}z`:`M${x-26} ${y-19}L${x+26} ${y+7}V${y-34}H${x-26}z`,'#1c2433');case'sad':return c_(x,y+4,18,c,0)+f(k?`M${x-26} ${y-28}L${x+26} ${y-4}V${y-36}H${x-26}z`:`M${x-26} ${y-4}L${x+26} ${y-28}V${y-36}H${x-26}z`,'#1c2433');case'low':return e_(x,y+8,18,9,'#ff6a4a',0);case'half':return f(`M${x-20} ${y}h40a20 20 0 0 1 -40 0z`,c);default:return e_(x,y,16,21,c,0)+c_(x-5,y-8,5,'#fff',0)}};return E(L,0)+E(R,1)}
const PNLB=p('M-168 -352L-96 -372L-66 -96L-142 -84z','#2b4f94',7)+l('M-162 -290L-88 -308M-156 -222L-81 -238M-150 -152L-74 -166M-132 -362L-104 -90',4,'#9ac4f4',.8);
function RSTR(o){const c=o.c,a=o.a,e=o.eye||'n',b1=o.boss,sm=o.sm;return (o.pn!==0?PNLB+(o.dirt?p('M-168 -352L-96 -372L-66 -96L-142 -84z','#c9a86a',7)+l('M-150 -300q14 8 26 0M-136 -200q14 8 26 0',4,K,.3):''):'')
 +r_(-78,-38,68,38,'#3f4756',7,16)+r_(10,-38,68,38,'#3f4756',7,16)+l('M-60 -14h32M28 -14h32',5,'#8a94a6')
 +p('M-74 -196H74Q88 -196 90 -176L96 -48Q96 -30 78 -30H-78Q-96 -30 -96 -48L-90 -176Q-88 -196 -74 -196z',c,8)+f('M30 -192H74Q86 -192 87 -176L92 -48Q92 -34 78 -34H40Q56 -110 30 -192z','#17324f',.12)
 +r_(-46,-166,92,86,a,6,16)+l('M-70 -56H70',5,K,.35)+(b1?p('M-106 -200Q-104 -170 -70 -172L-60 -198zM106 -200Q104 -170 70 -172L60 -198z',a,6):'')
 +r_(-22,-216,44,24,'#59616b',6,4)
 +(o.bent?l('M14 -372Q20 -410 58 -414',13)+l('M14 -372Q20 -410 58 -414',5,'#9aa5b0')+c_(62,-414,13,o.ant||a,6):l('M0 -372V-420',13)+l('M0 -372V-420',5,'#9aa5b0')+c_(0,-426,14,o.ant||a,6))
 +r_(-124,-318,30,62,a,6,10)+r_(94,-318,30,62,a,6,10)
 +r_(-108,-376,216,168,c,8,o.sq??50)+f('M50 -372H60Q104 -372 104 -326V-256Q104 -212 60 -212H20Q90 -260 50 -372z','#17324f',.1)+l('M-74 -360q14 -6 40 -6',6,'#fff',.8)
 +r_(-84,-346,168,110,'#1c2433',6,34)+reye(e,o.lx||0,o.ly||0,o.ec,o.one)
 +(o.mouth==='talk'?l('M-14 -252h28',7,o.ec||EY):o.mouth==='o'?c_(0,-252,8,o.ec||EY,0):e==='happy'?l('M-12 -256q12 10 24 0',6,o.ec||EY):'')
 +(o.rust?f('M-90 -70q20 -16 34 4q-10 20 -36 26zM60 -200q20 6 26 30l-30 -6zM-100 -350q24 -14 34 -14q-8 22 -34 30z','#c07a3a',.75)+l('M40 -120l14 12l-6 16l14 10',4,K,.6):'')
 +(o.snow?p('M-112 -350Q-108 -396 -50 -392Q0 -402 50 -392Q108 -396 112 -350Q84 -366 60 -352Q34 -368 6 -354Q-24 -368 -48 -352Q-84 -366 -112 -350z','#fff',6)+p('M-100 -4Q-60 -40 0 -30Q70 -40 108 -4z','#fff',6):'')}
const R1={c:'#dfe6ee',a:'#e8483e',boss:1,sq:26,n:'1',k:1.12},R7={c:'#ffd76a',a:'#22809a',bent:1,one:1,n:'7',k:.78,lean:-5,sq:62};
const rdef=k=>({c:RC[k%6],a:RA[(k*3)%7],sq:[50,24,70,40][k%4],bent:k%9===4,k:[1,.92,1.06,.88,1][k%5],n:''+(k%90+10)});
// R: robot vẽ véc-tơ. mắt o.eye: n|happy|off|sleep|big|angry|sad|low|half
function R(d,x,y,s,t,o={}){const{flip,_run,_rot=0,_bob=0,_dx=0,sh=1,_a=1,num=1,...q}=o;const k=(d.k||1)*s,off=q.eye==='off';let b=_bob+(_run?abs(sin(t*_run*6))*8:0),r=_rot+(d.lean||0)*(flip?-1:1)+(_run?(flip?-1:1)*3+1.5*sin(t*_run*12):0);if(!off&&!_run)b+=1.5*sin(t*3+x);
 let e=q.eye;if(!e&&((t+x*.013)%3.7)<.14)e='sleep';if(q.talk){q.mouth=fl(t*8)%2?'talk':'o';delete q.talk}
 if(sh)G(e_(0,0,104,14,K,0,.18),x,y+2,k);on(x+_dx*s,y-b*k,k,r,()=>{D(RSTR({...d,...q,eye:e,ant:off?'#6a7486':q.ant}))},flip?-1:1,1,_a);
 if(num)on(x+_dx*s,y-b*k,k,r,()=>T(d.n||'',0,-100,d.n&&d.n.length>1?56:70,'#fff',{sw:10,a:_a}))}
// đám robot (sprite có cache)
function RM(k,x,y,s,o={}){if(s<.01)return;const{_bob=0,_rot=0,flip,_a=1,...q}=o,b=Math.ceil(s*SS*zoomHint/.08)*.08,key='R'+k+JSON.stringify(q)+b.toFixed(2);let c=spr.get(key);if(!c){c=document.createElement('canvas');c.width=Math.ceil(400*b);c.height=Math.ceil(480*b);const sv=X;X=c.getContext('2d');X.scale(b,b);X.translate(200,465);run(compile(RSTR({...rdef(k),...q,ant:q.eye==='off'?'#6a7486':undefined})));X=sv;spr.set(key,c)}
 const z=s*rdef(k).k;X.save();X.translate(x,y-_bob*z);if(_rot)X.rotate(_rot*PI/180);X.scale((flip?-1:1)*z,z);if(_a!==1)X.globalAlpha*=_a;X.drawImage(c,-200,-465,400,480);X.restore()}
// rows=[[y,x0,x1,n,s]]; a: idle|jump|run|still
function rcrowd(rows,t,o={}){const{a='idle',eye,flip,k0=0,fn,...q}=o;let k=k0;for(const[y,x0,x1,n,s]of rows)for(let i=0;i<n;i++){k++;const h=rn(k),x=x0+(x1-x0)*(i+.5)/n,b=a==='jump'?abs(sin(t*(5+h*2)+h*9))*40:a==='run'?abs(sin(t*9+h*9))*12:a==='still'?0:1.5*sin(t*3+h*9);let e=typeof eye==='function'?eye(k):eye;if(!e)e=((t+h*4)%4)<.15?'sleep':'n';let u={eye:e,flip,_bob:b,_rot:a==='run'?(flip?-3:3):0,...q};if(fn){const z=fn(k,x,y);if(!z)continue;u={...u,...z}}RM(k,x,y+((k*29)%9-4)*s*3,s,u)}}
const RV=[[470,690,1270,11,.2],[520,680,1280,11,.24],[580,680,1285,10,.29],[645,680,1290,9,.34],[715,680,1290,8,.4]];
const CLAW=(c='#9aa5b0')=>p('M-6 -10Q-34 -26 -30 -50Q-14 -52 -4 -30zM6 -10Q34 -26 30 -50Q14 -52 4 -30z',c,6)+c_(0,0,20,c,6)+c_(0,0,7,'#59616b',4);
const claw=(x,y,s,r=0,c)=>on(x,y,s,r,()=>D(CLAW(c)));
// --- tháp
const LADR=(a,b,x,brk)=>{let s=l(`M${x-18} ${a}V${b}M${x+18} ${a}V${b}`,11)+l(`M${x-18} ${a}V${b}M${x+18} ${a}V${b}`,5,'#c99a5e');for(let y=a-24,i=0;y>b;y-=30,i++)s+=brk&&i===6?l(`M${x-18} ${y}l12 8M${x+18} ${y}l-10 12`,9):l(`M${x-18} ${y}H${x+18}`,9)+l(`M${x-18} ${y}H${x+18}`,4,'#e0b578');return s};
const TOWV=b=>l('M-74 0L-40 -300M74 0L40 -300M-62 -100H62M-52 -200H52M-64 -96L50 -196M64 -96L-50 -196',18)+l('M-74 0L-40 -300M74 0L40 -300M-62 -100H62M-52 -200H52M-64 -96L50 -196M64 -96L-50 -196',9,'#a87848')+LADR(0,-300,0,b)+r_(-78,-318,156,22,'#b5834f',7,5)+l('M-62 -318V-410M62 -318V-410',14)+l('M-62 -318V-410M62 -318V-410',6,'#a87848')+p('M-96 -404Q-40 -436 0 -470Q40 -436 96 -404z','#d9b45a',7)+l('M-60 -412L-20 -444M60 -412L20 -444M0 -410V-460',4,K,.45);
const SLAMP=p('M-46 -20H46Q44 6 20 10H-20Q-44 6 -46 -20z','#8f9aa8',6)+e_(0,-20,46,11,'#f3e3b0',5);
const lamp=(x,y,s,t,lit=1)=>{if(lit)flame(x,y-18*s,.62*s*lit,t);G(SLAMP,x,y,s)};
function lt(x,y,s,a=1){glow(x,y,260*s,.55*a,'255,205,110');glow(x,y,90*s,.8*a,'255,235,170')}
const le=(x,y,s,a=1)=>{glow(x,y,260*s,.5*a,'150,215,255');glow(x,y,90*s,.8*a,'225,245,255')};
function towV(x,y,s,t,o={}){on(x,y,s,o.r||0,()=>{D(TOWV(o.brk));if(o.lamp!==0)lamp(0,-328,.9,t,o.lit?1:0)});if(o.lit)lt(x,y-352*s,s*1.25)}
const BULBI=(on_=1)=>p('M-20 34H20V52Q0 64 -20 52z','#8a94a6',6)+l('M-19 43H19',4)+p('M-20 34Q-22 16 -38 2A48 48 0 1 1 38 2Q22 16 20 34z',on_?'#fff3a8':'#8f9bb0',7)+l('M-14 30L-10 -8L0 6L10 -8L14 30',5,on_?'#ff9a2a':'#5a6478')+l('M-26 -36q6 -14 18 -18',6,'#fff',.8);
const TOWR=l('M-70 0L-34 -330M70 0L34 -330M-64 -56H64M-58 -110H58M-52 -164H52M-46 -218H46M-40 -272H40M-64 -56L58 -110M64 -56L-58 -110M-52 -164L46 -218M52 -164L-46 -218',15)+l('M-70 0L-34 -330M70 0L34 -330M-64 -56H64M-58 -110H58M-52 -164H52M-46 -218H46M-40 -272H40M-64 -56L58 -110M64 -56L-58 -110M-52 -164L46 -218M52 -164L-46 -218',7,'#b8c4d2')+r_(-60,-350,120,22,'#7a8698',7,5);
const FAN=[0,120,240].map(a=>`<g transform="rotate(${a})">${p('M-9 0Q-24 -60 -6 -128Q14 -120 12 0z','#e8edf2',6)}</g>`).join('')+c_(0,0,15,'#e8483e',6);
const fan=(x,y,s,a)=>on(x,y,s,a%360,()=>D(FAN));
function turb(x,y,s,t,v=1){on(x,y,s,0,()=>{D(l('M0 0V-300',20)+l('M0 0V-300',10,'#b8c4d2')+r_(-10,-322,54,34,'#7a8698',6,10));fan(0,-306,1,t*260*v)})}
function towR(x,y,s,t,o={}){on(x,y,s,o.r||0,()=>{D(TOWR);on(0,-404,.95,0,()=>D(BULBI(o.lit?1:0)));if(o.fire)lamp(-2+(o.fx||54),-358,.8,t,1);if(o.snow)D(p('M-66 -350Q-30 -372 0 -362Q40 -374 66 -350z','#fff',5))});if(o.lit)le(x,y-408*s,s*1.25);if(o.fire)lt(x+44*s,y-384*s,s*1.2)}
const PANEL=(d,w=1)=>l('M-54 0L-40 -60M54 0L40 -60',11)+p('M-104 -36L-72 -128H104L72 -36z','#2b4f94',7)+l('M-88 -82H88M-38 -36L-8 -128M18 -36L46 -128',4.5,'#9ac4f4',.85)+(d===1?p('M-104 -36L-72 -128H104L72 -36z','#d2b274',7)+l('M-60 -70q20 8 40 0t40 0M-30 -100q20 8 40 0t40 0',4,K,.3):d===2?p('M-94 -56L-74 -130Q-40 -152 0 -141Q60 -152 108 -130L90 -62Q70 -44 48 -58Q26 -40 4 -56Q-20 -42 -40 -58Q-70 -40 -94 -56z','#fff',7)+l('M-40 -96q14 8 28 0M24 -108q14 8 28 0',4,'#a8bccf'):'');
const PANELT=(d)=>l('M-40 0V-70M40 0V-70',11)+p('M-84 -20L-62 -168H84L62 -20z','#2b4f94',7)+l('M-76 -70H76M-68 -120H76M-32 -20L-10 -168M14 -20L36 -168',4.5,'#9ac4f4',.85)+(d?p('M-96 0Q-40 -40 0 -26Q50 -42 96 0z','#fff',6):'');
const panels=(L,d)=>{for(const[x,y,s]of L)G(PANEL(d),x,y,s)};
// --- đạo cụ
const SHEEPB=l('M-40 -34V-4M-14 -30V-4M22 -30V-4M46 -34V-4',15)+p('M-74 -60Q-96 -84 -66 -98Q-62 -126 -30 -118Q-8 -138 16 -120Q46 -132 56 -106Q86 -100 74 -72Q80 -44 48 -40Q30 -22 8 -36Q-14 -22 -32 -36Q-66 -30 -74 -60z','#efe6d4',7)+l('M-40 -84q10 10 20 0M0 -94q10 10 20 0M-16 -62q10 10 20 0M30 -70q10 10 20 0',5,K,.35);
const SHEEPH=p('M-20 -20Q-20 -46 10 -44Q34 -40 44 -10Q44 12 24 14Q-6 14 -20 -20z','#6a5648',6)+l('M-10 -34Q-46 -48 -44 -14Q-38 6 -20 -6',14)+l('M-10 -34Q-46 -48 -44 -14Q-38 6 -20 -6',7,'#d8c49a')+c_(16,-20,7,'#fff',3.5)+c_(18,-19,3.4,K,0);
function sheep(x,y,s,t,o={}){const r=o.run?abs(sin(t*9+x))*16:0;G(e_(0,0,74,10,K,0,.17),x,y+2,s);on(x,y-r*s,s,0,()=>{D(SHEEPB);on(72,-104+(o.eat?48:0),1,(o.eat?36:0)+3*sin(t*2+x),()=>D(SHEEPH))},o.f||1)}
const MOUSE=l('M-44 -8Q-90 0 -84 -44',10)+l('M-44 -8Q-90 0 -84 -44',4,'#e8a89a')+p('M-50 0Q-60 -52 -8 -58Q34 -64 56 -24Q60 -4 40 0z','#b08a5e',6)+c_(8,-58,15,'#d8a890',5)+c_(26,-32,5,K,0)+c_(57,-18,5,'#e86a6a',3)+l('M42 -14l24 6M42 -10l20 14',3);
const CELL=(v)=>r_(-52,-70,104,130,'#e8edf2',7,14)+r_(-22,-88,44,20,'#7a8698',6,5)+r_(-40,-56,80,102,'#1c2433',5,8)+(v>0?r_(-32,fl(38-86*v),64,fl(86*v),v>.5?'#3fcf5a':v>.2?'#ffb02e':'#ff4a3a',0,5):l('M-18 -22L18 14M18 -22L-18 14',9,'#ff4a3a'));
const MOTOR=r_(-80,-52,140,104,'#4a7fb8',7,18)+l('M-50 -48V48M-24 -48V48M2 -48V48M28 -48V48',5,K,.4)+r_(60,-24,24,48,'#7a8698',6,4)+r_(84,-9,54,18,'#c8d0d8',6,3)+l('M-60 52V68M36 52V68',12)+c_(-80,0,10,'#ffd23f',5);
const PILLOW=p('M-130 -50Q-150 -80 -110 -76Q0 -96 110 -76Q150 -80 130 -50Q142 0 130 50Q150 80 110 76Q0 92 -110 76Q-150 80 -130 50Q-142 0 -130 -50z','#fff8e6',8)+l('M-96 -50q20 14 40 10M96 50q-20 -14 -40 -10M-90 46q16 -14 34 -12',5,K,.4);
// nến đinh: h chiều cao còn lại 0..1
function candle(x,y,s,h,t,n=4){on(x,y,s,0,()=>{D(e_(0,0,150,26,'#b8c4d2',7)+e_(0,-5,104,14,'#9aa5b5',0)+r_(-44,fl(-6-250*h),88,fl(250*h),'#f6e8bc',7,8));for(let i=0;i<n;i++){const yy=-40-i*62;if(yy>-6-250*h+12)D(l(`M34 ${yy}H86`,11)+l(`M34 ${yy}H84`,5,'#c8d0d8')+l(`M86 ${yy-9}V${yy+9}`,8))}D(l(`M0 ${fl(-6-250*h)}v-14`,6));flame(0,-16-250*h,.75,t)})}
const NAIL=l('M-26 0H26',11)+l('M-26 0H24',5,'#c8d0d8')+l('M28 -9V9',8);
const BOOKO=p('M-200 -120Q-100 -150 0 -118Q100 -150 200 -120V120Q100 92 0 124Q-100 92 -200 120z','#fff8e6',9)+l('M0 -118V124',6)+p('M-212 -110V134Q-100 104 0 138Q100 104 212 134V-110','none',7);
const WRENCH=p('M-12 80V-40Q-44 -60 -34 -100L-10 -78H12L34 -100Q46 -60 12 -40V80Q0 92 -12 80z','#b8c4d2',6);
const MBIKE=c_(-104,-44,44,'#3a404c',7)+c_(-104,-44,20,'#c8d0d8',5)+c_(108,-44,44,'#3a404c',7)+c_(108,-44,20,'#c8d0d8',5)+p('M-130 -92Q-100 -130 -50 -112L0 -108Q30 -150 76 -132L108 -60H86L60 -96Q20 -52 -40 -56L-90 -60Q-120 -70 -130 -92z','#e8483e',7)+p('M-120 -116Q-60 -140 -4 -116L-14 -102Q-70 -106 -112 -98z','#2a2f3a',6)+l('M76 -132L66 -176H40',14)+l('M76 -132L66 -176H40',5,'#c8d0d8')+c_(92,-138,14,'#fff3a8',5);
const ROVER=c_(-84,-24,24,'#59616b',6)+c_(-10,-24,24,'#59616b',6)+c_(72,-24,24,'#59616b',6)+l('M-84 -26L-30 -60L-10 -26M-30 -60H50L72 -26',10)+r_(-70,-96,140,36,'#e8c87a',7,6)+p('M-140 -112L-90 -130H90L140 -112L90 -96H-90z','#2b4f94',7)+l('M-60 -128V-98M0 -130V-96M60 -128V-98',4,'#9ac4f4')+l('M44 -128V-196',12)+l('M44 -128V-196',5,'#fff')+r_(18,-222,54,30,'#e8edf2',6,6)+c_(34,-207,7,K,0)+c_(56,-207,7,K,0);
const BRKB=p('M-150 -22Q-190 -56 -204 -16Q-222 20 -180 26Q-160 48 -140 20L-20 20L-8 4L-24 -8L-12 -22z','#f6eedb',7)+`<g transform="translate(10 14) rotate(9)">${p('M150 -22Q190 -56 204 -16Q222 20 180 26Q160 48 140 20L20 20L8 6L22 -6L12 -22z','#f6eedb',7)}</g>`;
const HLBONE=p('M-150 -22Q-190 -56 -204 -16Q-222 20 -180 26Q-160 48 -140 20H140Q160 48 180 26Q222 20 204 -16Q190 -56 150 -22z','#f6eedb',7)+p('M-34 -30Q0 -46 34 -30V28Q0 42 -34 28z','#e8d4a4',6);
const SLING=l('M-34 0L-26 -150M34 0L26 -150M-38 -40H38M-36 -100H36',14)+l('M-34 0L-26 -150M34 0L26 -150',7,'#a87848')+l('M-38 -40H38M-36 -100H36',7,'#f1e4cc');
const LHOUSE=p('M-34 0L-22 -160H22L34 0z','#fff',7)+f('M-31 -40H31L28 -76H-28zM-25 -116H25L22 -152H-22z','#e8483e')+r_(-28,-194,56,34,'#ffe07a',6,3)+p('M-36 -194L0 -226L36 -194z','#e8483e',6);
// --- bối cảnh
const LVX=250,LRX=1030;
function wind2(t,n=90){snowf(t,n,900);ice(t,6)}
// toàn cảnh hai tháp. lv/lr: đèn sáng, lf: tháp robot cháy bằng lửa
function land(t,o={}){const tod=o.tod||'night';steppe(t,{tod,snow:SN(o)});G(SN(o)?SODS:SOD,LVX-150,520,.52);const P=[[LRX+110,512,.42],[LRX+200,524,.45],[LRX-110,520,.42]];if(o.tilt)P.forEach(([x,y,s])=>G(PANELT(SN(o)),x,y,s));else panels(P,o.pd??(SN(o)?2:0));if(o.turb)turb(LRX-210,530,.75,t,1);
 if(tod==='night')nite(o.dk??.62);if(tod==='storm')tint('#7a86b0',.6);
 towV(LVX,560,.72,t,{lit:o.lv,lamp:o.lamp});towR(LRX,560,.72,t,{lit:o.lr,fire:o.lf});}
function vcamp(t,o={}){const tod=o.tod||'day';steppe(t,{tod,snow:SN(o)});if(o.hut!==0)G(SN(o)?SODS:SOD,1050,560,1.15);if(tod==='night')nite(o.dk??.5);if(o.tow!==0)towV(o.tx||230,640,1.12,t,{lit:o.lit,brk:o.brk,lamp:o.lamp})}
function rcamp(t,o={}){const tod=o.tod||'day';steppe(t,{tod,snow:SN(o)});const L=[[760,520,.9],[980,540,1],[1190,524,.92]];if(o.pn!==0){if(o.tilt)L.forEach(([x,y,s])=>G(PANELT(SN(o)),x,y,s));else panels(L,o.pd??(SN(o)?2:0))}if(o.turb)turb(560,560,1.1,t,1);if(tod==='night')nite(o.dk??.5);if(o.tow!==0)towR(o.tx||230,640,1.05,t,{lit:o.lit,fire:o.lf,snow:SN(o)})}
// nhà Vy bên trong
function vin(t,o={}){full('#a8845a');for(let i=0;i<6;i++)D(l(`M-20 ${60+i*84}H1300`,5,'#7d5e3c',.7));for(let i=0;i<30;i++)D(l(`M${(i*97)%1300} ${60+(i%6)*84}v84`,5,'#7d5e3c',.55));D(p('M-20 540H1300V760H-20z','#7a5a4a',8));if(o.win!==0){D(r_(880,120,260,220,o.tod==='day'?'#8fd4f4':'#26325e',11,10));if(o.tod!=='day'){X.save();X.beginPath();X.rect(886,126,248,208);X.clip();D(p('M860 300Q1000 270 1160 296V360H860z',SN(o)?'#8fa4c8':'#3a5a4a',5));on(1040,300,.24,0,()=>D(TOWR));if(o.lr)le(1040,200,.4);if(SN(o)){X.fillStyle='#fff';for(let i=0;i<24;i++)X.fillRect(886+((rn(i)*260-t*160*(.5+rn(i+4)))%260+260)%260,126+((rn(i+9)*210+t*90)%210),5,5)}X.restore()}D(l('M1010 120V340M880 230H1140',9))}}
// bàn thắng: bộ nhớ của Số Một
function logp(t,a,L,o={}){full('#101725');X.save();X.globalAlpha=.25;for(let i=0;i<18;i++)D(l(`M0 ${i*42}H1280`,2,'#2f4a6e'));X.restore();D(r_(90,110,1100,500,'#16213a',8,30)+r_(90,110,1100,74,'#24406a',8,30)+c_(136,147,12,'#ff5a4a',0)+c_(172,147,12,'#ffd23f',0)+c_(208,147,12,'#3fcf5a',0));T('BỘ NHỚ SỐ MỘT',640,162,40,'#fff',{sw:0});let u=max(0,t-a)*26;L.forEach((s,i)=>{const n=cl(fl(u),0,s.length);u-=s.length;if(n>0)T('> '+s.slice(0,n)+(n<s.length&&fl(t*6)%2?'_':''),150,300+i*100,o.sz||62,i===L.length-1&&o.hl?'#ffd62e':'#8fe6ff',{sw:0,al:'left'})})}
// điểm: số đêm tắt đèn
const VCL='#e07a2a',RCL='#22809a';
function score(t,a,v,r,b,o={}){split(t);T('SỐ ĐÊM TẮT ĐÈN',640,74,62,'#fff',{k:pop(t,.05)});T('ít hơn là thắng',640,118,34,'#ffd62e',{sw:8,w:700});label('ĐÈN CỦA VY',320,186,VCL,46);label('ĐÈN CỦA ROBOT',960,186,RCL,46);const F=(x,p0,p1,at,win)=>{const c=at==null||t<at?p0:fl(lerp(p0,p1,eo(sg(t,at,at+.6)))+.5);T(''+c,x,372,180,'#ffd62e',{k:at!=null&&t>=at&&p0!==p1?1+.12*(1-sg(t,at,at+.3)):1});T('ĐÊM',x,434,54,'#fff')};F(320,o.pv??v,v,a);F(960,o.pr??r,r,b);
 C(o.w?VYW:VY,320,950,1.15,t,{expr:o.ve||'normal',sh:0});R(R1,840,1010,1.05,t,{eye:o.re});R(R7,1130,930,1.05,t,{eye:o.re,flip:1})}
const VY={hair:'ponytail',hairC:'#3a2014',face:'round',eyes:'big',eyeSize:1.08,outfit:'overalls',shirt:'#ff9a4a',pants:'#3f6fae',headband:'#ffd23f',seed:12,blush:true};
const VYW={...VY,outfit:'fur',shirt:'#d8c4a0',patternC:'#b89a70',details:['collar'],pants:'#5a4632',scarf:'#e8483e'};
const VB={...VY,marks:['bandaid']};
const typ=(s,x,y,sz,c,t,a,v=18,o={})=>{const n=fl(max(0,t-a)*v);if(n>0)T(s.slice(0,n),x,y,sz,c,o)};

// bụi mù: khối mềm không viền
function dustc(t,u,c,v){for(let i=0;i<34;i++){const x=((i*113+t*v*(.7+.6*rn(i)))%1900)-300;D(e_(0,0,1,1,c,0));X.save();X.globalAlpha=.42*u;X.fillStyle=c;X.beginPath();X.ellipse(x,60+(i*97)%660,190+90*rn(i+4),60+40*rn(i+8),0,0,7);X.fill();X.restore()}for(let i=0;i<16;i++){X.globalAlpha=.6*u;D(l(`M${fl(-300+((t*v*1.5+i*230)%1900))} ${60+i*42}q60 -18 120 0t120 0`,6,'#fff3d8'));X.globalAlpha=1}}
const KETTLE=l('M-50 -110Q0 -190 50 -110',18)+l('M-50 -110Q0 -190 50 -110',8,'#59616b')+p('M58 -70L108 -124L122 -108L76 -36z','#e8583a',7)+p('M-74 0Q-86 -90 -44 -110H44Q86 -90 74 0z','#e8583a',8)+l('M-50 -110H50',7)+c_(0,-120,9,'#ffd23f',5)+l('M-50 -30q-4 -40 14 -60',7,'#fff',.6);
return {
 RC,RA,EY,reye,PNLB,RSTR,R1,R7,rdef,R,RM,rcrowd,RV,CLAW,claw,LADR,TOWV,SLAMP,lamp,lt,le,towV,BULBI,TOWR,FAN,fan,turb,towR,PANEL,PANELT,panels,SHEEPB,
 SHEEPH,sheep,MOUSE,CELL,MOTOR,PILLOW,candle,NAIL,BOOKO,WRENCH,MBIKE,ROVER,BRKB,HLBONE,SLING,LHOUSE,LVX,LRX,wind2,land,vcamp,rcamp,vin,logp,VCL,RCL,
 score,VY,VYW,VB,typ,dustc,KETTLE};
});
