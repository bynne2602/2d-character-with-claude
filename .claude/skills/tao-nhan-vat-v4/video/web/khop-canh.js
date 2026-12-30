// ===== Khớp cảnh với lời đọc, thanh điểm, chuyển mục, câu cảnh báo =====
if(!SHOTS.length)SH(TL.text.slice(0,6),t=>{full('#24406a');TB('CHƯA CÓ CẢNH',H/2,90,1,0)},{h:0});
const TXT=TL.text,BD=typeof HUD==='undefined'?null:HUD;let cur=0;   // không khai báo HUD thì không có bảng điểm
{let sc=null,day=BD&&BD.day||'NGÀY 1',sz='day';for(let i=0;i<SHOTS.length;i++){const s=SHOTS[i];if(s.a==='@rewind'){const j=TXT.indexOf(s.moc||'Quay lại ngày đầu',cur);s.i0=j;s.t0=TL.s[j]-1.75;continue}const j=TXT.indexOf(s.a,cur);if(j<0){console.error('KHÔNG THẤY cụm mở cảnh trong lời đọc (hoặc sai thứ tự): '+s.a);s.t0=0;continue}s.i0=j;cur=j+1;s.t0=i?TL.s[j]-.1:0;if(TXT[j-1]==='\n'&&i)s.t0=TL.s[j]-.3}
 for(let i=0;i<SHOTS.length;i++){const s=SHOTS[i];s.t1=i+1<SHOTS.length?SHOTS[i+1].t0:TL.dur;s.d=s.t1-s.t0;if(s.sc)s.p=sc,sc=s.sc;if(s.day)day=s.day;if(s.sz)sz=s.sz;s.Z=sz;s.S=sc;s.day_=day;s.i1=i+1<SHOTS.length?SHOTS[i+1].i0:TXT.length;const m={};s.q=ph=>m[ph]??=(()=>{const j=TXT.indexOf(ph,s.i0);if(j<0||j>s.i1+2){console.error('Cụm từ không nằm trong cảnh: '+s.a+' / '+ph);return 0}return TL.s[j]-s.t0})()}}
// HUD khai báo trong web/tap.js: {a:[tên,màu],b:[tên,màu],dv:' đơn vị',f:v=>chữ}
function hud(s,t){const P=s.p||s.S,u=io(sg(t,s.scT??.2,(s.scT??.2)+.9)),F=HUD.f||nghin,doc=W<1000;[[20,HUD.a,0],[W-330,HUD.b,1]].forEach(([x,[n,c],i])=>{D(r_(x,14,310,56,c,5,14));T(n,x+16,53,n.length>11?25:31,'#fff',{sw:0,w:700,al:'left'});T((s.S&&s.S[i]!=='?'?F(P[i]==='?'?s.S[i]:fl(lerp(P[i],s.S[i],u)+.5)):'?')+(HUD.dv||''),x+298,54,33,'#ffd62e',{sw:7,al:'right'})});label(s.day_,W/2,doc?104:42,'#24406a',32)}
// ai đang nói: dòng trong kb.txt mở đầu bằng [MÃ] thì nhân vật có voice trùng mã tự mấp máy
function aiDangNoi(T0){const a=(TL.ai||[]).find(q=>T0>=q[0]&&T0<q[1]);MIENG=TL.mieng?FLAT.mouthAt({fps:TL.fps,mouths:TL.mieng},T0):undefined;FLAT.speaker=!a?null:TL.mieng?MIENG&&{voice:a[2],mouth:MIENG}:a[2]}
function draw(T0,only){aiDangNoi(T0);X=ctxMain;X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;X.globalCompositeOperation='source-over';X.filter='none';let i=SHOTS.findIndex(s=>T0>=s.t0&&T0<s.t1);if(i<0)i=SHOTS.length-1;const s=SHOTS[i],t=max(0,T0-s.t0);X.setTransform(SS,0,0,SS,0,0);SZ=s.Z;X.save();s.fn(t,s.d,s.q);X.restore();X.setTransform(SS,0,0,SS,0,0);X.globalAlpha=1;X.globalCompositeOperation='source-over';if(BD&&s.h!==0)hud(s,t);
 // chuyển mục: vòng tròn khép mở
 for(const c of TL.secs.slice(1)){const v=T0-(c-.32);if(abs(v)<.34){const r=(Math.hypot(W,H)/2+46)*(v<0?io(-v/.34):io(v/.34));X.save();X.fillStyle=K;X.beginPath();X.rect(0,0,W,H);X.moveTo(W/2+max(0,r),H/2);X.arc(W/2,H/2,max(0,r),0,PI*2,true);X.fill('evenodd');X.restore()}}
 if(T0>TL.dur-1)full('#000',sg(T0,TL.dur-1,TL.dur-.1));note()}
// câu ghi chú mờ ở góc dưới trái, chỉ có khi tap.js đặt window.CANH_BAO=['dòng 1','dòng 2']
function note(){(window.CANH_BAO||[]).forEach((q,i,a)=>T(q,16,H-13-(a.length-1-i)*19,15.5,'#fff',{al:'left',w:600,sw:3,sc:'rgba(23,18,15,.8)',a:.6}))}
window.ready=document.fonts.load('800 40px BL').then(()=>document.fonts.load('700 40px BL'));
window.shotT=(T0,q=.93)=>{draw(T0);return cv.toDataURL('image/jpeg',q)};
