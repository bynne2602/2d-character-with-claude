// Trời, biển, bãi biển, đồi, rừng, đảo; bảng đếm, thanh máu, nền tia
KhoHinh.them('bien-rung','Trời, biển, bãi biển, đồi, rừng, đảo; bảng đếm, thanh máu, nền tia',()=>{
const SKY={day:['#6fcbf5','#d8f3fb'],noon:['#4db8f2','#c8ecfb'],dusk:['#f58a5a','#ffd9a0'],dawn:['#ffb38a','#ffeec2'],night:['#5a76c8','#a8bce8'],storm:['#5a6688','#8a96b0']};
const SEA={day:['#2f9be0','#4fc0ea'],noon:['#2f9be0','#4fc0ea'],dusk:['#c86a5a','#f0a878'],dawn:['#5aa8d0','#a8dce0'],night:['#4a78c0','#6a9ad0'],storm:['#4a6486','#6a88a4']};
function sky(tod,t,h=720){full(lg(...SKY[tod],0,h*.55));
 if(tod==='day'||tod==='noon'){D(c_(1040,120,74,'#fff3b8',0));D(c_(1040,120,50,'#ffd84a',5))}
 if(tod==='dusk'||tod==='dawn')D(e_(640,285,84,84,'#ffe07a',5));
 if(tod==='night'){for(let i=0;i<46;i++){const a=.45+.55*abs(sin(t*1.2+i));X.globalAlpha=a;D(c_(fl(rn(i)*1280),fl(rn(i+90)*230),2.6,'#fffbe0',0));X.globalAlpha=1}D(c_(1060,110,46,'#fff6d0',5)+c_(1046,100,9,'#e8d8a0',0)+c_(1074,124,7,'#e8d8a0',0))}
 const cc=tod==='storm'?'#6a7492':tod==='night'?'#b8c6ea':'#ffffff';const n=tod==='storm'?7:3;for(let i=0;i<n;i++){const v=tod==='storm'?40:7;G(CLOUD(cc),((i*(tod==='storm'?230:470)+130+t*v)%1560)-140,(tod==='storm'?50:78)+(i%2)*54,tod==='storm'?1.7:.9-.2*(i%2))}}
function sea(tod,t,y0,y1=720){X.fillStyle=lg(...SEA[tod],y0,y1);X.fillRect(-200,y0,1700,y1-y0+200);D(l(`M-200 ${y0}H1500`,5));const am=tod==='storm'?3:1;for(let i=0;i<26;i++){const yy=y0+18+(i%7)*((y1-y0)/7),xx=((i*197+t*(10+i%4*4)*am)%1500)-100;on(xx,yy+sin(t*2+i)*3*am,am>1?1.5:1,0,()=>D(l('M0 0q9 -9 18 0t18 0',5,'#ffffff',.8)))}}
function rain(t,n=130,a=.55,dx=-.35){X.save();X.setTransform(SS,0,0,SS,0,0);X.strokeStyle='#d5e8ff';X.globalAlpha=a;X.lineWidth=3.5;X.lineCap='round';X.beginPath();for(let i=0;i<n;i++){const v=900+rn(i)*500,y=((rn(i+7)*900+t*v)%900)-90,x=((rn(i+3)*1600+dx*y+1600)%1600)-100;X.moveTo(x,y);X.lineTo(x+dx*36,y+36)}X.stroke();X.restore()}
function flash(t,ats){for(const a of ats){const u=t-a;if(u>=0&&u<.45)full('#eef4ff',u<.08?.75:u<.14?.15:u<.2?.55:.55*(1-(u-.2)/.25))}}
function bolt(x,y,s,t,a){const u=t-a;if(u>=0&&u<.3)G(BOLT,x,y,s)}
// bãi biển: cát tiền cảnh từ y≈430
function beach(t,o={}){const tod=o.tod||'day';sky(tod,t);if(o.mount!==0)G(MOUNT('#7fa8c4'),500,300,.5);sea(tod,t,300,470);const w=sin(t*1.1)*8,yS=o.ys??430;
 D(p(`M-40 ${yS+30}Q200 ${fl(yS-20+w)} 520 ${yS}T1320 ${fl(yS-10-w)}V800H-40z`,'#fff',0)+p(`M-40 ${yS+44}Q200 ${fl(yS-4+w*.5)} 520 ${yS+16}T1320 ${fl(yS+6-w*.5)}V800H-40z`,tod==='storm'?'#b8a884':'#f6d98f',6));
 D(e_(260,650,60,7,'#e3bf6e',0)+e_(820,560,46,6,'#e3bf6e',0)+e_(1100,660,70,8,'#e3bf6e',0)+e_(560,600,34,5,'#e3bf6e',0));
 if(o.palm!==0)palm(120,560,1.5,t,{mark:1,w:tod==='storm'?6:1.3,wa:tod==='storm'?4:1,lean:tod==='storm'?.25:0});if(o.palm2!==0)palm(1190,500,1.05,t+3,{f:-1,w:tod==='storm'?6:1.3,wa:tod==='storm'?4:1,lean:tod==='storm'?-.2:0});
 if(o.tents)for(const[x,y,s,c]of[[900,500,.8,'#4aa3e0'],[1040,520,.95,'#ff9a4a'],[760,492,.7,'#8a5fd0']])G(TENT(c),x,y,s)}
// gò cao: cỏ từ y≈400
function hill(t,o={}){const tod=o.tod||'day';sky(tod,t);if(o.mount!==0){G(MOUNT('#7fa6bf'),240,330,1);G(MOUNT('#8fb3c8'),1120,330,.85)}sea(tod,t,318,420);
 D(p('M-60 460Q80 392 330 388Q700 376 1000 390Q1240 398 1340 440V800H-60z','#7ccb5c',7)+f('M-60 700Q400 640 1340 690V800H-60z','#17324f',.08));
 for(const[x,y]of[[90,560],[330,500],[560,650],[760,470],[1000,620],[1210,540]])D(g(l('M-12 0l4 -14l6 12l5 -18l5 18l7 -12l2 14',4,'#3f8f3a'),x,y,1.2));
 if(o.trees!==0){G(TREE,70,440,1.15);G(TREE,1215,436,1.25)}
 if(o.huts!==0){G(LEAN('#4aa3e0'),330,470,.95);G(LEAN('#ff9a4a'),960,466,.95,0,-1)}}
function forest(t,o={}){const s=o.sx||0;full(lg('#8fdc9a','#d8f4c8',0,500));for(let i=0;i<9;i++)G(TREE,((i*190-s*.35)%1710+1710)%1710-200,430,1.5,0,1,1,.55);D(p('M-60 430H1400V800H-60z','#9bd66e',6));for(let i=0;i<7;i++)G(i%2?TREE:BUSH,((i*250-s*.8)%1750+1750)%1750-220,472,i%2?1.9:1);D(p('M-60 520Q400 500 1400 520V800H-60z','#d9b878',6));for(let i=0;i<8;i++)D(g(e_(0,0,26,5,'#b8945a',0),fl(((i*200-s*1.2)%1600+1600)%1600-150),570+(i%3)*40))}
function rays(c1,c2,t,cx=W/2,cy=H/2-30){full(c1);X.save();X.translate(cx,cy);X.rotate(t*.05);X.fillStyle=c2;for(let i=0;i<14;i++){X.rotate(PI*2/14);X.beginPath();X.moveTo(0,0);X.lineTo(1100,-120);X.lineTo(1100,120);X.fill()}X.restore()}
function split(t,u=1){X.save();X.beginPath();X.rect(0,0,640,H);X.clip();rays('#ffb66a','#ffc07c',t,320,420);X.restore();X.save();X.beginPath();X.rect(640,0,640,H);X.clip();rays('#7cc4d4','#8ccede',-t,960,420);X.restore();D(l('M640 -10V730',14)+l('M640 -10V730',6,'#fff'))}
function island(t,o={}){full(lg('#2f9be0','#4fc0ea',0,720));for(let i=0;i<40;i++)on(((i*197+t*12)%1500)-100,(i*83)%760,1.2,0,()=>D(l('M0 0q9 -9 18 0t18 0',5,'#fff',.6)));const w=6*sin(t*1.5);
 D(e_(640,380,fl(520+w),fl(250+w),'#bfe9f5',0,.8)+p('M150 390Q130 250 330 190Q520 120 760 150Q1010 150 1110 280Q1180 400 1050 510Q900 620 640 600Q420 610 280 560Q160 510 150 390z','#f6d98f',8)+p('M330 360Q340 250 520 220Q760 180 930 230Q1070 300 1030 420Q980 530 760 530Q560 540 440 500Q330 450 330 360z','#7ccb5c',7));
 for(const[x,y]of[[520,300],[600,270],[680,300],[560,350],[640,430],[720,470],[560,450],[700,240]])G(TREE,x,y,.5);
 D(p('M770 440Q780 330 890 310Q1000 320 1010 440Q900 480 770 440z','#5fae48',7)+p('M800 400Q810 316 890 306Q970 316 984 400Q900 430 800 400z','#7ccb5c',5));G(HUT,890,390,.5);G(TENT('#4aa3e0'),260,400,.5);G(TENT('#ff9a4a'),330,450,.5);palm(220,360,.45,t);palm(250,520,.4,t+2)}
// lều trong đêm bão (nhìn từ trong)
function inTent(t){full(lg('#ffcf7a','#e8964a'));D(f('M-10 -10H1290V90Q640 220 -10 90z','#8a5a34')+l('M-10 90Q640 220 1290 90',7)+l('M160 -10L120 480M1120 -10L1160 480',22)+l('M160 -10L120 480M1120 -10L1160 480',11,'#9a6a40')+p('M-20 470H1300V760H-20z','#a86c3c',7))}
function stormOut(t,o={}){sky('storm',t);sea('storm',t,350,430);D(p('M-60 470Q300 430 700 440T1340 410V800H-60z','#5a8a56',7)+f('M-60 640Q500 590 1340 620V800H-60z','#17324f',.12))}
// thẻ điểm
function board(x,y,k,a,b,o={}){if(k<=0)return;on(x,y,k,0,()=>{D(r_(-335,-125,670,250,'#fff8e6',9,26));D(p('M-326 -90Q-326 -120 -300 -120H0V120H-300Q-326 120 -326 90z',KID,0)+p('M326 -90Q326 -120 300 -120H0V120H300Q326 120 326 90z',OLD,0)+l('M0 -120V120',8));T(o.la||'PHÈ',-165,-62,38,'#fff',{sw:0});T(o.lb||'100 NGƯỜI',165,-62,38,'#fff',{sw:0});T(''+a,-165,72,130,'#fff',{sw:20});T(''+b,165,72,130,'#fff',{sw:20})})}
const cnt=(t,a,b,x,y)=>fl(lerp(x,y,io(sg(t,a,b)))+.5);
function minus(n,x,y,t,a,c='#ff3b30'){const k=pop(t,a);T('-'+n,x,y-20*sg(t,a,a+2),110,c,{k,sw:22,r:-6})}
function bar(x,y,w,h,v,c,lab,val,o={}){D(r_(x,y-h,w,h,'#fff',6,10));X.save();X.beginPath();X.roundRect(x+3,y-h+3,w-6,h-6,7);X.clip();X.fillStyle=c;X.fillRect(x,y-h*v,w,h*v);X.restore();D(l(`M${x+w*.22} ${y-h+12}V${y-14}`,7,'#fff',.4));if(lab)T(lab,x+w/2,y+44,o.lz||34);if(val)T(val,x+w/2,y-h-18,o.vz||54,'#ffd23f')}
function battery(x,y,s,v,t){on(x,y,s,0,()=>{D(r_(-70,-190,140,190,'#fff',9,16)+r_(-28,-212,56,22,'#dfe5ea',8,6));const c=v>.6?'#3fcf5a':v>.3?'#ffb02e':'#ff3b30';X.fillStyle=c;X.beginPath();X.roundRect(-58,-12-166*v,116,166*v,8);X.fill()})}
function red(x,y,r,t,i=0){const on_=(fl(t*3+i)%2);D(c_(x,y,r,on_?'#ff5a4a':'#c8241c',4));if(on_)glow(x,y,r*5,.7,'255,60,50')}
const zzz=(x,y,s,t,o={})=>{for(let i=0;i<3;i++){const u=(t*.45+i/3)%1;T('Z',x+u*70*s*(o.d||1),y-u*110*s,(26+u*34)*s,'#fff',{a:1-u,r:12*sin(t*2+i)})}};
function confetti(t,n=70){for(let i=0;i<n;i++){const u=(t*.25+rn(i))%1.05;on(rn(i+40)*W+sin(t*2+i)*24,-30+u*(H+60),1,t*160+i*40,()=>{X.fillStyle=['#ffd23f','#e8382f','#4aa3e0','#3fcf5a','#ff8acb'][i%5];X.fillRect(-9,-6,18,12)},1,abs(cos(t*3+i))+.15)}}
function gdog(x,y,r,c='#ffd23f'){D(c_(x,y,r,c,7))}
const tarpbed=(x,y,w)=>D(p(`M${x} ${y}h${w}l30 40h${-w-60}z`,'#4aa3e0',6));
function sleeper(old,k,x,y,s,t,o={}){on(x,y,1,o.r??-90,()=>M(old,k,0,0,s,{expr:'closed',_sq:1+.02*sin(t*2.2+k),...o.o}))}
function wbg(t,ground='#f0e2c0',wall='#fdf6e3'){full(wall);D(p('M-20 560H1300V760H-20z',ground,7))}
return {
 SKY,SEA,sky,sea,rain,flash,bolt,beach,hill,forest,rays,split,island,inTent,stormOut,board,cnt,minus,bar,battery,red,zzz,confetti,gdog,tarpbed,sleeper,
 wbg};
});
