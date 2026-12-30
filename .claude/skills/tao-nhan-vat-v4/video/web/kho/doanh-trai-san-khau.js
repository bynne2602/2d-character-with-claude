// Doanh trại, sân khấu, cầu treo
KhoHinh.them('doanh-trai-san-khau','Doanh trại, sân khấu, cầu treo',()=>{
const IDC='#b5308f',QNC='#3f7a34';
const zDAN={hair:'long',hairC:'#7a4ad8',face:'oval',eyes:'lash',brows:'thick',marks:['earring'],outfit:'blouse',shirt:'#2c2440',trim:'#ffd23f',pants:'#1f1a30',skin:'#f7d8c0',seed:16};
const zBON={hair:'twinBuns',hairC:'#ff8ac0',face:'round',eyes:'big',eyeSize:1.22,outfit:'dress',shirt:'#ffd9ec',trim:'#ff5aa0',pants:'#f28ab8',blush:true,skin:'#f9dcc8',seed:12};
const zTUU={hair:'messy',hairC:'#4ab8e8',face:'oval',build:'slim',eyes:'big',eyeSize:1.14,outfit:'hoodie',shirt:'#f4f0ff',trim:'#8a5fd0',pants:'#34384a',skin:'#f7d8c0',seed:9};
const QNO={outfit:'shirt',shirt:'#6c8f45',trim:'#3f5a28',pants:'#46602e',hat:'cap',hatC:'#4c6b32'};
const zCUO={...QNO,hair:'crew',hairC:'#2a2624',face:'square',build:'broad',brows:'thick',mustache:true,mustacheC:'#2a2624',details:['buttons','pocket'],skin:'#cf9468',seed:31};
const zTHE={...QNO,outfit:'tee',shirt:'#86a85a',trim:'#4c6b32',hat:undefined,hair:'crew',hairC:'#1c1614',face:'square',build:'broad',brows:'thick',skin:'#d8a078',seed:21,_arm:1.15};
const zLAC={...QNO,hair:'short',hairC:'#2a1a14',face:'round',build:'slim',eyes:'big',eyeSize:1.2,marks:['freckles'],skin:'#eec09a',seed:23};
const [dan,bong,tuu,cuo,the,lac]=[zDAN,zBON,zTUU,zCUO,zTHE,zLAC].map(d=>(x,y,s,t,o)=>C(d,x,y,s,t,o));
const iH=['long','messy','twinBuns','undercut','ponytail','bowl','wavy','spikyUp','bob','curly'],iC=['#ff8ac0','#4ab8e8','#ffd84a','#8a5fd0','#ff6a4a','#5fd0a0','#f4f0ff'],iS=['#ff5aa0','#3a2f6a','#ffd23f','#8a5fd0','#2fb8d0','#f4f0ff','#ff7a4a'];
// old=true: quân nhân; false: idol
function damDong(old,k){if(SZ==='ngu')return{...pdef17(true,k),hat:undefined,outfit:'tee'};if(SZ==='anh')return{hair:'short',hairC:['#8a5a2a','#4a2c18','#c8963a'][k%3],hat:'shako',hatC:'#26262e',outfit:'shirt',shirt:'#d8382e',trim:'#fff',pants:'#f0ece0',mustache:k%3===0,mustacheC:'#8a5a2a',skin:'#f7d8c0',seed:k};if(SZ==='cheo')return{hair:['short','crew','sidePart'][k%3],hairC:['#8a5a2a','#4a2c18','#c8963a'][k%3],outfit:'tee',shirt:'#24407a',trim:'#fff',pants:'#fff',skin:'#f7d8c0',build:'broad',seed:k};return pdef17(old,k)}
const nguQ=t=>{voiDan(damDong,'ngu',()=>beds(t,{}))};
function pdef17(old,k){if(old)return{...QNO,shirt:['#6c8f45','#64863f','#74964c'][k%3],hair:['crew','short','bun','short'][k%4],hairC:['#2a1a14','#1c1614','#3a2418'][k%3],skin:SK[(k*7)%4],build:['normal','broad','slim','normal'][k%4],brows:'thick',mustache:k%9===4,seed:k};
 const h=iH[(k*7)%10],w=['long','twinBuns','ponytail','wavy','bob'].includes(h);return{hair:h,hairC:iC[(k*5)%7],shirt:iS[(k*4)%7],trim:['#fff','#ffd23f'][k%2],pants:['#2a2440','#f4f0ff','#4a3a7a'][k%3],skin:SK[k%2],outfit:w?['dress','blouse'][k%2]:['hoodie','suit','tee'][k%3],eyes:w?'lash':'big',build:w?'normal':'slim',marks:k%4===1?['earring']:k%11===7?['sunglasses']:[],blush:w,seed:k}}
const Is=(r,t,o)=>crowd(false,r,t,o),Qs=(r,t,o)=>crowd(true,r,t,o);
const rI=t=>rays('#a62c84','#b63892',t),rQ=t=>rays('#3a6f30','#457d3a',t),rK17=t=>rays('#2f4a9a','#3a56aa',t);
function spl(t){halfB(t,()=>rays('#a62c84','#b63892',t,320,420),()=>rays('#3a6f30','#457d3a',-t,960,420))}
// nhịp: 120 bước mỗi phút, mỗi nhịp .5 giây
const NHP=2,beat=t=>fl(t*NHP);
// đi đều: cả hàng nhún và nghiêng cùng nhịp. o.off(i): lệch pha
function mar(w,rows,t,o={}){const{off,ex='normal',flip,...q}=o;crowd(w,rows,t,{a:'still',ex,flip,...q,fn:(i,k,x,y,s)=>{const tt=t+(off?off(i,k)||0:0),b=beat(tt),u=tt*NHP-b;return[x,y,{_bob:22*sin(PI*u),_rot:(b%2?1:-1)*4}]}})}
// nhảy: đổi tư thế theo nhịp. o.hold: đứng yên
const VDP=['cheer','hips','wave','clap','point','hips','cheer','shrug'];
function nhay(w,rows,t,o={}){const{off,ex='happy',hold,...q}=o;crowd(w,rows,t,{a:'still',ex,...q,fn:(i,k,x,y,s)=>{const tt=hold??(t+(off?off(i,k)||0:0)),b=beat(tt),u=tt*NHP-b,m=b%2?1:-1;return[x+m*14*s,y,{pose:VDP[b%8],flip:fl(b/2)%2===1,_bob:hold!=null?0:26*sin(PI*u),_rot:m*7}]}})}
// --- doanh trại
const NHAD=p('M-300 0V-120H300V0z','#f3dc9a',8)+[-250,-170,-90,90,170,250].map(x=>r_(x-26,-94,52,56,'#6f9ab8',5,3)+l(`M${x} -94V-38M${x-26} -66H${x+26}`,3.5)).join('')+p('M-30 0V-92H30V0z','#7a5a3a',6)+l('M0 -92V0',4)+p('M-330 -112L-280 -186H280L330 -112z','#b8503a',8)+l('M-240 -184L-280 -116M-120 -184L-140 -116M0 -184V-116M120 -184L140 -116M240 -184L280 -116',4.5,K,.35);
const DTC={day:['#93c860','#dcc48e','#cbb077'],dawn:['#b0c864','#ecc890','#d8b078'],dusk:['#a8a850','#dca46c','#c88e58'],night:['#5a7a58','#a8946e','#94815e'],storm:['#6a8a58','#a8987a','#948468']};
function dt(t,o={}){const tod=o.tod||'day',c=DTC[tod]||DTC.day,ng=tod==='night';sky(tod,t);bake('dt17'+tod+(o.nha??1)+(o.lane??1),()=>{G(MOUNT(ng?'#5a68a0':'#8fb8a8'),230,400,1.2);G(MOUNT(ng?'#5a68a0':'#8fb8a8'),1010,400,1.35);for(let i=0;i<15;i++)G(BUSH,10+i*92,430,.55+.1*rn(i));D(p('M-60 400H1340V800H-60z',c[0],6));if(o.nha??1){G(NHAD,290,470,.8);G(NHAD,990,470,.8)}for(const x of[30,640,1250])G(TREE,x,470,.95);
 D(p('M-60 486H1340V800H-60z',c[1],8));if(o.lane??1)D(l('M-20 540H1300M-20 612H1300M-20 700H1300',5,'#fff',.45)+l('M330 486L60 760M640 486V760M950 486L1220 760',5,'#fff',.35));if(ng)tint('#8a90d0',.62);if(tod==='storm')tint('#8a94b8',.7)});if(o.fl!==0)flag(640,470,1.05,'#2f7fd8',t);if(ng&&o.den)for(const x of[180,1100]){D(l(`M${x} 500V210`,14)+l(`M${x} 500V210`,6,'#8a94a6')+r_(x-50,180,100,36,'#fff6c0',7,6));glow(x,200,420,.75,'255,240,180')}}
// phòng ngủ: giường tầng
const GTA=c=>l('M-120 0V-230M120 0V-230',16)+l('M-120 0V-230M120 0V-230',7,'#8a94a6')+[-60,-180].map(y=>r_(-124,y,248,24,'#8a94a6',6,3)+r_(-112,y-24,224,26,c,6,8)).join('');
function png(t,o={}){const ng=o.tod!=='day';full(ng?'#7c86b8':'#eef0dc');bake('png'+ng,()=>{D(p('M-20 560H1300V760H-20z',ng?'#5a628a':'#c8a878',8)+r_(540,90,200,190,ng?'#26305c':'#a8dcf4',8,4)+l('M640 90V280M540 185H740',6))});if(ng)D(c_(690,140,24,'#fff6c8',0))}
// --- đạo cụ
const VALI=c=>l('M-26 -132V-172H26V-132',12)+l('M-26 -132V-172H26V-132',5,'#c8d0d8')+r_(-62,-134,124,124,c,8,14)+l('M-30 -118V-26M0 -118V-26M30 -118V-26',5,K,.3)+c_(-38,-4,11,'#3a3f4c',5)+c_(38,-4,11,'#3a3f4c',5);
const TRO17=l('M-70 40L-100 130M70 40L100 130',16)+l('M-70 40L-100 130M70 40L100 130',7,'#8a5a34')+p('M-110 -60Q-124 0 -110 60H110Q124 0 110 -60z','#d8322a',9)+e_(0,-60,110,30,'#fff3d8',8)+l('M-108 -34L-70 60L-34 -28L0 66L34 -28L70 60L108 -34',5,'#ffd23f');
const trong=(x,y,s,t,bt)=>{const u=(t*NHP)%1,h=bt===0?0:Math.exp(-u*7);on(x,y,s,0,()=>{D(TRO17);on(70,-66,1,-34+(bt===0?-26:-60*(1-h)*min(1,(u<.55?u*2:1))),()=>D(l('M0 0L96 -50',15)+l('M0 0L96 -50',7,'#e8c88a')+c_(0,0,13,'#fff',5)));});if(bt!==0&&h>.05)waves(x,y-70*s,t,'#ffd62e',1,-90,h)};
const TULA=r_(-90,-300,180,300,'#e8eef4',10,16)+l('M-88 -190H88M-62 -270V-220M-62 -160V-90',9)+l('M-66 -20H66',5,K,.3);
const CHAN17=p('M-110 -20L-70 -70H130L100 -20z','#8fb85a',8)+p('M-110 -20H100V60H-110z','#7aa34a',8)+p('M100 -20L130 -70V10L100 60z','#5f8238',8)+l('M-110 6H100M-110 32H100',5,K,.35);
const DAUHU=CHAN17.replace('#8fb85a','#fffdf4').replace('#7aa34a','#fbf3df').replace('#5f8238','#e4d8bc').replace(/<path d="M-110 6[^>]*>/,'');
const GIAY=(c='#ff7ab0')=>p('M-90 -70Q-60 -84 -30 -70L-4 -26Q60 -18 84 6Q92 30 80 36H-86Q-98 -20 -90 -70z',c,8)+p('M-92 30H88V52H-92z','#fff',7)+l('M-26 -46l24 -12M-10 -26l24 -14',6,'#fff');
const KEN=p('M-120 -8H30Q90 -14 120 -56V56Q90 14 30 8H-120z','#ffc83a',8)+p('M-70 0Q-80 50 -30 50Q20 50 14 6','none',9)+r_(-138,-12,24,24,'#ffe08a',6,4);
const NANG=l('M0 0V-230M-26 -230H26M-18 -120H18',18)+l('M0 0V-230M-26 -230H26M-18 -120H18',9,'#b5834f');
const PHIM=(on_)=>{let s=r_(-300,-60,600,130,'#3a4152',9,14);for(let i=0;i<5;i++)s+=r_(-280+i*114,(on_===i?-34:-48),102,84,on_===i?'#ffd23f':'#fff',6,10);return s};
const TAI17=l('M-40 40Q-60 90 -10 130T10 210',9)+p('M-34 -20Q-30 -54 6 -50Q42 -44 38 -6Q34 30 0 30Q-20 28 -26 44L-46 34Q-40 6 -34 -20z','#2a2f3e',8)+c_(6,-10,15,'#8a94a6',5);
const XICH=l('M-160 260L-70 -200H70L160 260M-90 -200H90',18)+l('M-160 260L-70 -200H70L160 260M-90 -200H90',8,'#c98f55');
const CHOT=p('M-60 -34H-20V-16H70V16H-20V34H-60z','#9aa5b0',8)+l('M0 -14L8 14M22 -14L30 14M44 -14L52 14',4,K,.5);
// máy đếm: đèn đỏ và số
function may17(x,y,s,n,o={}){on(x,y,s,o.r||0,()=>{D(r_(-190,-120,380,240,'#3a4152',11,22)+r_(-160,-92,320,130,'#1a2030',7,10)+c_(-120,82,16,o.on?'#ff4a3a':'#6a2a28',6)+c_(-70,82,16,o.on===0?'#5fe07a':'#2a5a38',6)+l('M20 72H150M20 92H110',7,'#8a94a6'));T(''+n,0,14,o.sz||100,'#ff6a4a',{sw:0});if(o.on)glow(-120,82,70,.8,'255,60,50')})}
const mat17=(x,y,s,m)=>on(x,y,s,0,()=>D(m==='o'?l('M-54 -12V12M54 -12V12',20)+l('M-46 60Q0 100 46 60',11):l('M-78 8Q-54 -26 -30 8M30 8Q54 -26 78 8',13)+l('M-98 -6l-18 -10M-100 10l-20 2M98 -6l18 -10M100 10l20 2',7)+l('M-46 56Q0 104 46 56',11)));
// bảng lỗi: a idol, b quân nhân
function lo17(t,o){spl(t);const F=(x,n,p0,at,nm,c)=>{label(nm,x,82,c,58,{k:pop(t,.05)});const u=at==null?1:eo(sg(t,at,at+.7)),k=at!=null&&t>at?1+.12*(1-sg(t,at+.6,at+.9))*sg(t,at,at+.1):1,sh=at==null||t>=at-.02;may17(x,330,1.35*k,sh?fl(lerp(p0,n,u)+.5):'?',{on:sh&&t<(at??0)+1.2&&at!=null?1:undefined,sz:112});T('LỖI',x,600,76,'#fff',{k:pop(t,.1)})};F(320,o.a,o.pa??0,o.ta,'IDOL','#7a1a5c');F(960,o.b,o.pb??0,o.tb,'QUÂN NHÂN','#1f4a1a')}
// sân nhìn từ trên: trống ở đầu, Lạc ở cuối; sóng âm lan. u vị trí sóng 0..1 (hoặc null)
const san17=(t,o={})=>{full('#8cbb58');D(r_(60,210,1160,330,'#dcc48e',9,14)+l('M110 375H1170',5,'#fff',.5));G(TRO17,170,370,.72);T('TRỐNG',170,510,38,'#fff');if(o.u!=null){X.save();X.beginPath();X.rect(66,216,1148,318);X.clip();for(let i=0;i<3;i++){const u=o.u-i*.045;if(u>0){X.globalAlpha=1-i*.3;X.strokeStyle='#ff6a2a';X.lineWidth=14;X.beginPath();X.arc(170,370,u*930,-.62,.62);X.stroke()}}X.globalAlpha=1;X.restore()}
 if(o.hang)for(let i=0;i<14;i++)M(true,i+1,330+i*52,430,.4,{expr:'normal'});if(o.lac!==0)C(zLAC,o.x??1100,450,.72,t,{expr:o.ex||'normal',...(o.o||{})})};
// --- cầu treo. A biên độ lắc, ph pha; n số người hiện
const cy17=(x,A,t)=>470+34*sin(PI*(x+60)/1400)+A*sin(x*.0098+1.2)*sin(t*PI*NHP);
function cau(t,o={}){const A=o.A||0,tod=o.tod||'storm';if(tod==='storm'){full(lg('#26305a','#5a6a98',0,560));for(let i=0;i<6;i++)G(CLOUD('#6a7492'),((i*270+t*40)%1700)-200,70+(i%3)*50,1.5)}else sky(tod,t);
 bake('cau17'+tod,()=>{const c=tod==='storm'?['#3a4a5a','#2c3a48','#4f6a58']:['#8a7a68','#6f6152','#7cb858'];D(p('M-60 460H110L150 560L120 800H-60zM1340 460H1170L1130 560L1160 800H1340z',c[0],9)+p('M-60 440H124V476H-60zM1340 440H1156V476H1340z',c[2],8)+l('M20 540l30 60M70 620l-20 60M1260 540l-30 60M1220 640l24 50',7,c[1]))});
 const w=tod==='storm'?'#5a7aa8':'#4aa8d8';D(p(`M100 ${fl(690+6*sin(t*3))}Q360 ${fl(670+8*sin(t*2.6))} 640 ${fl(692)}T1180 ${fl(690-6*sin(t*3))}V800H100z`,w,7));for(let i=0;i<7;i++)on(((i*190+t*260)%1100)+80,712+(i%2)*14,1.2,0,()=>D(l('M0 0q9 -9 18 0t18 0',5,'#fff',.6)));
 let dk='',ro='',hg='';for(let i=0;i<=24;i++){const x=110+i*44.2,y=cy17(x,A,t),yc=y-(70+190*(Math.pow(abs(i-12)/12,2)));const br=o.dut&&i>15&&i<22;dk+=(i?'L':'M')+fl(x)+' '+fl(y);if(!br)ro+=(i&&!(o.dut&&i===22)?'L':'M')+fl(x)+' '+fl(yc);if(i%2===0&&!br)hg+=`M${fl(x)} ${fl(yc)}V${fl(y)}`}
 D(l('M112 480V196M1168 480V196',28)+l('M112 480V196M1168 480V196',15,'#a8703c')+l(hg,8)+l(hg,3,'#e8d3a4')+l(ro,15)+l(ro,7,'#e8d3a4'));
 if(o.dut)D(l('M774 340q30 60 10 110M1084 270q-50 40 -40 120',13)+l('M774 340q30 60 10 110M1084 270q-50 40 -40 120',6,'#e8d3a4'));
 if(o.ppl!==0){const n=o.n??20;for(let i=0;i<n;i++){const x=(o.x0??150)+i*((o.x1??1130)-(o.x0??150))/max(1,n-1),y=cy17(x,A,t);const tt=o.lech?t*(.7+.6*rn(i+4))+rn(i):t,b=beat(tt),u=tt*NHP-b;M(i%2===1,i+2,x,y+2,.36,{expr:typeof o.ex==='function'?o.ex(i):o.ex||'normal',flip:o.flip,_bob:o.st?0:30*sin(PI*u),_rot:o.st?(A/9)*sin(t*PI*NHP):(b%2?1:-1)*6});if(o.not&&i%2===0){const v=(t*.7+rn(i))%1;on(x+14*sin(v*9),y-150-v*110,.62,12*sin(t*4+i),()=>D(NOTEM.replace(new RegExp(K,'g'),['#ffd62e','#ff8ac0','#8fe0ff'][i%3])),1,1,1-v)}}}
 o.fn&&o.fn();D(l(dk,28)+l(dk,16,'#b5793a'));if(tod==='storm')rain(t,120,.5)}
// đứng trên cầu nhìn gần
function trc(t,o={}){const A=o.A??8;full(lg('#26305a','#5a6a98',0,560));for(let i=0;i<5;i++)G(CLOUD('#6a7492'),((i*330+t*40)%1700)-200,110+(i%3)*60,1.7);X.translate(0,A*sin(t*PI*NHP));X.translate(640,400);X.rotate((o.r??A*.16)*sin(t*PI*NHP)*PI/180);X.translate(-640,-400);D(l('M-100 250Q640 330 1380 250',26)+l('M-100 250Q640 330 1380 250',14,'#e8d3a4')+l('M60 262V640M300 280V640M560 288V640M800 286V640M1040 276V640M1240 262V640',12)+l('M60 262V640M300 280V640M560 288V640M800 286V640M1040 276V640M1240 262V640',5,'#e8d3a4'));o.b&&o.b();D(p('M-100 640H1380V860H-100z','#8a5a34',10)+[...Array(13)].map((_,i)=>l(`M${-60+i*112} 640L${-90+i*118} 860`,7,K,.6)).join('')+l('M-100 664H1380',5,'#fff',.15))}
// sân khấu
function sk17(t,o={}){full('#251a44');bake('sk17',()=>{D(p('M-20 560H1300V760H-20z','#4a3a8a',9)+l('M-20 600H1300M-20 660H1300',5,'#fff',.2)+r_(240,60,800,380,'#3a2a78',9,14));for(let i=0;i<9;i++)D(c_(280+i*90,60,13,'#ffe07a',5))});const L=o.den??1;if(L)for(const[x,x2,c]of[[300,430,'#ff8ac0'],[640,640,'#fff3b0'],[980,850,'#8fe0ff']]){X.save();X.globalAlpha=.32*L;X.fillStyle=c;X.beginPath();X.moveTo(x-18,60);X.lineTo(x+18,60);X.lineTo(x2+150+30*sin(t*2+x),640);X.lineTo(x2-150+30*sin(t*2+x),640);X.fill();X.restore()}}
// hai tay nắm nhau / chụp tay
const chup=(t,m,ca,cb)=>on(640+m,400,1,0,()=>{D(l('M-700 -160L-40 -10',120)+l('M-700 -160L-40 -10',100,ca)+l('M700 170L40 10',120)+l('M700 170L40 10',100,cb));HV(-20,-6,5,-30,true,zTHE.skin);HV(30,10,4.4,150,false,zTUU.skin)});
const not17=(x,y,t,n=3,c='#ffd62e')=>nota(x,y,t,n,c);

function sap17(t){sky('dusk',t);D(p('M-60 460H110L150 560L120 800H-60zM1340 460H1170L1130 560L1160 800H1340z','#8a7a68',9)+p('M-60 440H124V476H-60zM1340 440H1156V476H1340z','#7cb858',8));const u=min(1,sg(t,.05,.75)**2*1.1);
D(l('M112 480V196M1168 480V196',28)+l('M112 480V196M1168 480V196',15,'#a8703c')+l('M112 200Q200 330 300 '+fl(300+200*u)+'M1168 200Q1080 330 980 '+fl(300+200*u),15)+l('M112 200Q200 330 300 '+fl(300+200*u)+'M1168 200Q1080 330 980 '+fl(300+200*u),7,'#e8d3a4'));
const L=[[120,1,26],[1160,-1,-26]];voiDan(damDong,'anh',()=>{for(const[x,s,a]of L)on(x,480,1,a*u,()=>{for(let i=0;i<7;i++)M(true,i+(s>0?1:9),s*(60+i*68+u*30*rn(i)),2-u*(18+30*rn(i+3)),.36,{expr:'scared',_rot:s*u*(10+50*rn(i)),flip:s<0});D(l(`M0 0H${s*520}`,28)+l(`M0 0H${s*520}`,16,'#b5793a'))})});
D(p(`M100 ${fl(672+6*sin(t*3))}Q360 ${fl(650+8*sin(t*2.6))} 640 ${fl(668)}T1180 ${fl(672-6*sin(t*3))}V800H100z`,'#4aa8d8',7));if(u>=1){splash(520,672,1.3,t-.7);splash(780,672,1.3,t-.8)}}
return {
 IDC,QNC,zDAN,zBON,zTUU,QNO,zCUO,zTHE,zLAC,dan,bong,tuu,cuo,the,lac,iH,iC,iS,nguQ,pdef17,Is,Qs,rI,rQ,rK17,spl,NHP,beat,mar,VDP,nhay,NHAD,DTC,dt,GTA,png,
 VALI,TRO17,trong,TULA,CHAN17,DAUHU,GIAY,KEN,NANG,PHIM,TAI17,XICH,CHOT,may17,mat17,lo17,san17,cy17,cau,trc,sk17,chup,not17,sap17,damDong};
});
