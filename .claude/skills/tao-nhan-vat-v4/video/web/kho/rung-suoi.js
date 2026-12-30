// Rừng suối, bập bênh khổng lồ, bàn nhậu, phòng gym
KhoHinh.them('rung-suoi','Rừng suối, bập bênh khổng lồ, bàn nhậu, phòng gym',()=>{
const GYC='#2458b8',NHC='#d0641a';
const kg9=v=>(''+v).replace(/\B(?=(\d{3})+$)/g,'.');
// _arm: bắp tay (cỡ), _bel: bụng bia, _abs: số múi (áo cởi)
{const c9=chStr;chStr=(d,o)=>{const{_arm,_bel,_abs,...q}=d;let s=c9(q,o);const kx={stout:1.32,slim:.82,broad:1.12,child:.88}[q.build]||1,dy=q.build==='stout'?10:q.build==='broad'?-16:0,sk=q.skin||'#f7d8c0';
 if(_bel)s+=p(`M${fl(-66*kx)} -118Q${fl(-88*kx)} ${-50} ${fl(-52*kx)} -30Q0 ${-12} ${fl(56*kx)} -30Q${fl(92*kx)} -50 ${fl(70*kx)} -118`,q.shirt,6.5)+l(`M-14 -52q10 8 20 0`,5,K,.6)+l(`M${fl(-46*kx)} -92Q${fl(-56*kx)} -66 ${fl(-44*kx)} -50`,6,'#fff',.35);
 if(_abs){s+=l(`M-52 ${-172+dy}Q-26 ${-150+dy} 2 ${-168+dy}Q30 ${-150+dy} 58 ${-172+dy}`,5.5,K,.7);const r=_abs/2;for(let i=0;i<3;i++){const y=-140+i*32+dy;const v=i<r?1:.16;s+=`<g opacity="${v}">${r_(-28,y,28,26,sk,4.5,8)+r_(4,y,28,26,sk,4.5,8)}</g>`}}
 if(_arm&&(!o.pose||o.pose==='idle')){const a=_arm;for(const m of[-1,1]){const x=m*78*kx+4,y=-176+dy;s+=p(`M${fl(x-m*14*a)} ${y-26*a|0}Q${fl(x+m*34*a)} ${fl(y-34*a)} ${fl(x+m*36*a)} ${fl(y+12)}Q${fl(x+m*40*a)} ${fl(y+44)} ${fl(x+m*22*a)} ${y+84}L${fl(x-m*6*a)} ${y+84}Q${fl(x-m*4)} ${y+40} ${fl(x-m*16*a)} ${y+18}z`,sk,6.5)+l(`M${fl(x+m*4*a)} ${y+18}q${fl(m*12*a)} 12 ${fl(m*26*a)} -2`,4.5,K,.55)+c_(fl(x+m*9*a),y+90,fl(13+4*a),sk,6)}}
 return s}}
const zVU={hair:'undercut',hairC:'#1c1614',face:'square',build:'broad',brows:'thick',outfit:'tee',shirt:'#2f6fe0',trim:'#fff',pants:'#22283c',headband:'#ffffff',skin:'#e6b08a',seed:21,_arm:1.15};
const zVU2={...zVU,build:'normal',_arm:.85},zVU3={...zVU,build:'slim',_arm:.55,marks:['stubble']};
const zVUB={...zVU,outfit:'tee',shirt:'#e6b08a',trim:'#e6b08a',details:['plain'],_abs:6};
const zNG={hair:'ponytail',hairC:'#2a1a1e',face:'round',eyes:'big',eyeSize:1.12,outfit:'tee',shirt:'#ff5a7a',trim:'#fff',pants:'#2a2e44',headband:'#ffd23f',skin:'#f2cba8',seed:12,_arm:.75},zNG2={...zNG,_arm:.55};
const zTE={hair:'bowl',hairC:'#3a2114',face:'round',build:'slim',eyes:'big',eyeSize:1.2,marks:['freckles'],outfit:'tee',shirt:'#8fd04f',trim:'#fff',pants:'#3a4468',blush:true,skin:'#f7d8c0',seed:16,_arm:.42};
const zPI={hair:'messy',hairC:'#2a1a14',face:'chubby',build:'stout',eyes:'big',outfit:'tee',shirt:'#f0862a',trim:'#fff',pants:'#4a3a2c',blush:true,skin:'#f2b894',seed:9,_bel:1},zPI2={...zPI,build:'normal',skin:'#f2cba8',_bel:0};
const zSU={hair:'bun',hairC:'#2a1a14',face:'round',eyes:'lash',brows:'thick',marks:['earring'],outfit:'ao',pattern:'flowers',patternC:'#ffe0a8',shirt:'#c23a5a',trim:'#8a2440',pants:'#3a2e3a',details:['apron'],skin:'#eec09a',seed:17};
const zHI={hair:'crew',hairC:'#e4e0d8',face:'oval',brows:'thick',mustache:true,mustacheC:'#e4e0d8',marks:['wrinkles','browsWhite'],outfit:'shirt',shirt:'#b98a4a',trim:'#8a5f2c',pants:'#4a4038',skin:'#d8a078',seed:31},zHI2={...zHI,build:'slim',shirt:'#a98452'},zHIS={...zHI,build:'normal',shirt:'#fbfbf8',trim:'#c8d0dc',details:['buttons','pocket']};
const vu=(x,y,s,t,o)=>C(SZ==='late'?zVU3:SZ==='mid'?zVU2:zVU,x,y,s,t,o),ng=(x,y,s,t,o)=>C(SZ==='late'?zNG2:zNG,x,y,s,t,o),te=(x,y,s,t,o)=>C(zTE,x,y,s,t,o),phi=(x,y,s,t,o)=>C(SZ==='day'?zPI:zPI2,x,y,s,t,o),su=(x,y,s,t,o)=>C(zSU,x,y,s,t,o),ha=(x,y,s,t,o)=>C(SZ==='late'?zHI2:zHI,x,y,s,t,o);
const h9=['short','undercut','crew','ponytail','spikyUp','bald','sidePart','bun','messy','bob'];
// old=true: nhậu (cam, vàng, đỏ mặt); false: gym (xanh, áo thun, bắp tay)
function damDong(old,k){const h=h9[(k*7)%10],w=['ponytail','bun','bob'].includes(h),g_=k%8===3,L=SZ==='late',M_=SZ==='mid';
 if(old){const bl=!L&&!w&&k%3===0;return{hair:h,hairC:g_?'#cfcac0':['#2a1a14','#1c1614','#4a2c18'][k%3],shirt:['#f0862a','#ffc23a','#d9573a','#e8a05a','#c8803a','#f7d06a'][(k*5)%6],trim:'#fff',pants:['#4a3a2c','#3a3a44','#5a4636'][k%3],skin:SZ==='day'?['#f2b894','#e8a888','#dba07c'][k%3]:SK[(k*7)%4],outfit:w?'blouse':['tee','shirt','ao','tee'][k%4],pattern:k%5===0?'flowers':k%5===2?'stripes':undefined,patternC:'#fff3c0',build:L?['normal','normal','slim','stout'][k%4]:w?'normal':['stout','normal','stout'][k%3],mustache:!w&&k%4===1,marks:g_?['wrinkles']:k%5===1?['stubble']:[],blush:true,seed:k,_bel:bl?1:0}}
 return{hair:h,hairC:['#2a1a14','#1c1614','#4a2c18'][k%3],shirt:['#2f6fe0','#26b0a0','#2c3350','#5a8af0','#eef2f8','#4a5ad0'][(k*5)%6],trim:['#fff','#ffd23f'][k%2],pants:['#22283c','#2c3450'][k%2],skin:SK[(k*7)%4],outfit:'tee',build:w?'normal':L?['slim','normal','slim'][k%3]:M_?['normal','broad'][k%2]:'broad',headband:k%4===1?['#ffd23f','#ff5a7a','#ffffff'][k%3]:undefined,marks:L&&k%4===0?['stubble']:[],seed:k,_arm:w?.7:L?.55:M_?.85:1.1}}
const Gs=(r,t,o)=>crowd(false,r,t,o),Ns=(r,t,o)=>crowd(true,r,t,o);
const rG=t=>rays('#2458b8','#2c64c8',t),rN9=t=>rays('#cc661c','#d97226',t),rK=t=>rays('#2a7a4a','#338856',t);
function spl(t){halfB(t,()=>rays('#2458b8','#2c64c8',t,320,420),()=>rays('#cc661c','#d97226',-t,960,420))}
// --- bập bênh. a: góc (âm = đầu trái, phe gym, chạm đất)
const VAN9=p('M-600 -18H600V18H-600z','#b5793a',9)+l('M-560 -4H-120M40 -4H540M-440 8H-200M160 8H420',4,K,.35)+[-560,-300,300,560].map(x=>r_(x-9,-22,18,44,'#e8d3a4',5,3)).join(''),TRU9=p('M-92 0L-30 -112Q0 -132 30 -112L92 0z','#8f9aa8',9)+f('M10 -120Q24 -118 30 -112L92 0H40z',K,.15)+l('M-44 -30L-20 -70M20 -24l14 -20',5,K,.35);
function bb(t,a,o={}){const{x=640,y=640,s=1,gn=9,nn=9,ge,ne,ga='idle',na='idle',ex}=o;on(x,y,s,0,()=>{on(0,-124,1,a,()=>{const S=.36;if(gn)Gs([[-16,-600,-50,gn,S]],t,{ex:ge,a:ga});if(nn)Ns([[-16,50,600,nn,S]],t,{ex:ne,a:na,flip:true,k0:3});D(VAN9);if(gn&&o.fr!==0)Gs([[8,-590,-70,gn-1,S*1.12]],t,{ex:ge,a:ga,k0:20});if(nn&&o.fr!==0)Ns([[8,70,590,nn-1,S*1.12]],t,{ex:ne,a:na,flip:true,k0:26});ex&&ex()});G(TRU9,0,0,1)})}
function rg(t,o={}){jungle(t,{path:o.path??1,...o})}
// trại: w 0 gym, 1 nhậu
function trg(t,w,o={}){rg(t,o);const c=w?['#e8823a','#f0a83a']:['#3f74d8','#3aa0b8'];const ng_=o.tod==='night';const d=()=>{if(o.lu!==0)for(const[x,y,k,i]of[[170,560,.8,0],[430,536,.6,1],[850,536,.6,1],[1110,560,.8,0]])G(LEUT(c[i]),x,y,k);if(!o.bare){if(w){G(HUv,1010,570,.55);G(HUv,300,560,.4)}else{on(300,566,.6,0,()=>D(TAD9))}}};d();if(ng_){X.save();X.globalAlpha=.0;X.restore()}}
const TAD9=l('M-130 -40H130',18)+l('M-130 -40H130',8,'#b5834f')+[-120,120].map(x=>e_(x,-40,34,46,'#a4abb6',8)+e_(x,-40,12,16,'#7a828e',5)).join('');
const HUv=p('M-40 -150H40L46 -128Q100 -100 92 -40Q84 4 40 8H-40Q-84 4 -92 -40Q-100 -100 -46 -128z','#a8623a',8)+p('M-50 -166H50V-146H-50z','#c9824f',7)+l('M-84 -62Q0 -44 84 -62M-80 -36Q0 -18 80 -36',5,'#7a4224')+l('M-64 -92Q-74 -70 -68 -50',7,'#fff',.35);
const qh9=(w,t,o={})=>{const F=w?Ns:Gs,q={a:o.a||'idle',ex:o.ex},fx=o.fx||640,fy=o.fy||640;F([[fy-56,fx-440,fx+440,o.n||9,.46]],t,q);if(o.m!==0)o.m?o.m():fire(fx,fy+6,1.4,t);if(o.fr!==0){F([[fy+90,fx-570,fx-170,4,.66]],t,{...q,k0:20});F([[fy+90,fx+170,fx+570,4,.66]],t,{...q,k0:30,flip:true})}};
// --- đạo cụ
const KMI=p('M-90 -6Q-80 -34 -20 -30Q50 -30 96 -4Q104 6 90 10Q30 32 -30 26Q-84 22 -90 -6z','#8a5a34',8)+l('M-50 -20l6 16M-10 -26l4 14M36 -20l-4 14',5,K,.5)+e_(-88,0,8,13,'#fff3e0',5);
const KMIB=p('M-60 -8Q-50 -26 0 -24Q50 -24 64 -2Q50 22 0 20Q-54 20 -60 -8z','#fbf3df',7)+l('M-36 -4H34',4,K,.3);
const GOI9=p('M-104 -10Q-90 -46 0 -48Q90 -46 104 -10Q92 34 0 38Q-92 34 -104 -10z','#4f9f3f',8)+l('M-92 -8Q0 -24 92 -8M-60 -36Q-54 0 -62 26M60 -36Q54 0 62 26',5,'#357a2c')+l('M-24 -48V38M24 -48V38',10)+l('M-24 -48V38M24 -48V38',5,'#e8d3a4');
const GOIM=p('M-130 0Q-120 -44 0 -46Q120 -44 130 0Q110 42 0 44Q-110 42 -130 0z','#5fae48',8)+l('M-116 0Q0 -14 116 0',4,'#357a2c')+`<g transform="translate(0 -8) scale(.95)">${CACA.replace('#f0a04a','#d8863a')}</g>`+l('M-30 -30l10 12M-6 -32l10 12M18 -26l8 10',5,'#7a3f1a');
const CAN9=p('M-90 0L-76 -60H76L90 0z','#dfe5ea',8)+r_(-52,-48,104,36,'#1c2436',5,6)+p('M-100 -76H100V-60H-100z','#b8c4d2',7);
const HCV=l('M-34 -96L0 -20L34 -96',18)+l('M-34 -96L0 -20L34 -96',10,'#e8382f')+c_(0,18,42,'#ffd23f',8)+c_(0,18,29,'#ffe88a',4)+`<g transform="translate(0 20) scale(.9)">${STAR.replace('#ffd23f','#f0a020')}</g>`;
const BIA9=p('M-26 0V-104Q-26 -130 -11 -146V-186H11V-146Q26 -130 26 -104V0z','#8a4a1e',7)+p('M-26 -90H26V-36H-26z','#ffd23f',6)+l('M-16 -110V-14',5,'#fff',.4);const NAP9=p('M-22 -12H22L26 8L18 2L10 10L0 2L-10 10L-18 2L-26 8z','#e8382f',5);
const COC9=p('M-46 -120H46L36 0H-36z','#fff',8,'fill-opacity=".45"')+f('M-42 -92H42L33 -6H-33z','#c8803a',.9)+r_(-24,-96,26,24,'#eefaff',4,5)+r_(4,-82,24,24,'#eefaff',4,5)+l('M-28 -104L-22 -24',6,'#fff',.8);
const BDA9=(u,c,lb)=>`<g transform="translate(0 ${fl(u*26)}) scale(1 ${1-u*.22})">${r_(-62,-90,124,176,'#3a4152',10,16)+[-54,-18,18,54].map(y=>l(`M-38 ${y}H38`,9,c)).join('')}</g>`;
const MO9=p('M-86 -10Q-96 -66 -40 -70Q-6 -100 40 -74Q96 -70 88 -14Q92 46 34 52Q-20 74 -56 48Q-98 40 -86 -10z','#ffe08a',9)+c_(-24,-8,8,K,0)+c_(26,-8,8,K,0)+l('M-14 14Q2 28 18 14',7)+f('M-60 -42q20 -16 40 -10q-26 10 -30 26z','#fff',.7);
const CO9=p('M-110 0Q-70 -26 -50 -44Q0 -84 50 -44Q70 -26 110 0Q70 26 50 44Q0 78 -50 44Q-70 26 -110 0z','#d8483e',9)+l('M-60 -14Q0 -44 60 -14M-60 14Q0 40 60 14M-70 0H70',5,'#fff',.45)+c_(-18,-6,7,K,0)+c_(22,-6,7,K,0)+l('M-10 16Q2 6 14 16',6);
const GAN9=p('M-120 -40Q-60 -90 40 -74Q130 -60 126 -20Q110 6 60 10Q30 60 -40 74Q-120 70 -128 10Q-130 -20 -120 -40z','#b5483a',9)+l('M30 -70Q20 -20 40 8',6,K,.4)+f('M-100 -34q30 -26 70 -24q-50 14 -56 40z','#fff',.4);
const THN9=p('M20 -80Q-60 -84 -64 0Q-60 84 20 80Q60 70 44 34Q24 10 24 0Q24 -10 44 -34Q60 -70 20 -80z','#c8544a',9)+l('M30 0Q60 4 60 50V90',14)+l('M30 0Q60 4 60 50V90',6,'#ffd75a');
const PHO9=p('M-120 -30H120Q110 50 40 60H-40Q-110 50 -120 -30z','#fff',9)+e_(0,-30,120,28,'#f0c878',8)+l('M-70 -34q14 -12 28 0t28 0M10 -26q14 -12 28 0t28 0',6,'#fff')+e_(-30,-32,22,8,'#a8583a',4)+e_(26,-38,20,7,'#a8583a',4)+l('M-6 -44l10 8M56 -34l10 -8M-80 -26l10 -6',6,'#3f9a45')+l('M-90 10Q0 30 90 10',6,'#2f6fb0');
const TRAU=COW.replace(/#a86a44/g,'#5a6270').replace(/#7a4a30/g,'#3a4250').replace(/#9a6240/g,'#4a5260').replace('#f6e8d6','#6a7280').replace('#f2c4b0','#8a92a0');
const BDM=p('M-30 60V-60H30V60z','#2a2f3a',8)+l('M-18 -60V-120',9)+r_(-18,-44,36,30,'#8fe08a',4,4)+[0,16,32].map(y=>l(`M-16 ${y}H16`,5,'#8a94a6')).join('');
const HTH=p('M-90 -60H90V60H-90z','#fff',9)+f('M-16 -40H16V-16H40V16H16V40H-16V16H-40V-16H-16z','#e8382f')+l('M-34 -60V-84H34V-60',9);
const ROT9=p('M-16 -40Q-30 20 0 60Q30 20 16 -40z','#e8b070',6);
const OC9=p('M-46 20Q-54 -36 0 -44Q50 -40 48 6Q46 30 10 30Q-20 30 -18 4Q-14 -16 6 -14Q20 -10 16 4','#8a7a5a',7)+e_(-30,24,26,10,'#c9b48a',5);
const MANG=p('M-40 20L0 -100L40 20Q0 36 -40 20z','#c9a45a',8)+l('M-28 -10L6 -84M-34 12L20 -50M-10 24L32 -10',5,K,.45);
const RAU9=[-40,-14,14,40].map(a=>`<g transform="rotate(${a})">${p('M-4 20Q-30 -50 0 -90Q30 -50 4 20z','#5fc04a',6)+l('M0 16V-70',4,K,.4)}</g>`).join('')+l('M-24 22H24',12,'#e8483e');
// ông mặt trời mọc giữa rừng
const moc=(t,u)=>{const x=640,y=lerp(560,300,u);glow(x,y,380,.8,'255,200,110');D(c_(x,fl(y),84,'#ffd84a',8))};
// suối giữa hai trại; người bên kia bờ w
function suoi9(t,o={}){riverF(t,{deb:0,v:70,...o})}
// --- cái hố: thân cây chặn ngang miệng. up: nhấc (px), w: mực nước 0..1
const CAYN=(n=1)=>p('M-640 -62H640V62H-640z','#8a6648',10)+l('M-600 -30H-240M-160 -8H220M300 -34H600M-520 22H-120M60 30H460',6,K,.4)+f('M-640 24H640V62H-640z',K,.15);
function ho9(t,o={}){const w=o.w??.3,up=o.up||0;rg(t,{path:0,rain:1,tod:'night',dk:.5});D(p('M-40 380Q200 366 470 382V760H-40zM810 382Q1080 366 1320 380V760H810z','#6a4c38',9)+p('M-40 380Q200 366 470 382V410Q200 396 -40 412zM810 382Q1080 366 1320 380V412Q1080 396 810 410z','#4a7a48',8)+p('M462 384H818V760H462z','#33241f',9)+l('M480 470l20 14M790 520l-22 18M484 600l24 -8M796 640l-20 -10',7,'#5a4034'));
 X.save();X.beginPath();X.rect(468,-200,344,960);X.clip();if(o.who!==0){const y=o.vy??742;(o.fn||vu)(640,y,o.vs||.86,t,{expr:o.ex||'scared',talk:o.talk,pose:o.pose})}const y=lerp(730,470,w);X.globalAlpha=.8;D(p(`M440 ${fl(y+5*sin(t*3))}Q550 ${fl(y-12+6*sin(t*2.4))} 640 ${fl(y)}T840 ${fl(y-5*sin(t*3))}V800H440z`,'#4a86b8',7));X.globalAlpha=1;X.restore();if(o.log!==0)on(640,330-up,1,(o.lr||0)+(o.rung?1.1*sin(t*40):0),()=>D(CAYN()));rain(t,90,.5,-.14)}
// --- đòn bẩy nhìn ngang: thân cây cắt ngang bên trái, bập bênh kê trên tảng đá. u 0..1 nhấc
const VONG=c_(0,0,96,'#8a6648',11)+c_(0,0,78,'#d9ab72',5)+[56,36,16].map(r=>`<circle cx="0" cy="0" r="${r}" fill="none" stroke="#a8743f" stroke-width="6"/>`).join('');
function db9(t,u,o={}){const a=lerp(-9,4,u);rg(t,{path:0,rain:o.rain??1,tod:o.tod??'night',dk:.5});D(p('M-40 610H96V800H-40zM300 610Q700 596 1320 610V800H300z','#6a4c38',9)+p('M-40 610H96V640H-40zM300 610Q700 596 1320 610V640Q700 626 300 640z','#4a7a48',8)+f('M100 612H296V800H100z','#33241f'));
 X.save();X.beginPath();X.rect(100,300,196,500);X.clip();vu(198,o.vy??830,.62,t,{expr:o.vx||'scared'});D(p(`M80 ${fl(660+4*sin(t*3))}Q200 ${fl(650+5*sin(t*2.6))} 320 ${fl(660-4*sin(t*3))}V820H80z`,'#4a86b8',6));X.restore();
 const px=400,py=560;const th=a*PI/180,tx=px-200*cos(th),ty=py-200*sin(th);on(px,py,1,a,()=>{o.ppl&&o.ppl();D(p('M-250 -16H880V16H-250z','#b5793a',9)+l('M-160 -4H100M200 -4H700',4,K,.35));o.ppl2&&o.ppl2()});on(tx,ty-108,1,(o.rung?2*sin(t*38):0)-u*16,()=>D(VONG));G(ROCKB,px,622,.32);if((o.rain??1))rain(t,90,.5,-.14)}
// --- sân khấu thi thể hình
function skh(t,on_=1){full('#2a2038');bake('skh',()=>{D(p('M-20 560H1300V760H-20z','#6a4a3a',9)+l('M-20 600H1300M-20 660H1300',5,K,.3));for(let i=0;i<6;i++){D(p(`M${-20+i*40} -10Q${10+i*40} 300 ${-24+i*40} 566H${20+i*40}Q${44+i*40} 300 ${20+i*40} -10z`,i%2?'#a82a3c':'#c83a4a',6));D(p(`M${1300-i*40} -10Q${1270-i*40} 300 ${1304-i*40} 566H${1260-i*40}Q${1236-i*40} 300 ${1260-i*40} -10z`,i%2?'#a82a3c':'#c83a4a',6))}});if(on_)for(const[x,x2]of[[420,520],[860,760]]){X.save();X.globalAlpha=.3*on_;X.fillStyle='#fff3b0';X.beginPath();X.moveTo(x-20,-10);X.lineTo(x+20,-10);X.lineTo(x2+170,620);X.lineTo(x2-170,620);X.fill();X.restore()}}
// hàng ghế khán giả
const GHE9=c=>r_(-62,-150,124,130,c,8,18)+r_(-74,-44,148,40,c,8,12);
// --- bảng cân
function diem9(t,o){spl(t);const u=o.at==null?1:eo(sg(t,o.at,o.at+.9));[[320,o.a,o.pa??o.a,'PHE GYM',GYC,t0(o.t1)],[960,o.b,o.pb??o.b,'PHE NHẬU',NHC,t0(o.t2)]].forEach(([x,n,p0,nm,c,at])=>{label(nm,x,76,c,54,{k:pop(t,.05)});if(t>=at)T(kg9(fl(lerp(p0,n,u)+.5)),x,240,140,YE,{k:pop(t,at),sw:26});if(t>=at)T('KG',x,310,48,'#fff',{k:pop(t,at)})});bb(t,o.ang??lerp(o.a0||0,o.a1||0,u),{y:716,s:.88,fr:0,ge:o.ge,ne:o.ne});if(o.w!=null){}}
const t0=v=>v??.1;
return {
 GYC,NHC,kg9,zVU,zVU2,zVU3,zVUB,zNG,zNG2,zTE,zPI,zPI2,zSU,zHI,zHI2,zHIS,vu,ng,te,phi,su,ha,h9,Gs,Ns,rG,rN9,rK,spl,VAN9,TRU9,bb,rg,trg,TAD9,HUv,qh9,KMI,
 KMIB,GOI9,GOIM,CAN9,HCV,BIA9,NAP9,COC9,BDA9,MO9,CO9,GAN9,THN9,PHO9,TRAU,BDM,HTH,ROT9,OC9,MANG,RAU9,moc,suoi9,CAYN,ho9,VONG,db9,skh,GHE9,diem9,t0,
 damDong};
});
