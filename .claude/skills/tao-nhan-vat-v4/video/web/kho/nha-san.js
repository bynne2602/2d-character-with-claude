// Bản trên núi, nhà sàn, chăm em bé
KhoHinh.them('nha-san','Bản trên núi, nhà sàn, chăm em bé',()=>{
const DC='#d9661a',TC='#2f8547',OR='#ff9a3a',LM='#8fd04f',PK='#ff9ab8';
const DAD={hair:'messy',hairC:'#2a1a14',face:'oval',brows:'thick',marks:['stubble'],outfit:'sweater',shirt:'#e8782a',trim:'#fff0d2',pants:'#3a4468',skin:'#f0c49c',seed:21},DAT={...DAD,_bag:1};
const DAP={...DAD,outfit:'tee',shirt:'#f0c49c',trim:'#f0c49c',details:['plain']};
const TUN={hair:'undercut',hairC:'#1c1614',face:'square',build:'broad',brows:'thick',outfit:'tee',shirt:'#2f9a4f',trim:'#fff',pants:'#2a2e44',headband:'#ffffff',skin:'#dba67c',seed:61};
const VIN={hair:'sidePart',hairC:'#1f1a22',face:'round',build:'slim',brows:'thin',outfit:'shirt',shirt:'#8fc4ec',trim:'#3f6fb0',pants:'#34384a',marks:['glasses'],skin:'#f2cba8',seed:41};
const UTT={hair:'bowl',hairC:'#3a2114',face:'chubby',eyes:'big',eyeSize:1.15,hat:'beanie',hatC:'#6a5ad0',outfit:'hoodie',shirt:'#f3c23a',trim:'#fff',pants:'#4a4a6a',blush:true,skin:'#f7d8c0',seed:12};
const MOM={hair:'ponytail',hairC:'#2a1a1e',face:'round',eyes:'big',outfit:'dress',shirt:'#e86a8a',trim:'#fff6e6',skin:'#f7d8c0',seed:16};
const VHM=['short','messy','crew','sidePart','undercut','curly','spikyUp','bowl'],TSH=['#4fae5f','#4aa3e0','#8fd04f','#5a68d8','#38b6a6','#ffd23f','#7a8aa0','#e8684a'];
function damDong(old,k){const S=SZ==='snow';return{hair:VHM[(k*5)%8],hairC:['#2a1a14','#4a2c18','#1c1614','#3a2418'][(k*7)%4],shirt:TSH[(k*3)%8],trim:'#fff',pants:['#33364a','#2a2e44','#4a4a5a'][k%3],skin:SK[(k*7)%4],outfit:S?['puffer','hoodie'][k%2]:['hoodie','tee','shirt','sweater'][k%4],build:k%4===0?'stout':k%4===1?'slim':k%7===2?'broad':'normal',marks:k%4===1?['glasses']:k%7===2?['stubble']:[],scarf:S&&k%2?['#e8583a','#ffd23f','#4aa3e0'][k%3]:undefined,seed:k}}
{const c1=chStr;chStr=(d,o)=>{const{_bag,...q}=d;let s=c1(q,o);if(_bag){const y=FLAT.headY(q),m=o.flip?-1:1;s+=[-14,46].map(x=>l(`M${x*m-13} ${y+40}q13 11 26 0`,5,'#8a6a8a')).join('')}return s}}
// --- em bé
const HRT=(x,y,k,c='#ff4a5a')=>g(p('M0 40Q-60 0 -44 -34Q-22 -58 0 -28Q22 -58 44 -34Q60 0 0 40z',c,11),x,y,k);
const BC={cam:[OR,'#ffcf8a','#3a2114'],mit:[LM,'#d5f0a0','#2a1a14'],bon:[PK,'#ffe0ea','#2a1a14']};
const BHEAD=(w,e,b,cap=1)=>{const[c,c2,h]=BC[w],rb=w!=='bon';let s=(rb?l('M0 -168V-194',8)+c_(0,-200,10,e==='cry'?'#ff3b30':b?'#fff3a8':'#7fe08a',5)+r_(-70,-128,18,34,'#c8d0d8',5,6)+r_(52,-128,18,34,'#c8d0d8',5,6):'')+c_(0,-114,58,'#f9dcc6',7.5)+f('M-54 -100Q-30 -62 20 -60Q-20 -52 -44 -76z','#17324f',.1);
 if(cap)s+=p('M-57 -122Q-52 -176 0 -174Q52 -176 57 -122Q0 -152 -57 -122z',c,6.5)+l('M-50 -132Q0 -158 50 -132',4,c2);else s+=l('M-4 -170q-14 -16 4 -22q16 2 8 16',6,h);
 s+=e_(-34,-88,11,7,'#f08d86',0,.6)+e_(34,-88,11,7,'#f08d86',0,.6);
 if(e==='cry')s+=l('M-36 -116L-18 -108L-36 -100M36 -116L18 -108L36 -100',6.5)+p(b?'M-20 -84Q0 -98 20 -84Q22 -58 0 -58Q-22 -58 -20 -84z':'M-16 -82Q0 -92 16 -82Q17 -64 0 -64Q-17 -64 -16 -82z','#8a2f2a',5.5)+e_(0,-66,9,4.5,'#f08d86',0)+p('M-44 -98q-16 18 -6 30q14 -2 14 -26z','#86cdf2',4)+p('M44 -98q16 18 6 30q-14 -2 -14 -26z','#86cdf2',4);
 else if(e==='sleep')s+=l('M-36 -106Q-26 -97 -16 -106M16 -106Q26 -97 36 -106',6)+c_(0,-82,b?5:4,'#8a2f2a',4);
 else if(e==='happy')s+=l('M-37 -102Q-26 -118 -15 -102M15 -102Q26 -118 37 -102',6.5)+p('M-13 -88Q0 -92 13 -88Q12 -70 0 -70Q-12 -70 -13 -88z','#8a2f2a',5);
 else s+=[-26,26].map(x=>e_(x,-108,11,14,K,0)+c_(x+4,-113,4.5,'#fff',0)+c_(x-3,-102,2.4,'#fff',0)).join('')+l('M-7 -82Q0 -76 7 -82',5);return s};
const BBODY=w=>{const[c,c2]=BC[w];return p('M-42 -70Q-70 -28 -44 0Q0 16 44 0Q70 -28 42 -70Q0 -50 -42 -70z',c,7.5)+l('M-44 -64Q0 -28 46 -14M44 -62Q24 -46 4 -38',5,c2)+(w==='bon'?'':HRT(-6,-14,.32))};
const babS=(w,e,b)=>BBODY(w)+BHEAD(w,e,b);
// em bé đứng thẳng (quấn khăn). e: cry|sleep|happy|norm
const baby=(x,y,s,t,w='mit',e='norm',r=0,o={})=>on(x+(e==='cry'?[0,-2,2][fl(t*12)%3]*s:0),y,s,r,()=>D(babS(w,e,fl(t*(e==='cry'?6:1.2))%2)),1,o.sq??(1+.015*sin(t*3)));
const oa=(x,y,t,n=3,sz=54,dir=1)=>{for(let i=0;i<n;i++){const u=(t*.55+i/n)%1;T('OA',x+dir*(10+u*340),y+40-u*190+22*sin(u*7+i),sz*(.7+.5*u),'#fff',{a:min(1,u*8)*(1-u**3),r:dir*(8-16*(i%2))})}};
const cryL=(x,y,s,t)=>{const k=1+.1*sin(t*22);on(x,y,s*k,0,()=>D(l('M-92 -30L-124 -44M-84 -74L-108 -98M92 -30L124 -44M84 -74L108 -98M-96 12H-128M96 12H128',8,'#ffd62e')))};
// người bế em bé: m='arm' bế ngang | 'diu' địu trước ngực
const SLG=c=>p('M-58 -118Q0 -84 62 -118Q78 -58 44 -30Q0 -10 -42 -30Q-76 -58 -58 -118z',c,7.5)+l('M-40 -98Q0 -74 46 -98',4,'#fff',.5);
function hold(d,x,y,s,t,o={}){const{w='mit',e='norm',m='arm',hand=1,...q}=o,f_=q.flip?-1:1;C(d,x,y,s,t,q);const run_=q._run?abs(sin((t*q._run+(d.seed||0))*PI*2))*22:0;const dx=(q._dx||0)+(q._shv?[0,-4,4,-3,4][fl(t*12)%5]*q._shv:0);
 on(x+dx*s,y-((q._bob||0)+run_)*s,s,(q._rot||0)+(q._run?f_*5:0),()=>{const sk=d.skin;if(m==='diu'){const c=w==='cam'?'#c8501a':'#3a7a3a';D(l(`M${-46*f_} -216L${44*f_} -84M${52*f_} -214L${-40*f_} -84`,24)+l(`M${-46*f_} -216L${44*f_} -84M${52*f_} -214L${-40*f_} -84`,13,c));baby(4*f_,-34,.74,t,w,e,3*sin(t*2));D(SLG(c));if(hand)D(FLAT.hand(-62,-64,sk,-30,true,1.25))}else{baby(66*f_,-66,.8,t,w,e,-60*f_+3*sin(t*2));D(FLAT.hand(-34*f_,-78,sk,-40*f_,f_>0,1.35)+FLAT.hand(82*f_,-52,sk,40*f_,f_<0,1.35))}})}
// nôi gỗ (nhìn ngang)
const NOIB=p('M-128 -118Q0 -86 128 -118L112 -14H-112z','#8a5a34',8),NOIF=c=>p('M-140 -84Q0 -50 140 -84L118 -10Q0 14 -118 -10z','#c98f55',8)+l('M-70 -60V-4M0 -56V2M70 -60V-4',5,K,.35)+p('M-140 -92Q0 -58 140 -92V-72Q0 -38 -140 -72z',c,6)+l('M-118 4Q0 40 118 4',18)+l('M-118 4Q0 40 118 4',8,'#8a5a34');
const noi=(x,y,s,t,w,e,o={})=>on(x,y,s,(o.rk??1)*2*sin(t*2),()=>{D(NOIB);if(w)baby(0,-38,.95,t,w,e);D(NOIF(BC[o.c||w||'mit'][0]))});
// --- nhà sàn
const NHS=(c,lit=1)=>l('M-170 4V-78M-60 4V-78M60 4V-78M170 4V-78',20)+l('M-170 4V-78M-60 4V-78M60 4V-78M170 4V-78',10,'#8a5a34')+r_(-186,-196,372,116,'#b98048',8,3)+l('M-140 -194V-84M-100 -194V-84M100 -194V-84M140 -194V-84',4,K,.35)+r_(-212,-90,424,18,'#8a5a34',7,4)+p('M-40 -88V-176H40V-88z',lit?'#ffd98a':'#4a3222',6)+r_(-140,-168,66,50,lit?'#ffe48a':'#4a4a6a',6,4)+r_(74,-168,66,50,lit?'#ffe48a':'#4a4a6a',6,4)+l('M-24 -82L-40 6M24 -82L8 6M-30 -58H20M-34 -34H14M-38 -10H10',7,'#6a4326')+p('M-262 -178L-150 -330H150L262 -178Q0 -150 -262 -178z','#a8743f',8)+l('M-200 -200L-112 -322M-110 -184L-50 -326M0 -172V-328M110 -184L50 -326M200 -200L112 -322',4.5,K,.4)+p('M-166 -326H166V-344H-166z',c,7);
const nhaS=(x,y,s,t,w='cam',o={})=>{G(NHS(BC[w][0],o.lit??1),x,y,s);if(o.sm!==0)smoke(x+90*s,y-346*s,s,t)};
const PEAK=(c,c2)=>p('M-330 0Q-260 -90 -190 -190Q-150 -260 -96 -300Q-50 -340 0 -288Q60 -220 110 -150Q190 -70 330 0z',c,6)+f('M-20 -300Q60 -220 110 -150Q190 -70 330 0H60Q110 -120 -20 -300z',K,.12)+(c2?p('M-150 -250Q-96 -340 -30 -318Q20 -280 44 -240Q0 -262 -30 -236Q-66 -262 -92 -232Q-120 -256 -150 -250z',c2,0):'');
const MIST=(x,y,s,a=.85)=>on(x,y,s,0,()=>D(f('M-300 20Q-320 -30 -230 -28Q-190 -70 -110 -46Q-40 -86 40 -48Q120 -80 180 -40Q290 -46 300 0Q300 30 240 26H-240Q-290 30 -300 20z','#fff',a)));
// bản trên núi: hai nhà, con suối ở giữa. o.tod, o.fl lũ
function nui(t,o={}){const sn=SZ==='snow',tod=o.tod||'day',ng=tod==='night';sky(tod,t);const m=ng?['#5a6ab0','#4a589a']:sn?['#a8bcd4','#8fa8c4']:['#8fb8cc','#6fa0a8'];
 G(PEAK(m[0],sn?'#fff':0),170,420,1.05);G(PEAK(m[0],sn?'#fff':0),1130,420,1.15);G(PEAK(m[1],sn?'#fff':0),640,430,1);for(let i=0;i<4;i++)MIST(((i*430+t*9)%1900)-260,386-(i%2)*34,.95,ng?.35:.8);
 const gr=ng?['#4a6a7a','#3f5f6a','#35535f']:sn?['#e2ecf5','#d2e0ec','#f4f8fc']:['#a8cc5a','#8cbb4c','#74a840'];
 D(p('M-60 440Q300 390 640 424T1340 420V800H-60z',gr[0],6)+l('M-40 462Q300 412 640 446T1320 442',4,K,.25)+p('M-60 492Q300 448 640 474T1340 470V800H-60z',gr[1],6)+p('M-60 548Q320 508 640 528T1340 522V800H-60z',gr[2],7));
 if(o.st!==0){const W_=o.fl?1.75:1,w=5*sin(t*2);D(p(`M${640-26*W_} 470Q${600-20*W_} 540 ${650-70*W_} 600T${fl(610-150*W_+w)} 760H${fl(690+150*W_+w)}Q${680+100*W_} 660 ${670+60*W_} 600T${640+26*W_} 470z`,o.fl?'#b08a5a':ng?'#4a78c0':'#5ab8ee',8));for(let i=0;i<9;i++){const u=(t*(o.fl?.8:.3)+i/9)%1;on(640+(rn(i)-.5)*250*u*W_,490+u*230,.6+u,0,()=>D(l('M-16 0q8 -8 16 0t16 0',5,'#fff',.8)))}if(!o.fl)for(const[x,y,s]of[[560,640,.5],[640,646,.55],[720,640,.5]])D(e_(x,y,fl(56*s*1.3),fl(20*s*1.3),'#a4a8b4',6))}
 if(o.h1!==0)nhaS(o.x1||270,o.y1||620,o.s1||.86,t,'cam',{lit:o.l1??1,sm:o.sm1});if(o.h2!==0)nhaS(o.x2||1010,o.y2||620,o.s2||.86,t,'mit',{lit:o.l2??1,sm:o.sm2});if(o.rain)rain(t,150,.5,-.2)}
// suối nhìn ngang: hai bờ, nước ở giữa
function suoi(t,o={}){const ng=o.tod==='night',fl_=o.fl;sky(o.tod||'day',t);G(PEAK(ng?'#5a6ab0':'#8fb8cc'),300,450,1.1);G(PEAK(ng?'#4a589a':'#6fa0a8'),950,450,1.2);MIST(300+t*8,410,1,.5);MIST(900+t*8,420,1,.5);
 if(o.h2)nhaS(1120,500,.52,t,'mit',{lit:o.l2??1});if(o.h1)nhaS(130,500,.52,t,'cam',{lit:o.l1??1});
 const c=ng?'#3f5f6a':'#8cbb4c',y=fl_?560:620;D(p('M-60 500H1340V800H-60z',ng?'#4a6a7a':'#a8cc5a',6)+`<rect x="-60" y="${y}" width="1400" height="300" fill="${fl_?'#a8804e':ng?'#4a78c0':'#5ab8ee'}"/>`+l(`M-60 ${y}H1340`,7));for(let i=0;i<20;i++)on(((i*197+t*(fl_?520:90))%1500)-100,y+22+(i%5)*30,fl_?1.7:1.2,0,()=>D(l('M0 0q9 -10 18 0t18 0',5,'#fff',.75)));
 return y}
const bank=(t,o={})=>{const ng=o.tod==='night',c=ng?'#35535f':'#74a840',a=o.fl?.55:1;D(p(`M-60 ${o.fl?560:560}H${fl(230*a)}Q${fl(300*a)} 600 ${fl(320*a)} 800H-60z`,c,8)+p(`M1340 560H${fl(1280-230*a)}Q${fl(1280-300*a)} 600 ${fl(1280-320*a)} 800H1340z`,c,8))};
const sp2=(x,y,s,t)=>{for(let i=0;i<2;i++){const u=(t*1.2+i/2)%1;D(`<ellipse cx="${fl(x)}" cy="${fl(y)}" rx="${fl((60+u*70)*s)}" ry="${fl((12+u*12)*s)}" fill="none" stroke="#fff" stroke-width="6" opacity="${(1-u).toFixed(1)}"/>`)}};
// người lội nước tới gối
function loi(fn,y){X.save();X.beginPath();X.rect(-100,-100,1500,y+100);X.clip();fn();X.restore()}
// trong nhà sàn. o.w phe, o.tod, o.fire, o.fx, o.win
function nha(t,o={}){const w=o.w||'cam',ng=o.tod==='night',mit=w==='mit';full(mit?'#b98a52':'#c98f58');for(let i=0;i<14;i++)D(l(`M${i*100-20} -10V540`,5,'#8a5a30',.6));D(l('M-20 64H1300',26)+l('M-20 64H1300',14,'#8a5a34')+p('M-20 82H1300V104Q1240 130 1180 104Q1120 130 1060 104Q1000 130 940 104Q880 130 820 104Q760 130 700 104Q640 130 580 104Q520 130 460 104Q400 130 340 104Q280 130 220 104Q160 130 100 104Q40 130 -20 104z',BC[w][0],6));
 if(o.win!==0){const x=o.wx??300,y=290;D(r_(x-120,y-100,240,190,'#6a4326',8,6));X.save();X.beginPath();X.rect(x-104,y-86,208,160);X.clip();X.fillStyle=ng?'#33407a':SZ==='snow'?'#cfe0ee':'#a8dcf0';X.fillRect(x-104,y-86,208,160);on(x+20,y+90,.42,0,()=>D(PEAK(ng?'#26305c':'#7fa8b8',SZ==='snow'?'#fff':0)));if(ng)D(c_(x-60,y-50,18,'#fff6d0',4));if(o.rain)for(let i=0;i<16;i++){const yy=((rn(i)*160+t*420)%180)-10;D(l(`M${fl(x-104+rn(i+5)*208)} ${fl(y-86+yy)}v20`,4,'#cfe0ff'))}X.restore();D(l(`M${x} ${y-86}V${y+74}M${x-104} ${y-6}H${x+104}`,7))}
 D(p('M-20 540H1300V760H-20z',mit?'#94683c':'#a06c3e',8)+l('M-20 600H1300M-20 670H1300',4,K,.25));
 if(ng)tint('#7c84c8',o.nk??.7);
 if(o.fire!=null){const x=o.fx??1040,y=o.fy??640;D(e_(x,y+4,120,30,'#6a6e7a',7)+e_(x,y,92,20,'#3a2c28',0));if(o.fire>0){if(o.pot)pot(x,y,1.15*o.fire,t);else fire(x,y,1.15*o.fire,t);glow(x,y-60,ng?460:260,ng?.8:.4)}else{G(LOGS,x,y,1);smoke(x,y-20,.8,t,.6)}}}
// một trăm người nằm ngủ, nhìn từ trên
const BLK=['#4a7ab8','#5a9a5a','#b8684a','#7a6ab0','#c89a3a','#4a9a94'];
const PIL=p('M-92 -390Q0 -410 92 -390Q104 -300 92 -224Q0 -206 -92 -224Q-104 -300 -92 -390z','#f6f2e8',9),CHAN=c=>p('M-100 -222Q0 -196 100 -222Q112 -100 104 24Q0 44 -104 24Q-112 -100 -100 -222z',c,10)+p('M-101 -222Q0 -196 101 -222V-184Q0 -158 -101 -184z','#fff',7)+l('M-60 -120V0M0 -110V10M60 -120V0',5,K,.2);
const floorT=(ng=1)=>{full('#94683c');for(let i=0;i<9;i++)D(l(`M-20 ${i*90+20}H1300`,5,K,.3));if(ng)tint('#7c84c8',.75)};
function beds(t,o={}){const{ex,cols=11,rows=[330,500,676],s=.37,k0=0,up,x0=60,x1=1220}=o;let n=0;rows.forEach((y,r)=>{for(let i=0;i<cols;i++){const k=++n+k0,x=x0+(x1-x0)*(i+.5)/cols;if(o.skip&&o.skip(n))continue;const e=typeof ex==='function'?ex(k,n):ex||'closed';on(x,y,s,0,()=>D(PIL));M(false,k,x,y,s,{expr:e});const j=up?up(n):0;on(x,y+j*70*s,s*(1+.01*sin(t*2+k)),0,()=>D(CHAN(BLK[k%6])),1,1-j*.45)}})}
// một người nằm cận cảnh
function bed1(d,x,y,s,t,o={},c='#4a7ab8',dy=0){on(x,y,s,0,()=>D(PIL));C(d,x,y,s,t,{sh:0,expr:'closed',...o});on(x,y+dy*s,s*(1+.01*sin(t*2)),0,()=>D(CHAN(c)))}
// --- trái tim & điểm
const HG=HEART.replace('#ff4a5a','#5a4a5a').replace(/#fff/g,'#7a6a7a');
function hearts(x,y,s,n,p0,u,gx=100){for(let i=0;i<10;i++){const xx=x+(i%5-2)*gx*s,yy=y+fl(i/5)*96*s;if(i<n)G(HEART,xx,yy+3*sin(i),s*.9);else if(i<p0&&u<1){G(HG,xx,yy,s*.9,0,1,1,u);G(HEART,xx,yy-50*u*s,s*.9*(1+.3*u),12*u,1,1,1-u)}else G(HG,xx,yy,s*.9,0,1,1,.75)}}
function spl(t){X.save();X.beginPath();X.rect(0,0,640,H);X.clip();rays('#d9661a','#e4752a',t,320,420);X.restore();X.save();X.beginPath();X.rect(640,0,640,H);X.clip();rays('#2f8547','#3a9253',-t,960,420);X.restore();midl()}
function diem(t,o){spl(t);const{c,m,pc=c,pm=m,ac,am}=o;const F=(x,n,p0,at,w,nm,col)=>{const u=at==null?1:sg(t,at,at+.8),v=fl(lerp(p0,n,u)+.5);label(nm,x,84,col,50,{k:pop(t,.05)});baby(x-170,400,1.25,t,w,at!=null&&t>at&&p0>n?'cry':n>=8?'happy':'norm');T(''+v,x+90,300,190,YE,{k:at!=null&&t>=at?1+.15*(1-sg(t,at,at+.35)):1});T('TRÁI TIM',x+90,372,50,'#fff');D(r_(x-280,436,560,216,'#fff8e6',9,24));hearts(x,498,1,n,p0,u)};F(320,c,pc,ac,'cam','BÉ CAM (ÔNG BỐ)','#a8480e');F(960,m,pm,am,'mit','BÉ MÍT (THANH NIÊN)','#1f6a34')}
const loseH=(x,y,t,a,s=1.6)=>{const u=sg(t,a,a+1.3);if(t>a)on(x,y-70*u,s*pop(t,a),0,()=>{D(p('M0 40Q-60 0 -44 -34Q-22 -58 0 -28L-10 -8L8 6L-6 20z','#ff4a5a',6));on(16*u,6*u,1,14*u,()=>D(p('M0 -28Q22 -58 44 -34Q60 0 0 40L-6 20L8 6L-10 -8z','#ff4a5a',6)))});T('-1',x+88*s+40,y+34-70*u,110,'#ff5a45',{k:pop(t,a+.1)})};
// --- đạo cụ
const TA_=l('M-190 0H190',18)+l('M-190 0H190',8,'#c8d0d8')+[-1,1].map(m=>r_(m*150-16,-76,32,152,'#3a3f4c',7,8)+r_(m*112-13,-56,26,112,'#e8483e',7,7)).join('');
const BSUA=lv=>p('M-30 -10Q-36 -70 -28 -104H28Q36 -70 30 -10Q0 4 -30 -10z','#eef8ff',7)+(lv?f(`M-27 -14Q-32 ${-40-lv*30} -28 ${-34-lv*42}Q0 ${-26-lv*42} 28 ${-34-lv*42}Q32 ${-40-lv*30} 27 -14Q0 -4 -27 -14z`,'#fff6dc'):'')+l('M10 -30H24M10 -48H24M10 -66H24M10 -84H24',4,'#4a90d0')+p('M-34 -104H34V-126H-34z','#ffb02e',6)+p('M-20 -126Q-20 -146 -9 -150Q-10 -168 0 -170Q10 -168 9 -150Q20 -146 20 -126z','#f2c08a',6);
const TAA=p('M-110 -70Q0 -40 110 -70L104 -24Q60 -10 46 50Q0 70 -46 50Q-60 -10 -104 -24z','#fff',8)+l('M-52 -16Q-30 10 -34 48M52 -16Q30 10 34 48',4,'#b8c8d8')+r_(-108,-62,30,24,'#8fd04f',5,5)+r_(78,-62,30,24,'#8fd04f',5,5);
const LONS=p('M-60 0V-130H60V0z','#4aa3e0',8)+p('M-66 -130H66V-150H-66z','#dfe5ea',7)+p('M-60 -104H60V-34H-60z','#fff',5);
const CAFE=p('M-50 -80H50L42 0H-42z','#fff',8)+l('M50 -66q34 4 28 30q-8 20 -34 16',12)+l('M50 -66q34 4 28 30q-8 20 -34 16',5,'#fff')+e_(0,-80,50,13,'#5a3520',7);
const NOIC=(c='#59616b')=>p('M-120 -110H120Q124 0 80 0H-80Q-124 0 -120 -110z',c,9)+e_(0,-110,120,26,'#fff8e6',8)+l('M-122 -84h-26M122 -84h26',14);
const GOI=p('M-110 -60Q-60 -84 0 -72Q60 -84 110 -60Q96 0 110 60Q60 84 0 72Q-60 84 -110 60Q-96 0 -110 -60z','#f6f2e8',8)+l('M-70 -30q10 14 0 30M70 -30q-10 14 0 30',5,K,.4);
const GHO=p('M-70 80V-20Q-70 -100 0 -100Q70 -100 70 -20V80L46 56L22 80L0 58L-22 80L-46 56z','#fff',8)+e_(-22,-26,11,16,K,0)+e_(26,-26,11,16,K,0)+e_(2,8,12,15,K,0);
const CHEN=p('M-46 -50H46Q44 0 0 2Q-44 0 -46 -50z','#fff',7)+e_(0,-50,46,11,'#b5793a',6)+l('M-34 -30H34',5,'#4aa3e0');
const TORCH=l('M0 60V-60',20)+l('M0 60V-60',10,'#8a5a34')+p('M-16 -58H16L22 -92H-22z','#5a4636',6);
const torch=(x,y,s,t,r=0)=>on(x,y,s,r,()=>{D(TORCH);flame(0,-84,.75,t)});
const BANG=(w,h)=>r_(-w/2,-h/2,w,h,'#6a4326',9,8)+r_(-w/2+18,-h/2+18,w-36,h-36,'#2f5a48',5,3);
// bảng phân công. rows=[[chữ,tên]], hiện dần
function bang(x,y,s,t,ti,rows,o={}){on(x,y,s,0,()=>{const w=o.w||620,h=o.h||(120+rows.length*64);D(BANG(w,h));T(ti,0,-h/2+66,40,YE,{sw:0});rows.forEach(([a,b,k=0,c],i)=>{const yy=-h/2+128+i*62;if(t>k){T(a,-w/2+44,yy,36,c||'#fff',{sw:0,al:'left',w:700});if(b)T(b,w/2-44,yy,36,'#a8f0b8',{sw:0,al:'right',w:700})}})})}
const ecg=(x,y,w,h,t,c='#5fe07a',v=.45)=>{let s='';for(let i=0;i<=w;i+=5){const u=((i/w*4+0)%1),z=u>.42&&u<.46?-.3:u>=.46&&u<.5?1:u>=.5&&u<.54?-.5:u>.66&&u<.78?.22*sin((u-.66)/.12*PI):0;s+=(i?'L':'M')+fl(x+i)+' '+fl(y-z*h)}D(l(s,7,c));const p_=(t*v)%1;X.fillStyle='rgba(16,24,40,.75)';X.fillRect(x+w*p_,y-h*1.2,46,h*2)};
const scr=(x,y,w,h)=>D(r_(x-w/2,y-h/2,w,h,'#101828',10,18));
const YR=VSE.map(([y,a,b,n,s])=>[y,a-5,b-10,n,s]),YF=[[590,10,1270,14,.38],[650,0,1280,12,.46],[724,-10,1290,10,.58]];
return {
 DC,TC,OR,LM,PK,DAD,DAT,DAP,TUN,VIN,UTT,MOM,VHM,TSH,HRT,BC,BHEAD,BBODY,babS,baby,oa,cryL,SLG,hold,NOIB,NOIF,noi,NHS,nhaS,PEAK,MIST,nui,suoi,bank,sp2,
 loi,nha,BLK,PIL,CHAN,floorT,beds,bed1,HG,hearts,spl,diem,loseH,TA_,BSUA,TAA,LONS,CAFE,NOIC,GOI,GHO,CHEN,TORCH,torch,BANG,bang,ecg,scr,YR,YF,damDong};
});
