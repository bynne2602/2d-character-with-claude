// Sa mạc, trại tường gỗ, bồn nước, bão cát
KhoHinh.them('sa-mac','Sa mạc, trại tường gỗ, bồn nước, bão cát',()=>{
const TNC='#d9601a',CSC='#2463b8',XA='#2f9e4f',DO='#d8322a',CAM_='#f0812e';
const TNO={outfit:'tee',pattern:'stripes',patternC:'#fff1dc',shirt:CAM_,trim:'#fff1dc',pants:'#c8641e'},CSO={outfit:'shirt',shirt:'#6aa6e0',trim:'#1f4a8a',pants:'#22396a',details:['pocket','buttons'],hat:'cap',hatC:'#22396a'};
const LUC={...TNO,hair:'crew',hairC:'#1c1614',face:'square',build:'broad',brows:'thick',marks:['scar','stubble'],skin:'#d39a6c',seed:61};
const BAYT={...TNO,hair:'short',hairC:'#e4e0d8',face:'oval',brows:'thick',beard:'long',beardC:'#efece4',mustache:true,mustacheC:'#efece4',marks:['wrinkles','browsWhite'],skin:'#e0b088',seed:31};
const TIC={...TNO,hair:'messy',hairC:'#2a1a14',face:'oval',build:'slim',eyes:'big',eyeSize:1.15,marks:['freckles'],skin:'#eec09a',seed:12};
const TIN={hair:'messy',hairC:'#2a1a14',face:'oval',build:'child',eyes:'big',eyeSize:1.15,marks:['freckles'],outfit:'tee',shirt:'#8a8a7a',trim:'#6a6a5c',pants:'#5a5048',skin:'#eec09a',seed:12};
const TID={...TIC,pattern:undefined,shirt:'#3fb0a0',trim:'#fff',pants:'#34384a'};
const THAO={...CSO,hair:'ponytail',hairC:'#2a1a1e',face:'oval',eyes:'big',brows:'thick',marks:['earring'],skin:'#f0c49c',seed:16};
const KHAN={...CSO,hair:'sidePart',hairC:'#1f1a1c',face:'round',eyes:'big',brows:'thick',skin:'#f2cba8',seed:23};
const VST=['short','crew','messy','sidePart','curly','undercut','bald'],VSC2=['short','crew','ponytail','sidePart','bun','bob','short'];
// old=true: tù nhân; false: cảnh sát
function damDong(old,k){const g_=k%8===3;if(old)return{...TNO,hair:VST[(k*5)%7],hairC:g_?'#cfcac0':['#2a1a14','#1c1614','#4a2c18'][k%3],skin:SKQ[(k*7)%4],build:['stout','slim','normal','broad','normal'][k%5],marks:[...(g_?['wrinkles']:[]),...(k%4===1?['stubble']:[]),...(k%9===5?['scar']:[])],mustache:k%7===2,beard:k%11===4?'goatee':undefined,beardC:'#2a1a14',headband:k%10===7?'#e8483e':undefined,seed:k};
 return{...CSO,hair:VSC2[(k*5)%7],hairC:g_?'#8a7a70':['#2a1a14','#1c1614','#3a2418'][k%3],skin:SK[(k*7)%4],build:['stout','slim','normal','normal'][k%4],marks:k%5===2?['glasses']:k%9===4?['sunglasses']:[],mustache:k%7===6&&['short','crew','sidePart'].includes(VSC2[(k*5)%7]),seed:k}}
const TNs=(r,t,o)=>crowd(true,r,t,o),CSs=(r,t,o)=>crowd(false,r,t,o);
const luc=(x,y,s,t,o)=>C(LUC,x,y,s,t,o),bay=(x,y,s,t,o)=>C(BAYT,x,y,s,t,o),ti=(x,y,s,t,o)=>C(TIC,x,y,s,t,o),thao=(x,y,s,t,o)=>C(THAO,x,y,s,t,o),kha=(x,y,s,t,o)=>C(KHAN,x,y,s,t,o);
// --- đạo cụ
const THG=(c='#3f8fd8',m='#fff')=>p('M-44 -112V-6Q0 10 44 -6V-112z',c,7)+f('M14 -110V2Q32 0 44 -6V-112z',K,.13)+l('M-44 -78Q0 -64 44 -78M-44 -40Q0 -26 44 -40',5,K,.45)+e_(0,-112,44,12,'#bfe4f8',6)+g(p('M0 -26Q20 4 16 14Q10 26 0 26Q-10 26 -16 14Q-20 4 0 -26z',m,4),0,-50,.8);
const THT=THG('#f08a3a'),THC=THG('#3f86dc');
const XR=p('M-22 0V-210Q-22 -240 0 -240Q22 -240 22 -210V0z','#4f9e52',7)+p('M-22 -84H-46Q-70 -84 -70 -112V-150Q-70 -166 -56 -166Q-42 -166 -42 -150V-122H-22zM22 -112H42V-168Q42 -184 56 -184Q70 -184 70 -168V-104Q70 -76 44 -76H22z','#4f9e52',7)+l('M-6 -210V-20M8 -190V-40M-58 -146V-120M57 -164V-110',4,K,.3);
const BEG=(e)=>p('M-46 -52H46L36 0H-36z','#c8643a',7)+p('M-54 -68H54V-48H-54z','#d97a4a',7)+p('M-44 -66Q-62 -150 0 -154Q62 -150 44 -66z','#5cb45a',7)+l('M-26 -140Q-36 -100 -28 -70M26 -140Q36 -100 28 -70M-50 -110l-12 -5M50 -110l12 -5M-40 -140l-10 -9M40 -140l10 -9',4,K,.55)+[0,72,144,216,288].map(a=>`<g transform="translate(6 -164) rotate(${a})">${e_(0,-12,8,12,'#ff8ab8',4)}</g>`).join('')+c_(6,-164,7,'#ffd23f',3.5)+c_(-14,-104,5,K,0)+c_(16,-104,5,K,0)+(e==='sad'?l('M-7 -86Q1 -94 9 -86',4.5):l('M-7 -90Q1 -82 9 -90',4.5))+e_(-26,-94,6,4,'#ff9a8a',0)+e_(28,-94,6,4,'#ff9a8a',0);
const SOI=p('M-30 14Q-38 -14 -12 -24Q14 -30 30 -10Q38 14 18 22Q-10 28 -30 14z','#a89a8a',7)+f('M6 -26Q38 -14 26 18Q10 24 0 22z',K,.15)+l('M-18 -8q8 -8 18 -8',5,'#fff',.6);
const BMI=p('M-130 16Q-150 -14 -110 -34Q0 -72 112 -36Q150 -14 130 16Q0 48 -130 16z','#e0a04a',8)+l('M-84 -32L-62 0M-34 -44L-12 -6M18 -46L38 -8M70 -38L88 -4',8,'#fbe3b0')+p('M-124 14Q0 -4 126 14Q132 24 118 26Q0 48 -114 26Q-130 24 -124 14z','#7cc45a',5)+l('M-90 22H-40M-10 26H40M66 22H100',7,'#e8583a');
const NQY=p('M-96 -130H88Q100 -130 100 -118V118Q100 130 88 130H-96z','#22529a',9)+r_(-96,-130,24,260,'#173c78',5,2)+l('M100 -104V112',6,'#fff8e6');
const nqy=(x,y,s,r=0)=>on(x,y,s,r,()=>{D(NQY);T('NỘI',14,-20,46,YE,{sw:0});T('QUY',14,34,46,YE,{sw:0})});
const CA=lv=>p('M-34 -70H34L28 0H-28z','#dfe5ea',7)+l('M34 -56q30 0 24 26q-6 16 -28 14',9)+(lv?f(`M-29 ${-lv*60}H29L25 -4H-25z`,'#4ab8f4'):'');
const BALLF=c_(0,0,34,'#fff',7)+p('M0 -14L14 -4L8 12H-8L-14 -4z',K,3)+l('M0 -14V-32M14 -4L31 -10M8 12L19 27M-8 12L-19 27M-14 -4L-31 -10',5);
const LEUT=c=>p('M-150 0L-118 -150Q0 -190 118 -150L150 0z',c,8)+f('M20 -172Q80 -168 118 -150L150 0H70z',K,.14)+p('M-34 0L-20 -118Q0 -126 20 -118L34 0z','#3a2c2a',6)+l('M-118 -150Q0 -126 118 -150M0 -176V-206',6);
const DEN=l('M0 0V-150',12)+p('M-24 -150H24L16 -186H-16z','#ffe48a',6);
// thùng xếp đống: n thùng
function dong(x,y,s,n,c,cols=10){const G_=c?THC:THT;for(let i=n-1;i>=0;i--){}for(let r=Math.ceil(n/cols)-1;r>=0;r--){const m=min(cols,n-r*cols);for(let i=0;i<m;i++)G(G_,x+(i-(min(cols,n)-1)/2)*96*s,y-r*108*s,s)}}
// --- sa mạc
const SM={day:['#f3cf86','#ecbd6c','#e2ab58'],noon:['#f8d890','#f2c874','#e8b55e'],dusk:['#f0a868','#e08f52','#d07c46'],dawn:['#f6cc94','#ecb67c','#dda066'],night:['#5f6496','#525688','#464a78'],sand:['#c8955a','#b98448','#a8743c']};
const MESA=c=>p('M-170 0L-130 -130H-60L-50 -150H70L84 -120H130L170 0z',c,6)+f('M40 -150H70L84 -120H130L170 0H80z',K,.14)+l('M-140 -96H-60M-40 -110H90M-150 -52H20',5,K,.22);
function skyS(tod,t){if(tod==='sand'){full(lg('#b8783a','#e0ac68',0,450));return}sky(tod,t);if(tod==='noon')glow(1040,120,320,.8,'255,250,210')}
// o.T trại tù (trái), o.C trại cảnh sát (phải), o.B bồn nước, o.xr xương rồng, o.op cổng mở
function sm(t,o={}){const tod=o.tod||'day',c=SM[tod],ng=tod==='night';skyS(tod,t);bake('sm'+tod+(o.T||0)+(o.C||0)+(o.B||0)+(o.xr??1)+(o.op||0),()=>{const mc=ng?'#4a4f84':tod==='dusk'?'#b8604a':tod==='sand'?'#a06a3a':'#d08a5a';G(MESA(mc),230,390,1);G(MESA(mc),1090,392,.86);
 D(p('M-60 390Q160 340 420 378T900 366T1340 382V800H-60z',c[0],6)+p('M-60 440Q280 396 620 432T1340 416V800H-60z',c[1],6)+p('M-60 520Q360 470 760 506T1340 494V800H-60z',c[2],7));for(let i=0;i<9;i++)D(l(`M${(i*173)%1240} ${560+(i%4)*42}q40 -14 80 0t80 0`,4.5,K,.13));
 if(o.xr??1)for(const[x,y,s]of[[60,480,.62],[1222,470,.7],[560,420,.34]])G(XR,x,y,s);
 if(o.T){for(const[x,y,s]of[[90,500,.5],[210,480,.46],[320,506,.5]])G(LEUT('#f08a3a'),x,y,s);D(hrao(20,420,560))}
 if(o.C){for(const[x,y,s]of[[960,500,.5],[1080,480,.46],[1196,506,.5]])G(LEUT('#4a8ad8'),x,y,s)}
 if(o.B)G(BONB,640,560,o.B);if(ng)tint('#a8aee0',.5)});if(o.C)flag(900,520,.5,'#4a8ad8',t)}
const hrao=(x0,x1,y,h=80)=>{let s='';for(let x=x0;x<=x1;x+=50)s+=l(`M${x} ${y}V${y-h}`,9);let w='';for(let x=x0;x<x1;x+=25)w+=`M${x} ${y}L${x+25} ${y-h}M${x+25} ${y}L${x} ${y-h}`;return l(w,3,'#5a5a60',.7)+s+l(`M${x0} ${y-h}H${x1}M${x0} ${y-h*.5}H${x1}`,6)};
// bồn nước
const BONB=l('M-120 0L-96 -130M120 0L96 -130M-40 0V-130M40 0V-130',18)+l('M-120 0L-96 -130M120 0L96 -130M-40 0V-130M40 0V-130',8,'#9aa5b0')+r_(-150,-310,300,190,'#dfe8ee',9,36)+f('M60 -306H116Q146 -306 146 -270V-160Q146 -124 116 -124H60z',K,.1)+l('M-146 -250H146M-146 -180H146',5,K,.25)+g(p('M0 -26Q20 4 16 14Q10 26 0 26Q-10 26 -16 14Q-20 4 0 -26z','#3fa8ea',4),0,-212,2);
const BGT=(x,y,s,v,k=1)=>on(x,y,s,0,()=>{D(l('M0 70V110',16)+r_(-112,-70,224,140,'#2a2f3e',10,16)+r_(-94,-54,188,108,v==='c'?XA:v==='g'?DO:'#4a5270',5,8));T(v==='c'?'CHIA':v==='g'?'GIẬT':'?',0,24,v?66:80,'#fff',{sw:0,k})});
// cần gạt: u 0 (đứng) .. 1 (kéo xuống)
const CAN_=(x,y,s,u,c,m=1)=>on(x,y,s,0,()=>{on(0,-30,1,-38+u*96,()=>D(l('M0 0V-150',24)+l('M0 0V-150',12,'#c8d0d8')+c_(0,-158,26,c,8)));D(p('M-56 0V-46Q-56 -62 -40 -62H40Q56 -62 56 -46V0z','#5a6272',8)+l('M-24 -40H24',10,K))},m);
const chay=(d,t,w=26)=>{D(l(d,w+12)+l(d,w,'#4ab8f4'));X.save();X.setLineDash([26,34]);X.lineDashOffset=-t*220;X.strokeStyle='#e4f8ff';X.lineWidth=7;X.lineCap='round';X.stroke(new Path2D(d));X.restore()};
// cảnh gạt cần. o: L,R 'c'|'g'; p lúc kéo; aL,aR lúc hiện; w lúc nước chảy; dL,dR nhân vật; eL,eR biểu cảm
function keo(t,o={}){sm(t,{tod:o.tod||'dusk',xr:0});const p_=o.p??.3,u=eo(sg(t,p_,p_+.35)),vL=t>(o.aL??99)?o.L:0,vR=t>(o.aR??99)?o.R:0;
 const W_=o.w!=null&&t>o.w;if(W_){const cc=o.L==='c'&&o.R==='c',gg=o.L==='g'&&o.R==='g';if(cc||o.L==='g'&&o.R==='c')chay('M540 455Q460 470 455 690',t,cc?22:34);if(cc||o.R==='g'&&o.L==='c')chay('M740 455Q820 470 825 690',t,cc?22:34);if(gg){chay('M600 440V690',t,30);chay('M680 440V690',t,30)}}
 G(BONB,640,590,.95);if(W_&&o.L==='g'&&o.R==='g')D(e_(640,690,fl(120+120*sg(t,o.w,o.w+1.5)),26,'#a8743c',0,.7));
 BGT(375,250,1,vL,vL?pop(t,o.aL):1);BGT(905,250,1,vR,vR?pop(t,o.aR):1);CAN_(345,640,1,u,CAM_,-1);CAN_(935,640,1,u,'#4a8ad8');
 if(o.dL)C(o.dL,120,745,1.1,t,{expr:o.eL||'normal',...(o.oL||{})});if(o.dR)C(o.dR,1160,745,1.1,t,{expr:o.eR||'normal',flip:true,...(o.oR||{})});
 if(W_){const n=v=>v;const f_=(L,R)=>L==='c'&&R==='c'?3:L==='g'&&R==='c'?5:L==='c'?0:1;const a=f_(o.L,o.R),b=f_(o.R,o.L);T('+'+a,455,o.ny||600,100,a?YE:'#ffb0a0',{k:pop(t,o.w+.15)});T('+'+b,825,o.ny||600,100,b?YE:'#ffb0a0',{k:pop(t,o.w+.25)})}}
// nền tia
const rO=t=>rays('#c8601e','#d46c28',t),rB=t=>rays('#2458a8','#2c64b8',t),rX=t=>rays('#2a7a4a','#338856',t),rDo=t=>rays('#a02f28','#ae3a32',t),rCat=t=>rays('#c8893a','#d49646',t);
function spl(t){halfB(t,()=>rays('#c8601e','#d46c28',t,320,420),()=>rays('#2458a8','#2c64b8',-t,960,420))}
// luật: thẻ hai lựa chọn và kết quả
function luat(t,L,R,a,b,na,nb,s){spl(t);BGT(320,190,1.45,L,pop(t,a));BGT(960,190,1.45,R,pop(t,b));if(t>na){if(L==='g'&&R==='c'||L==='c'&&R==='c'||L==='g'&&R==='g')0;const n=L==='c'&&R==='c'?[3,3]:L==='g'&&R==='g'?[1,1]:[5,0];[[320,n[0],0,na],[960,n[1],1,nb]].forEach(([x,v,w,q])=>{if(t<q)return;if(v)dong(x,560,.98*pop(t,q),v,w,v);else NX(x,500,1.6*pop(t,q));T(v+' THÙNG',x,654,74,v?YE:'#ffc0b0',{k:pop(t,q)})})}if(s)T(s,640,400,60,'#fff',{k:pop(t,.1)})}
// bảng điểm: a tù nhân, b cảnh sát (thùng)
function diem(t,o){spl(t);const F=(x,n,p0,at,w,nm,col)=>{const u=at==null?1:eo(sg(t,at,at+.45)),v=fl(lerp(p0,n,u)+.5);label(nm,x,74,col,50,{k:pop(t,.05)});dong(x,466,.56,v,w);D(r_(x-220,500,440,176,'#fff8e6',9,24));const k=at!=null&&t>=at?1+.13*(1-sg(t,at,at+.35)):1;T(''+v,x-80,632,132,YE,{k,sw:24});T('THÙNG',x+100,618,52,INK2,{sw:0})};
 F(320,o.a,o.pa??o.a,o.aa,0,'100 TÙ NHÂN','#a84410');F(960,o.b,o.pb??o.b,o.ab,1,'100 CẢNH SÁT','#173f8c')}
// cổng trại nhìn chính diện. u: 0 đóng .. 1 mở; o.none tháo hẳn
const CANH=(w=190)=>{let s=r_(0,-330,w,330,'none',12,4);let d='';for(let i=0;i<5;i++)d+=`M${20+i*(w-40)/4} -320V-10`;return l(d,14)+l(d,6,'#aab4be')+s+l(`M0 -330H${w}V0H0z`,8,'#aab4be')+l(`M4 -165H${w-4}`,14)};
function cong(t,u=0,o={}){sm(t,{tod:o.tod,xr:0,C:o.C});if(o.cam)0;const y=o.y||600;D(hrao(-20,430,y,240)+hrao(850,1300,y,240));D([430,850].map(x=>r_(x-22,y-370,44,370,'#8a94a4',9,5)).join('')+r_(400,y-430,480,70,TNC,9,8));T('TRẠI GIAM',640,y-378,48,'#fff',{sw:0});if(!o.none){on(452,y,1,0,()=>D(CANH()),lerp(1,-.42,u));on(828,y,1,0,()=>D(CANH()),lerp(-1,.42,u));if(u<.05)D(r_(616,y-190,48,44,YE,7,6)+`<path d="M624 ${y-190}v-16a16 16 0 0 1 32 0v16" fill="none" stroke="${K}" stroke-width="8"/>`)}}
// tường bão cát: x mép trước
function tuong(x,t){X.fillStyle='#a87034';X.fillRect(x+260,-10,2300,740);for(let i=0;i<54;i++){const y=-20+(i%9)*96,r=110+60*rn(i),xx=x+90+(fl(i/9))*130+40*sin(t*1.4+i);D(c_(fl(xx),fl(y+14*sin(t*2+i)),fl(r),['#c8914e','#b9803e','#a87034'][i%3],fl(i/9)?0:7))}}
function catb(t,a=1){for(let i=0;i<18;i++){const x=1300-((rn(i)*1700+t*(700+400*rn(i+3)))%1700);X.globalAlpha=.4*a;D(e_(fl(x),fl(80+rn(i+20)*620),fl(150+rn(i+7)*140),fl(34+rn(i+2)*40),'#d8a864',0));X.globalAlpha=1}for(let i=0;i<46;i++){const x=1330-((rn(i+50)*1500+t*1500)%1500);D(l(`M${fl(x)} ${fl(rn(i+60)*720)}h34`,5,'#f4d8a0',.7*a))}}
const dun=(x,y,s,c='#dba452')=>G(p('M-190 0Q-120 -20 -70 -78Q0 -120 70 -74Q120 -20 190 0z',c,7)+f('M20 -98Q50 -90 70 -74Q120 -20 190 0H60z',K,.1),x,y,s);
// trại cảnh sát sau bão
function sap(t,o={}){sm(t,{tod:o.tod||'dawn',xr:0});for(const[x,y,s,r]of[[170,520,.8,14],[1080,510,.9,-16],[620,480,.6,20]])G(LEUT('#4a8ad8'),x,y,s,r,1,.55);for(const[x,y,s]of[[60,560,.9],[330,530,.8],[820,530,1],[1230,560,.95]])dun(x,y,s,'#e6b468');G(THC,470,560,.7,70);G(THC,960,590,.7,-80)}
// bóng râm giữa trưa
function ram(t,w){sm(t,{tod:'noon',xr:1});D(l('M150 640V270M1130 640V270M640 640V250',20)+l('M150 640V270M1130 640V270M640 640V250',9,'#9a6a40'));D(p('M170 600H1110L1180 720H100z','#8a6038',0,'opacity=".45"'));(w?CSs:TNs)([[610,190,1100,8,.5],[690,150,1140,7,.6]],t,{ex:'tired',a:'still'});D(p('M80 290Q360 210 640 250Q920 210 1200 290L1160 340Q900 290 640 320Q380 290 120 340z',w?'#4a8ad8':'#f08a3a',9))}
// phòng trong lều
function leu(t,w,o={}){full(w?'#6a9ad8':'#e8a05a');for(let i=0;i<9;i++)D(l(`M640 -200L${-300+i*235} 560`,5,K,.18));D(p('M-20 550H1300V760H-20z',w?'#c8a468':'#c8944e',8));if(o.tod==='night'){tint('#7880c4',.7);if(o.den!==0){on(o.lx||1000,560,1.2,0,()=>D(DEN));glow(o.lx||1000,350,480,.8)}}}
const coiv=(x,y,s,r=0)=>G(WHIST,x,y,s,r);
const san2=(x,y,s,n)=>{};
// khung thành từ cánh cổng
const goal=(x,y,s,f_=1)=>on(x,y,s,0,()=>D(l('M-110 0V-190H110V0',24)+l('M-110 0V-190H110V0',12,'#aab4be')+l('M-90 -180V0M-60 -180V0M-30 -180V0M0 -180V0M30 -180V0M60 -180V0M90 -180V0M-104 -140H104M-104 -100H104M-104 -60H104M-104 -20H104',3,'#fff',.8)),f_);
const duong=(t,o={})=>{sm(t,{tod:o.tod||'day'});D(p('M-60 590H1340V800H-60z','#8a8f9a',8));for(let i=0;i<8;i++)D(r_(i*180-20,672,100,12,YE,0,3))};
return {
 TNC,CSC,XA,DO,CAM_,TNO,CSO,LUC,BAYT,TIC,TIN,TID,THAO,KHAN,VST,VSC2,TNs,CSs,luc,bay,ti,thao,kha,THG,THT,THC,XR,BEG,SOI,BMI,NQY,nqy,CA,BALLF,LEUT,DEN,
 dong,SM,MESA,skyS,sm,hrao,BONB,BGT,CAN_,chay,keo,rO,rB,rX,rDo,rCat,spl,luat,diem,CANH,cong,tuong,catb,dun,sap,ram,leu,coiv,san2,goal,duong,damDong};
});
