// Rừng thông, nhà gỗ, bẫy, tuyết
KhoHinh.them('rung-thong','Rừng thông, nhà gỗ, bẫy, tuyết',()=>{
const GC='#6a48d0',HC='#b5541f',RED='#e8281e',GRN='#2f9e4f',YE='#ffd62e';
// --- nhân vật
const ONG={hair:'crew',hairC:'#dcd8d0',hat:'beanie',hatC:'#4f6a34',face:'square',build:'broad',brows:'thick',marks:['wrinkles','browsWhite'],beard:'goatee',beardC:'#efece4',mustache:true,mustacheC:'#efece4',outfit:'shirt',pattern:'plaid',patternC:'#5a2e18',shirt:'#b5642f',trim:'#5a2e18',pants:'#4a4434',details:['pocket'],skin:'#e6b48c',seed:31};
const TEP={hair:'bob',hairC:'#2a1a2e',face:'round',eyes:'big',eyeSize:1.2,brows:'thin',outfit:'hoodie',shirt:'#f3c23a',trim:'#fff',pants:'#3a4468',blush:true,skin:'#f7d8c0',seed:12,_hp:'#38c6b0'};
const HOG={hair:'undercut',hairC:'#1c1614',face:'oval',brows:'thick',outfit:'hoodie',shirt:'#3f6fe0',trim:'#fff',pants:'#2a2e44',marks:['glasses'],skin:'#f2cba8',seed:21,_hp:'#e8382f'};
const KHA={hair:'messy',hairC:'#e08a3a',face:'chubby',build:'stout',eyes:'big',outfit:'tee',shirt:'#e85a9a',trim:'#fff',pants:'#3a3a5a',marks:['freckles'],blush:true,skin:'#f7d8c0',seed:6,_hp:'#8a5fd0'};
const PR=d=>({...d,_pr:1}),CO=d=>({...d,scarf:'#e8583a'});
const GSH=['#8a5fd0','#38b6a6','#f0483e','#4aa3e0','#ffb02e','#5a68d8','#e86aa0','#4fb050'];
function damDong(old,k){const[a,w]=VH[(k*5)%12],S=SZ==='snow';return{hair:a,hairC:['#2a1a14','#4a2c18','#1c1614','#6b3d1c','#5a4ab0','#c8553a'][(k*7)%6],shirt:GSH[(k*3)%8],trim:'#fff',pants:['#33364a','#2a2e44','#4a4a5a'][k%3],skin:SK[(k*7)%4],outfit:S?['puffer','hoodie'][k%2]:['hoodie','tee','hoodie','sweater'][k%4],build:k%4===0?'stout':k%4===1?'slim':'normal',marks:k%3===1?['glasses']:k%7===2?['freckles']:[],scarf:S&&k%2?['#e8583a','#ffd23f','#4aa3e0'][k%3]:undefined,seed:k,_hp:['#38c6b0','#e8382f','#ffd23f','#fff','#8a5fd0'][k%5],_pr:old?1:0}}
const HPR=f('M-31 -6Q-36 42 0 46Q38 42 33 -6Q28 -22 0 -22Q-26 -22 -31 -6z',RED)+l('M-24 -12L-36 -60M-8 -18L-11 -76M11 -18L14 -74M26 -10L40 -56M28 22L60 -8',18,RED);
const HPH=(y,c,m)=>l(`M${6*m-98} ${y-8}Q${6*m-104} ${y-128} ${6*m} ${y-130}Q${6*m+104} ${y-128} ${6*m+98} ${y-8}`,21)+l(`M${6*m-98} ${y-8}Q${6*m-104} ${y-128} ${6*m} ${y-130}Q${6*m+104} ${y-128} ${6*m+98} ${y-8}`,10,c)+r_(6*m-118,y-32,34,66,c,6.5,15)+r_(6*m+84,y-32,34,66,c,6.5,15);
const LFS=[[-60,-60,-30],[-46,-120,20],[50,-150,-20],[70,-90,40],[10,-60,10],[-20,-160,60],[66,-44,80],[-74,-96,-70],[24,-110,-50]].map(([x,y,r],i)=>g(p('M0 -26Q20 0 0 26Q-20 0 0 -26z',['#e08a3a','#c8602a','#e6b83a'][i%3],4.5)+l('M0 -18V22',2.5),x,y,1,r)).join('');
{const c0=chStr;chStr=(d,o)=>{const{_hp,_pr,_lf,...q}=d;let s=c0(q,o);const m=o.flip?-1:1;if(_hp)s+=HPH(FLAT.headY(q),_hp,m);if(_lf)s+=LFS;if(_pr)s+=`<g transform="translate(${4*m} -98) rotate(${(q.seed||0)%5*6-12}) scale(.5)">${HPR}</g>`;return s}}
// ông Sáu: o.h=[dx,dy,góc,cỡ] của bàn tay đỏ; o.h=0 bỏ găng
const RH=(x,y,s,r=0,fl_=false)=>on(x,y,1,0,()=>D(FLAT.hand(0,0,RED,r,fl_,s)));
function ong(x,y,s,t,o={}){const{h=[104,-96,10,1.35],stick,...q}=o,m=q.flip?-1:1;C(ONG,x,y,s,t,q);const run_=q._run?abs(sin((t*q._run+31)*PI*2))*22:0;const dx=(q._dx||0)+(q._shv?[0,-4,4,-3,4][fl(t*12)%5]*q._shv:0);on(x+dx*s,y-((q._bob||0)+run_)*s,s,(q._rot||0)+(q._run?m*5:0),()=>{if(stick)on(-112*m,0,1,0,()=>{D(l('M0 4V-300',17)+l('M0 4V-300',8,'#9a6a40'));D(FLAT.hand(0,-150,ONG.skin,0,m>0,1.25))});if(h)D(FLAT.hand(h[0]*m,h[1],RED,h[2]*m,m<0,h[3]))})}
// --- cây thông
const PIN=(a='#3f8a55',b='#2f7046',sn=0)=>p('M-17 0V-70H17V0z','#8a5a3a',6)+p('M-124 -44Q-60 -86 -42 -150H42Q60 -86 124 -44Q92 -28 62 -40Q30 -20 0 -38Q-30 -20 -62 -40Q-92 -28 -124 -44z',b,6)+p('M-98 -126Q-48 -166 -32 -220H32Q48 -166 98 -126Q70 -110 46 -122Q22 -104 0 -120Q-22 -104 -46 -122Q-70 -110 -98 -126z',a,6)+p('M-72 -202Q-28 -250 0 -322Q28 -250 72 -202Q48 -188 28 -198Q12 -184 0 -196Q-14 -184 -28 -198Q-48 -188 -72 -202z',a,6)+(sn?p('M-104 -60Q-66 -86 -52 -118Q0 -96 52 -118Q66 -86 104 -60Q70 -70 46 -58Q20 -78 -6 -60Q-40 -80 -66 -58Q-84 -68 -104 -60z','#fff',4)+p('M-80 -142Q-50 -166 -38 -192Q0 -176 38 -192Q50 -166 80 -142Q50 -152 30 -140Q0 -160 -28 -140Q-52 -152 -80 -142z','#fff',4)+p('M-50 -226Q-20 -264 0 -322Q20 -264 50 -226Q26 -236 8 -224Q-20 -238 -50 -226z','#fff',4):f('M0 -322Q28 -250 72 -202L46 -122L98 -126L62 -40L124 -44Q92 -28 62 -40Q30 -20 6 -38Q40 -180 0 -322z','#17324f',.13));
const FPI=c=>f('M0 0V-10H-64Q-26 -50 -20 -70H-46Q-16 -110 0 -170Q16 -110 46 -70H20Q26 -50 64 -10H0z',c);
const PCOL=[['#3f8a55','#2f7046'],['#4f9a5a','#3a7f4c'],['#357a55','#286045']];
const pine=(x,y,s,i=0,sn)=>G(PIN(...PCOL[i%3],(sn??(SZ==='snow'))?1:0),x,y,s);
const OAK=TREE.replace('#58b34f','#e8923a'),OAK2=TREE.replace('#58b34f','#d8662f');
// rừng: o.sx cuộn, o.tod, o.path, o.dk
function woods(t,o={}){const s=o.sx||0,sn=o.sn??(SZ==='snow'),ng=o.tod==='night';full(ng?lg('#2a3672','#6a7cc0',0,460):o.tod==='dusk'?lg('#f0905a','#ffdca4',0,460):sn?lg('#b8d4ea','#eef5fa',0,460):lg('#8fd0e4','#f3efc8',0,460));
 if(ng){for(let i=0;i<40;i++){X.globalAlpha=.4+.5*abs(sin(t*1.1+i));D(c_(fl(rn(i)*1280),fl(rn(i+90)*260),2.5,'#fffbe0',0));X.globalAlpha=1}if(o.moon!==0)D(c_(o.mx||1060,110,48,'#fff6d0',5)+c_((o.mx||1060)-14,100,9,'#e8d8a0',0)+c_((o.mx||1060)+14,124,7,'#e8d8a0',0))}
 const fc=ng?['#4a5a9a','#3c4a86']:sn?['#a8c4d4','#8fb0c4']:o.tod==='dusk'?['#d0906a','#a8705a']:['#a4cfa8','#7fb88c'];
 for(let i=0;i<17;i++)on(wrapx(i*104+30,s*.12),410,1.35+.5*rn(i),0,()=>D(FPI(fc[0])));for(let i=0;i<13;i++)on(wrapx(i*136,s*.25),440,1.7+.5*rn(i+9),0,()=>D(FPI(fc[1])));
 D(p('M-200 440Q200 412 520 434T1000 426T1500 438V900H-200z',sn?'#e2ecf5':'#b9b45a',6));
 for(let i=0;i<8;i++){const x=wrapx(i*220+(o.off||60),s*.55),y=486+(i%3)*8;if(!sn&&i%4===2)G(i%8===2?OAK:OAK2,x,y,1.55);else pine(x,y,.98+.24*rn(i+4),i,sn)}
 D(p('M-200 508Q320 480 700 502T1500 494V900H-200z',sn?'#f4f8fc':o.path?'#c9a46a':'#9aa648',6));
 if(sn)D(f('M-200 640Q300 600 760 640T1500 620V900H-200z','#dbe7f2'));else for(let i=0;i<12;i++)D(g(p('M0 -13Q10 0 0 13Q-10 0 0 -13z',['#e08a3a','#c8602a','#e6b83a'][i%3],3),fl(wrapx(i*148+20,s*1.15)),540+(i*53)%160,1,i*50));
 if(!sn&&!o.path)for(let i=0;i<6;i++)on(wrapx(i*290+90,s*1.15),590+(i%3)*50,.95,3*sin(t*1.6+i),()=>D(TUFT('#5f7a2a')));
 if(ng)tint('#7c8cd0',o.nk??.72);if(o.dk)tint('#6a7a9a',o.dk);if(o.snowf)snowf(t,o.snowf,60)}
// cây lớn cận cảnh để nấp
const TRK=(c='#8a5a3a')=>p('M-74 -760Q-60 -240 -84 -90Q-100 -30 -160 6L-86 -6L-50 16L0 -4L50 16L86 -6L160 8Q100 -34 90 -92Q62 -240 76 -760z',c,8)+f('M20 -760Q14 -240 40 -90L50 16L86 -6L160 8Q100 -34 90 -92Q62 -240 76 -760z','#17324f',.18)+l('M-40 -640v80M-30 -470v100M-44 -300v80M-54 -170v60M0 -560v70M10 -380v90M-6 -210v80',5,K,.35);
const BUB=p('M-300 10Q-350 -70 -270 -120Q-270 -210 -160 -200Q-90 -270 10 -226Q110 -270 180 -200Q290 -200 280 -110Q350 -60 300 10z','#5f8f3a',8)+f('M-300 10Q-120 -40 296 -30L300 10z','#17324f',.16)+l('M-190 -120q16 -20 34 0M-40 -160q16 -20 34 0M110 -130q16 -20 34 0M190 -70q16 -20 34 0M-110 -70q16 -20 34 0M30 -70q16 -20 34 0',6,K,.5);
// mắt trong bụi
const eyesB=(x,y,s,t,k)=>{const b=((t*.7+k*.37)%1)<.06;on(x,y,s,0,()=>D(b?l('M-22 0h16M6 0h16',6):c_(-14,0,13,'#fff',5)+c_(14,0,13,'#fff',5)+c_(-11,2,5.5,K,0)+c_(17,2,5.5,K,0)))};
// --- nhà gỗ
const CABE=(lit=1)=>p('M150 -300V-400H210V-260z','#8a8f9a',7)+p('M-230 0V-190H230V0z','#a86f3f',8)+l('M-230 -40H230M-230 -80H230M-230 -120H230M-230 -160H230',5,K,.4)+p('M-280 -180L0 -350L280 -180z','#6a4028',8)+p('M-50 0V-130H40V0z','#5a3520',7)+c_(24,-64,6,YE,3)+r_(90,-140,90,74,lit?'#ffe48a':'#5a6a8a',7,5)+l('M135 -140V-66M90 -103H180',5)+r_(-190,-140,90,74,lit?'#ffe48a':'#5a6a8a',7,5)+l('M-145 -140V-66M-190 -103H-100',5);
const CABS=p('M-292 -178L0 -362L292 -178Q250 -196 214 -174Q170 -206 124 -180Q70 -210 20 -182Q-40 -212 -90 -180Q-140 -206 -186 -176Q-240 -198 -292 -178z','#fff',7);
const cabE=(x,y,s,t,o={})=>{G(CABE(o.lit??1),x,y,s);if(SZ==='snow')G(CABS,x,y,s);smoke(x+180*s,y-410*s,1.1*s,t)};
function cabI(t,o={}){full('#c98f55');for(let i=0;i<8;i++)D(l(`M-20 ${i*70}H1300`,6,'#8a5a30',.7));D(p('M-20 540H1300V760H-20z','#8a5a38',8)+l('M-20 610H1300M180 540L100 740M500 540L470 740M800 540L830 740M1110 540L1190 740',4,K,.25));
 if(o.win!==0){const x=o.wx||300,y=250;D(r_(x-120,y-110,240,210,'#5a3520',8,8));X.save();X.beginPath();X.rect(x-104,y-94,208,178);X.clip();X.fillStyle=o.tod==='night'?'#33407a':SZ==='snow'?'#cfe0ee':'#a8dcec';X.fillRect(x-104,y-94,208,178);for(let i=0;i<4;i++)on(x-90+i*62,y+90,.8,0,()=>D(FPI(o.tod==='night'?'#26305c':SZ==='snow'?'#8fb0c4':'#7fb88c')));if(SZ==='snow')for(let i=0;i<14;i++)D(c_(fl(x-104+rn(i)*208),fl(y-94+((rn(i+5)*178+t*50)%178)),4,'#fff',0));X.restore();D(l(`M${x} ${y-94}V${y+84}M${x-104} ${y-6}H${x+104}`,8)+(''))}
 if(o.fire!==0){const x=o.fx||1070;D(p(`M${x-170} 560V230H${x+170}V560z`,'#9aa0aa',9)+l(`M${x-170} 300H${x-90}M${x+90} 340H${x+170}M${x-170} 430H${x-110}M${x+110} 450H${x+170}M${x-60} 230V270M${x+40} 230V260`,5,K,.4)+p(`M${x-110} 560V360Q${x} 290 ${x+110} 360V560z`,'#3a2620',8)+p(`M${x-190} 236V204H${x+190}V236z`,'#6a4028',8));fire(x,552,1.35,t);if(o.pot!==0){G(POTB,x,520,1.05);steam(x,404,1.2,t)}glow(x,480,430,.45)}}
const BOWW=p('M-40 -28H40Q38 12 0 14Q-38 12 -40 -28z','#c98f55',6)+e_(0,-28,40,10,'#e8c088',5);
const RIFL=p('M-190 -14H40V8H-190z','#5a606c',6)+p('M20 -20H90Q150 -10 210 4L216 44Q150 40 96 22H20z','#8a5a34',7)+l('M60 24q8 20 24 4',6);
const COBW=l('M0 0L70 6M0 0L50 50M0 0L6 70M34 3Q36 26 24 24Q26 34 3 34M60 5Q58 44 42 42Q40 60 5 60',3.5,'#fff',.9);
// --- hồ. o.cr nứt 0..1, o.hole 0..1 (hx,hy)
function hoS(t,o={}){const sn=1;full(lg('#a8c8e4','#eaf3fa',0,400));for(let i=0;i<17;i++)on(i*84-20,330,1.1+.5*rn(i),0,()=>D(FPI('#a0bccf')));for(let i=0;i<14;i++)on(i*102-10,346,1.35+.5*rn(i+9),0,()=>D(FPI('#7f9fb4')));
 D(p('M-60 344Q400 330 700 340T1360 336V800H-60z','#dcebf6',7)+f('M-60 420Q300 400 640 424T1360 410V470Q900 450 640 466T-60 460zM-60 560Q300 540 700 566T1360 550V600Q900 590 640 606T-60 600z','#fff',.9)+l('M140 400h90M520 390h120M980 402h100M300 510h110M860 520h140M1080 640h90',6,'#b4d2e6'));
 const x=o.hx||860,y=o.hy||520;if(o.cr){const u=o.cr;X.save();X.beginPath();X.ellipse(x,y,320*u,130*u,0,0,7);X.clip();const c=`M${x} ${y}l-90 -26l-60 14l-90 -30M${x} ${y}l100 -34l70 16l100 -26M${x} ${y}l-70 44l-70 6l-60 40M${x} ${y}l90 40l80 0l70 34M${x} ${y}l10 60l-20 40M${x} ${y}l-10 -50l20 -34M${x-90} ${y-26}l-20 -40M${x+100} ${y-34}l30 -34M${x+90} ${y+40}l-10 40`;D(l(c,11,'#3f7aa4')+l(c,4,'#bfe0f4'));X.restore()}
 if(o.hole){const u=o.hole;D(e_(x,y,fl(170*u),fl(62*u),'#2f6f9f',9)+e_(x+4,y+8,fl(144*u),fl(46*u),'#22557f',0));for(let i=0;i<5;i++){const a=i*1.35+.4;D(p(`M${fl(x+cos(a)*150*u-34)} ${fl(y+sin(a)*52*u+3*sin(t*3+i))}l30 -16l36 8l4 14l-34 10z`,'#f4fbff',5))}}
 if(o.shore!==0)D(p('M-60 660Q240 612 520 650T900 690T1360 678V800H-60z','#fff',8));}
// người dưới hố băng
function inHole(d,x,y,s,t,o={}){X.save();X.beginPath();X.rect(0,0,1280,y+10);X.clip();C(d,x,y+205*s+6*sin(t*4),s,t,{sh:0,...o});X.restore();D(l(`M${x-90*s} ${y+10}q22 -12 45 0t45 0t45 0t45 0`,8,'#bfe3f7'))}
// --- đạo cụ
const CROW=p('M-60 -10L-120 8L-66 14z','#2c3048',5)+p('M-70 0Q-60 -60 0 -56Q14 -92 50 -84Q80 -74 74 -44Q70 20 6 26Q-50 26 -70 0z','#3a4060',7)+p('M72 -66L112 -52L72 -44z','#ffb02e',5)+c_(46,-60,9,'#fff',4)+c_(48,-59,4,K,0)+p('M-50 -8Q-20 -40 24 -20Q10 16 -30 14z','#2c3048',5)+l('M-6 26V48M14 26V48',6);
const crow=(x,y,s,t,o={})=>on(x,y,s,o.fly?-8:4*sin(t*6+x),()=>{D(CROW);if(o.fly)on(-10,-20,1,0,()=>D(p('M-30 0Q-70 -90 -20 -130Q30 -90 34 0z','#2c3048',6)),1,sin(t*14+x))},o.f||1);
const BIRD=c=>p('M-46 0L-96 -12L-90 14L-44 14z',c,5)+p('M-54 4Q-50 -44 6 -48Q58 -48 58 -4Q54 40 4 40Q-46 40 -54 4z',c,6.5)+f('M-10 38Q30 40 50 8Q20 -4 -4 12z','#fff',.85)+p('M56 -14L82 -4L54 6z','#ffb02e',4.5)+c_(30,-14,8,K,0)+c_(33,-17,3,'#fff',0)+p('M-34 -6Q-10 -26 14 -4Q-4 20 -28 16z',K,0).replace(K,'#17324f').replace('/>',' opacity=".25"/>')+l('M-4 40V54M12 40V54',5);
const BCO=['#ffd23f','#4aa3e0','#f0683e','#8ad05a','#e86aa0'];
const bird=(x,y,s,t,i=0,o={})=>on(x,y-abs(sin(t*4+i*2))*5*s,s,0,()=>D(BIRD(BCO[i%5])),o.f||1);
const nota=(x,y,t,n=3,c='#fff')=>{for(let i=0;i<n;i++){const u=(t*.6+i/n)%1;on(x+40*u+16*sin(t*3+i),y-u*110,.7,10*sin(t*5+i),()=>D(NOTEM.replace(new RegExp(K,'g'),c)),1,1,1-u)}};
const WHS=p('M-70 -16H40Q84 -16 84 24Q80 62 40 62Q4 60 2 20H-70z','#c98f55',7)+c_(42,24,16,'#5a3520',5)+p('M-34 -16H-12V4H-34z','#5a3520',5)+l('M-60 -6H-44',5,'#fff',.6);
const WAT=p('M-34 -150H34V150H-34z','#3a3f5c',8)+r_(-70,-62,140,124,'#4a4f70',9,24)+r_(-52,-42,104,84,'#bfe6c8',6,8)+c_(80,0,9,'#8a90b0',5);
const wat=(x,y,s,txt,r=0)=>on(x,y,s,r,()=>{D(WAT);T(txt,0,txt.length>4?13:17,txt.length>4?37:46,K,{sw:0})});
const HCELL=(b)=>p('M-34 60V0Q-34 -20 0 -20Q34 -20 34 0V60z','#ff9db0',6)+(b?l('M-18 -18q-10 -20 -34 -18M0 -20q6 -20 30 -20M16 -18q22 -4 30 14',11)+l('M-18 -18q-10 -20 -34 -18M0 -20q6 -20 30 -20M16 -18q22 -4 30 14',5,'#a89aa8'):l('M-18 -18V-66M0 -20V-84M18 -18V-70',12)+l('M-18 -18V-66M0 -20V-84M18 -18V-70',6,'#fff3a8'));
const BOOM=p('M0 -120L26 -62L84 -90L66 -30L128 -6L70 26L92 84L30 62L0 122L-30 62L-92 84L-70 26L-128 -6L-66 -30L-84 -90L-26 -62z','#ff8a2a',8)+p('M0 -66L16 -32L50 -46L38 -14L70 0L38 16L48 48L16 34L0 66L-16 34L-48 48L-38 16L-70 0L-38 -14L-50 -46L-16 -32z','#ffe05a',0);
const BRK=p('M-250 -150Q-200 -176 -100 -160Q40 -180 180 -158Q250 -160 256 -120Q240 0 258 120Q240 164 160 152Q0 176 -140 154Q-240 166 -256 120Q-236 0 -250 -150z','#c98f55',9)+l('M-220 -120Q0 -140 220 -120M-226 -40Q-120 -60 -40 -40M60 60Q140 40 226 60M-220 110Q-60 90 60 112',5,'#8a5a30',.6);
const FTP=(c='#9fbcd4')=>`<path d="M-13 -8Q-17 -40 0 -42Q17 -40 13 -8Q10 2 0 2Q-10 2 -13 -8zM-10 12H10Q13 30 0 32Q-13 30 -10 12z" fill="${c}" stroke="#6f97b8" stroke-width="3.5"/>`+l('M-9 -30H9M-10 -20H10M-9 -10H9M-7 20H7',2.6,'#6f97b8');
const trail=(L,c)=>L.forEach(([x,y,r=0,s=1],i)=>on(x,y,s,r,()=>on(i%2?15:-15,0,1,0,()=>D(FTP(c)))));
const HAID=p('M-20 -70Q40 -90 50 -20Q54 40 20 66Q0 76 -8 56Q-2 30 -8 0Q-14 -30 -34 -40Q-44 -62 -20 -70z','#e8d3b8',8)+l('M-24 -66Q-70 -80 -76 -20Q-78 30 -56 44',9)+l('M-24 -66Q-70 -80 -76 -20Q-78 30 -56 44',4,'#bfe6f4')+c_(-54,52,15,'#fff',6)+c_(24,-10,8,'#5a6a8a',4);
const GPAD=p('M-90 -44Q0 -66 90 -44Q130 0 116 56Q96 84 60 40H-60Q-96 84 -116 56Q-130 0 -90 -44z','#4a4f70',8)+l('M-62 -24V12M-80 -6H-44',13)+l('M-62 -24V12M-80 -6H-44',6,'#fff')+c_(50,-14,9,'#e8382f',4)+c_(76,-2,9,'#ffd23f',4)+c_(52,12,9,'#38c6b0',4);
const MONI=p('M-30 110H30V160H-30zM-90 158H90V178H-90z','#3a3f5c',7)+r_(-230,-150,460,264,'#2a2e48',10,16)+r_(-208,-128,416,218,'#5a48b8',0,6);
const LOOT=p('M-150 0V-130H150V0z','#4a7a4a',9)+l('M-150 -44H150M-150 -88H150',5,K,.35)+p('M-40 -130H40V0H-40z',YE,7),LID=p('M-164 -130V-164H164V-130z','#5f9a5a',9);
const COAT=(pr=1)=>p('M-60 -190Q0 -160 60 -190L150 -150Q190 -40 196 110L132 120L112 -20V190H-112V-20L-132 120L-196 110Q-190 -40 -150 -150z','#f3c23a',10)+p('M-62 -192Q0 -236 62 -192Q30 -140 0 -136Q-30 -140 -62 -192z','#e0a82a',8)+l('M0 -136V190M-60 90h40M20 90h40M-112 150H112',6,K,.5)+(pr?`<g transform="translate(152 10) rotate(8) scale(.86)">${HPR}</g>`:'');
const BRAN=l('M-260 0Q-60 -14 240 -6M-80 -8L-20 -50M60 -8L120 -44M150 -8L200 26',17)+l('M-260 0Q-60 -14 240 -6M-80 -8L-20 -50M60 -8L120 -44M150 -8L200 26',8,'#9a6a40');
const ropeL=(d)=>D(l(d,15)+l(d,7,'#e8c88a'));
const VIR=c=>[0,45,90,135,180,225,270,315].map(a=>`<g transform="rotate(${a})">${l('M0 -56V-84',10)+c_(0,-90,11,c,5)}</g>`).join('')+c_(0,0,62,c,8)+c_(-16,-14,16,'#fff',0).replace('/>',' opacity=".5"/>');
const PROT0=l('M-120 20Q-110 -80 -50 -50T-10 40T60 20T40 -70T110 -60T120 50',34)+l('M-120 20Q-110 -80 -50 -50T-10 40T60 20',22,'#38c6b0')+l('M60 20T40 -70T110 -60T120 50',22,'#ff8a3a')+l('M60 20Q90 -30 40 -70',22,'#ffd23f');
const ZAP=l('M-60 0H60',18,'#ff3fa0')+l('M-60 0H60',7,'#fff');
// --- màn điểm
function splitG(t){X.save();X.beginPath();X.rect(0,0,640,H);X.clip();rays('#5a3fb8','#6548c8',t,320,420);X.restore();X.save();X.beginPath();X.rect(640,0,640,H);X.clip();rays('#b5541f','#c26228',-t,960,420);X.restore();midl()}
const ICO=c=>c_(0,-10,12,c,4)+p('M-15 18Q-15 2 0 2Q15 2 15 18z',c,4);
// 100 người: n còn trốn, p trước đó; u 0..1
function icons(x,y,s,n,p0,u){for(let i=0;i<100;i++){const xx=x+(i%20)*40*s,yy=y+fl(i/20)*48*s,j=99-i,g0=j>=n;const now=j>=p0||(g0&&(p0-1-j)/(max(1,p0-n))<u);G(ICO(now?RED:'#8fe0ff'),xx,yy,s*(now&&j<p0?1+.4*(1-sg(u-(p0-1-j)/max(1,p0-n),0,.25)):1))}}
function sco(t,at,n,p0,o={}){splitG(t);const u=at==null?1:sg(t,at,at+1.1),c=fl(lerp(p0,n,u)+.5);label('GAME THỦ CÒN TRỐN',320,90,GC,46,{k:pop(t,.05)});label('ÔNG SÁU ĐÃ BẮT',960,90,HC,46,{k:pop(t,.05)});T(''+c,320,300,190,YE);T('NGƯỜI',320,370,56,'#fff');T(''+(100-c),960,300,190,YE);T('NGƯỜI',960,370,56,'#fff');D(r_(210,420,860,266,'#fff8e6',9,24));icons(260,468,1,n,p0,u)}
const NX=(x,y,s)=>on(x,y,s,0,()=>D(CROSS));
const FR=(rows,t,o)=>crowd(false,rows,t,o),CT=(rows,t,o)=>crowd(true,rows,t,o);
const mark=(s,x,y,t,a,sz=150,c=YE)=>T(s,x,y,sz,c,{k:pop(t,a),r:-4});
const tip=(s,x,y,t,a,c=NAVY,sz=50)=>label(s,x,y,c,sz,{k:pop(t,a)});

const PROT=[['M-130 40Q-150 -60 -80 -70Q-30 -74 -40 0Q-46 50 0 50','#38c6b0'],['M0 50Q50 50 40 -10Q30 -80 80 -80','#ffd23f'],['M80 -80Q130 -80 120 -20Q110 40 70 60Q30 90 100 96','#ff8a3a']].map(([d,c])=>l(d,36)+l(d,22,c)).join('');
const GBIN={...BIN,_hp:'#ffd23f'};
// ông Sáu nhìn từ sau lưng
function ongB(x,y,s,t){C(ONG,x,y,s,t,{blink:false});const yy=FLAT.headY(ONG);on(x,y,s,0,()=>{D(f(`M-104 ${yy-26}H110V${yy+40}Q108 ${yy+88} 60 ${yy+92}H-54Q-102 ${yy+88} -104 ${yy+40}z`,'#e6b48c')+f(`M-104 ${yy-26}H110V${yy+34}Q90 ${yy+16} 70 ${yy+38}Q40 ${yy+22} 3 ${yy+40}Q-34 ${yy+22} -64 ${yy+38}Q-84 ${yy+16} -104 ${yy+34}z`,'#dcd8d0')+l(`M-98 ${yy+34}Q-84 ${yy+16} -64 ${yy+38}Q-34 ${yy+22} 3 ${yy+40}Q40 ${yy+22} 70 ${yy+38}Q90 ${yy+16} 104 ${yy+34}`,5));D(p('M-70 -176H76Q92 -176 92 -150V-40Q92 -20 70 -20H-64Q-86 -20 -86 -40V-150Q-86 -176 -70 -176z','#5f7a3e',8)+p('M-50 -96H56V-36H-50z','#7a9550',6)+p('M-78 -150H84V-122Q0 -96 -78 -122z','#4a6230',6));D(FLAT.hand(112,-96,RED,10,false,1.35));on(-112,0,1,0,()=>{D(l('M0 4V-300',17)+l('M0 4V-300',8,'#9a6a40'));D(FLAT.hand(0,-150,ONG.skin,0,true,1.25))})})}
return {
 GC,HC,RED,GRN,YE,ONG,TEP,HOG,KHA,PR,CO,GSH,HPR,HPH,LFS,RH,ong,PIN,FPI,PCOL,pine,OAK,OAK2,woods,TRK,BUB,eyesB,CABE,CABS,cabE,cabI,BOWW,RIFL,COBW,hoS,
 inHole,CROW,crow,BIRD,BCO,bird,nota,WHS,WAT,wat,HCELL,BOOM,BRK,FTP,trail,HAID,GPAD,MONI,LOOT,LID,COAT,BRAN,ropeL,VIR,PROT0,ZAP,splitG,ICO,icons,sco,NX,
 FR,CT,mark,tip,PROT,GBIN,ongB,damDong};
});
