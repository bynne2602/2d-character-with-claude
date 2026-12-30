// Đảo nhỏ, lều trại, sóng thần, đồ thầy bói
KhoHinh.them('lang-chai','Đảo nhỏ, lều trại, sóng thần, đồ thầy bói',()=>{
const PU='#6a3fa8',BL='#1f78b4',INK2='#24406a';
const CAT={hat:'khanxep',hatC:'#26262e',hair:'crew',hairC:'#d8d4cc',face:'oval',brows:'thick',beard:'goatee',beardC:'#efece4',mustache:true,mustacheC:'#efece4',marks:['wrinkles'],outfit:'aodai',shirt:'#6a45b0',trim:'#e0b83a',pants:'#f4f0e6',skin:'#e6b48c',seed:9};
const CATW={...CAT,hat:undefined,outfit:'blouse',shirt:'#fbfbf8',trim:'#6a45b0',pants:'#4a5a78'};
const CATY={hair:'short',hairC:'#1c1614',face:'oval',brows:'thick',outfit:'shirt',shirt:'#9a7a52',trim:'#7a5a3a',pants:'#4a4038',skin:'#dba67c',seed:9};
const BOB={hair:'crew',hairC:'#2a1a14',hat:'nonla',face:'square',brows:'thick',mustache:true,mustacheC:'#2a1a14',outfit:'shirt',shirt:'#6a5a46',trim:'#4a3a2c',pants:'#3a3f4c',skin:'#d39a6c',seed:31};
const HAN={hair:'ponytail',hairC:'#2a1a1e',face:'round',eyes:'big',outfit:'blouse',shirt:'#fbfbf8',trim:'#1fa090',pants:'#2f5a78',marks:['glasses'],skin:'#f7d8c0',seed:16};
const TOA={hair:'bald',hairC:'#e4e0d8',face:'square',brows:'thick',mustache:true,mustacheC:'#e4e0d8',marks:['wrinkles','squareGlasses','browsWhite'],outfit:'suit',shirt:'#8a6a48',trim:'#e8483e',pants:'#4a3f38',skin:'#f0c8a4',seed:27};
const KHI={hair:'messy',hairC:'#3a2114',face:'chubby',eyes:'big',eyeSize:1.15,outfit:'hoodie',shirt:'#3fb0a0',trim:'#fff',pants:'#34384a',blush:true,skin:'#f7d8c0',seed:12};
const VSC=['short','bun','messy','ponytail','sidePart','bob','crew','wavy','curly','undercut'],LAB=['#fbfbf8','#f1f6fa','#fbfbf8','#e6f1f6'],TRC=['#1f78b4','#1fa090','#e8782a','#8a5fd0','#e8483e'];
function damDong(old,k){const h=VSC[(k*7)%10],g_=k%6===3;return{hair:h,hairC:g_?'#cfcac0':['#2a1a14','#4a2c18','#1c1614','#6b3d1c'][(k*7)%4],shirt:LAB[k%4],trim:TRC[(k*3)%5],pants:['#33364a','#2f5a78','#4a4a5a'][k%3],skin:SK[(k*7)%4],outfit:k%5===4?'shirt':'blouse',build:k%4===0?'stout':k%4===1?'slim':'normal',marks:[...(g_?['wrinkles']:[]),...(k%2?['glasses']:[])],seed:k}}
// dân làng chài
const LANG=(k)=>({hair:VSC[(k*3)%10],hairC:'#2a1a14',hat:k%2?'nonla':undefined,shirt:['#8a5a3a','#5a6a48','#7a4a4a','#4a5f7a'][k%4],outfit:['ao','shirt'][k%2],pants:'#3a3a44',skin:'#dba67c',seed:k+5});
const lang=(L,t,o={})=>L.forEach(([x,y,s],i)=>C(LANG(i),x,y,s,t,{expr:o.ex||'happy',flip:o.flip,_bob:o.j?abs(sin(t*6+i))*20:0}));
// --- đạo cụ
const RUA=p('M-96 22Q-104 -64 0 -72Q104 -64 96 22Q60 40 0 40Q-60 40 -96 22z','#8a6a3a',8)+p('M-30 -50H30L46 -10L24 24H-24L-46 -10z','#b8904e',5)+l('M-46 -10H-92M46 -10H92M-30 -50L-46 -62M30 -50L46 -62M-24 24L-34 38M24 24L34 38',5)+l('M-14 -36H14',5,'#fff',.4);
const XU=c_(0,0,34,'#e0b83a',7)+c_(0,0,25,'#f3d468',3)+r_(-9,-9,18,18,'#8a6a2a',4,1);
const SO=p('M-60 -80H54Q64 -80 64 -70V74Q64 84 54 84H-60z','#8a3f2a',8)+r_(-60,-80,18,164,'#5a2a1c',5,2)+p('M-22 -44H44V-10H-22z','#f1e3c4',5)+l('M-10 -28H32',4)+l('M66 -60V72',5,'#fff8e6');
const FLOW=c=>l('M0 0V-1',1,c);
const THU=p('M-92 -110H92V0H-92z','#2f8f7a',9)+p('M-104 -138H104V-108H-104z','#3fae96',8)+r_(-52,-132,104,13,K,0,6)+l('M-70 -86V-22M70 -86V-22',5,'#fff',.35)+p('M-46 -78H46V-32H-46z','#fff8e6',5);
const XO=(rain)=>p('M-70 -110L-52 0H52L70 -110z','#c0c8d0',8)+l('M-65 -80H65M-58 -36H58',5,K,.35)+e_(0,-110,70,19,rain?'#4ab8f4':'#7a848e',7)+l('M-70 -110Q0 -210 70 -110',6);
const TAT=c=>p('M-26 -92H26V-14Q28 4 54 14Q76 24 68 44Q60 56 34 52Q-4 50 -20 26Q-28 10 -26 -92z',c||'#ff8a2a',8)+p('M-31 -108H31V-84H-31z','#fff',7)+l('M-24 -62H24M-24 -40H24',7,'#fff',.8);
const tat=(x,y,s,t,o={})=>{on(x-46*s,y,s,(o.r||0)-6,()=>D(TAT(o.c)));on(x+40*s,y+6*s,s,(o.r||0)+4,()=>D(TAT(o.c)));if(o.hoi)for(let i=0;i<4;i++){const u=(t*.5+i/4)%1;on(x+(i-1.5)*44*s,y-110*s-u*90*s,s,0,()=>D(l('M0 0q-14 -14 0 -28t0 -28',13)+l('M0 0q-14 -14 0 -28t0 -28',7,'#b8d84a')),1,1,1-u)}};
const LO=p('M-70 -130Q-78 -120 -78 -100V-8Q-78 6 -62 6H62Q78 6 78 -8V-100Q78 -120 70 -130z','#dff4ff',8,'fill-opacity=".85"')+l('M-54 -96V-24',9,'#fff',.9);
// khí áp kế: a = góc cọng rơm (dương: chỉ lên)
const kak=(x,y,s,a=0,o={})=>on(x,y,s,0,()=>{D(LO);const q=fl(a*.5);D(p(`M-74 -128Q0 ${-128+q} 74 -128V-114H-74z`,'#e8483e',7));if(o.straw!==0)on(0,-132+q*.4,1,-a,()=>D(l('M-6 0H170',15)+l('M-6 0H170',8,'#ffd23f')+p('M168 -10L190 0L168 10z','#e8483e',4)));if(o.scale!==0){D(r_(196,-230,46,220,'#fff',7,6)+[0,1,2,3,4].map(i=>l(`M200 ${-206+i*43}H220`,5)).join(''))}});
const BOCO=l('M-90 -40V0M-54 -36V0M64 -36V0M98 -40V0',26)+l('M-90 -40V-2M-54 -36V-2M64 -36V-2M98 -40V-2',14,'#a8683a')+p('M-130 -120Q-134 -160 -90 -160H100Q140 -160 136 -110Q134 -40 96 -34H-90Q-132 -40 -130 -120z','#b8743f',9)+p('M-60 -158Q-70 -110 -30 -110Q10 -116 -2 -158zM50 -34Q44 -80 84 -84Q124 -80 122 -56Q112 -36 96 -34z','#f6ecd8',0)+l('M-130 -130Q-166 -110 -158 -56',12)+l('M-130 -130Q-166 -110 -158 -60',5,'#b8743f')+p('M-166 -60L-146 -58L-152 -30L-168 -34z','#5a3420',5)+l('M126 -196Q112 -226 128 -240M184 -196Q198 -226 182 -240',16)+l('M126 -196Q112 -226 128 -240M184 -196Q198 -226 182 -240',7,'#f1e3c4')+p('M112 -190Q80 -200 76 -180Q92 -164 114 -172zM198 -190Q230 -200 234 -180Q218 -164 196 -172z','#b8743f',7)+p('M108 -150Q104 -200 155 -202Q206 -200 202 -150Q200 -110 190 -90Q155 -70 120 -90Q110 -110 108 -150z','#b8743f',8)+p('M116 -110Q155 -128 194 -110Q200 -76 155 -72Q110 -76 116 -110z','#f2c9a4',7)+c_(136,-150,9,K,0)+c_(174,-150,9,K,0)+c_(139,-153,3,'#fff',0)+c_(177,-153,3,'#fff',0)+c_(142,-98,5,K,0)+c_(168,-98,5,K,0);
const CHUON=p('M-60 -6L-14 -8V8L-60 4z','#e8483e',5)+e_(0,0,18,12,'#e8483e',5)+c_(22,0,12,'#c83a2a',5)+c_(27,-4,5,'#fff',3);
const chuon=(x,y,s,t)=>on(x,y,s,4*sin(t*7),()=>{on(0,-6,1,0,()=>D(p('M-2 0Q-34 -70 -8 -78Q14 -70 6 0z','#cfeefc',5,'fill-opacity=".85"')+p('M4 0Q10 -66 34 -70Q44 -56 12 0z','#cfeefc',5,'fill-opacity=".85"')),1,.55+.45*abs(sin(t*30)));D(CHUON)});
const SUNI=[0,45,90,135,180,225,270,315].map(a=>`<g transform="rotate(${a})">${l('M0 -62V-84',12)+l('M0 -62V-84',6,'#ffd23f')}</g>`).join('')+c_(0,0,48,'#ffd23f',8);
const RAINI=g(CLOUD('#dfe8f2'),0,-24,1)+[-46,0,46].map((x,i)=>g(DROP,x,36+(i%2)*18,1)).join('');
const wic=(x,y,s,m,t=0)=>on(x,y,s,m?0:t*12,()=>D(m?RAINI:SUNI));
const TROM=l('M-150 60H150',10)+[...Array(5)].map((_,i)=>l(`M${-120+i*60} 60V20`,6)).join('');
// tờ giấy đoán
function slip(x,y,s,tx,o={}){const k=o.k??1;if(k<=0)return;on(x,y,s*k,o.r??-3,()=>{D(p('M-120 -72H98L120 -50V72H-120z','#fffdf4',8)+p('M98 -72V-50H120z','#d8ccb0',5));if(o.cr)D(l('M-110 -20L-60 -40L-20 10L40 -30L110 0M-90 60L-40 20L10 56L70 14',4,K,.3));if(tx)T(tx,-2,26,o.sz||74,o.c||(tx==='MƯA'?'#1f78c8':tx==='NẮNG'?'#e8720e':INK2),{sw:0})})}
// chữ số to kèm chú thích
const sock=(x,y,s,c='#ff8a2a')=>[-1,1].forEach(m=>on(x+m*38*s,y,s,0,()=>D(p('M-26 -16H26V6Q30 20 8 20H-20Q-34 14 -26 -16z',c,7)+(c==='#ff8a2a'?l('M-22 -8H22',5,'#fff'):''))));
function khoi(x,y,s,t,o={}){const{ft='#ff8a2a',...q}=o,b=q._run?abs(sin((t*q._run+12)*PI*2))*22:(q._bob||0);if(ft)sock(x+(q._dx||0)*s,y-b*s-4*s,s,ft);C(KHI,x,y-14*s,s,t,q)}
// --- bối cảnh
const ROW=(t,v=30)=>{for(let i=0;i<12;i++){const y=330+i*18;on(((i*233+t*v*(1+i*.12))%1500)-100,y,1.1,0,()=>D(l('M0 0q9 -9 18 0t18 0',5,'#fff',.7)))}};
// lưng sóng lừng: các dải dài song song trôi vào bờ
function lung(t,y0,y1,k=1){const c=560;for(let i=0;i<5;i++)LU.push([(t*.1+i/5)%1,i]);LU.sort((a,b)=>a[0]-b[0]);X.save();X.beginPath();X.rect(-60,y0-160,1420,(y1>600?y1+160:y1)-y0+160);X.clip();D(`<rect x="-60" y="${y0}" width="1420" height="${y1+160-y0}" fill="#2f86c4"/>`);for(const[u,i]of LU){const y=lerp(y0+20,y1+110,u),h=(26+84*u)*k,W=c*(.7+.6*u),o=((i*.37+t*.03)%1)*W;let q='',w='';for(let x=-60-W+o;x<1400;x+=W){q+=(q?'':`M${fl(x)} ${fl(y)}`)+`C${fl(x+W*.25)} ${fl(y)} ${fl(x+W*.3)} ${fl(y-h)} ${fl(x+W*.5)} ${fl(y-h)}S${fl(x+W*.75)} ${fl(y)} ${fl(x+W)} ${fl(y)}`;w+=`M${fl(x+W*.33)} ${fl(y-h*.72)}Q${fl(x+W*.5)} ${fl(y-h*1.16)} ${fl(x+W*.67)} ${fl(y-h*.72)}`}X.globalAlpha=min(1,u*6)*min(1,(1-u)*8);D(f(q+`V${fl(y+70+60*u)}H-700z`,['#3f9ad6','#378fcb'][i%2]));D(l(q,fl(4+3*u),'#1d5f94')+l(w,fl(7+9*u),'#fff',.95));X.globalAlpha=1}LU.length=0;X.restore()}
const LU=[];
// mỏm đá nhìn ra biển
function mom(t,o={}){const tod=o.tod||'day';sky(tod,t);if(o.halo){const u=o.halo;X.globalAlpha=u*.9;D(`<circle cx="1060" cy="110" r="96" fill="none" stroke="#e8f0ff" stroke-width="9"/>`);X.globalAlpha=1;glow(1060,110,170*u,.35,'200,215,255')}sea(tod,t,330,720);if(o.lung)lung(t,332,640,o.lung);else for(let i=0;i<9;i++){const u=(t*.3+i/9)%1;on(480+rn(i)*760,360+u*300,.8+u,0,()=>D(l('M0 0q14 -12 28 0t28 0t28 0',6,'#fff',.8)),1,1,min(1,u*4))}
 const c=tod==='night'?['#5a628a','#4a5278']:['#a7a196','#8c867c'];D(p('M-60 800V500Q80 470 240 486Q420 480 520 520Q600 560 580 640L620 800z',c[0],9)+f('M520 520Q600 560 580 640L620 800H440Q520 640 440 500z',K,.16)+l('M60 540l60 20l40 -14M250 560l50 26M120 640l70 14l50 -20',5,K,.35)+l('M590 700q30 -20 60 0t60 0',8,'#fff'))}
// đỉnh đồi có thùng phiếu
function doi(t,o={}){hill(t,{tod:o.tod,huts:0,trees:o.trees});if(o.box!==0)on(o.bx||640,o.by||650,o.bs||1.2,0,()=>D(l('M-60 0V26M60 0V26',12)+THU));if(o.xo)on(o.xx||1000,640,o.xs||1,0,()=>D(XO(o.xo===2)))}
// trại khoa học sát mép nước
const LEU=[[250,520,.95,'#4aa3e0'],[440,498,.8,'#ff9a4a'],[830,500,.8,'#3fb0a0'],[1030,520,.95,'#e8684a'],[640,486,.7,'#8a5fd0']];
function trai(t,o={}){beach(t,{tod:o.tod,palm:0,palm2:0,ys:o.ys});if(o.tents!==0)LEU.forEach(([x,y,s,c])=>G(TENT(c),x,y,s))}
// chòi của thầy Cát trên sườn đồi
function choi(t,o={}){const tod=o.tod||'day';hill(t,{tod,huts:0,trees:0});if(o.halo){D(`<circle cx="1060" cy="110" r="96" fill="none" stroke="#e8f0ff" stroke-width="9"/>`);glow(1060,110,170,.35,'200,215,255')}G(HUTG,o.hx||230,560,1.35);G(TREE,1190,470,1.2);if(o.lamp)glow(o.hx||230,470,260,.8)}
// hang đá
function hang(t,o={}){full('#6a5f6e');for(let i=0;i<12;i++)D(e_(fl(rn(i)*1280),fl(rn(i+30)*560),fl(90+rn(i+7)*130),fl(50+rn(i+3)*60),i%2?'#75697a':'#5f5563',0,.7));if(o.mouth!==0){const x=o.mx??1010;X.save();const q=new Path2D(`M${x-190} 540Q${x-220} 200 ${x-60} 150Q${x+90} 110 ${x+180} 260Q${x+220} 380 ${x+200} 540z`);X.clip(q);X.fillStyle=lg(...(o.calm?['#2a3a78','#6a80c0']:['#2a3048','#4a5470']),120,540);X.fillRect(x-240,100,480,450);if(o.calm)for(let i=0;i<22;i++){X.globalAlpha=.4+.6*abs(sin(t*1.3+i));D(c_(fl(x-190+rn(i)*380),fl(150+rn(i+9)*230),3.4,'#fffbe0',0))}X.globalAlpha=1;D(p(`M${x-240} 470Q${x} 430 ${x+240} 470V560H${x-240}z`,o.calm?'#4a6ab0':'#3a4a66',5));if(!o.calm){for(let i=0;i<26;i++){const yy=((rn(i)*460+t*900)%500)+90,xx=x-200+((rn(i+5)*460-t*300*(o.dir||1))%460+460)%460;D(l(`M${fl(xx)} ${fl(yy)}l${-16*(o.dir||1)} 34`,4,'#cfe0ff',.8))}}X.restore();X.save();X.lineWidth=12;X.strokeStyle=K;X.stroke(q);X.restore()}
 D(p('M-20 540Q300 510 640 536T1300 530V760H-20z','#544a58',8)+p('M80 -10L120 90L160 -10zM330 -10L356 60L390 -10zM560 -10L600 110L640 -10z','#574d5b',7));if(o.fire!==0){fire(o.fx||560,o.fy||660,.95,t);glow(o.fx||560,600,420,.75)}}
const lab=(t,s)=>{full('#e6f2f8');D(p('M-20 560H1300V760H-20z','#b8d0dc',8));if(s)T(s,640,110,64,INK2,{sw:0})};
const rP=t=>rays('#5b3796','#6741a6',t),rT=t=>rays('#1b6a9c','#2277ac',t),rN=t=>rays('#23305a','#2b3a6a',t),rS=t=>rays('#3a8a86','#439692',t);
function spl(t){X.save();X.beginPath();X.rect(0,0,640,H);X.clip();rays('#5b3796','#6741a6',t,320,420);X.restore();X.save();X.beginPath();X.rect(640,0,640,H);X.clip();rays('#1b6a9c','#2277ac',-t,960,420);X.restore();midl()}
// bảng điểm: a,b = điểm; pa,pb = điểm cũ; aa,ab = lúc đổi
function diem(t,o){spl(t);const F=(x,n,p0,at,nm,col,ch)=>{const u=at==null?1:eo(sg(t,at,at+.7)),v=fl(lerp(p0,n,u)+.5);ch();label(nm,x,90,col,50,{k:pop(t,.05)});const k=at!=null&&t>=at?1+.16*(1-sg(t,at,at+.35)):1;D(r_(x-170,150,340,276,'#fff8e6',9,26));T(''+v,x,322,176,YE,{k,sw:30});T('ĐIỂM',x,404,48,INK2,{sw:0})};
 F(320,o.a,o.pa??o.a,o.aa,'THẦY CÁT',PU,()=>C(CAT,320,915,1.35,t,{expr:o.ea||'smug',sh:0}));F(960,o.b,o.pb??o.b,o.ab,'100 NHÀ KHOA HỌC',BL,()=>FR([[740,690,1240,6,.62],[810,670,1260,6,.72]],t,{ex:o.eb||'normal'}))}
const VS2=VSE.map(([y,a,b,n,s])=>[y,a-5,b-10,n,s]);
// một trăm người đứng
const DA=[[610,10,1270,14,.4],[668,0,1280,12,.48],[735,-10,1290,10,.6]],DAS=[[650,10,1270,14,.4],[700,0,1280,12,.48],[760,-10,1290,10,.6]];
// lưới 30/100 tờ giấy
const LETN=(tx,c)=>r_(-46,-34,92,68,'#fffdf4',5,5);
const mini=(x,y,s,m)=>on(x,y,s,0,()=>{D(LETN());T(m?'MƯA':'NẮNG',0,12,34,m?'#1f78c8':'#e8720e',{sw:0})});
const kien=(x0,x1,y,n,t,s=.45,v=40,c)=>{for(let i=0;i<n;i++){const x=x0+(((i*(x1-x0)/n+t*v)%(x1-x0)));on(x,y+3*sin(t*9+i*2),s,0,()=>D(ANT(c)),-1)}};
const PAG=p('M-230 -200Q-115 -226 0 -196Q115 -226 230 -200V200Q115 174 0 204Q-115 174 -230 200z','#fff8e6',9)+l('M0 -196V204',6);
// trang sổ. rows: [ngày, hướng gió, sóng, hôm sau, sai?]
function trang(x,y,s,L,R,o={}){on(x,y,s,0,()=>{D(PAG);[[-215,L],[15,R]].forEach(([x0,rs])=>{T('NGÀY',x0+30,-150,19,'#8a6a4a',{sw:0});T('SÓNG',x0+88,-150,19,'#8a6a4a',{sw:0});T('HÔM SAU',x0+160,-150,19,'#8a6a4a',{sw:0});rs.forEach(([d_,v,m,bad],i)=>{const yy=-108+i*42;D(l(`M${x0+4} ${yy+12}H${x0+198}`,2.5,'#c8b48a'));T(d_,x0+30,yy,24,INK2,{sw:0,w:700});T(''+v,x0+88,yy,28,INK2,{sw:0});T(m,x0+158,yy,26,m==='BÃO'?'#c8241c':INK2,{sw:0});if(bad&&(o.red??1)>i/7)D(l(`M${x0+2} ${yy-9}H${x0+200}`,7,'#e8382f'))})})})}
const TR1=[['3/5',14,'NẮNG'],['4/5',15,'NẮNG'],['5/5',13,'MƯA',1],['6/5',14,'MƯA'],['7/5',15,'NẮNG'],['8/5',14,'NẮNG'],['9/5',12,'MƯA',1]],TR2=[['10/5',15,'NẮNG'],['11/5',14,'NẮNG',1],['12/5',13,'MƯA'],['13/5',14,'MƯA'],['14/5',15,'NẮNG'],['15/5',14,'NẮNG'],['16/5',13,'MƯA',1]];
const TR5=[['9/10',14,'MƯA'],['10/10',15,'NẮNG'],['11/10',13,'MƯA'],['12/10',14,'NẮNG'],['13/10',14,'NẮNG'],['14/10',12,'MƯA'],['15/10',15,'NẮNG']];
const TR3=[['1/9',14,'NẮNG'],['2/9',15,'NẮNG'],['3/9',13,'NẮNG'],['4/9',7,'NẮNG'],['5/9',6,'BÃO'],['6/9',5,'BÃO'],['7/9',11,'MƯA']],TR4=[['2/10',15,'NẮNG'],['3/10',14,'MƯA'],['4/10',13,'NẮNG'],['5/10',7,'NẮNG'],['6/10',6,'BÃO'],['7/10',5,'BÃO'],['8/10',12,'NẮNG']];
const THUY=p('M-190 -30Q-150 30 -90 34H100Q160 28 200 -44Q100 -10 0 -10Q-110 -8 -190 -30z','#8a5a34',8)+l('M-170 -8Q-60 16 180 -18',5,'#e8483e')+c_(150,-6,9,'#fff',4)+c_(152,-6,4,K,0);
const thuy=(x,y,s,t,r=0,f_=1)=>on(x,y,s,r+3*sin(t*1.8+x),()=>D(THUY),f_);
const TYP2=(x,y,s,t)=>on(x,y,s,-t*40,()=>D(TYPH));
return {
 PU,BL,INK2,CAT,CATW,CATY,BOB,HAN,TOA,KHI,VSC,LAB,TRC,LANG,lang,RUA,XU,SO,FLOW,THU,XO,TAT,tat,LO,kak,BOCO,CHUON,chuon,SUNI,RAINI,wic,TROM,slip,sock,
 khoi,ROW,lung,LU,mom,doi,LEU,trai,choi,hang,lab,rP,rT,rN,rS,spl,diem,VS2,DA,DAS,LETN,mini,kien,PAG,trang,TR1,TR2,TR5,TR3,TR4,THUY,thuy,TYP2,damDong};
});
