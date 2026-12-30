// Mặt Trăng, vũ trụ, đáy biển, trạm lặn
KhoHinh.them('mat-trang-day-bien','Mặt Trăng, vũ trụ, đáy biển, trạm lặn',()=>{
const MC='#5a56b8',SC='#0f8a9a',NAVY='#24406a';
// --- nhân vật
const NGU={hair:'ponytail',hairC:'#2a1a1e',face:'round',eyes:'big',brows:'thin',outfit:'puffer',shirt:'#eef0fa',trim:MC,pants:'#c9cde6',headband:'#ffd23f',marks:['mole'],skin:'#f2cba8',seed:16};
const HAI={hair:'messy',hairC:'#2a1a1e',face:'round',eyes:'big',brows:'thick',outfit:'hoodie',shirt:'#1f9aa8',trim:'#ffd23f',pants:'#23405a',headband:'#ffd23f',marks:['mole'],skin:'#f2cba8',seed:23};
const HAIB={...HAI,marks:['mole','stubble']};
const BOM={hair:'bowl',hairC:'#4a2c18',face:'chubby',eyeSize:1.18,outfit:'overalls',shirt:'#f3e27a',pants:'#5aa84a',marks:['freckles'],blush:true,skin:'#f7d8c0',seed:27};
const TAM={hair:'bun',hairC:'#d5d0c8',face:'round',marks:['wrinkles','earring'],outfit:'ao',shirt:'#9a4a88',trim:'#ffd9e6',pants:'#2e2a3a',details:['apron'],skin:'#eec09a',seed:17};
const TAMC={...TAM,scarf:'#e8583a'};
const OPR={hair:'sidePart',hairC:'#2a1a14',outfit:'suit',shirt:'#4a6a9a',trim:'#fff',pants:'#33364a',marks:['glasses'],seed:41};
const MSH=['#eef0fa','#d6d3f2','#eef0fa','#c5cbea','#f3e6fa'],SSH=['#f08a3a','#1f9aa8','#23607a','#ffb84a','#38b6a6','#e8684a'];
// đám đông: old=false đội Mặt Trăng, old=true đội đáy biển
function damDong(old,k){const[a,w]=VH[(k*5)%12],gray=k%9===3;return{hair:a,hairC:gray?'#cfcac0':['#2a1a14','#4a2c18','#1c1614','#3a2418'][k%4],shirt:old?SSH[(k*5)%6]:MSH[(k*3)%5],trim:old?'#ffd23f':MC,pants:old?['#23405a','#1c3448','#3a4a5a'][k%3]:['#c9cde6','#b4b8d8'][k%2],skin:SK[(k*7)%4],outfit:old?['hoodie','tee','sweater'][k%3]:['puffer','hoodie'][k%2],build:k%4===0?'stout':k%4===1?'slim':'normal',marks:[...(gray?['wrinkles']:[]),...(k%4===2?['glasses']:[])],mustache:!w&&k%6===2,seed:k}}
// _hel: mũ phi hành gia, _dive: mũ lặn
const HELB=y=>r_(-98,y+118,196,150,'#aab0cc',9,26);
const HELF=(y,c)=>`<circle cx="6" cy="${y}" r="146" fill="#cfeaff" fill-opacity=".2" stroke="${K}" stroke-width="20"/><circle cx="6" cy="${y}" r="146" fill="none" stroke="${c}" stroke-width="9"/>`+l(`M-98 ${y-52}Q-72 ${y-104} -20 ${y-118}`,11,'#fff',.8)+p(`M-84 ${y+126}Q6 ${y+168} 96 ${y+126}L90 ${y+150}Q6 ${y+190} -78 ${y+150}z`,c,7);
{const c0=chStr;chStr=(d,o)=>{const{_hel,_dive,...q}=d;if(!_hel&&!_dive)return c0(d,o);q.hair={ponytail:'bob',bun:'short',pigtails:'bob',long:'bob',wavy:'bob'}[q.hair]||q.hair;q.outfit='puffer';q.shirt=_hel?'#f4f6fc':'#2a3f55';q.pants=_hel?'#dfe3f0':'#22344a';q.trim=_hel?MC:'#ffb02e';delete q.details;delete q.scarf;const y=FLAT.headY(q);return HELB(y)+c0(q,o)+(_hel?HELF(y,'#e6e9f6'):HELF(y,'#ffb02e'))}}
const H_=d=>({...d,_hel:1}),V_=d=>({...d,_dive:1});
// đám đông mặc đồ ngoài trời
const doNgoai=new WeakMap(),crowdS=(old,rows,t,o={})=>{const p0=pdef;if(!doNgoai.has(p0))doNgoai.set(p0,(a,k)=>({...p0(a,k),[a?'_dive':'_hel']:1}));voiDan(doNgoai.get(p0),SZ,()=>crowd(old,rows,t,o))};
// --- thiên thể
const EDISC=c_(0,0,200,'#3f9fe0',10)+f('M-120 -140Q-40 -170 0 -120Q40 -90 -10 -50Q-60 -40 -70 0Q-110 40 -150 -10Q-180 -80 -120 -140zM40 -20Q110 -60 160 -10Q170 60 110 120Q70 150 50 90Q20 40 40 -20zM-90 80Q-40 60 -20 110Q-30 170 -70 165Q-110 130 -90 80z','#6cbf5a')+l('M-160 40Q-90 20 -40 46M20 -130Q90 -140 130 -100M-30 150Q40 130 90 160',15,'#fff',.85)+f('M60 -188A200 200 0 0 1 60 188Q150 0 60 -188z',K,.15);
const TYPH=[0,90,180,270].map(a=>`<g transform="rotate(${a})">${l('M0 -20Q60 -46 78 6Q86 60 30 88',30,'#dfe9f2')+l('M0 -20Q60 -46 78 6Q86 60 30 88',18,'#fff')}</g>`).join('')+c_(0,0,40,'#fff',0)+c_(0,0,15,'#2f7fb8',5);
function earth(x,y,r,t,o={}){on(x,y,r/200,o.r||0,()=>{D(EDISC);if(o.storm)on(o.sx??-60,o.sy??20,(o.sk||.75)*o.storm,-t*28,()=>D(TYPH))})}
const MDISC=c_(0,0,200,'#d5d7e2',10)+e_(-70,-60,52,46,'#b4b7c8',6)+e_(60,-100,28,24,'#b4b7c8',5)+e_(70,40,62,54,'#b4b7c8',6)+e_(-50,90,36,30,'#b4b7c8',5)+e_(-130,30,20,24,'#b4b7c8',5)+e_(10,150,26,18,'#b4b7c8',5)+f('M60 -188A200 200 0 0 1 60 188Q150 0 60 -188z',K,.13);
const moon=(x,y,r,rot=0)=>G(MDISC,x,y,r/200,rot);
const stars=(t,n=70,h=720)=>{for(let i=0;i<n;i++){X.globalAlpha=.45+.5*abs(sin(t*1.1+i));D(c_(fl(rn(i)*1280),fl(rn(i+90)*h),i%7?2.4:4,'#fffbe0',0));X.globalAlpha=1}};
const space=(t,n)=>{full(lg('#14163c','#2c2a66'));stars(t,n)};
// --- mặt đất Mặt Trăng
const CRA=e_(0,0,90,22,'#8f93aa',6)+f('M-84 4Q0 34 84 4Q60 -8 0 -8Q-60 -8 -84 4z','#c9ccda');
const ROCK=p('M-40 0Q-46 -34 -14 -44Q26 -48 40 -18Q46 -4 38 0z','#a4a8bc',6)+f('M6 -42Q40 -30 38 0H14z',K,.14);
const DOME=(w=1)=>p('M-170 0Q-170 -160 0 -164Q170 -160 170 0z','#eef0fa',9)+f('M60 -152Q168 -130 166 0H96Q110 -90 60 -152z',K,.12)+l('M-96 -132Q-116 -70 -112 0M0 -164V-60M104 -128Q118 -70 114 0',5,K,.35)+p('M-34 0V-66Q0 -92 34 -66V0z',MC,7)+c_(-76,-70,20,w?'#ffe48a':'#4a4a6a',6)+c_(78,-70,20,w?'#ffe48a':'#4a4a6a',6);
const TUBEM=p('M-90 0V-54H90V0z','#c9cde6',7)+l('M-50 -54V0M0 -54V0M50 -54V0',5,K,.4);
const COVR=p('M-196 6Q-190 -150 -70 -190Q20 -216 110 -176Q200 -120 200 6H60V-60Q0 -104 -60 -60V6z','#9a9eb4',8)+l('M-130 -60l16 -8M-90 -130l18 -6M20 -170l18 2M110 -110l14 8M140 -50l14 6',6,K,.35);
const SOLAR=l('M0 0V-90',12)+p('M-70 -150L60 -170L76 -96L-54 -76z','#3f5fc8',7)+l('M-27 -156L-11 -82M17 -163L33 -89M-62 -113L68 -133',4,'#a8c0ff');
function moonG(t,o={}){D(p('M-60 470Q120 380 300 440Q520 360 760 446Q980 370 1340 450V800H-60z','#9fa3b8',7)+p('M-60 540Q300 490 640 520T1340 510V800H-60z','#c3c6d6',7));for(const[x,y,s]of[[190,590,.8],[1060,580,1],[640,670,1.4],[60,690,.8],[1240,690,.9]])G(CRA,x,y,s);if(o.rocks!==0){G(ROCK,420,560,.6);G(ROCK,930,650,.8)}}
function moonS(t,o={}){space(t);if(o.earth!==0)earth(o.ex??1040,o.ey??170,o.er||84,t,{storm:o.storm});if(o.sun)(D(c_(130,330,52,'#fff3b8',0)),glow(130,330,300,.9,'255,240,190'));moonG(t,o);if(o.base!==0){const y=o.by??540,x=o.bx??560,s=o.bs||1;G(SOLAR,x-330*s,y+10,1.1*s);G(TUBEM,x-150*s,y,s);G(DOME(o.w??1),x-270*s,y,.8*s);G(DOME(o.w??1),x,y,1.05*s);G(TUBEM,x+165*s,y,s);G(DOME(o.w??1),x+290*s,y,.8*s);if(o.cov){for(const[a,b]of[[-270,.8],[0,1.05],[290,.8]])on(x+a*s,y,b*s,0,()=>D(COVR),1,o.cov)}}}
// trong trại Mặt Trăng
function moonIn(t,o={}){full('#d4d6ee');for(let i=0;i<6;i++)D(r_(-30+i*230,-20,200,560,'#e4e6f6',5,18));D(l('M-20 70H1300',12,'#b4b8d8')+l('M-20 440H1300',10,'#b4b8d8'));
 if(o.win!==0){const x=o.wx??1010,y=o.wy??250,r=o.wr||130;D(c_(x,y,r+16,'#8f93b8',9)+c_(x,y,r,'#14163c',7));X.save();X.beginPath();X.arc(x,y,r-4,0,7);X.clip();for(let i=0;i<14;i++)D(c_(fl(x-r+rn(i)*2*r),fl(y-r+rn(i+50)*2*r),2.5,'#fffbe0',0));earth(x+r*.1,y,r*.5,t,{storm:o.storm});X.restore()}
 D(p('M-20 540H1300V760H-20z','#8f93b8',8)+l('M-20 610H1300M180 540L100 740M500 540L470 740M800 540L830 740M1110 540L1190 740',4,K,.25));if(o.dk)tint('#5a5a9a',o.dk)}
const LET=(c='#6cc24a')=>p('M-6 0Q-60 -10 -66 -60Q-40 -76 -20 -50Q-34 -110 0 -120Q34 -110 20 -50Q40 -76 66 -60Q60 -10 6 0z',c,6)+l('M0 -6V-90M-6 -14L-44 -48M6 -14L44 -48',5,'#e8f7c8');
const TRAY=p('M-150 -40H150V0H-150z','#8a8ea8',7)+f('M-142 -34H142V-20H-142z','#6a6e88');
function garden(t,g=.3,o={}){full('#4a3a6a');for(let r=0;r<2;r++){const y=280+r*230;D(r_(-20,y-196,1320,18,'#ff8ad0',6,4));glow(640,y-150,700,.3,'255,120,220');for(let i=0;i<4;i++){G(TRAY,170+i*314,y,1);for(let j=0;j<3;j++)on(78+i*314+j*92,y-34,g*(.85+.3*rn(i*3+j+r)),3*sin(t*1.5+i+j),()=>D(LET(o.c)))}}D(p('M-20 560H1300V760H-20z','#7a6a9a',8))}
// --- biển
const FISH=(c,d='#fff')=>p('M44 0L84 -28Q76 0 84 28z',c,5)+p('M-56 0Q-20 -40 50 -4V4Q-20 40 -56 0z',c,6)+l('M-6 -20Q6 0 -6 20',5,d)+c_(-32,-5,7,'#fff',3.5)+c_(-34,-5,3,K,0);
const FC=['#ff8a3a','#ffd23f','#ff6a8a','#8ad8ff','#b48aff'];
const fishes=(t,n,y0,y1,s=.7,sd=0)=>{for(let i=0;i<n;i++){const dir=i%2?1:-1,x=((rn(i+sd)*1700+dir*t*(50+30*rn(i+9)))%1700+1700)%1700-200;on(x,y0+(y1-y0)*rn(i+sd+30)+8*sin(t*2+i),s*(.7+.6*rn(i+4)),0,()=>D(FISH(FC[(i+sd)%5])),-dir)}};
const bubs=(x,y,t,n=6,h=260,s=1)=>{for(let i=0;i<n;i++){const u=(t*.4+i/n)%1;X.globalAlpha=1-u*.6;D(`<circle cx="${fl(x+16*sin(u*9+i*2)*s)}" cy="${fl(y-u*h)}" r="${fl((6+(i%3)*4)*s)}" fill="#dff6ff" fill-opacity=".5" stroke="#fff" stroke-width="4"/>`);X.globalAlpha=1}};
const CORAL=(c)=>l('M0 0V-60M0 -30Q-36 -40 -36 -84M0 -44Q34 -54 32 -100M-36 -60Q-58 -66 -60 -90M32 -76Q52 -84 54 -108',24)+l('M0 0V-60M0 -30Q-36 -40 -36 -84M0 -44Q34 -54 32 -100M-36 -60Q-58 -66 -60 -90M32 -76Q52 -84 54 -108',13,c);
const KELP=l('M0 0Q-24 -60 0 -120T0 -240',22)+l('M0 0Q-24 -60 0 -120T0 -240',11,'#3f9a5a')+p('M-8 -60q-40 -14 -46 12q24 16 46 -12zM4 -120q40 -14 46 12q-24 16 -46 -12zM-4 -180q-40 -14 -46 12q24 16 46 -12z','#4fb06a',4.5);
const HABP=(ru=0)=>l('M-250 60L-290 190M250 60L290 190M-100 80V190M100 80V190',26)+l('M-250 60L-290 190M250 60L290 190M-100 80V190M100 80V190',13,ru?'#a8703a':'#e6b82e')+r_(-330,-110,660,190,'#ffd23f',10,95)+f('M-320 20Q0 60 320 20Q300 74 240 76H-240Q-300 74 -320 20z',K,.13)+l('M-180 -108V78M180 -108V78',7,K,.4)+[-250,-90,0,90,250].map(x=>c_(x,-20,34,'#fff3b0',8)+l(`M${x-14} -34q6 -8 16 -8`,5,'#fff')).join('')+r_(-60,-150,120,44,'#e6b82e',8,10)+r_(-46,78,92,34,'#3a5a6a',8,6)+f('M-34 112H34L64 190H-64z','#fff3b0',.45);
const RUSTP=f('M-300 -40q30 -30 60 0t-10 60q-60 10 -50 -60zM-150 30q40 -20 70 10q-10 40 -60 30zM120 -90q40 -14 60 20q-20 40 -60 10zM200 30q50 -24 70 10q-20 34 -66 22z','#b0602a',.85);
const HAU=(e=0)=>p('M-30 0Q-50 -30 -34 -56Q-10 -78 18 -64Q46 -50 40 -22Q36 2 6 4Q-14 6 -30 0z','#b9b4c4',6)+l('M-26 -8Q-34 -34 -20 -50M-8 -4Q-14 -36 2 -56M12 -4Q12 -32 24 -48',4,K,.3)+l('M-24 -54Q-6 -66 12 -58',5,'#fff',.6)+(e?c_(-10,-32,8.5,'#fff',3.5)+c_(12,-32,8.5,'#fff',3.5)+c_(-9,-31,3.8,K,0)+c_(13,-31,3.8,K,0)+l('M-8 -17Q2 -9 11 -17',3.5):'');
const BUOY=p('M-70 10Q-60 60 0 62Q60 60 70 10z','#e8382f',7)+p('M-60 10L-26 -90H26L60 10z','#ffd23f',7)+l('M0 -90V-150',9)+c_(0,-156,12,'#ff5a4a',5)+l('M-44 -36H44',6);
const TURBB=l('M0 0V-150',26)+l('M0 0V-150',13,'#8a94a6')+p('M-50 4H50V-14H-50z','#6a7486',6);
const BLADE=[0,120,240].map(a=>`<g transform="rotate(${a})">${p('M-10 0Q-26 -60 0 -110Q26 -60 10 0z','#eef2f8',6)}</g>`).join('')+c_(0,0,17,'#e8382f',6);
const turb=(x,y,s,a)=>{G(TURBB,x,y,s);on(x,y-150*s,s,a,()=>D(BLADE))};
function seaBg(t,o={}){const m=o.storm;full(m?lg('#4a7a84','#3a5a5a'):lg('#4fc4dc','#12607e'));if(!m){X.save();X.globalAlpha=.2;X.fillStyle='#e8ffff';for(let i=0;i<5;i++){const x=80+i*270+20*sin(t*.5+i);X.beginPath();X.moveTo(x,-10);X.lineTo(x+90,-10);X.lineTo(x-20,620);X.lineTo(x-200,620);X.fill()}X.restore()}}
function seaS(t,o={}){seaBg(t,o);if(o.fish!==0&&!o.storm)fishes(t,7,80,420,.6,o.sd||0);D(p('M-60 560Q200 520 480 556T1000 540T1340 560V800H-60z',o.storm?'#8a7a56':'#c9b07a',7)+p('M-60 640Q300 600 700 640T1340 630V800H-60z',o.storm?'#a08a5e':'#e6cf96',7));
 G(CORAL('#ff7a8a'),110,610,1.1);G(CORAL('#ffb04a'),1190,600,1.2);for(const[x,s]of[[40,1],[1250,1.1],[200,.7]])on(x,650,s,(o.storm?22:5)*sin(t*(o.storm?4:1.3)+x),()=>D(KELP));
 if(o.hab!==0){const x=o.hx??600,y=o.hy??430,s=o.hs||1;if(o.cab!==0)D(l(`M${x} ${y-150*s}Q${x+40+(o.storm?50*sin(t*3):8*sin(t))} ${(y-150*s)/2} ${x+10} -20`,9)+l(`M${x} ${y-150*s}Q${x+40+(o.storm?50*sin(t*3):8*sin(t))} ${(y-150*s)/2} ${x+10} -20`,4,'#ffd23f'));if(o.cab===0)D(l(`M${x} ${y-150*s}q30 -40 ${fl(60+20*sin(t*3))} -20t40 30`,9)+l(`M${x} ${y-150*s}q30 -40 ${fl(60+20*sin(t*3))} -20t40 30`,4,'#ffd23f'));
  on(x,y,s,0,()=>{D(HABP(o.rust?1:0));if(o.rust)D(RUSTP);const n=fl((o.hau||0)*44);for(let i=0;i<n;i++){const u=rn(i*3+1);let hx=-300+u*600,hy=i%3?-104+(abs(hx)>240?40:0):78;G(HAU(),hx,i%3===0?40+rn(i)*50:hy+rn(i+8)*100,.55+.3*rn(i+5),(rn(i+2)-.5)*50)}if(o.off)D([-250,-90,0,90,250].map(x=>c_(x,-20,34,'#22384a',8)).join(''))});bubs(x+200*s,y-110*s,t,5,200)}
 if(o.turb)turb(1060,620,1.15,o.stuck?20+3*sin(t*20):t*160);
 if(o.storm)sandy(t,o.storm);if(o.dk)tint('#3a5a8a',o.dk)}
function sandy(t,a=1){for(let i=0;i<22;i++){const x=((rn(i)*1700+t*(420+300*rn(i+3)))%1700)-200;X.globalAlpha=.32*a;D(e_(fl(x),fl(180+rn(i+20)*520),fl(120+rn(i+7)*120),fl(30+rn(i+2)*36),'#c4ae7c',0));X.globalAlpha=1}for(let i=0;i<40;i++){const x=((rn(i+50)*1500+t*900)%1500)-100;D(l(`M${fl(x)} ${fl(80+rn(i+60)*620)}h26`,5,'#e6d4a0',.7))}}
// trong nhà dưới biển
function port(x,y,r,t,o={}){D(c_(x,y,r+14,'#c98a2e',9)+c_(x,y,r,o.dkw?'#123a4a':'#2f9ec0',7));X.save();X.beginPath();X.arc(x,y,r-4,0,7);X.clip();if(!o.dkw)for(let i=0;i<2;i++)on(((x*3+i*170+t*46)%(r*4))+x-r*2,y+(i?26:-22),.6,0,()=>D(FISH(FC[(fl(x)+i)%5])),-1);X.restore();for(let a=0;a<8;a++)D(c_(fl(x+(r+14)*cos(a*PI/4)),fl(y+(r+14)*sin(a*PI/4)),5,'#8a5a1e',0))}
function seaIn(t,o={}){full('#f0c860');for(let i=0;i<6;i++)D(r_(-60+i*240,-30,226,590,'#f7d780',6,26));D(l('M-20 60H1300',16)+l('M-20 60H1300',8,'#5a9aa8')+l('M-20 96H1300',12)+l('M-20 96H1300',5,'#e8684a'));if(o.rust)D(f('M100 110q40 -20 60 30t-20 90q-60 -30 -40 -120zM700 100q30 -10 50 40t-30 80q-40 -40 -20 -120zM1110 380q50 -20 70 30t-50 90q-50 -50 -20 -120z','#b0602a',.7));
 if(o.win!==0)(o.ports||[[240,270],[640,250],[1040,270]]).forEach(([x,y])=>port(x,y,o.pr||84,t,o));D(p('M-20 540H1300V760H-20z','#4a7a86',8)+l('M-20 620H1300M200 540L120 740M520 540L490 740M780 540L810 740M1090 540L1170 740',4,K,.25));
 if(o.pool){const x=o.px||640,y=o.py||640;D(e_(x,y,230,66,'#c98a2e',9)+e_(x,y+4,196,50,'#1f8fb8',7));X.save();X.beginPath();X.ellipse(x,y+4,192,46,0,0,7);X.clip();for(let i=0;i<7;i++)on(x-190+((i*70+t*20)%380),y-14+(i%3)*20,1.1,0,()=>D(l('M0 0q9 -8 18 0t18 0',5,'#bff0ff',.8)));X.restore()}
 if(o.dk){tint('#33507a',o.dk);if(o.lamp)glow(o.lamp[0],o.lamp[1],o.lamp[2]||260,.6)}}
// --- đạo cụ
const CRT=p('M-60 0V-92H60V0z','#ff8a3a',7)+p('M-60 -92H60V-68H-60z','#ffb06a',6)+p('M-14 -92H14V0H-14z','#fff',5)+p('M0 -20Q-34 -42 -24 -60Q-12 -70 0 -56Q12 -70 24 -60Q34 -42 0 -20z','#e8382f',4.5);
const CRTX=p('M-60 0V-92H60V0z','#3a3a5a',7);
const JAR=p('M-34 0Q-52 -40 -34 -86H34Q52 -40 34 0z','#a8562a',7)+p('M-28 -86V-104H28V-86z','#e8d3a4',6)+p('M-30 -60H30V-24H-30z','#fff3d6',5)+l('M-16 -42q8 -10 18 0t14 0M12 -42l10 -8v16z',4,'#a8562a')+l('M-38 -66Q-42 -40 -34 -16',5,'#fff',.4);
const LOA=r_(-110,-150,220,150,'#4a4e6a',9,16)+c_(-34,-76,48,'#2a2c40',7)+c_(-34,-76,20,'#6a6e8a',5)+[-114,-88,-62].map(y=>l(`M34 ${y}H88`,8,'#ffd23f')).join('')+c_(60,-28,10,'#5fe07a',5);
const DUCK=p('M-70 10Q-90 -30 -60 -30Q-30 -10 0 -16Q-10 -60 20 -78Q60 -90 72 -50Q74 -30 60 -16Q80 30 30 44H-30Q-64 44 -70 10z','#ffd23f',7)+p('M70 -56Q104 -60 108 -46Q100 -34 68 -38z','#ff8a3a',6)+c_(46,-56,7,K,0)+l('M-30 10Q0 30 24 6',6);
const MIC=p('M-14 -10H14L8 60H-8z','#3a3f5c',6)+c_(0,-24,24,'#b4b8d8',7)+l('M-18 -30H18M-20 -18H20',4,K,.5);
const mic=(x,y,s=1,r=-20)=>on(x,y,s,r,()=>D(MIC));
const BTN=p('M-120 60H120V10H-120z','#4a4e6a',8)+p('M-78 10Q-78 -44 0 -44Q78 -44 78 10z','#e8382f',8)+l('M-50 -8Q-40 -28 -8 -30',7,'#fff',.6);
const GAUF=c_(0,0,170,'#4a5a6a',10)+c_(0,0,142,'#fff8e6',8)+Array.from({length:11},(_,i)=>`<g transform="rotate(${-120+i*24})">${l('M0 -126V-104',i%5?6:10)}</g>`).join('');
const gauge=(x,y,s,a,lab='60 M')=>{G(GAUF,x,y,s);on(x,y,s,0,()=>T(lab,0,84,46,NAVY,{sw:0}));on(x,y,s,a,()=>D(l('M0 26V-100',15)+l('M0 20V-96',7,'#e8382f')+c_(0,0,16,K,0)))};
const RKT=p('M-26 40L-60 80V20L-28 -20zM26 40L60 80V20L28 -20z','#e8382f',6)+p('M-32 50Q-46 -60 0 -130Q46 -60 32 50z','#f4f6fc',7)+c_(0,-36,17,'#8fd4f4',6)+p('M-18 50H18L10 66H-10z','#6a6e8a',5);
const rkt=(x,y,s,r,t)=>on(x,y,s,r,()=>{on(0,62,1,180+4*sin(t*20),()=>D(FL1),1,1+.2*sin(t*17));D(RKT)});
const CAPS=p('M-90 40L-50 -60H50L90 40Q0 64 -90 40z','#eef0fa',8)+c_(0,-14,20,'#8fd4f4',6)+l('M-78 16Q0 38 78 16',6,'#e8684a');
const SUBM=p('M-150 0Q-150 -60 -70 -60H70Q150 -56 150 0Q150 56 70 60H-70Q-150 60 -150 0z','#ff8a3a',8)+p('M-40 -60V-96H40V-60z','#ff8a3a',7)+[-80,0,80].map(x=>c_(x,-4,25,'#bfe9f7',7)).join('')+p('M150 -30L196 -50V50L150 30z','#e86a2a',7);
const CHAM=r_(-420,-150,840,280,'#dfe5ea',11,140)+r_(-300,-90,600,150,'#fff3b0',9,60)+l('M-360 -96Q-390 -10 -360 80M360 -96Q390 -10 360 80',8,K,.35)+r_(-320,130,90,40,'#8a94a6',7)+r_(230,130,90,40,'#8a94a6',7);
const ROVB=p('M-150 -40H120L150 -90H60L40 -150H-90V-90H-150z','#ffb02e',8)+p('M-76 -140H28L42 -96H-76z','#8fd4f4',6);
const WHE=c_(0,0,38,'#3a3f4c',8)+c_(0,0,16,'#c8d0d8',5);
const ICE=p('M-50 0L-56 -50L-14 -76L40 -62L56 -16L36 0z','#bfeaff',7)+l('M-14 -76L-4 -34L-56 -50M-4 -34L56 -16M-4 -34L-10 0',4.5,'#fff');
function rover(x,y,s,t,o={}){on(x,y,s,o.r||0,()=>{if(o.ice)for(let i=0;i<5;i++)G(ICE,-130+i*42,-84-(i%2)*30,.62);if(o.who)on(-24,-52,.5,0,()=>C(H_(o.who),0,60,1,t,{sh:0,...o.w}));D(o.who?ROVB.replace(/<path d="M-76 -140[^>]*>/,''):ROVB);on(120,-90,1,o.arm||0,()=>D(l('M0 0L70 -60L120 0',20)+l('M0 0L70 -60L120 0',9,'#ffb02e')+p('M96 0H150L140 44H106z','#8a94a6',7)));for(const w of[-110,-20,80])on(w,-20,1,(o.v||0)*t*200,()=>D(WHE));if(o.lamp)on(150,-70,1,0,()=>{D(f('M0 -10L460 -90V120L0 14z','#fff3b0',.45))})})}
const BALL=c=>p('M0 40Q-50 0 -44 -40Q-34 -80 0 -80Q34 -80 44 -40Q50 0 0 40z',c,7)+p('M-8 50L0 38L8 50z',c,5)+l('M0 50q-12 30 0 60t0 50',4.5)+l('M-24 -40q2 -18 16 -24',6,'#fff',.7);
const TANK=p('M-50 0V-190Q-50 -230 0 -230Q50 -230 50 -190V0z','#38b6a6',8)+p('M-16 -230V-256H16V-230z','#8a94a6',6)+l('M-30 -250H30',10)+l('M-32 -190V-20',7,'#fff',.4);
const SODA=p('M-30 0V-110Q-30 -140 -12 -160V-190H12V-160Q30 -140 30 -110V0z','#8a4a2a',7)+p('M-30 -96H30V-40H-30z','#e8382f',6)+l('M-20 -120V-104',5,'#fff',.6);
const NOTEM=l('M0 0V-60L40 -72V-12',8)+c_(-10,2,13,K,0)+c_(30,-10,13,K,0);
const ROD=l('M0 0L170 -150',14)+l('M0 0L170 -150',6,'#b5834f');
const SPOON=p('M-16 -60Q-34 -110 0 -130Q34 -110 16 -60Q12 -50 10 40Q0 60 -10 40Q-12 -50 -16 -60z','#c8d0d8',7);
const SCREW=p('M-40 -60H40V-30H-40z','#c8d0d8',7)+p('M-18 -30H18V60L0 84L-18 60z','#c8d0d8',7)+l('M-18 -8L18 6M-18 18L18 32M-18 44L18 58',6)+l('M-14 -60V-46M14 -60V-46',5);
const PIPE=p('M-90 -24H60V-54H100V54H60V24H-90z','#c8d0d8',8);
const rustO=(s,x,y,k,u)=>{G(s,x,y,k);if(u>0)G(s.replace(/#c8d0d8/g,'#b5622a'),x,y,k,0,1,1,u)};
const WCH=c_(20,-60,64,'#fff',10)+c_(20,-60,10,K,0)+l('M-60 -210V-110H70L96 -20H130',14)+l('M-60 -210V-110H70L96 -20H130',6,'#5a56b8')+c_(110,-16,18,'#3a3f4c',6)+l('M-60 -200H-90',12);
const GEAR=`<circle cx="0" cy="0" r="120" fill="none" stroke="${K}" stroke-width="48"/><circle cx="0" cy="0" r="120" fill="none" stroke="#e8684a" stroke-width="30"/>`;
const METE=p('M-24 -6Q-20 -30 6 -28Q30 -20 24 6Q14 28 -10 24Q-28 14 -24 -6z','#a07a5a',6)+l('M22 -22L70 -66M30 -4L84 -40M8 -32L44 -78',7,'#ffb04a');
const CHIL=p('M-22 0V-90Q-22 -104 -10 -110V-130H10V-110Q22 -104 22 -90V0z','#e8382f',6)+p('M-10 -130H10V-150H-10z','#3fbf5a',5)+p('M-22 -76H22V-30H-22z','#fff3d6',5);
const crate=(x,y,s,o={})=>G(o.x?CRTX:CRT,x,y,s,o.r||0,1,1,o.a??1);
const chute=(x,y,s,t,o={})=>on(x,y,s,5*sin(t*2),()=>{if(o.ch!==0)G(CHUTE,0,-60,1.1);G(CRT,0,20,1)});
// lưới 20 thùng: v = số còn lại, từ p0 giảm xuống v trong lúc u:0..1
function grid(cx,y,s,v,p0,u,cols=5,tot=20){for(let i=0;i<tot;i++){const x=cx+((i%cols)-(cols-1)/2)*136*s,yy=y+fl(i/cols)*112*s;const gone=i>=v&&i<p0;if(i>=p0||(gone&&u>=1))G(CRTX,x,yy,s*.92,0,1,1,.35);else if(gone){G(CRTX,x,yy,s*.92,0,1,1,.35*u);G(CRT,x,yy-60*u*s,s,10*u,1,1,1-u)}else G(CRT,x,yy,s)}}
function splitMS(t){X.save();X.beginPath();X.rect(0,0,640,H);X.clip();rays('#4a4796','#5451a6',t,320,420);X.restore();X.save();X.beginPath();X.rect(640,0,640,H);X.clip();rays('#1f94a8','#2aa3b6',-t,960,420);X.restore();D(l('M640 -10V730',14)+l('M640 -10V730',6,'#fff'))}
const half=(R,fn)=>{X.save();X.beginPath();X.rect(R?640:0,0,640,720);X.clip();if(R)X.translate(320,0);else X.translate(-320,0);fn();X.restore()};
const midl=()=>D(l('M640 -10V730',14)+l('M640 -10V730',6,'#fff'));
function sco(t,a,m,b,v,o={}){splitMS(t);T('SỐ THÙNG CỨU TRỢ CÒN LẠI',640,66,54,'#fff',{k:pop(t,.05)});label('MẶT TRĂNG',320,140,MC,48);label('ĐÁY BIỂN',960,140,SC,48);const F=(x,p0,p1,at)=>{const u=at==null?1:sg(t,at,at+.6),c=fl(lerp(p0,p1,eo(u))+.5);T(''+c,x-70,300,150,'#ffd62e',{k:at!=null&&t>=at?1+.12*(1-sg(t,at,at+.3)):1});T('THÙNG',x+100,292,58,'#fff');grid(x,408,.76,p1,p0,u)};F(320,o.pm??m,m,a);F(960,o.ps??v,v,b)}
const VMO=[[540,30,620,9,.3],[610,20,625,8,.36],[690,10,630,7,.44]],VSE=VMO.map(([y,a,b,n,s])=>[y,a+640,b+645,n,s]);
const FULLM=[[500,30,1250,18,.32],[580,10,1270,15,.4],[680,0,1280,12,.52]];
const tag=(s,x,y,c,sz,k,o={})=>label(s,x,y,c,sz,{k,...o});
const duck=(x,y,s,k)=>on(x,y,s*k,0,()=>D(DUCK));
const waves=(x,y,t,c='#ffd62e',n=3,dir=-90,a=1)=>{for(let i=0;i<n;i++){const u=(t*.8+i/n)%1,r=40+u*120,b=dir*PI/180;X.save();X.globalAlpha=(1-u)*a;X.lineWidth=9;X.strokeStyle=c;X.beginPath();X.arc(x,y,r,b-.6,b+.6);X.stroke();X.restore()}};
return {
 MC,SC,NAVY,NGU,HAI,HAIB,BOM,TAM,TAMC,OPR,MSH,SSH,HELB,HELF,H_,V_,crowdS,EDISC,TYPH,earth,MDISC,moon,stars,space,CRA,ROCK,DOME,TUBEM,COVR,SOLAR,moonG,
 moonS,moonIn,LET,TRAY,garden,FISH,FC,fishes,bubs,CORAL,KELP,HABP,RUSTP,HAU,BUOY,TURBB,BLADE,turb,seaBg,seaS,sandy,port,seaIn,CRT,CRTX,JAR,LOA,DUCK,MIC,
 mic,BTN,GAUF,gauge,RKT,rkt,CAPS,SUBM,CHAM,ROVB,WHE,ICE,rover,BALL,TANK,SODA,NOTEM,ROD,SPOON,SCREW,PIPE,rustO,WCH,GEAR,METE,CHIL,crate,chute,grid,
 splitMS,half,midl,sco,VMO,VSE,FULLM,tag,duck,waves,damDong};
});
