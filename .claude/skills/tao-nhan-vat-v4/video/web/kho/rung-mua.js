// Rừng mưa, sông, trại võng; văn phòng
KhoHinh.them('rung-mua','Rừng mưa, sông, trại võng; văn phòng',()=>{
const VCL='#5f8a2f',RCL='#2f6fb0';
const fmt=v=>(''+v).replace('.',',');
const BOOKO=p('M-200 -120Q-100 -150 0 -118Q100 -150 200 -120V120Q100 92 0 124Q-100 92 -200 120z','#fff8e6',9)+l('M0 -118V124',6);
// --- nhân vật
const KIE={hair:'crew',hairC:'#1c1614',face:'square',build:'broad',brows:'thick',outfit:'tee',pattern:'dots',patternC:'#4f6a2c',shirt:'#7f9a4a',trim:'#4f6a2c',pants:'#4a5a34',headband:'#4a5f2a',marks:['scar'],details:['pocket'],skin:'#dba67c',seed:61};
const KIS={...KIE,skin:'#ead3b4',marks:['scar','stubble']},KIT={...KIE,marks:['scar','stubble']};
const THA={hair:'bun',hairC:'#2a1a1e',face:'oval',eyes:'lash',outfit:'suit',shirt:'#c8405a',trim:'#fff',pants:'#3a2a3a',marks:['glasses','earring'],seed:16};
const BIN={hair:'bowl',hairC:'#3a2114',face:'round',build:'slim',eyeSize:1.18,outfit:'shirt',shirt:'#8fd0f0',trim:'#ffb02e',pants:'#34406a',blush:true,seed:27};
const LOC={hair:'bald',hairC:'#d8d4cc',face:'chubby',build:'stout',brows:'thick',mustache:true,mustacheC:'#cfcac0',marks:['wrinkles','squareGlasses','browsWhite'],outfit:'sweater',shirt:'#b5793a',trim:'#8a5626',pants:'#4a4038',details:['pocket'],seed:33};
const LT=d=>SZ!=='late'?d:d===THA?{...THA,outfit:'blouse',shirt:'#b8606a',headband:'#f4f6f8'}:d===BIN?{...BIN,shirt:'#9ab4a8',headband:'#e8483e'}:d===LOC?{...LOC,shirt:'#a07a4a',scarf:'#4aa3e0'}:d;
const CC=(d,x,y,s,t,o)=>C(LT(d),x,y,s,t,o);
const HS='#dba67c',HO='#f2cba8',HW='#f7d8c0';
const HV=(x,y,s,r=0,fl_=false,c=HW)=>on(x,y,1,0,()=>D(FLAT.hand(0,0,c,r,fl_,s)));
// --- cây cối
const TRKS=(c='#8a6648')=>p('M-34 -760Q-24 -240 -44 -90Q-60 -30 -120 6L-46 -6L-20 14L8 -8L50 14L62 -6L124 8Q64 -34 50 -92Q26 -240 36 -760z',c,7)+f('M6 -760Q4 -240 20 -90L50 14L62 -6L124 8Q64 -34 50 -92Q26 -240 36 -760z','#17324f',.16)+l('M-14 -640v60M-12 -470v80M-20 -300v60M-26 -170v50M10 -560v50M12 -380v70M16 -210v60',4,K,.35);
const VINE=l('M0 -760Q40 -480 -6 -300Q-34 -200 10 -150',13)+l('M0 -760Q40 -480 -6 -300Q-34 -200 10 -150',6,'#4f9a3f')+p('M8 -520q34 -22 44 8q-26 18 -44 -8zM-2 -330q-40 -16 -44 14q26 14 44 -14zM-18 -230q36 -14 44 12q-26 18 -44 -12z','#6cbf52',4.5);
const FERN=c=>[-64,-38,-12,14,40,64].map(a=>`<g transform="rotate(${a})">${p('M-5 0Q-30 -60 0 -132Q30 -60 5 0z',c,5)+l('M0 -6V-108',3.5,K,.4)}</g>`).join('');
const MONS=c=>p('M0 0Q-86 -30 -84 -110Q-60 -170 0 -176Q62 -170 84 -108Q86 -30 0 0z',c,6)+l('M0 -4V-160M0 -60L-56 -90M0 -60L56 -90M0 -104L-46 -134M0 -104L46 -134',4.5,K,.45);
const CANO=(c,d=0)=>p(`M-200 -60V${70+d}Q-130 ${130+d} -60 ${70+d}Q0 ${130+d} 60 ${80+d}Q120 ${140+d} 200 ${84+d}Q270 ${130+d} 330 ${70+d}Q410 ${136+d} 480 ${86+d}Q560 ${140+d} 630 ${76+d}Q700 ${124+d} 770 ${84+d}Q850 ${140+d} 920 ${74+d}Q1000 ${130+d} 1070 ${86+d}Q1150 ${136+d} 1210 ${76+d}Q1280 ${120+d} 1340 ${70+d}Q1410 ${130+d} 1480 ${70+d}V-60z`,c,7);
const BAM=(c='#a8c24a')=>p('M-15 0V-780H15V0z',c,6)+f('M4 0V-780H13V0z','#17324f',.16)+[90,210,330,450,570,690].map((y,i)=>l(`M-18 ${-y}H18`,8)+l(i%2?`M15 ${-y}L62 ${-y-44}M40 ${-y-22}l18 6`:`M-15 ${-y}L-62 ${-y-44}M-40 ${-y-22}l-18 6`,5,'#5a6a24')).join('')+p('M50 -250q44 -30 70 6q-36 18 -70 -6zM-52 -372q-46 -24 -68 10q36 16 68 -10z','#7fae3f',4.5);
const wrapx=(x,s,w=1760,m=-240)=>((x-s)%w+w)%w+m;
// rừng: o.sx cuộn ngang, o.tod night|dusk, o.rain, o.path lối mòn, o.dk độ tối
function jungle(t,o={}){const s=o.sx||0;full(lg('#8fcf8a','#e4f4bc',0,470));
 for(let i=0;i<11;i++){const x=wrapx(i*160+40,s*.2);D(g(f('M-16 520V-40H16V520z','#79b878'),fl(x),0))}
 X.save();X.globalAlpha=.32;X.fillStyle='#fffbd0';for(let i=0;i<4;i++){const x=150+i*330+10*sin(t*.5+i);X.beginPath();X.moveTo(x,0);X.lineTo(x+60,0);X.lineTo(x-50,560);X.lineTo(x-170,560);X.fill()}X.restore();
 for(let i=0;i<6;i++){const x=wrapx(i*294+110,s*.5);G(TRKS(i%2?'#9a7452':'#8a6648'),x,470,.8-(i%3)*.08);if(i%2===0)on(x+90,480,.8,1.5*sin(t*.9+i),()=>D(VINE))}
 D(p('M-200 452Q200 424 520 446T1000 438T1500 450V900H-200z','#8cc05a',6));for(let i=0;i<8;i++)on(wrapx(i*220+60,s*.75),476,.62,2*sin(t*1.4+i),()=>D(FERN(i%2?'#4f9f49':'#66b04e')));
 D(p('M-200 520Q320 492 700 514T1500 506V900H-200z',o.path?'#c9a46a':'#6fa84a',6));if(o.path)for(let i=0;i<9;i++)D(g(e_(0,0,28,6,'#a88450',0),fl(wrapx(i*196,s*1.2)),580+(i%3)*44));else for(let i=0;i<7;i++)on(wrapx(i*250+30,s*1.15),600+(i%3)*50,.9,3*sin(t*1.6+i),()=>D(TUFT('#3f7a34')));
 D(CANO('#3f8a45',18)+CANO('#2f7340',-26));
 if(o.rain){tint('#8aa0a8',.45);rain(t,o.rain===1?110:o.rain,.45,-.12)}
 if(o.tod==='night')nite(o.dk??.62);else if(o.dk)tint('#7f9a86',o.dk);if(o.tod==='dusk')tint('#ffb878',.5)}
const fernF=(t,a=1)=>{for(const[x,y,s,c,r]of[[40,760,1.5,'#3f8f45',12],[1250,770,1.6,'#3f8f45',-12],[180,790,1.2,'#58a84a',4],[1110,800,1.2,'#58a84a',-6]])on(x,y,s*a,r+2*sin(t*1.3+x),()=>D(FERN(c)))};
const bam=(t,x0,x1,n,y=560,s=1,k0=0)=>{for(let i=0;i<n;i++)on(x0+(x1-x0)*i/(n-1),y+(i%3)*22,s,(rn(i+k0)-.5)*9+1*sin(t*1.2+i),()=>D(BAM(['#a8c24a','#8fb23f','#bccb5e'][i%3])))};
// trại: lán, võng, lửa
const LANR=l('M-150 0V-150M150 0V-150M0 -20V-230',15)+l('M-150 0V-150M150 0V-150M0 -20V-230',7,'#9a6a40')+p('M-200 -118L0 -250L200 -118Q100 -92 0 -112Q-100 -92 -200 -118z','#5fa84a',7)+l('M-140 -128L-30 -216M-80 -118L-10 -226M80 -118L10 -226M140 -128L30 -216',4.5,K,.45);
function campR(t,o={}){jungle(t,{...o});if(o.lan!==0){G(LANR,210,560,1);G(LANR,1080,560,1)}if(o.fire){fire(o.fx||640,o.fy||650,o.fire,t);glow(o.fx||640,(o.fy||650)-50,420,.5)}}
// võng: đầu bên trái
function ham(d,x,y,s,t,o={}){const{sw=1,...q}=o,r=sw*2*sin(t*1.5);on(x,y,s,r,()=>{D(l('M-620 -210L-470 -70M160 -70L300 -210',10)+l('M-620 -210L-470 -70M160 -70L300 -210',4,'#e0bd7a')+p('M-470 -70Q-160 70 160 -70Q-150 -10 -470 -70z','#4f6a2c',7))});X.save();X.translate(x,y);X.rotate(r*PI/180);X.translate(-x,-y);C(d,x+20*s,y-62*s,s,t,{expr:'closed',sh:0,_rot:-84,...q});X.restore();on(x,y,s,r,()=>D(p('M-470 -70Q-150 -24 160 -70Q90 110 -150 104Q-380 100 -470 -70z','#7f9a4a',8)+l('M-400 -20Q-160 60 90 -20',5,K,.3)))}
// --- đạo cụ
const SCRR=p('M-150 -16H150V16H-150z','#f4f6f8',7)+p('M-176 -22H-146V22H-176zM146 -22H176V22H146z','#3a3f4c',6)+l('M-60 -16V16M40 -16V16',5,'#e8483e');
const SCRF=p('M-240 -8H240V-30H-240z','#3a3f4c',7)+p('M-226 -8H226V250H-226z','#f7f9fb',8)+p('M-204 14H204V230H-204z','#fff',4)+p('M-226 250H226V266H-226z','#3a3f4c',5);
const LAPT=p('M-60 -86H60V-8H-60z','#3a3f4c',6)+f('M-50 -76H50V-18H-50z','#8fd4f4')+p('M-76 -8H76L88 10H-88z','#b8c4d2',6);
const COFM=p('M-60 0V-170H60V-128H-10V-30H60V0z','#c8405a',7)+p('M4 -34Q0 -96 6 -98H54Q60 -60 54 -34z','#6a3e22',6)+l('M56 -84q22 6 6 34',7)+c_(-34,-146,9,'#ffd23f',4)+l('M-44 -110h20M-44 -90h20',5,'#fff',.7);
const PAPB=p('M-80 0V-90H80V0z','#f1e3c4',7)+p('M-90 -90H90V-68H-90z','#e8d3a4',6);
const CUPC=p('M-26 -54H26L20 4H-20z','#fff',6)+f('M-23 -38H23L21 -14H-21z','#b5793a')+p('M-31 -66H31V-52H-31z','#6a3e22',5);
const MACH=p('M-9 0L-15 -170Q8 -196 26 -164L13 0z','#dfe5ea',6)+l('M-2 -20L-4 -150',4,'#fff')+p('M-15 0H18V12H-15zM-9 12H12V72Q2 82 -9 72z','#4a3428',6);
const AXE=l('M0 70V-130',18)+l('M0 70V-130',9,'#b5834f')+p('M-10 -146H22Q64 -166 72 -118Q74 -76 22 -92H-10z','#c8d0d8',6);
const LOGD=p('M-150 -26H150V26H-150z','#8a6648',7)+e_(150,0,17,26,'#e0b578',6)+e_(-150,0,17,26,'#6a4a30',6);
const COREW=p('M-150 -26H-10L0 0L-10 26H-150z','#8a6648',7)+p('M-10 -26H150V26H-10L0 0z','#f1d49a',7)+l('M20 -12H130M26 6H136',5,'#d9b06a')+e_(-150,0,17,26,'#6a4a30',6);
const FOOTB=(c='#f2cba8',w=0)=>p('M-70 -190Q-84 -70 -110 -20Q-128 44 -60 56Q40 70 150 54Q178 40 152 14Q70 0 38 -60Q26 -110 30 -190z',c,9)+[0,1,2,3].map(i=>l(`M${92+i*18} ${46+(i%2)*3}v-16`,5,K,.7)).join('')+(w?l('M-84 20q20 -12 40 0t40 0t40 0M-90 -10q18 -10 36 0M-30 40q20 -10 40 0t40 0M-56 -60q14 -8 28 0M-10 -30q14 -8 28 0',5,'#8a9aa0')+l('M-66 -150q20 -10 40 0M-60 -110q20 -10 40 0',5,'#8a9aa0'):'');
const BOOT=p('M-60 -170H40V-70Q60 -46 110 -40Q150 -30 146 14H-64z','#4a4a34',8)+p('M-70 14H150V38H-70z','#2a2a22',7)+l('M4 -140H40M4 -112H40M6 -84H44M20 -60l24 -16',6,'#c9c4a4')+l('M-50 -150H-10',5,'#fff',.3);
const NOTE=p('M-120 -150H120V150H-120z','#fff8e6',8)+p('M-120 -150H120V-104H-120z','#2f6fb0',7)+l('M-120 -50H120M-120 2H120M-120 54H120M-120 106H120M-20 -104V150M50 -104V150',4,K,.5);
const FOOTS=p('M-20 30Q-26 6 -20 -10Q-14 -24 4 -24Q24 -22 22 -4Q14 10 16 30Q12 44 -2 44Q-16 44 -20 30z','#f2cba8',4.5)+c_(-16,-27,8,'#f2cba8',4)+c_(-3,-33,6,'#f2cba8',3.5)+c_(8,-32,5.5,'#f2cba8',3.5)+c_(17,-27,5,'#f2cba8',3.5)+c_(24,-19,4.5,'#f2cba8',3.5);
const RAFT=p('M-86 -40Q-90 20 -60 34H60Q90 20 86 -40Q0 -76 -86 -40z','#4aa3e0',7)+l('M-40 -56V34M34 -56V34M-86 -8H86',9)+l('M-40 -56V34M34 -56V34M-86 -8H86',4,'#e0bd7a');
const SPIR=(c='#ff8a5a')=>l('M-110 6q14 -46 28 0t28 0t28 0t28 0t28 0t28 0t28 0q10 -34 24 -24',30)+l('M-110 6q14 -46 28 0t28 0t28 0t28 0t28 0t28 0t28 0q10 -34 24 -24',17,c)+c_(96,-14,13,'#fff',4.5)+c_(100,-14,5,K,0);
const RAT=p('M-70 -10Q-140 0 -150 -50','none',9)+p('M-76 0Q-86 -70 0 -74Q70 -70 100 -20Q104 0 76 0z','#8a8078',7)+c_(38,-70,17,'#c9a49a',6)+c_(66,-34,6,K,0)+c_(103,-15,7,'#ff9aa0',4)+l('M80 -16l22 -10M80 -10l24 2',3.5);
const COW=p('M-130 -80L-126 0H-96L-90 -70zM70 -80L74 0H104L112 -80z','#7a4a30',6)+p('M-104 -70L-100 0H-70L-64 -70zM100 -70L104 0H134L138 -86z','#9a6240',6)+p('M-160 -170Q-166 -220 -110 -216H100Q160 -220 160 -160Q160 -66 100 -62H-110Q-156 -64 -160 -170z','#a86a44',8)+f('M-60 -212Q-10 -160 40 -212zM-150 -120q50 -10 60 40l-30 14Q-150 -80 -150 -120z','#f6e8d6')+l('M-158 -180Q-196 -150 -186 -70',9)+p('M150 -196Q130 -246 160 -262Q170 -240 184 -222zM224 -214Q254 -240 240 -270Q220 -250 206 -226z','#f1e4cc',5)+p('M140 -200Q150 -234 200 -230Q244 -224 250 -180Q262 -120 230 -104Q190 -96 166 -124Q140 -150 140 -200z','#a86a44',8)+p('M176 -124Q180 -152 216 -152Q256 -146 250 -116Q240 -92 208 -94Q180 -98 176 -124z','#f2c4b0',6)+c_(200,-122,4.5,K,0)+c_(230,-122,4.5,K,0)+c_(188,-182,10,'#fff',5)+c_(191,-181,4.5,K,0)+c_(230,-184,10,'#fff',5)+c_(233,-183,4.5,K,0);
const WBRD=l('M-150 10L-170 140M150 10L170 140',12)+p('M-210 -170H210V20H-210z','#fff',9)+l('M-210 20H210',12,'#b8c4d2');
function board2(x,y,s,L,o={}){on(x,y,s,0,()=>{D(WBRD);L.forEach((q,i)=>T(q,0,-170+(190/(L.length+.35))*(i+.95),o.sz||46,i===L.length-1&&o.hl?'#e8382f':'#24406a',{sw:0}))})}
const POLE2=p('M-420 -9H300V9H-420z','#a8c24a',6)+l('M-260 -9V9M-60 -9V9M150 -9V9',5);
// cáng màn chiếu, người nằm đầu trái; hai người khiêng mỗi đầu
function stret(d,x,y,s,t,o={}){const{walk=0,k0=3,who,...q}=o,b=walk?abs(sin(t*6))*7*s:0;const cr=(px,py,k)=>M(false,k,px,py,s*.92,{expr:k%2?'normal':'happy',_bob:walk?abs(sin(t*6+k))*14:0});
 cr(x-560*s,y-24*s,k0);cr(x+330*s,y-24*s,k0+1);on(x,y-120*s-b,s,0,()=>D(p('M-400 -14H270Q200 30 -70 34Q-330 30 -400 -14z','#e4e9ee',7)));C(d,x+190*s,y-150*s-b,s*.98,t,{expr:'closed',sh:0,_rot:-88,...q});on(x-60*s,y-100*s-b,s,0,()=>D(p('M-340 -10H330V26Q0 70 -340 26z','#f7f9fb',7)+POLE2.replace(/M-420/,'M-560').replace('H300','H470').replace('H-420','H-560')));cr(x-470*s,y+26*s,k0+2);cr(x+420*s,y+26*s,k0+3);
 for(const hx of[-520,390])HV(x+hx*s,y-96*s-b,1.1*s,0,hx>0,HO)}
// Kiên cõng chú Lộc
function cong(x,y,s,t,o={}){const{run=0,ke='tired',le='sad',fk,flip,...q}=o,b=run?abs(sin(t*run*PI))*14:2*sin(t*3);const m=flip?-1:1;G(e_(0,0,110,14,K,0,.2),x,y+2,s);
 C(LT(LOC),x-78*s*m,y-(96+b)*s,s*.94,t,{expr:le,sh:0,_rot:-7*m,flip,...(q.l||{})});C(KIT,x+18*s*m,y-b*s,s,t,{expr:ke,sh:0,_rot:8*m,flip,...(q.k||{})});
 HV(x-34*s*m,y-(176+b)*s,1.35*s,m>0?60:120,m<0,HO);HV(x+72*s*m,y-(168+b)*s,1.35*s,m>0?-60:-120,m>0,HO)}
// --- sông mặt cắt ngang. o.lg: 0 cây đứng..1 đã đổ ; o.h: mực nước
const DTREE=p('M-26 0Q-14 -300 -16 -640L-70 -730M-16 -640L16 -640','#b59a7a',7)+p('M-28 0Q-16 -340 -12 -700H12Q18 -340 30 0z','#b59a7a',7)+l('M8 -560L64 -640M-8 -600L-62 -676M4 -660L34 -744M-6 -690L-24 -760M40 -606L80 -616',15)+l('M8 -560L64 -640M-8 -600L-62 -676M4 -660L34 -744M-6 -690L-24 -760M40 -606L80 -616',7,'#b59a7a')+l('M-8 -80v60M8 -180v70M-4 -320v70M4 -460v70',4,K,.4);
const BRN=['#b58f5c','#8a683e'];
const brown=(t,x0,x1,y,v=140)=>{X.fillStyle=lg(...BRN,y,720);X.fillRect(x0,y,x1-x0,900-y);D(l(`M${x0} ${y}H${x1}`,6));X.save();X.beginPath();X.rect(x0,y-14,x1-x0,800);X.clip();for(let i=0;i<20;i++)on(x0-60+((i*197+t*v)%(x1-x0+120)),y+16+(i%6)*30,1.2,0,()=>D(l('M0 0q9 -9 18 0t18 0',5,'#f1dcb4',.8)));X.restore()};
function riverX(t,o={}){const h=o.h??590;jungle(t,{rain:o.rain,dk:.15});brown(t,280,1010,h);D(p('M-200 540Q120 520 300 545Q330 640 350 900H-200z','#8cc05a',8)+f('M-200 600Q200 580 322 610Q336 700 350 900H-200z','#7a5a3a',.5)+p('M1480 540Q1160 520 990 545Q960 640 940 900H1480z','#8cc05a',8)+f('M1480 600Q1080 580 968 610Q950 700 940 900H1480z','#7a5a3a',.5));if(o.lg!=null)on(262,548,1.12,88*o.lg,()=>D(DTREE))}
// sông nhìn từ bờ: nước chảy ngang
function riverF(t,o={}){jungle(t,{rain:o.rain});X.save();X.translate(0,0);D(p('M-60 430Q300 410 700 424T1360 416V460H-60z','#6fa84a',6));brown(t,-60,1340,448,o.v||330);if(o.deb!==0)for(let i=0;i<3;i++){const x=((i*560+t*300)%1700)-200;on(x,510+i*46+6*sin(t*3+i),.7,6*sin(t*2+i),()=>D(LOGD))}if(o.bank!==0)D(p('M-60 660Q300 626 700 648T1360 640V800H-60z','#8cc05a',8));X.restore()}
// --- bãi biển + vạch đích. gx: vị trí vạch
function shore(t,o={}){const tod=o.tod||'day',gx=o.gx??820;sky(tod,t);if(o.sun!=null){D(e_(640,fl(250+90*o.sun),86,86,'#ffd45a',5));glow(640,250+90*o.sun,320,.4,'255,190,90')}sea(tod,t,320,450);const w=sin(t*1.1)*8;
 D(p(`M-40 446Q200 ${fl(424+w)} 520 440T1320 ${fl(430-w)}V800H-40z`,'#fff',0)+p(`M-40 462Q200 ${fl(440+w*.5)} 520 456T1320 ${fl(446-w*.5)}V800H-40z`,tod==='dusk'?'#f0c078':'#f6d98f',6)+e_(300,660,60,7,'#d8ac5e',0)+e_(560,560,46,6,'#d8ac5e',0)+e_(1100,660,70,8,'#d8ac5e',0));
 if(o.trees!==0){G(TRKS(),60,600,.95);G(TRKS('#9a7452'),-60,680,1.1);D(p('M-60 -60V150Q40 210 90 150Q170 190 220 110Q300 100 290 20Q340 -20 300 -60z','#3f8a45',8));on(170,612,.9,0,()=>D(FERN('#4f9f49')));on(20,730,1.4,6,()=>D(FERN('#3f8f45')))}
 if(o.gate!==0){D(l(`M${gx-44} 474L${gx+70} 740`,26)+l(`M${gx-44} 474L${gx+70} 740`,14,'#e8382f'));gate1(gx)}}
function gate1(gx){D(l(`M${gx-44} 478V230`,18)+l(`M${gx-44} 478V230`,9,'#f4f6f8'))}
function gate2(gx){D(l(`M${gx+52} 706V176`,24)+l(`M${gx+52} 706V176`,13,'#f4f6f8')+p(`M${gx-44} 216L${gx+52} 160V262L${gx-44} 296z`,'#e8382f',8));on(gx+4,250,1,-29,()=>T('ĐÍCH',0,6,42,'#fff',{sw:7}),.78,1.25)}
// --- điểm: số km
const spark=(x,y,s)=>on(x,y,s,0,()=>D(SPARK));
const typ=(s,x,y,sz,c,t,a,v=18,o={})=>{const n=fl(max(0,t-a)*v);if(n>0)T(s.slice(0,n),x,y,sz,c,o)};
// phòng họp
function office(t,o={}){full('#dfe9f0');D(p('M-20 520H1300V760H-20z','#9aa9b8',8)+r_(70,90,250,230,'#8fd4f4',9,6)+l('M195 90V320M70 205H320',7)+f('M90 300l40 -70l30 40l40 -90l50 120z','#7fb0cc',.6));if(o.door!==0){D(r_(1000,130,200,396,o.open?'#fff3d0':'#b5834f',9,4)+(o.open?p('M1000 130L920 160V552L1000 526z','#b5834f',8):c_(1024,334,10,'#ffd23f',5)))}}
const TABL=p('M-420 -40Q0 -84 420 -40L470 40Q0 84 -470 40z','#a8713f',9)+l('M-380 -24Q0 -60 380 -24',5,'#fff',.35)+p('M-470 40Q0 84 470 40V76Q0 120 -470 76z','#8a5a30',8);
const BULB2=p('M-20 34H20V52Q0 64 -20 52z','#8a94a6',6)+p('M-20 34Q-22 16 -38 2A48 48 0 1 1 38 2Q22 16 20 34z','#fff3a8',7)+l('M-14 30L-10 -8L0 6L10 -8L14 30',5,'#ff9a2a');
const KMP=v=>{const u=v/120;const x=lerp(90,980,u);return[x,420-(x<400?46*sin((x-90)/310*PI):x<700?-10*sin((x-400)/300*PI)-10:8)]};
// dân văn phòng; SZ==='late': áo quần bạc màu, buộc khăn, sau nhiều ngày trong rừng
const OFC=['#f4f6f8','#bcd8f0','#f4f6f8','#e8d6e8','#d5e6d2','#f3e2c0','#9fc0e4'],OFL=['#c9c4a4','#a9b48e','#b8b090','#c2a88c','#9cab84','#c4b088','#93a596'];
function damDong(old,k){const[a,w]=VH[(k*5)%12],gray=k%9===3,L=SZ==='late';return{hair:a,hairC:gray?'#cfcac0':['#2a1a14','#4a2c18','#1c1614','#3a2418'][k%4],shirt:(L?OFL:OFC)[(k*3)%7],trim:['#e8483e','#2f6fb0','#3a3f4c','#8a5fd0'][k%4],pants:['#33364a','#2c3a5a','#4a4038'][k%3],skin:SK[(k*7)%4],outfit:L?['shirt','blouse','tee','sweater'][k%4]:w?['blouse','suit','blouse'][k%3]:['suit','shirt','suit','sweater'][k%4],build:k%4===0?'stout':k%4===1?'slim':'normal',marks:[...(gray?['wrinkles']:[]),...(k%3===0?['glasses']:[])],headband:L&&k%3===1?['#e8483e','#f4f6f8','#4aa3e0'][k%9/3|0]:undefined,hat:L&&k%8===6?'nonla':undefined,seed:k}}
return {
 VCL,RCL,fmt,BOOKO,KIE,KIS,KIT,THA,BIN,LOC,LT,CC,HS,HO,HW,HV,TRKS,VINE,FERN,MONS,CANO,BAM,wrapx,jungle,fernF,bam,LANR,campR,ham,SCRR,SCRF,LAPT,COFM,
 PAPB,CUPC,MACH,AXE,LOGD,COREW,FOOTB,BOOT,NOTE,FOOTS,RAFT,SPIR,RAT,COW,WBRD,board2,POLE2,stret,cong,DTREE,BRN,brown,riverX,riverF,shore,gate1,gate2,
 spark,typ,office,TABL,BULB2,KMP,damDong};
});
