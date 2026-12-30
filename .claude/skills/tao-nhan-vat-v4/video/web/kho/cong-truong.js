// Công trường, tháp tre, mũi đất ven biển
KhoHinh.them('cong-truong','Công trường, tháp tre, mũi đất ven biển',()=>{
const VPC='#2458b8',CNC='#d8641a',TRE='#c9c25a',TRE2='#a8a040',GNG='#e9e4d6',BTG='#aab0b6';
const VPO={outfit:'suit',shirt:'#34508f',trim:'#e8483e',pants:'#26304e'},CNO={outfit:'tee',shirt:'#f08a2a',trim:'#ffe14a',pants:'#3f4a66',hat:'safety',hatC:'#ffd02e',_vest:1};
const zLONG={...VPO,hair:'sidePart',hairC:'#1c1614',face:'chubby',build:'stout',brows:'thick',skin:'#f7d8c0',seed:9},zLONG2={...zLONG,outfit:'shirt',shirt:'#dfe8f6',trim:'#e8483e',headband:'#e8483e'};
const zPHAT={hair:'bowl',hairC:'#2a1a14',face:'oval',build:'slim',eyes:'big',eyeSize:1.1,marks:['glasses'],outfit:'shirt',shirt:'#8fc4f0',trim:'#2f5fb0',pants:'#2c3a5a',skin:'#f7d8c0',seed:12};
const zHAN={hair:'ponytail',hairC:'#3a2016',face:'round',eyes:'big',eyeSize:1.15,outfit:'blouse',shirt:'#ffd95a',trim:'#fff',pants:'#4a5a8a',blush:true,skin:'#f7d8c0',seed:16},zHAN2={...zHAN,hat:'safety',hatC:'#ffd02e'};
const zLUA={...CNO,hair:'ponytail',hairC:'#1f1614',face:'chubby',eyes:'big',build:'stout',brows:'thick',hatC:'#ff7a2a',scarf:'#e8486a',skin:'#d39a6c',seed:17};
const zTY={...CNO,hair:'messy',hairC:'#2a1a14',face:'oval',build:'slim',eyes:'big',eyeSize:1.12,marks:['freckles'],skin:'#dba67c',seed:21};
const zSAU={...CNO,hair:'crew',hairC:'#dcd8d0',face:'square',hatC:'#ffffff',brows:'thick',mustache:true,mustacheC:'#e4e0d8',marks:['wrinkles','browsWhite'],skin:'#c98f62',seed:31};
const zSAU2={hair:'crew',hairC:'#dcd8d0',face:'square',brows:'thick',mustache:true,mustacheC:'#e4e0d8',marks:['wrinkles','browsWhite'],outfit:'shirt',shirt:'#f4f1e8',trim:'#8a9ab0',pants:'#3a4058',skin:'#c98f62',seed:31};
const zCO={hair:'bun',hairC:'#8a8078',face:'round',marks:['wrinkles','earring'],outfit:'ao',pattern:'flowers',patternC:'#ffe0ea',shirt:'#a04a88',pants:'#3a2e3a',skin:'#e0b088',seed:27};
const zBV={hair:'crew',hairC:'#1f1a1c',hat:'cap',hatC:'#22396a',outfit:'shirt',shirt:'#6a9ad0',trim:'#1f4a8a',pants:'#22396a',details:['pocket','buttons'],skin:'#eec09a',seed:23};
{const c2=chStr;chStr=(d,o)=>{const{_vest,...q}=d;let s=c2(q,o);if(_vest){const w=q.build==='stout'?72:q.build==='slim'?50:q.build==='broad'?70:58,m=o.flip?-1:1;const v=`<g transform="scale(${m} 1)">${l(`M${-w+6} -74Q8 -62 ${w+8} -74`,17,'#fff27a')+l(`M${-w+6} -74Q8 -62 ${w+8} -74`,6,'#dfe5ea')}</g>`;s+=v}return s}}
const zST=['short','crew','messy','ponytail','sidePart','bun','curly','undercut','bob','short'];
// old=true: công nhân; false: văn phòng (SZ==='late': xắn tay, buộc khăn, đội mũ bảo hộ)
function damDong(old,k){const h=zST[(k*7)%10],g_=k%9===3,L=SZ==='late',wm=['ponytail','bun','bob'].includes(h);if(old)return{...CNO,hair:h,hairC:g_?'#cfcac0':['#2a1a14','#1c1614','#3a2418'][k%3],hatC:['#ffd02e','#ffd02e','#ff7a2a','#ffffff','#ffd02e'][k%5],shirt:['#f08a2a','#e8782a','#f59a3a'][k%3],pants:['#3f4a66','#4a4a4a','#5a4a3a'][k%3],skin:SKQ[(k*7)%4],build:['stout','normal','broad','slim','normal'][k%5],marks:[...(g_?['wrinkles']:[]),...(!wm&&k%4===1?['stubble']:[])],mustache:!wm&&k%7===2,scarf:k%6===4?'#4aa3e0':undefined,seed:k};
 return{hair:h,hairC:g_?'#8a7a70':['#2a1a14','#1c1614','#4a2c18'][k%3],shirt:L?['#dfe8f6','#a8ccf0','#f4f6f8','#c8d4ea'][(k*3)%4]:['#34508f','#dfe8f6','#4a78c8','#a8ccf0','#6a5aa8','#f4f6f8'][(k*5)%6],trim:['#e8483e','#ffd23f','#2f5fb0'][k%3],pants:['#26304e','#2c3a5a','#3a3f4c'][k%3],skin:SK[(k*7)%4],outfit:wm?(k%2?'blouse':L?'blouse':'suit'):L?'shirt':['suit','shirt','suit','sweater'][k%4],build:k%4===0?'stout':k%4===1?'slim':'normal',marks:k%3===0?['glasses']:[],hat:L&&k%3!==1?'safety':undefined,hatC:'#4a8ae8',headband:L&&k%3===1?'#e8483e':undefined,seed:k}}
const CNs=(r,t,o)=>crowd(true,r,t,o),VPs=(r,t,o)=>crowd(false,r,t,o);
const HLH=[[640,20,610,7,.48],[712,-10,610,6,.6]],HRH=HLH.map(([y,a,b,n,s])=>[y,a+660,b+680,n,s]);
const long=(x,y,s,t,o)=>C(SZ==='late'?zLONG2:zLONG,x,y,s,t,o),phat=(x,y,s,t,o)=>C(zPHAT,x,y,s,t,o),han=(x,y,s,t,o)=>C(zHAN,x,y,s,t,o),lua=(x,y,s,t,o)=>C(zLUA,x,y,s,t,o),ty=(x,y,s,t,o)=>C(zTY,x,y,s,t,o);
// chú Sáu: hai bàn tay đeo găng; gl:0 bỏ găng tay phải
function sau(x,y,s,t,o={}){const{hands=1,...q}=o,b=(q._bob||0)*s;C(zSAU,x,y,s,t,q);if(hands){HV(x-84*s,y-92*s-b,1.35*s,-10,true,GNG);HV(x+88*s,y-92*s-b,1.35*s,10,false,GNG)}}
// --- nền tia
const rV=t=>rays('#2458b8','#2c64c8',t),rC=t=>rays('#d8701e','#e47c28',t);
function spl(t){halfB(t,()=>rays('#2458b8','#2c64c8',t,320,420),()=>rays('#cf6618','#db7222',-t,960,420))}
// --- tháp tre: 20 px mỗi mét, chân ở (0,0)
const twW=h=>150-h*3.1;
function TW(h,o={}){let s='',lv=2.5,n=Math.ceil(h/lv-.01);const st=[];for(let i=0;i<=n;i++)st.push(min(h,i*lv));let A='',B='',C1='';for(let i=0;i<n;i++){const a=st[i],b=st[i+1],wa=twW(a)/2,wb=twW(b)/2,ya=-a*20,yb=-b*20;A+=`M${-wa} ${ya}L${-wb} ${yb}M${wa} ${ya}L${wb} ${yb}M0 ${ya}V${yb}`;B+=`M${-wb-8} ${yb}H${wb+8}`;if(!o.sq)C1+=i%2?`M${-wa} ${ya}L0 ${yb}L${wa} ${ya}`:`M0 ${ya}L${-wb} ${yb}M0 ${ya}L${wb} ${yb}`}
 const w=o.w||1;s+=l(C1,11*w)+l(C1,5*w,TRE2)+l(B,13*w)+l(B,6.5*w,'#dcd676')+l(A,16*w)+l(A,8.5*w,TRE);let kn='';for(let i=1;i<=n;i++){const b=st[i],wb=twW(b)/2;for(const x of[-wb,0,wb])kn+=c_(fl(x),fl(-b*20),5.5*w,o.c||'#e8483e',3*w)}
 if(h>0)s+=kn+p(`M${-twW(h)/2-14} ${-h*20-9}H${twW(h)/2+14}V${-h*20+3}H${-twW(h)/2-14}z`,'#e0b868',5*w);return s}
// cầu thang vòng quanh tháp
const STL=4;const stN=h=>Math.ceil(h/STL-.01);
function stP(u,h){const n=stN(h),v=min(n-.0001,u*n),i=fl(v),f_=v-i,a=i*STL,b=min(h,a+STL),sd=i%2?1:-1,W0=twW(a)/2+34,W1=i===n-1?twW(h)/2-6:twW(b)/2+34;return[lerp(sd*W0,-sd*W1,f_),-lerp(a,b,f_)*20,sd]}
function STR(h,k=1){const n=stN(h),m=k*n;let P='',R='',V='';for(let i=0;i<m;i++){const f_=min(1,m-i),q=[];for(let j=0;j<=8;j++)q.push(stP((i+min(.9999,j/8*f_))/n,h));P+='M'+q.map(z=>z[0].toFixed(0)+' '+z[1].toFixed(0)).join('L');R+='M'+q.map(z=>z[0].toFixed(0)+' '+(z[1]-24).toFixed(0)).join('L');q.forEach(z=>V+=`M${z[0].toFixed(0)} ${z[1].toFixed(0)}v-24`)}return l(V,4.5)+l(V,2,'#e0b868')+l(R,7)+l(R,3.5,'#e8483e')+l(P,15)+l(P,8,'#f0cc7a')}
const co=(x,y,s,c,t)=>flag(x,y,s,c,t);
function thap(x,y,s,h,t,o={}){on(x,y,s,o.r||0,()=>{if(h>0)D(TW(h,{sq:o.sq,c:o.c,w:o.w}));if(o.st)D(STR(h,o.st));if(o.fl)co(o.fx??0,-h*20-6,.42,o.fl,t)})}
// --- mũi đất: biển, cỏ, rừng tre. o.tod, o.b rừng tre 0|1
const MD={day:['#a6d468','#e9d08a','#dcbf74'],noon:['#a6d468','#e9d08a','#dcbf74'],dusk:['#c8b058','#e8b070','#d49a5c'],dawn:['#b8d070','#ecc98a','#dcb274'],night:['#4a6a78','#5f6890','#525a80'],storm:['#7a9a62','#b0a484','#9c9072']};
const BTR=(c)=>{let s='';for(let i=0;i<7;i++){const x=i*26-78,h=190+60*rn(i+3),b=(i-3)*7;s+=l(`M${x} 0Q${x+b*.4} ${fl(-h*.5)} ${x+b} ${fl(-h)}`,12)+l(`M${x} 0Q${x+b*.4} ${fl(-h*.5)} ${x+b} ${fl(-h)}`,6,c)+p(`M${x+b} ${fl(-h-20)}q-34 14 -44 44q34 -4 44 -30q8 30 44 28q-8 -32 -44 -42z`,i%2?'#5fae4a':'#4f9a3f',5)+p(`M${x+b*.6} ${fl(-h*.62)}q30 -20 50 -6q-20 18 -50 6z`,'#6fbf55',4)}return s};
function mb(t,o={}){const tod=o.tod||'day',c=MD[tod],ng=tod==='night';sky(tod,t);const y0=o.y0||400;sea(tod==='storm'?'storm':tod,t,y0-70,y0+30);bake('mb'+tod+y0+(o.b??1),()=>{D(p(`M-60 ${y0+10}Q200 ${y0-16} 520 ${y0+4}T1340 ${y0-4}V800H-60z`,c[0],7)+p(`M-60 ${y0+70}Q300 ${y0+36} 700 ${y0+62}T1340 ${y0+50}V800H-60z`,c[1],6)+p(`M-60 ${y0+190}Q400 ${y0+160} 760 ${y0+186}T1340 ${y0+176}V800H-60z`,c[2],6));
 for(let i=0;i<8;i++)D(e_(90+i*160,y0+110+(i%3)*70,40,5,K,0,.09));if(o.b??1){G(BTR('#a8c050'),70,y0+40,.92);G(BTR('#a8c050'),1215,y0+36,.92)}if(ng)tint('#a8b0e0',.55)});
 if(tod==='storm'||o.wind)gio(t,o.wind||.6)}
const gio=(t,a=.7)=>{for(let i=0;i<9;i++){const x=((t*620+i*317)%1800)-300,y=110+((i*83)%470);D(l(`M${fl(x)} ${y}q60 -20 120 0t120 0q34 -10 24 -30q-12 -16 -28 -2`,6,'#fff',a))}};
// toàn cảnh hai tháp. a: văn phòng, b: công nhân (mét)
function hai(t,o={}){mb(t,{tod:o.tod,y0:470,b:o.bb??1,wind:o.wind});const s=o.s||.72,Y=630;if(o.luoi)for(let i=1;i<=3;i++){const y=Y-i*200*s;X.globalAlpha=.55;D(l(`M200 ${fl(y)}H1080`,4,'#fff'));X.globalAlpha=1;T(i*10+' m',640,y+10,30,'#fff')}
 thap(o.xa||360,Y,s,o.a||0,t,{c:'#3f7ff0',fl:o.a?'#3f7ff0':0,sq:o.sq,r:o.ra,st:o.sta});thap(o.xb||920,Y,s,o.b||0,t,{c:'#ff7a2a',fl:o.b?'#ff8a2a':0,r:o.rb});
 if(o.ppl!==0){VPs([[668,190,530,8,.3]],t,{a:o.act||'idle',ex:o.ea});CNs([[668,750,1090,8,.3]],t,{a:o.act||'idle',ex:o.eb,k0:20})}}
// bên một đội: tháp phía sau
function doi(t,w,h,o={}){mb(t,{tod:o.tod,wind:o.wind,b:o.b});thap(o.x??960,560,o.s||.8,h,t,{c:w?'#ff7a2a':'#3f7ff0',sq:o.sq,r:o.r,fl:o.fl?(w?'#ff8a2a':'#3f7ff0'):0,st:o.st})}
// trên giàn tre cao: o.h, thấy biển và đất nhỏ xíu bên dưới
function cao(t,o={}){const tod=o.tod||'day';full(lg(...SKY[tod],0,560));const q=G;for(let i=0;i<3;i++)G(CLOUD('#fff'),((i*520+t*14)%1600)-140,130+i*90,1+.2*i,0,1,1,.9);X.fillStyle=lg(...SEA[tod==='storm'?'storm':tod],520,760);X.fillRect(-40,520,1400,260);D(l('M-40 520H1340',5));for(let i=0;i<14;i++)on(((i*137+t*10)%1400)-60,545+(i%4)*24,1,0,()=>D(l('M0 0q9 -8 18 0t18 0',4,'#fff',.55)));D(p('M-60 800Q200 610 620 640Q1040 610 1340 800z',MD[tod][1],6)+p('M-60 800Q240 660 620 676Q1040 660 1340 800z',MD[tod][0],0));
 for(let i=0;i<13;i++)D(c_(fl(330+i*52),fl(700+(i%3)*10),6,i%2?'#ffd02e':'#4a8ae8',3));if(o.wind)gio(t,o.wind)}
const GIAN=(()=>{let a='M150 -40V780M640 -40V780M1130 -40V780',b='M-40 250H1320M-40 640H1320',c='M150 640L640 250L1130 640M150 -40L640 250L1130 -40';let k='';for(const x of[150,640,1130])for(const y of[250,640])k+=r_(x-26,y-24,52,48,'#e8d8a8',6,10)+l(`M${x-18} ${y-18}L${x+18} ${y+18}M${x+18} ${y-18}L${x-18} ${y+18}`,6,'#a8843a');return l(c,34)+l(c,20,TRE2)+l(b,42)+l(b,27,'#dcd676')+l(a,46)+l(a,30,TRE)+l('M138 60h24M138 420h24M628 90h24M628 470h24M1118 60h24M1118 420h24',6,K,.5)+k})();
// --- đạo cụ
const BOTR=(()=>{let s='';for(let i=0;i<5;i++)s+=l(`M-130 ${-i*13+20}H130`,17)+l(`M-130 ${-i*13+20}H130`,9,i%2?TRE:'#dcd676');return s+l('M-60 -40V28M60 -40V28',9,'#e8483e')})();
const MU=c=>p('M-74 0Q-76 -84 0 -88Q76 -84 74 0z',c,8)+p('M-94 -4H94Q98 14 84 14H-84Q-98 14 -94 -4z',c,8)+l('M-22 -84Q-26 -40 -24 -6M22 -84Q26 -40 24 -6',6,K,.4);
const CAF=(c='#fff')=>p('M-34 -84H34L26 0H-26z',c,7)+p('M-38 -98H38V-82H-38z','#8a5a34',6)+p('M-31 -58H31L28 -24H-28z','#c98f55',5);
const DAX=ROCKB;
// bảng giấy họp
const bangG=(x,y,s,fn)=>on(x,y,s,0,()=>{D(l('M-130 150L-170 330M130 150L170 330M0 150V330',16)+l('M-130 150L-170 330M130 150L170 330M0 150V330',7,'#9aa5b0')+r_(-230,-170,460,330,'#fff',10,10)+r_(-60,-192,120,34,'#9aa5b0',7,6));fn&&fn()});
// tháp mì ý
const MIY=(n=3)=>{let d='';for(let i=0;i<n;i++){const y=-i*90,w=80-i*18,v=80-(i+1)*18;d+=`M${-w} ${y}L${-v} ${y-90}M${w} ${y}L${v} ${y-90}M${-w} ${y}L${v} ${y-90}M${w} ${y}L${-v} ${y-90}M${-v} ${y-90}H${v}`}return l(d,10)+l(d,5,'#ffdf7a')};
const KEO=p('M-40 -56Q0 -68 40 -56V-6Q0 8 -40 -6z','#fff6f2',7)+l('M-40 -54Q0 -40 40 -54',5,K,.35)+e_(-14,-26,4.5,6,K,0)+e_(14,-26,4.5,6,K,0)+l('M-8 -15Q0 -8 8 -15',4);
// khung tre vuông/tam giác: k độ méo
const khung=(x,y,s,k,tri)=>on(x,y,s,0,()=>{const d=tri?'M-150 0H150L0 -250z':`M-120 0H120L${120+k} ${-240+abs(k)*.22}H${-120+k}z`;D(l(d,44)+l(d,28,TRE));const pt=tri?[[-150,0],[150,0],[0,-250]]:[[-120,0],[120,0],[120+k,-240+abs(k)*.22],[-120+k,-240+abs(k)*.22]];for(const[a,b]of pt)D(c_(fl(a),fl(b),22,'#e8483e',7))});
// --- bàn tay thiếu ngón út
const TAYS=(c,sw=9)=>p('M-54 96V20Q-104 -2 -116 -34Q-118 -56 -98 -54Q-78 -44 -54 -28V-128Q-52 -150 -33 -150Q-14 -150 -13 -128V-58H-7V-152Q-5 -174 14 -174Q34 -174 35 -152V-56H41V-126Q43 -146 60 -146Q78 -146 79 -126V-26Q92 -26 92 -12Q92 -2 84 6Q78 50 58 72V96z',c,sw);
const TAYV=l('M-30 -20Q10 -34 60 -12M-36 14Q0 -4 34 40M-33 -84h12M4 -100h20M50 -86h20',5,K,.3);
const tayS=(x,y,s,r=0,c='#c98f62',f_=1)=>on(x,y,s,r,()=>D(TAYS(c)+TAYV+l('M80 -22q7 -5 12 6',5,K,.55)),f_);
const TAYI=f(TAYS('x').match(/d="([^"]+)"/)[1],'#7f868e')+`<g transform="translate(5 6)">${f(TAYS('x').match(/d="([^"]+)"/)[1],'#929aa2')}</g>`+l('M-30 -20Q10 -34 60 -12M-36 14Q0 -4 34 40',6,'#6f767e');
const tayI=(x,y,s,r=0)=>on(x,y,s,r,()=>D(TAYI));
const GANG=p('M-50 96V26Q-108 6 -118 -36Q-116 -66 -88 -58L-56 -34V-130Q-54 -156 -32 -156Q-10 -156 -8 -130V-154Q-6 -180 16 -180Q38 -180 39 -154V-130Q42 -152 62 -152Q82 -150 83 -128V-90Q88 -106 102 -104Q120 -100 118 -80L106 6Q100 50 70 74V96z',GNG,9)+p('M-60 92H80V130H-60z','#e8483e',8)+l('M-8 -128V-56M39 -128V-54M83 -96V-40',6,K,.6);
// --- tầng 23. o.win cửa sổ, o.cot cột
function t23(t,o={}){full('#e8edf4');bake('t23'+(o.win??1)+(o.cot??1)+(o.cx||0)+(o.pl||0),()=>{D(p('M-20 590H1300V760H-20z','#b9c4d4',8)+l('M-20 560H1300',6,K,.3)+r_(-20,-20,1320,60,'#d4dce8',6,0));for(let i=0;i<3;i++)D(r_(120+i*420,34,180,22,'#fffbe0',5,6));
 if(o.win??1){D(r_(730,120,520,380,'#fff',9,6));X.save();X.beginPath();X.rect(746,136,488,348);X.clip();X.fillStyle=lg('#7fcaf2','#dff4fb',136,484);X.fillRect(746,136,488,348);on(640,470,.52,0,()=>D(skyl(undefined,30)));X.restore();D(l('M990 136V484',9))}
 if(o.tm??1){D(r_(60,170,230,420,'#8a94a4',9,6)+r_(76,186,99,404,'#c4ced8',6,3)+r_(175,186,99,404,'#b8c2ce',6,3)+r_(120,110,110,48,'#1a2030',7,8));T('23',175,150,42,'#ff6a4a',{sw:0})}
 if(o.cot??1){const x=o.cx||500;D(r_(x-105,36,210,556,BTG,9,3)+f(`M${x+60} 40H${x+101}V588H${x+60}z`,K,.1)+l(`M${x-90} 150h30M${x+20} 90h40M${x-60} 480h46M${x+30} 530h40M${x-86} 300h18`,5,K,.18));tayI(x-2,330,.78,-4);if(o.pl){D(r_(x-96,410,192,78,'#ffe9a8',6,6));T('CHÚ SÁU',x,444,30,INK2,{sw:0});T('và những người thợ',x,472,19,INK2,{sw:0,w:700})}}})}
// --- tòa nhà mặt trước. o.xd đang xây
function toa(t,o={}){sky('day',t);bake('toa'+(o.xd||0),()=>{X.globalAlpha=.6;D(skyl(undefined,620));X.globalAlpha=1;D(p('M-20 620H1300V760H-20z','#b4bcc8',7));if(o.xd){let s='';for(let i=0;i<9;i++)s+=r_(700,580-i*58,340,14,BTG,5,2);for(let i=0;i<4;i++)s+=r_(708+i*104,64,18,556,BTG,5,2);D(s);let d='';for(let i=0;i<8;i++)d+=`M684 ${620-i*70}H1056M${684+i*53} 620V60`;D(l(d,8)+l(d,3.5,TRE));D(l('M1130 620V30M1130 60H760M1130 60L1220 100',18)+l('M1130 620V30M1130 60H760M1130 60L1220 100',9,'#ffb02e')+l('M820 60V150',4))}
 else D(TOA_(870,622,360,590,'#7fb4e0',6,14,undefined,5)+r_(790,548,160,74,'#ffe48a',7,4)+l('M870 548V622',5))})}
// --- điểm: tháp nhỏ và số mét
function diem(t,o){spl(t);const F=(x,n,p0,at,w,nm,col)=>{const u=at==null?1:eo(sg(t,at,at+.6)),v=fl(lerp(p0,n,u)+.5);label(nm,x,56,col,46,{k:pop(t,.05)});thap(x,474,.6,v,t,{c:w?'#ff7a2a':'#3f7ff0',w:1.25,st:!w&&o.st});D(l(`M${x-170} 476H${x+170}`,9));D(r_(x-200,496,400,166,'#fff8e6',9,24));const k=at!=null&&t>=at?1+.13*(1-sg(t,at,at+.35)):1;T(''+v,x-70,622,130,YE,{k,sw:24});T('MÉT',x+92,608,58,INK2,{sw:0})};
 F(320,o.a,o.pa??o.a,o.aa,0,'THÁP VĂN PHÒNG','#173f8c');F(960,o.b,o.pb??o.b,o.ab,1,'THÁP CÔNG NHÂN','#a84410')}
// bảng phân công của Phát
const BPC=(t,n=99)=>{D(r_(-330,-220,660,440,'#fff',10,12)+r_(-330,-220,660,70,'#3f9a5a',8,8)+l('M-110 -150V220M110 -150V220M-330 -76H330M-330 -2H330M-330 72H330M-330 146H330',5));['TÊN','VIỆC','MỐI'].forEach((s,i)=>T(s,-220+i*220,-172,42,'#fff',{sw:0}));[['Long','Kéo dây','31'],['Hân','Đo tre','28'],['Phát','Buộc','40'],['Mai','Buộc','35'],['Tuấn','Khiêng','22']].forEach((r,i)=>{if(i<n)r.forEach((s,j)=>T(s,-220+j*220,-100+i*74,40,j===2?'#d8322a':INK2,{sw:0,w:700}))})};
const keoD=(x0,y0,x1,y1)=>{const d=`M${fl(x0)} ${fl(y0)}L${fl(x1)} ${fl(y1)}`;D(l(d,14)+l(d,7,'#f0d8a0'))};
// nhóm 8 người kéo dây. sy: cùng nhịp
function keo8(t,sy,o={}){const n=8;keoD(o.x0||60,600,1000,600);keoD(1000,600,1000,120);for(let i=0;i<n;i++){const ph=sy?t*1.5:t*(.7+.12*i)+i*.37,u=abs(sin(ph*PI)),x=130+i*102;M(true,i*3+2,x-u*26,735,.86,{expr:sy?'squeeze':['tired','squeeze','smug','tired'][i%4],_rot:-4-u*8,flip:false});HV(x-u*26+58,602,1.5,-90,false,GNG)}}
const nl2=(t,o={})=>{mb(t,{tod:'night',b:1,...o});};
const lua_=(x,y,s,t)=>{glow(x,y-60,360,.8);fire(x,y,s,t)};

// bàn tay đủ ngón (dân văn phòng), bàn tay chỉ, bảng tính chung chung
const TAYF=c=>GANG.split('/>')[0].replace(GNG,c)+'/>'+l('M-8 -128V-56M39 -128V-54M83 -96V-40',6,K,.5);
const chiT=(x,y,s,m=1,c='#f7d8c0')=>on(x,y,s,0,()=>{D(l('M0 -8H64',30)+l('M0 -8H64',19,c));HV(0,0,1.5,0,false,c)},m);
const BTI=()=>{D(r_(-330,-220,660,440,'#fff',10,12)+r_(-330,-220,660,70,'#3f9a5a',8,8)+l('M-165 -150V220M0 -150V220M165 -150V220M-330 -76H330M-330 -2H330M-330 72H330M-330 146H330',5));['A','B','C','D'].forEach((s,i)=>T(s,-248+i*165,-170,44,'#fff',{sw:0}));for(let i=0;i<20;i++)T(''+fl(10+rn(i+4)*89),-248+(i%4)*165,-100+fl(i/4)*74,40,INK2,{sw:0,w:700})};
return {
 VPC,CNC,TRE,TRE2,GNG,BTG,VPO,CNO,zLONG,zLONG2,zPHAT,zHAN,zHAN2,zLUA,zTY,zSAU,zSAU2,zCO,zBV,zST,CNs,VPs,HLH,HRH,long,phat,han,lua,ty,sau,rV,rC,spl,twW,
 TW,STL,stN,stP,STR,co,thap,MD,BTR,mb,gio,hai,doi,cao,GIAN,BOTR,MU,CAF,DAX,bangG,MIY,KEO,khung,TAYS,TAYV,tayS,TAYI,tayI,GANG,t23,toa,diem,BPC,keoD,keo8,
 nl2,lua_,TAYF,chiT,BTI,damDong};
});
