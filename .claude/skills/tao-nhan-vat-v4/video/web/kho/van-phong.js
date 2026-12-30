// Văn phòng, suối, trái cây, họp, kéo co
KhoHinh.them('van-phong','Văn phòng, suối, trái cây, họp, kéo co',()=>{
const SPC='#9c2a3c',NVC='#137a88';
const BADG=(w,m)=>`<g transform="scale(${m} 1)">${l(`M${-w*.5} -206L10 -128L${w*.62} -206`,9)+l(`M${-w*.5} -206L10 -128L${w*.62} -206`,4,'#ffd23f')+r_(-10,-134,40,48,'#fff',5,5)+r_(-2,-126,24,18,'#7fc4d0',0,2)+l('M0 -98H20',4,'#8a9ab0')}</g>`;
{const c3=chStr;chStr=(d,o)=>{const{_the,...q}=d;let s=c3(q,o);if(_the)s+=BADG(q.build==='stout'?58:q.build==='slim'?42:50,o.flip?-1:1);return s}}
const zTHI={hair:'sidePart',hairC:'#dcd8d0',face:'square',build:'stout',brows:'thick',marks:['wrinkles','browsWhite'],outfit:'suit',shirt:'#7d2233',trim:'#ffd23f',pants:'#3a1a24',skin:'#f0c8a4',seed:9};
const zTHI2={...zTHI,outfit:'shirt',shirt:'#f4efe4',trim:'#c8bfa8',pants:'#4a3a34'},zTHI3={...zTHI2,shirt:'#cdbb98',trim:'#9c8a66',marks:['wrinkles','browsWhite','bandaid']};
const zTRA={hair:'bob',hairC:'#2a1a1e',face:'oval',eyes:'big',outfit:'suit',shirt:'#d0447a',trim:'#ffe0ea',pants:'#3a2434',marks:['earring'],skin:'#f7d8c0',seed:16};
const zQUA={hair:'undercut',hairC:'#1c1614',face:'oval',build:'slim',eyes:'big',brows:'thick',outfit:'suit',shirt:'#2f4a8a',trim:'#e8483e',pants:'#22305a',skin:'#f2cba8',seed:21};
const zHIE={hair:'short',hairC:'#2a2420',face:'oval',brows:'thick',marks:['glasses','stubble'],outfit:'shirt',shirt:'#9fd0ae',trim:'#5a9a70',pants:'#3a4458',skin:'#e6b48c',seed:23,_the:1};
const zNGA={hair:'bun',hairC:'#c8c2b8',face:'chubby',brows:'thick',build:'stout',marks:['wrinkles','earring'],outfit:'ao',shirt:'#2f8fb0',trim:'#1f6a88',pants:'#2e3444',details:['apron'],skin:'#d9a77c',seed:17};
const zMO={hair:'ponytail',hairC:'#4a2c1c',face:'round',eyes:'big',eyeSize:1.2,brows:'thin',outfit:'blouse',shirt:'#ffd06a',trim:'#fff',pants:'#4a5a8a',headband:'#ff7a8a',blush:true,skin:'#f7d8c0',seed:12,_the:1};
const thi=(x,y,s,t,o)=>C(SZ==='late'?zTHI2:SZ==='bun'?zTHI3:zTHI,x,y,s,t,o),tra=(x,y,s,t,o)=>C(zTRA,x,y,s,t,o),qua=(x,y,s,t,o)=>C(zQUA,x,y,s,t,o),hie=(x,y,s,t,o)=>C(zHIE,x,y,s,t,o),nga=(x,y,s,t,o)=>C(zNGA,x,y,s,t,o),mo=(x,y,s,t,o)=>C(zMO,x,y,s,t,o);
const zHA=['short','sidePart','bob','crew','bun','undercut','ponytail','bald','messy','short'];
// old=true: nhân viên (sơ mi sáng, thẻ đeo); false: sếp (vét sẫm, cà vạt)
function damDong(old,k){const h=zHA[(k*7)%10],g_=k%7===3,wm=['bob','bun','ponytail'].includes(h),L=SZ==='late'||SZ==='bun';
 if(old)return{hair:h==='bald'?'crew':h,hairC:g_?'#8a7a70':['#2a1a14','#1c1614','#4a2c18'][k%3],shirt:['#f4f6f8','#a8dce0','#cdeedd','#ffe6a8','#bcd8f4','#f8d4d8'][(k*5)%6],trim:'#4a9aa8',pants:['#33425a','#4a4a5a','#3a5058'][k%3],skin:SK[(k*7)%4],outfit:wm?'blouse':['shirt','tee','shirt'][k%3],build:k%4===0?'stout':k%4===1?'slim':'normal',marks:k%4===2?['glasses']:[],headband:L&&k%4===1?'#ff9a4a':undefined,_the:L?k%3===0?1:0:1,seed:k};
 return{hair:h,hairC:k%3===1?'#cfcac0':['#2a1a14','#1c1614','#4a2c18'][k%3],shirt:L?['#8a5a64','#6a6a84','#7a6458','#8a7a94'][(k*3)%4]:['#7d2233','#2c3350','#4a3a5a','#8a3a2a','#3a3a44','#a83a5a'][(k*5)%6],trim:['#ffd23f','#e8483e','#ffffff','#8fd0ff'][k%4],pants:['#26222e','#2c3044','#3a2a30'][k%3],skin:SK[(k*7)%4],outfit:'suit',build:k%3===0?'stout':k%5===1?'slim':'normal',marks:[...(k%3===1?['wrinkles']:[]),...(k%4===0?['glasses']:k%11===5?['sunglasses']:[])],mustache:!wm&&k%6===2,seed:k}}
const NVs=(r,t,o)=>crowd(true,r,t,o),SEs=(r,t,o)=>crowd(false,r,t,o);
const rSe=t=>rays('#8e2436','#9c2e42',t),rNv=t=>rays('#136c7a','#1a7a88',t);
function spl(t){halfB(t,()=>rays('#8e2436','#9c2e42',t,320,420),()=>rays('#136c7a','#1a7a88',-t,960,420))}
// --- vạch đá trắng: chạy từ mép nước tới gần
const DAV=(()=>{let s='';for(let i=0;i<9;i++){const u=i/8,y=452+u*u*300,r=9+u*30;s+=e_(fl(640+(rn(i)-.5)*10*u),fl(y),fl(r*1.15),fl(r*.62),i%2?'#ffffff':'#eef0f2',3+u*4)}return s})();
const DAN=n=>{let s='';for(let i=0;i<n;i++)s+=e_(i*96,(i%2)*6,44,25,i%2?'#ffffff':'#eceef0',7);return s};
// --- nhà nhìn ra biển
const NHB=(k=1,f_=0)=>{let s=l('M-150 4V-40M0 4V-40M150 4V-40',20)+l('M-150 4V-40M0 4V-40M150 4V-40',9,'#8a5a34')+r_(-200,-50,400,22,'#a8703c',8,3);if(k>.25)s+=r_(-170,-190,340,140,'#d9a45f',8,3)+l('M-170 -156H170M-170 -120H170M-170 -86H170',4,K,.3);if(k>.5){const x=f_?-150:20;s+=r_(x,-172,130,96,'#8fd8f4',7,4)+l(`M${x+65} -172V-76`,6)+r_(f_?50:-120,-150,62,100,'#6a4028',6,3)}if(k>.8)s+=p('M-215 -186L-160 -270H160L215 -186z','#c8443a',9)+l('M-150 -210H150M-130 -236H130',5,K,.35);return s};
const GOC=p('M-26 0V-34H26V0z','#8a5a34',6)+e_(0,-34,26,10,'#e0b478',5)+e_(0,-34,12,4.5,'#c08a4c',0);
// đồi: st 0 còn cây, 1 trọc, 2 có nhà, 3 đã sạt
const HLB=c=>p('M-420 0Q-330 -70 -260 -190Q-190 -320 -60 -330Q90 -336 160 -220Q230 -90 400 0z',c,8)+f('M-20 -330Q90 -336 160 -220Q230 -90 400 0H150Q130 -200 -20 -330z',K,.12);
const HTR=[[-290,-110,.62],[-210,-190,.6],[-240,-40,.7],[-130,-120,.66],[-150,-270,.58],[-60,-190,.62],[-40,-40,.72],[20,-120,.66],[70,-260,.58],[-10,-300,.55],[110,-170,.6],[130,-50,.7],[230,-50,.62],[190,-120,.56]];
function doiH(x,y,s,st,o={}){on(x,y,s,0,()=>{D(HLB(o.c||'#7ccb5c'));if(st===0)for(const[a,b,k]of HTR)G(TREE,a,b+20,k);else if(st<3){for(const[a,b,k]of HTR)G(GOC,a,b+14,k*.62);if(st===2)G(NHB(1),30,-316,.52)}else{D(p('M-120 -326Q90 -340 160 -220Q230 -90 440 20H-60Q-10 -120 -70 -200Q-90 -270 -120 -326z','#9a6a42',7)+l('M20 -280Q60 -180 40 -60M110 -230Q140 -120 190 -30M-30 -240Q20 -140 0 -30',6,K,.3));for(const[a,b,k]of HTR.slice(0,4))G(GOC,a,b+14,k*.62);for(let i=0;i<8;i++)D(e_(fl(60+i*46),fl(-10+(i%3)*18),30,18,'#7a5232',5));G(NHB(1).replace(/#c8443a/g,'#a03a32'),300,20,.4,38)}},o.f||1)}
// bãi biển hai phe. st: đồi; o.line; o.tl,o.tr lều
function bai(t,o={}){const tod=o.tod||'day',ng=tod==='night';sky(tod,t);sea(tod,t,300,470);bake('bai'+tod+(o.st??0)+(o.line??1)+(o.tl??1)+(o.tr??1)+(o.h??1),()=>{const c=ng?'#4f8a6a':tod==='storm'?'#5f9a5a':'#7ccb5c';if(o.h??1)doiH(250,452,.8,o.st??0,{c});G(TREE,1190,440,1.1);G(TREE,1100,430,.85);G(BUSH,1010,446,.7);
 const s=tod==='dusk'?['#f2c078','#e0a45e']:tod==='storm'?['#b8a884','#a09070']:['#f6d98f','#e9c676'];D(p('M-40 436Q240 420 640 432T1320 426V800H-40z',s[0],7)+p('M-40 590Q300 566 700 584T1320 574V800H-40z',s[1],0));for(const[x,y]of[[180,540],[430,660],[830,520],[1080,650]])D(e_(x,y,44,6,K,0,.1));
 if(o.line??1)D(DAV);if(o.tl??1){G(LEUT('#b83248'),110,520,.62);G(LEUT('#c8485c'),330,502,.5)}if(o.tr??1){G(LEUT('#2f9aa8'),960,502,.5);G(LEUT('#1f8494'),1170,520,.62)}if(ng)tint('#a8b0e0',.55)});if(o.tl??1)co(215,520,.62,'#d8364c',t);if(o.tr??1)co(1062,520,.62,'#1f9aac',t)}
const Lx=[[612,10,600,7,.44],[676,0,600,6,.54],[742,-10,590,5,.64]],Rx=Lx.map(([y,a,b,n,s])=>[y,a+680,b+690,n,s]);
// trại của một phe
function traiP(t,w,o={}){const tod=o.tod||'day';sky(tod,t);sea(tod,t,300,470);bake('tp'+w+tod+(o.lu??1)+(o.st??-1),()=>{if(o.st!=null)doiH(w?170:260,452,.78,o.st);G(PTR+PLV,w?1180:70,520,1.4);G(TREE,w?70:1200,452,1);const s=tod==='dusk'?['#f2c078','#e0a45e']:['#f6d98f','#e9c676'];D(p('M-40 436Q240 420 640 432T1320 426V800H-40z',s[0],7)+p('M-40 600Q300 576 700 594T1320 584V800H-40z',s[1],0));if(o.lu??1)for(const[x,y,k]of[[210,520,.72],[480,498,.56],[800,498,.56],[1080,520,.72]])G(LEUT(w?['#2f9aa8','#1f8494'][x%4/2|0]:['#b83248','#c8485c'][x%4/2|0]),x,y,k);if(tod==='night')tint('#a8b0e0',.55)});if(o.lu??1)co(640,500,.7,w?'#1f9aac':'#d8364c',t)}
// lòng suối dưới chân đồi. w mực nước 0..1 (vẽ sau nhân vật bằng nuoc)
function suoiC(t,o={}){const tod=o.tod||'day',ng=tod==='storm';sky(tod,t);bake('sc'+tod+(o.st??2)+(o.tr??1),()=>{doiH(300,560,1.02,o.st??2,{c:ng?'#5f9a5a':'#7ccb5c'});G(TREE,1180,520,1.5);G(TREE,1050,510,1.15);D(p('M-40 540Q200 520 420 560T900 556T1320 520V800H-40z',ng?'#6f9a58':'#9bcf62',8)+p('M60 800Q140 620 430 590Q700 566 960 590Q1180 620 1260 800z',ng?'#a08a68':'#dcc08a',8));for(let i=0;i<22;i++){const x=230+rn(i)*840,y=622+rn(i+30)*110;D(e_(fl(x),fl(y),fl(14+rn(i+5)*16),fl(9+rn(i+8)*7),i%2?'#b8b0a2':'#9a948a',4.5))}if(o.tr??1)for(const[x,y,k]of[[420,622,.5],[640,606,.46],[860,622,.5]])G(LEUT('#2f9aa8'),x,y,k)});if(ng)tint('#46548c',.38)}
const nuoc=(t,w)=>{const y=lerp(770,520,w);X.globalAlpha=.88;D(p(`M-40 ${fl(y+6*sin(t*3))}Q320 ${fl(y-14+8*sin(t*2.4))} 640 ${fl(y)}T1320 ${fl(y-6*sin(t*3))}V820H-40z`,'#9a7a54',7));X.globalAlpha=1;for(let i=0;i<14;i++)on(((i*197+t*420)%1500)-100,y+26+(i%4)*34,1.7,0,()=>D(l('M0 0q9 -10 18 0t18 0',5,'#e8d8b8',.85)))};
const mua=(t,n=130)=>{rain(t,n,.5);flash(t,[.0])};
// đỉnh đồi. o.st gốc cây, o.k nhà dựng được bao nhiêu, o.f hướng
function dinh(t,o={}){const tod=o.tod||'day';sky(tod,t);sea(tod,t,330,470);bake('di'+tod+(o.g??1),()=>{const c=tod==='storm'?'#5f8a56':tod==='dusk'?'#b8b858':'#8ed066';D(p('M-40 470Q300 410 700 420T1320 450V800H-40z',c,8)+p('M-40 620Q400 580 800 600T1320 590V800H-40z',K,0,'opacity=".08"'));if(o.g??1)for(const[x,y,k]of[[90,540,.9],[250,480,.7],[420,560,.8],[560,460,.6],[1180,500,.8],[700,690,1],[1230,650,1],[80,690,1.05]])G(GOC,x,y,k);else for(const[x,y,k]of[[90,500,1.1],[260,470,.95],[430,480,1],[620,458,.9],[800,462,.95],[980,470,1],[1180,490,1.15]])G(TREE,x,y,k)});if(o.k)on(o.x||880,o.y||585,o.s||1.15,o.r||0,()=>D(NHB(o.k,o.f)))}
// bãi đá phía đông, đồi ở xa bên trái
function bada(t,o={}){const tod=o.tod||'storm';sky(tod,t);sea(tod,t,360,520);bake('bd'+tod+(o.st??2),()=>{if(o.st!==-1)doiH(230,500,.86,o.st??2,{c:tod==='storm'?'#5f9a5a':'#7ccb5c'});const c=tod==='storm'?['#8a8f9c','#767b88']:['#b0b4bc','#989ca6'];D(p('M-40 520L120 484L300 500L460 470L680 486L860 462L1060 480L1320 456V800H-40z',c[0],9)+f('M-40 640L200 610L520 636L900 600L1320 620V800H-40z',c[1])+l('M150 540l60 20l30 40M520 530l40 34l70 8M900 520l30 40l60 14M1100 600l60 26',6,K,.35));for(const[x,y,k]of[[1160,480,.6],[60,520,.5]])G(ROCKB,x,y,k)})}
// phòng họp
function phong(t,o={}){full('#e9eef4');bake('ph'+(o.b?1:0),()=>{D(p('M-20 560H1300V760H-20z','#c2ccd8',8)+r_(-20,-20,1320,54,'#d4dce8',6,0));for(const x of[60,900]){D(r_(x,100,320,300,'#fff',9,6));X.save();X.beginPath();X.rect(x+14,114,292,272);X.clip();X.fillStyle=lg('#7fcaf2','#dff4fb',114,390);X.fillRect(x+14,114,292,272);on(x-340,470,.6,0,()=>D(skyl(undefined,-120)));X.restore();D(l(`M${x+160} 104V396`,8))}})}
const ban=()=>D(p('M60 610H1220L1300 760H-20z','#a8703c',10)+l('M70 640H1210',5,'#fff',.3));
// --- đạo cụ
const CHOI_=l('M0 60V-190',19)+l('M0 60V-190',9,'#c98f55')+p('M-20 50H20L56 150Q0 168 -56 150z','#e8c25a',8)+l('M-26 70H26M-16 90L-30 150M0 90V156M16 90L30 150',5,K,.6)+l('M-24 62H24',9,'#e8483e');
const CVAT=p('M-20 -100H20L28 -72L12 -56H-12L-28 -72z','#e8483e',8)+p('M-12 -56H12L36 70L0 106L-36 70z','#e8483e',8)+l('M-20 -10L24 -34M-28 40L30 8M-14 78L32 50',7,'#ffd23f');
const GNO=(x,y,s,o={})=>{const k=o.k??1;if(k>0)on(x,y,s*k,o.r??-3,()=>{D(r_(-190,-130,380,260,'#fffbe8',9,8)+l('M-160 92H-20',5,'#8a7a5a')+l('M50 100q16 -40 30 -8t26 -12t36 8',7,'#2a4aa8'));T('GIẤY NỢ LƯƠNG',0,-84,36,SPC,{sw:0});T('1 NGÀY',0,-28,44,INK2,{sw:0});T('3.000.000 đ',0,34,58,'#d8322a',{sw:0})})};
const PIN_=l('M0 0V-130',10)+l('M0 0V-130',4,'#c8d0d8')+c_(0,-138,15,'#e8483e',6);
const LUOI=(()=>{let d='';for(let i=-4;i<=4;i++)d+=`M${i*36} -90L${i*36+20} 90M${-160} ${i*20}H170`;return p('M-170 -96Q0 -116 176 -96L190 96Q0 116 -164 96z','#e8dcc0',8,'fill-opacity=".5"')+l(d,4,'#7a6a4a')})();
const CACA=p('M-70 0Q-20 -46 50 -10L92 -40Q84 0 92 40L50 12Q-20 46 -70 0z','#f0a04a',8)+c_(-38,-6,7,K,0)+l('M-10 -26Q0 0 -10 26M14 -22Q22 0 14 24',5,K,.5);
const CANU=l('M-130 0H130',13)+l('M-130 0H130',6,'#9a6a40')+CACA;
// con lắp ráp
const LEGO=(c='#e8483e')=>r_(-34,-196,68,54,'#ffd23f',7,8)+c_(-12,-170,6,'#1a2030',0)+c_(14,-170,6,'#1a2030',0)+r_(-52,-138,104,72,c,8,6)+r_(-86,-134,28,66,'#4a5270',7,6)+r_(58,-134,28,66,'#4a5270',7,6)+r_(-44,-62,36,62,'#4a5270',7,5)+r_(8,-62,36,62,'#4a5270',7,5)+[-28,0,28].map(x=>r_(x-9,-150,18,12,c,5,3)).join('');
const LEGP=[[-90,-20,20],[-20,-30,-30],[60,-16,50],[110,-34,-10],[10,-70,70]].map(([x,y,r],i)=>`<g transform="translate(${x} ${y}) rotate(${r})">${r_(-26,-16,52,32,['#e8483e','#ffd23f','#4a5270','#4a5270','#3f8fd8'][i],6,5)}</g>`).join('');
const XE=p('M-170 -30V-70Q-168 -92 -130 -96L-90 -150H50L100 -96Q160 -90 166 -66V-30z','#e8a23a',9)+p('M-108 -98L-78 -138H-24V-98zM-8 -138H42L78 -98H-8z','#bfe6f4',6)+c_(-96,-24,30,'#2a2f3a',8)+c_(-96,-24,12,'#c8d0d8',4)+c_(100,-24,30,'#2a2f3a',8)+c_(100,-24,12,'#c8d0d8',4);
const PLA=p('M-230 0Q-200 -46 -90 -50H150Q210 -46 236 -10Q210 26 120 30H-150Q-220 26 -230 0z','#fff',9)+p('M-20 0L-90 110H-40L70 6z','#c8d0d8',8)+p('M-216 -16L-262 -106H-216L-150 -44z','#e8483e',8)+[-100,-60,-20,20,60,100].map(x=>r_(x,-28,20,20,'#8fd4f4',4,5)).join('')+p('M168 -34Q196 -32 206 -16H168z','#8fd4f4',5);
const CUA=l('M0 0V-1',1);
const LYN=lv=>p('M-46 -130H46L36 0H-36z','#eaf8ff',8,'fill-opacity=".9"')+(lv?f(`M${-37-lv*6} ${-10-lv*96}H${37+lv*6}L32 -6H-32z`,'#4ab8f4'):'')+l('M-26 -110L-20 -30',7,'#fff');
const BINH=p('M-60 0Q-84 -70 -46 -130V-176H40V-130Q80 -70 56 0z','#8fd4f4',9)+l('M44 -140Q110 -140 100 -80Q92 -40 62 -36',17)+l('M44 -140Q110 -140 100 -80Q92 -40 62 -36',8,'#8fd4f4')+f('M-56 -10Q-76 -60 -50 -96H48Q70 -60 54 -10z','#4ab8f4');
const SAO=(x,y,s,t)=>on(x,y,s*(1+.08*sin(t*5)),0,()=>D(STAR));
// chỉ tay nhiều người
const chT=(x,y,s,m,c)=>chiT(x,y,s,m,c);
// --- bảng điểm: a sếp, b nhân viên (người); pa,pb cũ; at lúc người bước qua
function diem(t,o){spl(t);const u=o.at==null?1:eo(sg(t,o.at,o.at+.9)),pa=o.pa??o.a,pb=o.pb??o.b,tot=200;const cols=16,pos=(w,i)=>{const n=w?i:i;return[(w?960:320)+((n%cols)-7.5)*31,150+fl(n/cols)*40]};
 const F=(x,n,p0,nm,col)=>{label(nm,x,62,col,48,{k:pop(t,.05)});D(r_(x-200,500,400,166,'#fff8e6',9,24));const v=fl(lerp(p0,n,u)+.5),k=o.at!=null&&t>=o.at?1+.14*(1-sg(t,o.at,o.at+.35)):1;T(''+v,x-80,628,118,YE,{k,sw:22});T('NGƯỜI',x+116,612,34,INK2,{sw:0})};
 const ia=ICO('#ffb0b8'),ib=ICO('#a8f0f4'),mv_=ICO(YE);const keepA=min(o.a,pa),keepB=min(o.b,pb);for(let i=0;i<keepA;i++){const[x,y]=pos(0,i);on(x,y,.78,0,()=>D(ia))}for(let i=0;i<keepB;i++){const[x,y]=pos(1,i);on(x,y,.78,0,()=>D(ib))}
 const d=o.a-pa,n=abs(d);for(let j=0;j<n;j++){const A=d>0?pos(1,keepB+j):pos(0,keepA+j),B=d>0?pos(0,keepA+j):pos(1,keepB+j),q=o.at==null?1:io(sg(t,o.at-.1+j/n*.5,o.at+.5+j/n*.5));on(lerp(A[0],B[0],q),lerp(A[1],B[1],q)-60*sin(q*PI),.78*(1+.5*sin(q*PI)),0,()=>D(q>0&&q<1||o.at!=null&&t<o.at+1.8?mv_:d>0?ia:ib))}
 F(320,o.a,pa,'PHE SẾP','#5e1422');F(960,o.b,pb,'PHE NHÂN VIÊN','#0b4c56')}
// bước qua vạch: nhìn ngang, vạch đá ở giữa. n người, d hướng 1 phải -1 trái
function quaV(t,o={}){bai(t,{tod:o.tod,st:o.st??0,line:0,h:o.h});G(DAN(1),640,470,.5);for(let i=0;i<7;i++)D(e_(640+(i%2)*10-5,480+i*42,26+i*4,14+i*2.6,i%2?'#fff':'#eceef0',6))}
const SKYE=1;
// mặt có chữ E trên trán. m=1: vẽ ngược với người nhìn
const mE=(d,x,y,s,t,m,o={})=>{C(d,x,y,s,t,o);on(x+(o.flip?-14:14)*s,y-346*s,s*1.0,0,()=>T('E',0,22,74,'#d8322a',{sw:9,sc:'#fff'}),m?-1:1)};
const zTR={hair:'bald',hairC:'#6a5a4a',face:'oval',outfit:'shirt',shirt:'#8fc4f0',trim:'#4a7ab0',pants:'#33425a',skin:'#f7d8c0',seed:12};
return {
 SPC,NVC,BADG,zTHI,zTHI2,zTHI3,zTRA,zQUA,zHIE,zNGA,zMO,thi,tra,qua,hie,nga,mo,zHA,NVs,SEs,rSe,rNv,spl,DAV,DAN,NHB,GOC,HLB,HTR,doiH,bai,Lx,Rx,traiP,
 suoiC,nuoc,mua,dinh,bada,phong,ban,CHOI_,CVAT,GNO,PIN_,LUOI,CACA,CANU,LEGO,LEGP,XE,PLA,CUA,LYN,BINH,SAO,chT,diem,quaV,SKYE,mE,zTR,damDong};
});
