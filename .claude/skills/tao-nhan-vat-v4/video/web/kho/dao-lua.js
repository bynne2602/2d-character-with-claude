// Đảo có hai lò lửa, đồ ăn, hái lượm
KhoHinh.them('dao-lua','Đảo có hai lò lửa, đồ ăn, hái lượm',()=>{
const EC='#3a56b8',YC='#d2356a',CAMF='#ff8a2a';
const zKO={hair:'short',hairC:'#1c1614',face:'oval',brows:'thick',marks:['glasses'],outfit:'hoodie',shirt:'#3f62c8',trim:'#fff',pants:'#2a2e44',skin:'#f2cba8',seed:21};
const zTM={hair:'ponytail',hairC:'#2a1a1e',face:'round',eyes:'big',eyeSize:1.12,outfit:'blouse',shirt:'#37b0a4',trim:'#fff',pants:'#3a4468',headband:'#ffd23f',skin:'#f7d8c0',seed:12};
const zTM2={...zTM,outfit:'dress',shirt:'#c9a0e8',trim:'#fff',headband:'#ffffff'};
const zTU={hat:'straw',hair:'crew',hairC:'#d8d4cc',face:'square',brows:'thick',mustache:true,mustacheC:'#e4e0d8',marks:['wrinkles'],outfit:'ao',shirt:'#5f7a8a',trim:'#46606e',pants:'#3a3f4c',skin:'#d39a6c',seed:31};
const zDU={hair:'messy',hairC:'#3a2114',face:'round',eyes:'big',outfit:'hoodie',shirt:'#f0566a',trim:'#fff',pants:'#34384a',blush:true,skin:'#f2cba8',seed:16};
const zVY={hair:'wavy',hairC:'#4a2618',face:'round',eyes:'lash',eyeSize:1.18,outfit:'dress',shirt:'#ff9ab8',trim:'#fff',pants:'#c86a8a',blush:true,skin:'#f7d8c0',seed:9};
const zHU={hair:'crew',hairC:'#1f1a1c',face:'square',build:'broad',brows:'thick',marks:['stubble'],outfit:'tee',shirt:'#e8782a',trim:'#fff',pants:'#4a4038',skin:'#dba67c',seed:61};
const zLA={hair:'bun',hairC:'#2a1a14',face:'round',eyes:'big',brows:'thick',marks:['earring'],outfit:'ao',pattern:'flowers',patternC:'#ffe0a8',shirt:'#c8386a',trim:'#9a2450',pants:'#3a2e3a',skin:'#f0c49c',seed:17};
const zOB={hair:'crew',hairC:'#f0ede6',face:'oval',build:'slim',brows:'thick',marks:['wrinkles','browsWhite'],outfit:'ao',shirt:'#9a6a48',trim:'#6a4430',pants:'#3a342e',skin:'#dba67c',seed:23};
const zBB={hair:'bun',hairC:'#f0ede6',face:'chubby',marks:['wrinkles','earring'],outfit:'ao',shirt:'#8a4a8a',trim:'#6a3468',pants:'#2e2a34',skin:'#e6b48c',seed:27};
const [khoa,tham,tu_,duy,vyy,hung,lan,oba,bba]=[zKO,zTM,zTU,zDU,zVY,zHU,zLA,zOB,zBB].map(d=>(x,y,s,t,o)=>C(d,x,y,s,t,o));
const yHA=['short','ponytail','messy','bob','crew','wavy','sidePart','bun','undercut','long'];
// old=true: đang yêu (tông hồng, cam; chẵn nam lẻ nữ); false: ế (tông xanh)
function damDong(old,k){const h=yHA[(old?(k%2?[1,3,5,7,9][(k>>1)%5]:[0,2,4,6,8][(k>>1)%5]):(k*7)%10)],w=['ponytail','bob','wavy','bun','long'].includes(h),g_=k%9===4;return{hair:h,hairC:g_?'#cfcac0':['#2a1a14','#1c1614','#4a2c18','#3a2418'][k%4],shirt:old?['#ff8aa8','#f0566a','#ffb07a','#e8486a','#ffd0d8','#f7964a'][(k*5)%6]:['#5a7ad8','#4aa8b8','#8a94b8','#6a6ac0','#8fc4e8','#4f8f8a'][(k*5)%6],trim:'#fff',pants:old?['#4a3a4a','#5a3a44','#3a3a50'][k%3]:['#2c3450','#3a4458','#33364a'][k%3],skin:SK[(k*7)%4],outfit:w?(old&&k%3===0?'dress':'blouse'):['tee','hoodie','shirt','sweater'][k%4],build:w?(k%5===0?'stout':'normal'):['stout','slim','normal','broad'][k%4],marks:[...(g_?['wrinkles']:[]),...(k%6===2?['glasses']:[])],blush:old,hat:!old&&k%8===6?'beanie':undefined,hatC:'#4a5a9a',seed:k}}
const Es=(r,t,o)=>crowd(false,r,t,o),Ys=(r,t,o)=>crowd(true,r,t,o);
const rE=t=>rays('#2f489e','#3853ae',t),rY=t=>rays('#c03462','#cc416e',t),rL=t=>rays('#c8601e','#d46c28',t);
function spl(t){halfB(t,()=>rays('#2f489e','#3853ae',t,320,420),()=>rays('#c03462','#cc416e',-t,960,420))}
// --- lò đá. v: sức lửa 0..1 (0 = lạnh ngắt, <.12 = than đỏ)
const DAq=(a,b,n,y)=>{let s='';for(let i=0;i<n;i++){const u=a+(b-a)*i/(n-1);s+=e_(fl(cos(u)*104),fl(y+sin(u)*30),27,20,['#aab0ba','#969ca8','#b8bcc4'][i%3],6)}return s};
const LOs=DAq(PI*1.06,PI*1.94,6,0)+e_(0,2,88,24,'#4a3c38',5),LOt=DAq(PI*.98,PI*.02,7,4),TRO=e_(-10,2,54,12,'#8a8480',0)+e_(24,-2,26,8,'#a8a29c',0);
const THAN=p('M-20 8Q-26 -12 -4 -16Q22 -18 22 4Q12 14 -20 8z','#ff5a2a',5)+e_(-2,-3,9,5,'#ffd75a',0);
function lo(x,y,s,v,t,o={}){if(v>0&&o.g!==0)glow(x,y-40*s,(150+300*v)*s,.5+.35*v+.05*sin(t*9));on(x,y,s,0,()=>{D(LOs+TRO);if(v>0&&v<.12){D(THAN);glow(0,0,70,.9)}});if(v>=.12){const k=s*(.45+v*1.25);flame(x,y+4*s,k*1.3,t);flame(x-34*s*(.5+v),y+6*s,k*.75,t+2);flame(x+36*s*(.5+v),y+6*s,k*.8,t+5);G(LOGS,x,y+4*s,s*.95)}G(LOt,x,y,s)}
const mlua=(x,y,s,t)=>{glow(x,y-20*s,110*s,.6);flame(x,y,s*.8,t);G(LOGS,x,y+4*s,s*.62)};
// củi
const KCUI=p('M-60 -13H60V13H-60z','#9a6a40',6)+e_(60,0,9,13,'#e0b578',5)+l('M-40 -3H20',4,K,.35);
const DCUI=n=>{let s='';for(let r=0;r<n;r++)for(let i=0;i<n-r;i++)s+=`<g transform="translate(${(i-(n-r-1)/2)*42} ${-20-r*36})">${c_(0,0,21,r%2?'#d9a868':'#e6bb7c',6)}${c_(0,0,10,'none',3).replace(/stroke="[^"]*"/,'stroke="#a8743f"')}${c_(0,0,3,'#a8743f',0)}</g>`;return s};
const KHOq=n=>l('M-190 0V-230M190 0V-230M0 0V-262',16)+l('M-190 0V-230M190 0V-230M0 0V-262',7,'#9a6a40')+(n?DCUI(n):'')+p('M-230 -214L0 -300L230 -214L212 -190L0 -268L-212 -190z','#e0bd62',8);
const VODUA=p('M-50 6Q-56 -34 0 -38Q56 -34 50 6Q0 24 -50 6z','#a8743f',7)+l('M-34 -10q14 -14 30 -4M4 -16q16 -6 28 8M-14 -28l10 12M20 -30l-6 12',5,'#6a4426');
const GAO=p('M-58 -20Q-54 40 0 42Q54 40 58 -20z','#7a4a2a',8)+e_(0,-20,58,15,'#f6e8d0',6)+e_(0,-17,42,9,'#5a3622',0);
// dây
const DAYd=(x0,y0,x1,y1,sag=30)=>`M${fl(x0)} ${fl(y0)}Q${fl((x0+x1)/2)} ${fl((y0+y1)/2+sag)} ${fl(x1)} ${fl(y1)}`;
const dayq=(x0,y0,x1,y1,sag,w=1)=>D(l(DAYd(x0,y0,x1,y1,sag),13*w)+l(DAYd(x0,y0,x1,y1,sag),7*w,'#f0cf8a'));
const CUON=l('M-40 0a40 17 0 1 0 80 0a40 17 0 1 0 -80 0M-28 -8a28 12 0 1 0 56 0a28 12 0 1 0 -56 0',15)+l('M-40 0a40 17 0 1 0 80 0a40 17 0 1 0 -80 0M-28 -8a28 12 0 1 0 56 0a28 12 0 1 0 -56 0',8,'#f0cf8a')+l('M38 6q30 4 44 20',14)+l('M38 6q30 4 44 20',7,'#f0cf8a');
const NUT=l('M-34 0a34 13 0 1 0 68 0a34 13 0 1 0 -68 0',16)+l('M-34 0a34 13 0 1 0 68 0a34 13 0 1 0 -68 0',9,'#f0cf8a')+l('M24 8l22 20M28 6l34 6',14)+l('M24 8l22 20M28 6l34 6',7,'#f0cf8a');
const nut=(x,y,s)=>G(NUT,x,y-12*s,s);
// bè
const BEq=p('M-190 -22H190L206 22H-206z','#b5834f',9)+l('M-200 0H200M-120 -22V22M-30 -22V22M60 -22V22M140 -22V22',5,K,.55)+l('M-160 -26V26M150 -26V26',11,'#e8d3a4');
const beq=(x,y,s,t,r,fn)=>on(x,y+6*sin(t*2),s,(r||0)+2.5*sin(t*1.7),()=>{fn&&fn();D(BEq)});
// chim cánh cụt
const PENq=p('M-46 0Q-66 -70 -40 -130Q-34 -176 0 -176Q34 -176 40 -130Q66 -70 46 0z','#2c3448',7)+p('M-30 -4Q-44 -64 -24 -112Q0 -128 24 -112Q44 -64 30 -4z','#fbfbf8',0)+f('M-26 -112Q-34 -130 -28 -146Q-16 -130 -10 -120zM26 -112Q34 -130 28 -146Q16 -130 10 -120z','#ffc23a')+c_(-14,-148,5,'#fff',0)+c_(14,-148,5,'#fff',0)+p('M-8 -142H8L0 -122z','#ff9a3a',4)+l('M-44 -100Q-66 -60 -56 -34M44 -100Q66 -60 56 -34',11)+e_(-18,2,17,8,'#ff9a3a',5)+e_(18,2,17,8,'#ff9a3a',5);
// nến, mắt
const NENq=p('M-18 0V-90H18V0z','#fff3d6',7)+l('M0 -90V-104',6);
const nenq=(x,y,s,t)=>{G(NENq,x,y,s);flame(x,y-98*s,s*.62,t);glow(x,y-120*s,150*s,.8)};
const HOAq=l('M0 60L-16 0M0 60L16 0M0 60V-4',9,'#4f9a3f')+[[-26,-14],[26,-14],[0,-34],[0,-4]].map(([x,y],i)=>c_(x,y,21,['#ff9ab8','#fff','#ffd23f','#ff6a8a'][i],6)+c_(x,y,7,'#fff6c8',0)).join('')+p('M-18 34H18L10 66H-10z','#fff',5);
const GAIq=p('M-10 0Q-4 -60 0 -110Q8 -60 12 0z','#8a9a4a',6);
// --- trại. w: 0 ế, 1 yêu. o.lu lều|'h' chòi
function tr(t,w,o={}){const tod=o.tod||'day',lu=o.lu??1,ng=tod==='night'||tod==='storm';sky(tod,t);if(ng&&tod==='night')stars(t,34,250);sea(tod,t,320,460);bake('tr15'+w+tod+lu+(o.kho??''),()=>{G(PTR+PLV,w?1190:80,500,1.35);G(PTR+PLV,w?60:1230,470,1);G(BUSH,w?1080:200,452,.7);const s=tod==='dusk'?['#f2c078','#e0a45e']:['#f6d98f','#e9c676'];D(p('M-40 440Q240 424 640 434T1320 430V800H-40z',s[0],7)+p('M-40 600Q300 576 700 594T1320 584V800H-40z',s[1],0));for(const[x,y]of[[180,560],[430,680],[830,540],[1080,670]])D(e_(x,y,44,6,K,0,.1));
 if(lu==='h'){for(let i=0;i<9;i++)G(HUT.replace('#e0bd62',['#e0bd62','#f0a0a8','#e8b070'][i%3]),70+i*142,486+(i%2)*26,.56)}else if(lu)for(const[x,y,k]of[[190,516,.66],[440,494,.52],[840,494,.52],[1090,516,.66]])G(LEUT(w?['#e85a80','#f0846a'][x%4/2|0]:['#4a68c8','#4a98b0'][x%4/2|0]),x,y,k);if(o.kho!=null)G(KHOq(o.kho),w?1040:240,540,.72);if(ng)tint('#8f9ad8',.72)});}
const oD=t=>[[600,60,1220,12,.42],[660,10,1270,11,.5]];
// quanh lò: nửa sau vẽ trước lửa, nửa trước vẽ sau
function quanh(w,t,o={}){const v=o.v??.7,fx=o.fx||640,fy=o.fy||640,g=o.gap??1,F=w?Ys:Es,q={a:o.a||'idle',ex:o.ex};F([[fy-62,fx-430*g,fx+430*g,o.n||9,.46]],t,q);lo(fx,fy,o.fs||1.15,v,t);if(o.fr!==0){const r=o.fn2||4;F([[fy+88,fx-560*g,fx-170,r,.66]],t,{...q,k0:20});F([[fy+88,fx+170,fx+560*g,r,.66]],t,{...q,k0:30,flip:true})}}
// đảo nhìn từ xa, hai đốm lửa. e,y sức lửa
function daoq(t,o={}){const tod=o.tod||'night',ng=tod==='night';sky(tod,t);if(ng)stars(t,50,300);sea(tod,t,400,720);bake('dao15'+tod,()=>{const c=ng?'#3f6a62':'#7ccb5c';D(p('M60 560Q120 470 300 450Q420 300 560 290Q640 210 740 290Q880 320 980 440Q1160 470 1220 560Q900 620 640 616Q300 620 60 560z',c,9)+p('M60 560Q300 510 640 530T1220 560Q900 640 640 636Q300 640 60 560z',ng?'#a89a7a':'#f6d98f',8)+f('M640 236Q700 230 740 290Q880 320 980 440L1100 470Q800 500 660 420z',K,.12));for(const[x,y,k]of[[430,440,.8],[540,380,.75],[640,330,.7],[750,370,.75],[860,440,.8],[600,460,.9],[720,480,.9]])G(TREE,x,y,k);if(ng)tint('#8f9ad8',.55)});for(const[x,v]of[[240,o.e??.6],[1040,o.y??.6]])lo(x,560,.62,v,t)}
const suong=(t,a=1,c='#e6ecf4')=>{full(c,.5*a);for(let i=0;i<12;i++){X.globalAlpha=.3*a;const x=((i*233+t*(24+i*5))%1900)-300;D(e_(fl(x),180+(i*97)%520,330,70,c,0));X.globalAlpha=1}};
// biển đêm nhìn từ bè
function bienq(t,o={}){const tod=o.tod||'night';sky(tod,t);sea(tod,t,360,720)}
const song2=(t,y,c='#3f6aa8')=>D(p(`M-40 ${fl(y+6*sin(t*2))}Q300 ${fl(y-24+9*sin(t*1.8))} 640 ${fl(y)}T1320 ${fl(y-4*sin(t*2))}V820H-40z`,c,8)+l(`M100 ${y+46}q40 -20 80 0t80 0M560 ${y+70}q40 -20 80 0t80 0M960 ${y+44}q40 -20 80 0t80 0`,6,'#fff',.6));
// lửa lớn trên bãi
function llon(x,y,s,t,v=1){glow(x,y-160*s*v,560*s*v+60,.95);G(DCUI(6),x,y,s*1.05);for(const[dx,k,q]of[[-70,2.7,1],[74,2.8,4],[-30,3.6,2],[36,3.8,6],[0,4.6,0]])flame(x+dx*s,y-40*s,k*s*v,t+q)}
// bãi biển ven sóng (đêm sương / ngày). nước bên phải
function venb(t,o={}){const tod=o.tod||'night';sky(tod,t);sea(tod,t,330,720);bake('ven15'+tod,()=>{const n=tod==='night',s=tod==='dusk'?['#f2c078','#e0a45e']:['#f6d98f','#e9c676'];G(PTR+PLV,90,470,1.3);G(PTR+PLV,230,450,.95);D(p('M-40 430Q300 420 520 450Q700 490 780 620Q820 700 830 800H-40z',s[0],8)+p('M-40 610Q300 580 560 620Q700 650 740 800H-40z',s[1],0));if(n)tint('#8f9ad8',.72)});D(l(`M${fl(530+6*sin(t*2))} 448Q710 490 ${fl(792+8*sin(t*2))} 620Q832 700 842 800`,10,'#fff',.85))}
// bảng hai lò
function hailo(t,e,y,o={}){spl(t);label('NGƯỜI Ế',320,84,EC,54,{k:pop(t,.05)});label('ĐANG YÊU',960,84,YC,54,{k:pop(t,.05)});lo(320,560,2,e,t);lo(960,560,2,y,t)}
const timq=(x,y,s,t,i=0)=>on(x,y+8*sin(t*3+i),s*(1+.08*sin(t*6+i)),0,()=>D(HEART));
// nắm tay: một nắm ở giữa
const tayao=(x0,y0,x1,y1,w,c)=>D(l(`M${fl(x0)} ${fl(y0)}L${fl(x1)} ${fl(y1)}`,w+14)+l(`M${fl(x0)} ${fl(y0)}L${fl(x1)} ${fl(y1)}`,w,c));
const NAMq=p('M-26 -14Q-20 -28 2 -27Q26 -26 29 -4Q31 20 8 27Q-18 31 -27 12Q-31 0 -26 -14z',zDU.skin,6)+[-13,-3,7,17].map(y=>p(`M30 ${y-5}Q34 ${y+5} 24 ${y+6}L-4 ${y+5}Q-12 ${y} -4 ${y-5}z`,zVY.skin,4)).join('');
const namtay=(x,y,s)=>{tayao(x-82*s,y-52*s,x-18*s,y-4*s,26*s,zDU.shirt);tayao(x+82*s,y-52*s,x+18*s,y-4*s,26*s,zVY.shirt);G(NAMq,x,y,s)};
const NAq=(dy,fn)=>on(0,-dy,1,0,fn);
const NGONq=p('M-92 -14Q-98 -66 -40 -68L460 -96V110L-40 44Q-88 40 -92 -14z',zDU.skin,10)+p('M-84 -22Q-82 -58 -42 -58L-14 -58Q-14 -26 -44 -20z','#ffe9dc',6)+l('M130 -40Q144 -10 134 22M160 -40Q174 -10 164 22',6,K,.5);
const capq=(x,y,s,t,o={},p2={})=>{duy(x-92*s,y,s,t,{expr:'happy',...o});vyy(x+92*s,y,s,t,{expr:'happy',flip:true,...p2})};
return {
 EC,YC,CAMF,zKO,zTM,zTM2,zTU,zDU,zVY,zHU,zLA,zOB,zBB,khoa,tham,tu_,duy,vyy,hung,lan,oba,bba,yHA,Es,Ys,rE,rY,rL,spl,DAq,LOs,LOt,TRO,THAN,lo,mlua,KCUI,
 DCUI,KHOq,VODUA,GAO,DAYd,dayq,CUON,NUT,nut,BEq,beq,PENq,NENq,nenq,HOAq,GAIq,tr,oD,quanh,daoq,suong,bienq,song2,llon,venb,hailo,timq,tayao,NAMq,namtay,
 NAq,NGONq,capq,damDong};
});
