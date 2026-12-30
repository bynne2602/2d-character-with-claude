// Thảo nguyên, nhà cỏ, dê, sói, trồng trọt, bốn mùa
KhoHinh.them('thao-nguyen','Thảo nguyên, nhà cỏ, dê, sói, trồng trọt, bốn mùa',()=>{
const MATCH=on_=>p('M-5 0V-120H7V0z','#e6c48a',5)+p('M-10 -118Q-12 -144 1 -146Q14 -144 12 -118Q1 -112 -10 -118z',on_===2?'#3a3230':'#e8382f',5);
const MBOX=p('M-70 -34H70V34H-70z','#e8b23a',7)+p('M-70 -34H70V-14H-70zM-70 14H70V34H-70z','#7a4a2a',5)+g(FL1,0,24,.42);
const MBOXO=p('M-100 -44H100V44H-100z','#f1e3c4',7)+p('M-100 20H100V60H-100z','#e8b23a',7)+p('M-100 44H100V60H-100z','#7a4a2a',5);
const HOE=l('M0 40V-170',17)+l('M0 40V-170',8,'#b5834f')+p('M-8 -178H22Q70 -172 84 -128Q50 -146 14 -146H-8z','#9aa5b0',6);
const HOES=l('M0 0V-110',17)+l('M0 0V-110',8,'#d9a45f')+p('M-8 -118H22Q70 -112 84 -68Q50 -86 14 -86H-8z','#9aa5b0',6);
const GOATB=p('M-74 -46L-70 0H-56L-50 -44zM-40 -44L-36 0H-22L-20 -44zM30 -44L32 0H46L50 -44zM56 -44L62 0H76L74 -50z','#cdb79a',5)+p('M-92 -92Q-96 -128 -60 -124H48Q86 -124 86 -84Q86 -40 50 -38H-54Q-90 -40 -92 -92z','#f1e6d2',7)+p('M-88 -104q-22 -16 -26 4q10 14 26 8z','#f1e6d2',5)+l('M-50 -44q8 10 16 0t16 0t16 0t16 0',4,K,.4);
const GOATH=p('M-4 6L-34 24Q-44 8 -20 -6z','#e2d2b8',5)+p('M4 -34Q-10 -74 -36 -78Q-14 -58 -14 -28zM26 -36Q20 -82 -4 -96Q12 -66 8 -34z','#a08a6a',5)+p('M-18 -10Q-16 -42 16 -40Q44 -38 62 -8Q74 14 54 24Q30 30 8 26Q-20 22 -18 -10z','#f1e6d2',6)+p('M30 26Q34 52 46 58Q52 42 48 26z','#fff',5)+c_(18,-12,10,'#fff',4)+c_(21,-11,5,K,0)+l('M56 6l5 2M40 18q10 2 16 -4',4.5);
function goat(x,y,s,t,o={}){const r=o.run?abs(sin(t*9+x))*18:0;if(o.sh!==0)G(e_(0,0,84,11,K,0,.17),x,y+2,s);on(x,y-r*s,s,(o.r||0)+(o.run?-4:0),()=>{D(GOATB);on(86,-128+(o.eat?56:0),1,(o.eat?34:0)+4*sin(t*2.2+x),()=>D(GOATH))},o.f||1)}
const GOATS='#';
const WOLF=p('M-70 -50L-72 0H-54L-44 -46zM40 -48L44 0H62L62 -52z','#5e6674',5)+p('M-96 -84Q-150 -96 -160 -56Q-124 -62 -92 -52z','#6d7686',6)+p('M-98 -84Q-60 -112 40 -104Q84 -98 80 -60Q60 -40 -60 -42Q-100 -46 -98 -84z','#6d7686',7)+p('M40 -96L46 -160L70 -134L96 -156L104 -116L148 -92Q146 -74 112 -72Q90 -56 60 -64Q36 -72 40 -96z','#7c8698',6)+p('M84 -112l14 6l-16 5z','#ffd23f',3.5)+l('M112 -78l6 8l5 -8l6 7',4);
const TURN=p('M-8 -26Q-34 -66 -44 -52Q-30 -40 -12 -24M0 -26Q0 -80 12 -76Q12 -50 6 -24M8 -26Q34 -62 42 -46Q28 -36 12 -22','#4fb050',5)+p('M-30 -14Q-26 -32 0 -30Q28 -32 32 -14Q34 16 4 40Q-28 18 -30 -14z','#e6a060',6)+l('M-16 -6h10M8 6h10M-8 14h8',4,K,.5);
const PLANT=p('M-6 0Q-34 -44 -46 -32Q-34 -14 -10 0M0 0Q-2 -58 10 -56Q12 -30 6 0M6 0Q34 -40 42 -26Q30 -10 12 0','#4fb050',5);
const DUNG=e_(0,0,30,13,'#8a6a42',5)+l('M-12 -2h10M4 3h10',3.5,K,.5);
const STONE=p('M-24 0Q-32 -40 -12 -58Q10 -68 24 -46Q32 -20 26 0z','#f6f6f2',6)+f('M8 -58Q30 -40 26 0H10z','#17324f',.12);
const BUCK=lv=>p('M-34 -58L-26 6H26L34 -58z','#a8743f',6)+l('M-31 -36H31M-28 -12H28',5)+e_(0,-58,34,10,lv?'#4ab8f4':'#6a4a2a',5)+l('M-34 -58Q0 -112 34 -58',5);
const ANT=(c='#8a3a2a')=>l('M-30 -30l-22 30M-4 -32l-4 32M22 -30l20 30M-24 -34l-30 14M28 -36l30 14',6)+e_(-46,-38,34,24,c,6)+e_(-4,-38,18,15,c,6)+c_(36,-46,24,c,6)+l('M44 -66q4 -24 22 -26M34 -68q-2 -24 12 -32',5)+c_(42,-50,8,'#fff',3.5)+c_(44,-49,3.8,K,0);
const SOD=p('M-112 0V-78Q-110 -92 -96 -92H96Q110 -92 112 -78V0z','#8f6a42',7)+l('M-110 -30H110M-110 -60H110M-70 -90V-60M-10 -90V-60M54 -90V-60M-92 -58V-30M-38 -58V-30M78 -58V-30M-66 -28V0M62 -28V0',4.5,K,.5)+p('M-26 0V-58Q0 -74 26 -58V0z','#4a3020',6)+p('M-130 -84Q-100 -140 0 -146Q100 -140 130 -84Q110 -96 92 -84Q70 -98 48 -84Q24 -98 0 -84Q-24 -98 -48 -84Q-72 -98 -94 -84Q-110 -96 -130 -84z','#7fbf4f',7);
const SODS=SOD+p('M-128 -92Q-100 -148 0 -154Q100 -148 128 -92Q80 -122 40 -112Q0 -126 -44 -112Q-90 -122 -128 -92z','#ffffff',6);
const HUTG=p('M-120 0Q-126 -110 -46 -160Q0 -186 46 -160Q126 -110 120 0z','#d9b45a',8)+l('M-86 -6Q-90 -90 -34 -148M-44 -4Q-50 -100 -8 -164M60 -6Q62 -100 20 -160M94 -6Q92 -90 40 -152',4.5,K,.45)+p('M-34 0V-70Q0 -104 34 -70V0z','#4a3020',6)+p('M-30 -166Q0 -200 34 -164Q0 -150 -30 -166z','#b98f3c',6);
const HOLE=p('M50 -128q20 -14 34 4q6 20 -14 24q-24 -4 -20 -28z','#3a2a1c',4);
const BED=p('M-170 0Q-186 -46 -150 -54Q-60 -76 150 -56Q184 -44 172 0z','#e8c868',7)+l('M-150 -20l24 -14M-100 -8l30 -22M-40 -14l26 -26M20 -6l30 -26M80 -12l26 -24M130 -8l18 -20M-160 -40l-14 -14M-90 -62l-8 -16M20 -66l8 -16M110 -60l14 -12',4.5,K,.6);
const WISP='M0 0q-14 -20 0 -40t0 -40t0 -40t0 -40';
const smoke=(x,y,s,t,a=.8)=>{for(let i=0;i<5;i++){const u=(t*.22+i/5)%1;X.globalAlpha=a*(1-u);D(c_(fl(x+sin(u*6+i)*14*s+u*26*s),fl(y-u*150*s),fl((9+u*22)*s),'#eef1f4',0));X.globalAlpha=1}};
const EARP=p('M-20 60Q-44 40 -38 0Q-40 -70 10 -72Q58 -68 56 -14Q54 14 32 30Q20 44 14 62Q0 84 -20 60z','#f2c9a4',8)+l('M-14 -2Q-14 -44 12 -44Q34 -42 32 -14Q30 4 12 10Q-2 16 4 32',7);
const EYEP=p('M-90 0Q-40 -58 0 -58Q40 -58 90 0Q40 54 0 54Q-40 54 -90 0z','#fff',8)+c_(0,-2,36,'#7a4a26',6)+c_(0,-2,17,K,0)+c_(12,-15,9,'#fff',0);
const MEAT=l('M-60 -30H60',10,'#9a6a40')+p('M-40 -28Q-48 20 -30 36Q-14 30 -18 -28zM-6 -28Q-10 28 6 44Q20 34 18 -28zM30 -28Q28 18 42 30Q58 20 50 -28z','#c0553f',5);
const HEAPP=n=>{let s='';for(let r=0;r<n;r++)for(let i=0;i<n-r;i++)s+=g(DUNG,(i-(n-r-1)/2)*50,-r*20,1);return s};
const STAR=p('M0 -24L7 -7L24 -6L11 6L15 24L0 14L-15 24L-11 6L-24 -6L-7 -7z','#ffd23f',5);
const EMBER=e_(0,0,110,26,'#3a2c28',7)+f('M-80 -4Q-50 -22 -20 -8Q10 -26 40 -8Q64 -20 84 -2Q40 14 -80 -4z','#ff7a2a')+f('M-46 -6Q-30 -14 -10 -6Q16 -16 44 -4Q10 6 -46 -6z','#ffd75a');
// --- nhân vật
const PHE={hair:'messy',hairC:'#3a2516',face:'chubby',outfit:'tee',shirt:'#c98b45',trim:'#8a5a2a',pants:'#5a4a3a',marks:['stubble'],seed:6,brows:'thick'};
const MAY={hair:'wavy',hairC:'#2a1c1e',eyes:'big',outfit:'blouse',shirt:'#3f7fd0',pants:'#2c3a5a',seed:12,marks:['earring']};
const BUA={hair:'crew',hairC:'#e4e0d8',brows:'thick',face:'square',marks:['wrinkles'],beard:'goatee',beardC:'#efece4',mustache:true,mustacheC:'#efece4',outfit:'shirt',shirt:'#7a5a46',trim:'#5a4030',pants:'#3f3a34',details:['apron'],skin:'#e6b48c',seed:31};
const CU=a=>({hair:a<16?'pigtails':'ponytail',hairC:'#2a1a14',face:'round',eyeSize:a<13?1.2:1.12,outfit:a<16?'overalls':'blouse',shirt:a<16?'#fff0c2':'#e86a7a',pants:a<16?'#d8506a':'#4a3a5a',scarf:'#ffd23f',build:a<13?'child':'slim',blush:true,seed:14});
const SCI={hair:'sidePart',hairC:'#2a1a14',outfit:'blouse',shirt:'#f6f4ee',pants:'#4a5a78',marks:['glasses'],seed:41};
const SG=(t,s=0)=>['point','chest','beckon','stop','clap','shrug','wave'][(fl(t*2.4+s*3))%7];
// nằm: đầu bên trái, mặt ngửa
function lie(d,x,y,s,t,o={}){const{r=-88,...q}=o;G(e_(-150,0,200,14,K,0,.17),x,y+4,s,0,r>0?-1:1);C(d,x,y-70*s,s,t,{expr:'closed',sh:0,_rot:r,_sq:1+.015*sin(t*2.2),...q})}
// --- cảnh nền
const GRS={day:['#b9dc78','#9ccc5e','#84bb4e','#5f9a3a'],snow:['#f2f7fc','#e4eef7','#d5e3f0','#a8bccf']};
const TUFT=c=>l('M-16 0q-4 -16 -12 -24M-6 0q0 -22 -4 -34M4 0q2 -20 8 -30M14 0q4 -12 12 -18',4.5,c);
function tufts(t,c,L){for(const[x,y,s]of L)on(x,y,s,4*sin(t*1.7+x*.01),()=>D(TUFT(c)))}
const SN=o=>o.snow??(SZ==='snow'),GR=o=>GRS[SN(o)?'snow':SZ==='snow'?'day':SZ];GRS.dry=['#e6d98a','#d8c468','#c9b050','#a08a34'];GRS.fall=['#f0c878','#e6a850','#d8923e','#a8682a'];GRS.melt=['#dfe8d0','#c4d8a0','#a9c97c','#7fa050'];function steppe(t,o={}){const tod=o.tod||'day',g=GR(o),mc=SN(o)?'#c4d4e4':'#8fb4c4';sky(tod,t);G(MOUNT(mc),180,372,1.1);G(MOUNT(mc),560,366,.8);G(MOUNT(mc),1080,372,1.25);
 D(p('M-60 372Q220 316 520 356T1000 340T1360 366V800H-60z',g[0],6)+p('M-60 430Q340 384 700 420T1360 404V800H-60z',g[1],6)+(o.g===0?'':p('M-60 500Q300 470 660 492T1360 476V800H-60z',g[2],6)));
 if(o.stream)D(p('M-60 448Q260 420 560 446T1360 424V462Q1000 474 700 486T-60 494z',SN(o)?'#cfe8f8':'#5ab8ee',6)+l('M80 462q14 -8 28 0t28 0M420 456q14 -8 28 0t28 0M800 462q14 -8 28 0t28 0M1100 448q14 -8 28 0t28 0',4.5,'#fff',.85));
 if(o.t!==0)tufts(t,g[3],[[70,560,1.1],[250,680,1.3],[420,540,.9],[610,690,1.2],[800,560,1],[960,680,1.3],[1130,570,1],[1230,690,1.2]])}
function tall(t,y=700,s=1.7,n=34,c=['#6fae42','#8cc356','#5f9a3a']){for(let i=0;i<n;i++){const x=-20+i*1320/(n-1);on(x,y+(i%3)*10,s*(1+.25*rn(i)),7*sin(t*1.6+x*.008),()=>D(p('M-12 0Q-10 -70 4 -108Q14 -60 14 0z',c[i%3],4)+p('M8 0Q14 -50 34 -80Q30 -36 26 0z',c[(i+1)%3],4)))}}
const VPOS=[[800,520,.42],[930,500,.4],[1060,520,.42],[1180,500,.4],[860,590,.5],[1000,600,.52],[1150,590,.5]];
// toàn cảnh thung lũng: đồi trái, làng phải, suối giữa. flood 0..1, fire 0..1, ditch 0..1
function valley(t,o={}){steppe(t,{tod:o.tod,snow:SN(o),t:0});const g=GR(o);
 D(p('M700 402Q640 450 690 520T660 640T700 800H800Q740 700 780 610T760 500T730 402z',SN(o)?'#cfe8f8':'#5ab8ee',6));
 if(o.village!==0){const n=o.village??7;for(let i=0;i<n;i++){const[x,y,s]=VPOS[i];G(SN(o)?SODS:SOD,x,y,s)}if(o.vfire!==0)fire(940,672,.55,t);if(o.vsmoke!==0)smoke(940,630,.6,t)}
 for(let i=0;i<(o.stones||0);i++)G(STONE,800+(i%8)*26,650+fl(i/8)*28,.32);
 if(o.fl){const u=o.fl,yy=lerp(402,760,u);X.save();X.beginPath();X.rect(0,380,1280,yy-380);X.clip();const ww=70+170*u;D(p(`M${fl(715-ww*.2)} 396Q${fl(640-ww)} 470 ${fl(640-ww)} 560T${fl(560-ww)} 820H1400V${fl(560-120*u)}Q${fl(900+300*u)} ${fl(560-110*u)} ${fl(800+ww)} 480T740 396z`,'#4a9ad0',7));for(let i=0;i<26;i++)on(560+rn(i)*700*u+80*sin(t+i),440+rn(i+50)*320,1.3,0,()=>D(l('M0 0q9 -9 18 0t18 0',5,'#fff',.8)));X.restore();if(u<.98)for(let i=0;i<12;i++)D(c_(fl(700-ww*.9+i*(ww*2+120)/11),fl(yy-8+9*sin(t*16+i*2)),fl(20+16*u+5*sin(t*13+i)),'#ffffff',5))}
 D(p('M-60 800V420Q20 300 170 262Q330 226 440 300Q560 390 640 640Q660 720 640 800z',g[1],8)+f('M440 300Q560 390 640 640Q660 720 640 800H480Q560 560 440 300z','#17324f',.1));
 if(o.ditch){X.save();X.beginPath();X.rect(300,0,lerp(0,600,o.ditch),720);X.clip();D(l('M380 300Q480 420 560 540T900 600',20)+l('M380 300Q480 420 560 540T900 600',11,'#5ab8ee'));X.restore()}
 tufts(t,g[3],[[80,460,.9],[200,560,1],[420,520,.9],[330,650,1.1],[120,690,1.1],[540,690,1]]);
 if(o.hut!==0){if(o.fire)for(let i=0;i<5;i++)flame(170+i*34,268,(.7+.5*rn(i))*o.fire*1.5,t+i*1.7);if((o.fire||0)<1)G(HUTG,240,274,.62);if(o.fire){for(let i=0;i<4;i++)flame(190+i*32,280,(.7+.4*rn(i+9))*o.fire,t+i);smoke(240,170,1.6,t,.7)}else if(o.smoke!==0)smoke(240,160,.7,t)}}
// trên đỉnh đồi: nhìn xuống thung lũng
function hilltop(t,o={}){const tod=o.tod||'day',g=GR(o);sky(tod,t);G(MOUNT(SN(o)?'#c4d4e4':'#8fb4c4'),240,330,1);G(MOUNT(SN(o)?'#c4d4e4':'#8fb4c4'),1040,334,1.1);D(p('M-60 330Q300 300 700 322T1360 316V800H-60z',g[0],6)+p('M560 320Q520 360 600 400T560 520H640Q660 440 640 390T600 320z',SN(o)?'#cfe8f8':'#5ab8ee',5));
 if(o.village!==0)for(const[x,y]of[[690,392],[750,380],[810,396],[720,424],[790,430]])G(SN(o)?SODS:SOD,x,y,.2);if(o.vs)smoke(750,410,.35,t);
 D(p('M-60 560Q200 470 560 480T1100 484Q1260 500 1360 560V800H-60z',g[1],8)+f('M-60 700Q500 640 1360 700V800H-60z','#17324f',.08));tufts(t,g[3],[[80,600,1.1],[330,690,1.3],[520,540,.9],[700,690,1.2],[880,560,1],[1200,650,1.3]]);
 if(o.hut)G(HUTG+(o.hole?HOLE:''),o.hx??1010,o.hy??560,o.hs||1.35);if(o.hut&&o.smoke)smoke(o.hx??1010,(o.hy??560)-250,1,t)}
function villg(t,o={}){steppe(t,{tod:o.tod,snow:SN(o),stream:o.stream??1,t:o.t});const S=SN(o)?SODS:SOD;if(o.houses!==0){G(S,180,556,1.05);G(S,1090,556,1.1);if(o.houses!==2)G(S,640,528,.8)}if(o.fire)fire(o.fx||640,o.fy||650,o.fs||1,t)}
function hutIn(t,o={}){full('#c79a48');for(let i=0;i<17;i++)D(l(`M${-20+i*82} -10q${i%2?18:-14} 240 0 520`,6,'#8a6424',.8));D(p('M-20 500H1300V760H-20z','#8a6238',8)+f('M-20 500H1300V524H-20z',K,.18));if(o.hole!==0){D(p('M850 -10Q880 60 940 50Q1010 70 1040 -10z',o.tod==='day'?'#8fd4f4':'#3c4a78',7));if(o.leak)for(let i=0;i<4;i++){const u=(t*1.6+i/4)%1;G(DROP,930+i*22-30,60+u*u*520,.9)}}if(o.bed!==0)G(BED,o.bx||330,650,1.25);if(o.fire)fire(940,640,1.2*o.fire,t);else if(o.fire===0){G(LOGS,940,640,1.3);if(o.smk)smoke(940,600,1,t,.7)}}
const nite=(a=.5)=>tint('#a59cc6',min(1,a*1.15));
const dark=(t,x,y,r,a=.6)=>{nite(a);glow(x,y,r,.9+.08*sin(t*9))};
function tubers(x,y,n,s=1){for(let i=0;i<n;i++)G(TURN,x+(i-(n-1)/2)*56*s,y,s)}
// tên kho hiện lúc a, số ngày hiện lúc b
function kho(t,a,b,ten,c,v,u,x,y,sz=175){if(t>a)label(ten+' ĐỦ ĂN',x,y-sz*.98,c,44,{k:pop(t,a)});if(t>b)days(t,b,v,u,x,y,sz)}
function days(t,a,v,u,x,y,sz=150){const n=fl(lerp(0,v,eo(sg(t,a,a+u)))+.5);T(''+n,x,y,sz,'#ffd62e',{k:pop(t,a)});T('NGÀY',x,y+sz*.5,sz*.34,'#fff',{k:pop(t,a+.15)})}
function card(x,y,w,h,k,fn){if(k>0)on(x,y,k,0,()=>{D(r_(-w/2,-h/2,w,h,'#fff8e6',9,24));fn()})}
const rowV=(y,x0,x1,n,s)=>[[y,x0,x1,n,s]];
const VR=[[455,690,1270,12,.24],[505,680,1280,12,.28],[565,680,1285,11,.33],[635,680,1290,10,.38],[705,680,1290,10,.42]];
return {
 MATCH,MBOX,MBOXO,HOE,HOES,GOATB,GOATH,goat,GOATS,WOLF,TURN,PLANT,DUNG,STONE,BUCK,ANT,SOD,SODS,HUTG,HOLE,BED,WISP,smoke,EARP,EYEP,MEAT,HEAPP,STAR,EMBER,
 PHE,MAY,BUA,CU,SCI,SG,lie,GRS,TUFT,tufts,SN,GR,steppe,tall,VPOS,valley,hilltop,villg,hutIn,nite,dark,tubers,kho,days,card,rowV,VR};
});
