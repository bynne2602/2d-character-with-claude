// ===== Lõi vẽ: chuỗi SVG -> canvas, camera, chữ, nhân vật, đám đông =====
// Tra cách dùng từng hàm trong references/video.md. Mọi file web/ chạy chung một trang.
// SZ: "mùa/giai đoạn" hiện tại (day, snow, late...), kho hình đọc biến này để đổi áo quần, cảnh vật.
let SZ='day';
// Kho hình: mỗi file kho/*.js có phạm vi riêng nên tên trùng không đè nhau.
// Tên chỉ có ở một kho thì gọi thẳng; tên có ở nhiều kho thì gọi KhoHinh['tên-kho'].tên (xem danh sách: KhoHinh.trung()).
const KhoHinh={_:{},them(ten,moTa,fn){const o=fn();this[ten]=o;this._[ten]=moTa;for(const k in o){(this._chu[k]??=[]).push(ten);if(this._chu[k].length>1||k==='damDong')delete window[k];else window[k]=o[k]}},_chu:{},trung(){return Object.fromEntries(Object.entries(this._chu).filter(([,v])=>v.length>1))}};
// Khung hình theo cau-hinh.json: 16:9 = 1280x720, 9:16 = 720x1280, 1:1 = 720x720 (nhân SS ra điểm ảnh thật)
let W=TL.w||1280,H=TL.h||720;const SS=1.5,K='#17120f',cv=document.getElementById('c');cv.width=W*SS;cv.height=H*SS;const ctxMain=cv.getContext('2d');let X=ctxMain;
const PI=Math.PI,sin=Math.sin,cos=Math.cos,abs=Math.abs,min=Math.min,max=Math.max,fl=Math.floor;
const cl=(v,a=0,b=1)=>max(a,min(b,v)),lerp=(a,b,u)=>a+(b-a)*u,sg=(t,a,b)=>cl((t-a)/(b-a)),io=u=>u*u*(3-2*u),eo=u=>1-(1-u)**3,mv=(t,a,b,x,y)=>lerp(x,y,io(sg(t,a,b)));
const pop=(t,a,d=.32)=>{const u=sg(t,a,a+d);return u<=0?0:u>=1?1:1+2.7*(u-1)**3+1.7*(u-1)**2};
const KF=(t,a)=>{let v=a[0][1];for(const[x,y]of a)if(t>=x)v=y;return v};
const rn=i=>{const s=sin(i*127.1+311.7)*43758.5453;return s-fl(s)};
// --- biên dịch SVG
const cache=new Map();
function trs(s){const r=[];s.replace(/(\w+)\(([^)]*)\)/g,(_,k,v)=>r.push([k,v.trim().split(/[\s,]+/).map(Number)]));return r}
function compile(str){const doc=new DOMParser().parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${str}</svg>`,'image/svg+xml');const er=doc.querySelector('parsererror');if(er)throw Error('SVG: '+er.textContent.slice(0,200)+' '+str.slice(0,200));
 const defs={};doc.querySelectorAll('[id]').forEach(e=>defs[e.id]=e);
 const geo=(e)=>{const a=k=>+(e.getAttribute(k)||0),P=new Path2D();switch(e.tagName){case'path':return new Path2D(e.getAttribute('d'));case'circle':P.arc(a('cx'),a('cy'),a('r'),0,7);return P;case'ellipse':P.ellipse(a('cx'),a('cy'),a('rx'),a('ry'),0,0,7);return P;case'rect':P.roundRect(a('x'),a('y'),a('width'),a('height'),a('rx'));return P;}return null};
 const walk=(e,inh)=>{if(['clipPath','defs','radialGradient','linearGradient'].includes(e.tagName))return null;const at={...inh};for(const k of['fill','stroke','stroke-width','stroke-linecap','stroke-linejoin','fill-opacity','stroke-opacity'])if(e.hasAttribute(k))at[k]=e.getAttribute(k);
  const T=e.hasAttribute('transform')?trs(e.getAttribute('transform')):null,op=e.hasAttribute('opacity')?+e.getAttribute('opacity'):1;let clip=null;const c=e.getAttribute('clip-path');if(c){const q=defs[c.match(/#([^)]+)/)[1]];clip=new Path2D();for(const m of q.children)clip.addPath(geo(m))}
  if(e.tagName==='g'||e.tagName==='svg'){return{T,op,clip,ch:[...e.children].map(q=>walk(q,at)).filter(Boolean)}}
  const G=geo(e);if(!G)return null;let fill=at.fill??'#000',grad=null;if(fill.startsWith('url')){const q=defs[fill.match(/#([^)]+)/)[1]];grad={cx:+(e.getAttribute('cx')||0),cy:+(e.getAttribute('cy')||0),r:+(e.getAttribute('r')||e.getAttribute('rx')||100),st:[...q.children].map(s=>[parseFloat(s.getAttribute('offset'))/(s.getAttribute('offset').includes('%')?100:1),s.getAttribute('stop-color'),+(s.getAttribute('stop-opacity')??1)])}}
  return{T,op,clip,G,fill,grad,fo:+(at['fill-opacity']??1),so:+(at['stroke-opacity']??1),stroke:at.stroke&&at.stroke!=='none'?at.stroke:null,sw:+(at['stroke-width']??1),cap:at['stroke-linecap']||'butt',jn:at['stroke-linejoin']||'miter'}};
 return walk(doc.documentElement,{})}
const hexa=(h,a)=>{if(h[0]!=='#')return h;if(h.length===4)h='#'+[...h.slice(1)].map(q=>q+q).join('');const v=parseInt(h.slice(1),16);return`rgba(${v>>16},${v>>8&255},${v&255},${a})`};
function run(n){const need=n.T||n.op!==1||n.clip;if(need){X.save();if(n.T)for(const[k,v]of n.T){if(k==='translate')X.translate(v[0],v[1]||0);else if(k==='scale')X.scale(v[0],v[1]??v[0]);else if(k==='rotate'){if(v.length>2){X.translate(v[1],v[2]);X.rotate(v[0]*PI/180);X.translate(-v[1],-v[2])}else X.rotate(v[0]*PI/180)}}
  if(n.op!==1)X.globalAlpha*=n.op;if(n.clip)X.clip(n.clip)}
 if(n.ch)for(const c of n.ch)run(c);else{if(n.fill!=='none'){const ga=X.globalAlpha;X.globalAlpha=ga*n.fo;if(n.grad){const g=X.createRadialGradient(n.grad.cx,n.grad.cy,0,n.grad.cx,n.grad.cy,n.grad.r);n.grad.st.forEach(([o,c,a])=>g.addColorStop(o,hexa(c||'#000',a)));X.fillStyle=g}else X.fillStyle=n.fill;X.fill(n.G);X.globalAlpha=ga}
  if(n.stroke&&n.sw){X.strokeStyle=n.stroke;X.lineWidth=n.sw;X.lineCap=n.cap;X.lineJoin=n.jn;const ga=X.globalAlpha;X.globalAlpha=ga*n.so;X.stroke(n.G);X.globalAlpha=ga}}
 if(need)X.restore()}
function D(str){let q=cache.get(str);if(!q){q=compile(str);if(cache.size>4000)cache.clear();cache.set(str,q)}run(q)}
// G: vẽ chuỗi tại chỗ; on: chạy hàm trong hệ toạ độ
function on(x,y,k,r,fn,kx=1,ky=1,a=1){X.save();X.translate(x,y);if(r)X.rotate(r*PI/180);X.scale(k*kx,k*ky);if(a!==1)X.globalAlpha*=a;fn();X.restore()}
const G=(str,x,y,k=1,r=0,fx=1,ky=1,a=1)=>{if(k)on(x,y,k,r,()=>D(str),fx,ky,a)};
const p=(d,f,w=6,x='')=>`<path d="${d}" fill="${f}" stroke="${K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${x}/>`;
const f=(d,c,o=1)=>`<path d="${d}" fill="${c}" opacity="${o}"/>`;
const l=(d,w=5,c=K,o=1)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" opacity="${o}"/>`;
const c_=(x,y,r,f,w=5)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${w?`stroke="${K}" stroke-width="${w}"`:''}/>`;
const e_=(x,y,a,b,f,w=5,o=1)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${w?`stroke="${K}" stroke-width="${w}"`:''} opacity="${o}"/>`;
const r_=(x,y,w,h,f,s=5,r=6)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${s?`stroke="${K}" stroke-width="${s}"`:''}/>`;
const g=(s,x,y,k=1,r=0,fx=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${k*fx} ${k})">${s}</g>`;
function lg(a,b,y0=0,y1=H){const q=X.createLinearGradient(0,y0,0,y1);q.addColorStop(0,a);q.addColorStop(1,b);return q}
const full=(c,a=1)=>{X.save();X.setTransform(SS,0,0,SS,0,0);X.globalAlpha=a;X.fillStyle=c;X.fillRect(0,0,cv.width/SS,cv.height/SS);X.restore()};
function cam(z,x=W/2,y=H/2,r=0){const a=W/2,b=H/2;if(z>=1&&!r){x=min(max(x,a/z),W-a/z);y=min(max(y,b/z),H-b/z)}X.translate(a,b);if(r)X.rotate(r*PI/180);X.scale(z,z);X.translate(-x,-y)}
// --- chữ
const T=(s,x,y,sz,fill='#fff',o={})=>{const k=o.k??1;if(k<=0)return;X.save();X.translate(x,y);if(o.r)X.rotate(o.r*PI/180);X.scale(k,k);if(o.a!=null)X.globalAlpha*=o.a;X.font=`${o.w||800} ${sz}px BL`;X.textAlign=o.al||'center';X.textBaseline='alphabetic';X.lineJoin='round';const sw=o.sw??sz*.2;if(sw){X.strokeStyle=o.sc||K;X.lineWidth=sw;X.strokeText(s,sz*.02,sz*.05);X.strokeText(s,0,0)}X.fillStyle=fill;X.fillText(s,0,0);X.restore()};
const wd=(s,sz,w=800)=>{X.font=`${w} ${sz}px BL`;return X.measureText(s).width};
function label(s,x,y,c='#e8382f',sz=40,o={}){const k=o.k??1;if(k<=0)return;const w=o.w||wd(s,sz)+sz*1.1,h=sz*1.45;on(x,y,k,o.r||0,()=>{D(r_(-w/2+4,-h/2+5,w,h,K,0,12)+r_(-w/2,-h/2,w,h,c,6,12)+l(`M${-w/2+14} ${-h/2+9}H${w/2-14}`,4,'#fff',.35));T(s,0,sz*.33,sz,o.fill||'#fff',{sw:0})})}
function bubble(s,x,y,o={}){const k=o.k??1;if(k<=0)return;const L=Array.isArray(s)?s:[s],sz=o.sz||32,w=o.w||max(...L.map(q=>wd(q,sz,700)))+50,h=o.h||L.length*sz*1.15+30,d=o.dir??-1;on(x,y,k,0,()=>{const tx=d*w*.22;D(p(`M${-w/2+22} ${-h}H${w/2-22}Q${w/2} ${-h} ${w/2} ${-h+22}V-22Q${w/2} 0 ${w/2-22} 0H${tx+16}L${tx+d*18} 34L${tx-16} 0H${-w/2+22}Q${-w/2} 0 ${-w/2} -22V${-h+22}Q${-w/2} ${-h} ${-w/2+22} ${-h}z`,'#fff',5));L.forEach((q,i)=>T(q,0,-h+15+sz*(.86+i*1.15),sz,o.c||K,{sw:0,w:700}))})}
function think(x,y,rx,ry,k,fn,dx=-1){if(k<=0)return;on(x,y,k,0,()=>{D(c_(dx*rx*.8,ry+30,9,'#fff',5)+c_(dx*rx*.62,ry+8,15,'#fff',5)+e_(0,0,rx,ry,'#fff',6));X.save();const q=new Path2D();q.ellipse(0,0,rx-4,ry-4,0,0,7);X.clip(q);fn();X.restore()})}
// --- người
const RIA=p('M0 40Q-12 30 -30 38Q-46 48 -60 42Q-54 66 -28 64Q-10 63 0 54Q10 63 28 64Q54 66 60 42Q46 48 30 38Q12 30 0 40z','#fbf9f4',7);
const spr=new Map();
function chStr(d,o){const{_w,_ria,...q}=d;const{_sg,...o2}=o;o=o2;if(_sg==='lie')o={tilt:14,expr:'closed',...o};const s=flatChar(0,0,1,{fine:true,...q,...o})+(_sg?sgn(_sg,q,o):'');return s+(_ria?`<g transform="translate(${(o.flip?-1:1)*16} -308)">${o.flip?'':''}${RIA}</g>`:'')}
function sgn(k,d,o){const y=FLAT.headY(d),sk=d.skin||'#f7d8c0';const h=k==='lie'?FLAT.hand(84,y+84,sk,-60,false,1.35):FLAT.hand(-122,y+16,sk,150,true,1.4)+l(`M-168 ${y-26}q-16 26 0 54M-190 ${y-40}q-24 38 0 82`,6);return `<g transform="scale(${o.flip?-1:1} 1)">${h}</g>`}
// MIENG: khẩu hình lúc này, lấy từ tiếng thật (không có khi đang im lặng hoặc chưa có giọng)
let MIENG;
// C: nhân vật chính, vẽ véc-tơ mỗi khung. o._bob,_rot,_dx: chuyển động ngoài
function C(d,x,y,s,t,o={}){if(o.talk&&TL.mieng)o={...o,talk:false,mouth:MIENG};const{_bob=0,_rot=0,_dx=0,_sq=1,_a=1,sh=1,_run,_shv,...q}=o;let b=_bob,r=_rot,dx=_dx;if(_run){const ph=t*_run+(d.seed||0);b+=abs(sin(ph*PI*2))*22;r+=(q.flip?-1:1)*5}if(_shv)dx+=[0,-4,4,-3,4][fl(t*12)%5]*_shv;
 if(sh)G(e_(0,0,82*(d._w||1),13,K,0,.17),x,y+2,s);on(x+dx*s,y-b*s,s,r,()=>D(chZ(d,{t:fl(t*12)/12,alive:true,...q})),d._w||1,_sq,_a)}
const KS=[['short','#f7a832'],['pigtails','#ff7a9a'],['bowl','#4aa3e0'],['messy','#8a5fd0'],['twinBuns','#3fbf8f'],['ponytail','#f0483e'],['spikyUp','#f7d23f'],['bob','#5ac8d8'],['crew','#e86a3a']];
const OS=[['bald','#8a6a4a'],['bun','#a0506a'],['short','#4a5f7a'],['sidePart','#7a7a3a'],['bun','#7a5a8a'],['crew','#3f6f6f'],['curly','#b0704a'],['short','#6a4a3a']];
const SK=['#f7d8c0','#eec09a','#f2cba8','#dba67c'];
const VH=[['short',0],['bun',1],['messy',0],['ponytail',1],['crew',0],['bob',1],['sidePart',0],['wavy',1],['undercut',0],['pigtails',1],['curly',0],['long',1]];
const VC=['#3f8fa8','#c86a5a','#6a9a4a','#d8a03a','#7a6ab0','#4a6a9a','#b86a90','#5aa890','#a8743f','#d87a4a'];
// dáng người trong đám đông: k là số thứ tự, old phân biệt hai phe (true/false). Mỗi tập viết lại hàm này trong tap.js,
// hoặc mượn của kho: pdef=KhoHinh['cong-truong'].damDong
function pdef(old,k){const[a,w]=VH[(k*5)%12],gray=k%7===3;return{hair:a,hairC:gray?'#cfcac0':['#2a1a14','#4a2c18','#1c1614','#6b3d1c'][k%4],shirt:VC[(k*3)%10],pants:['#33364a','#4a3a2c','#3a4a3a'][k%3],skin:SK[(k*7)%4],outfit:['tee','sweater','ao','shirt','overalls'][k%5],build:k%9===4?'child':k%4===0?'stout':k%4===1?'slim':'normal',marks:gray?['wrinkles']:k%8===2?['glasses']:[],hat:k%11===5?'beanie':k%11===8?'straw':undefined,hatC:k%11===5?VC[k%10]:undefined,mustache:!w&&k%6===2,seed:k}}
// chạy fn với dáng đám đông và SZ khác rồi trả lại như cũ
function voiDan(d,z,fn){const p0=pdef,z0=SZ;pdef=d;SZ=z;try{fn()}finally{pdef=p0;SZ=z0}}
const danId=new WeakMap();let danN=0;const maDan=()=>{if(!danId.has(pdef))danId.set(pdef,++danN);return danId.get(pdef)};
let zoomHint=1;
// zombie (web/zb.js): định nghĩa có _z thì phủ thêm mặt, tay zombie
const chZ=(d,o)=>{if(!d._z)return chStr(d,o);const{_z,...a}=d,{zm,zt,...b}=o;return chStr(a,b)+zov(d,o)};
// M: người trong đám đông (sprite có cache)
function M(old,k,x,y,s,o={}){if(s<.01)return;const{_bob=0,_rot=0,_a=1,_sq=1,flip,...q}=o,b=Math.ceil(s*SS*zoomHint/.08)*.08,key=maDan()+SZ+(old?'o':'k')+k+JSON.stringify(q)+b.toFixed(2);let c=spr.get(key);
 if(!c){c=document.createElement('canvas');c.width=Math.ceil(360*b);c.height=Math.ceil(540*b);const sv=X;X=c.getContext('2d');X.scale(b,b);X.translate(180,520);run(compile(chZ(k>=900?zdef(k):pdef(old,k),{t:1,blink:false,...q})));X=sv;if(spr.size>2600)spr.clear();spr.set(key,c)}
 X.save();X.translate(x,y-_bob*s);if(_rot)X.rotate(_rot*PI/180);X.scale((flip?-1:1)*s,s*_sq);if(_a!==1)X.globalAlpha*=_a;X.drawImage(c,-180,-520,360,540);X.restore()}
const EK=['happy','surprised','happy','smug'],EO=['normal','happy','normal','surprised'];
// đám đông: rows=[[y,x0,x1,n,s]], a: idle|jump|run|shiver|still
function crowd(old,rows,t,o={}){const{a='idle',ex,ps,flip=false,skip,k0=0,fn,...q}=o;let k=k0,i0=0;for(const[y,x0,x1,n,s]of rows)for(let i=0;i<n;i++){k++;i0++;if(skip&&skip(i0))continue;const h=rn(k),px=x0+(x1-x0)*(i+.5)/n+((k*37)%13-6)*s*4,py=y+((k*29)%9-4)*s*4;let b=0,r=0,dx=0,sq=1;if(a==='idle')sq=1+.012*sin(t*2.6+h*9);else if(a==='jump')b=abs(sin(t*(5+h*2)+h*9))*46;else if(a==='run'){b=abs(sin(t*9+h*9))*26;r=flip?-6:6}else if(a==='shiver')dx=[0,-3,3,-2,3][fl(t*12+k)%5]*s;else if(a==='walk'){b=abs(sin(t*5+h*9))*14;r=(flip?-1:1)*2}
  const e=typeof ex==='function'?ex(k,i0):ex||(old?EO:EK)[k%4],P=typeof ps==='function'?ps(k,i0):ps;let u={expr:e,pose:P,flip,_bob:b,_rot:r,_sq:sq,...q},ox=px+dx,oy=py;if(fn){const z=fn(i0,k,ox,oy,s);if(!z)continue;ox=z[0];oy=z[1];if(z[2])u={...u,...z[2]}}M(old,k,ox,oy,s,u)}}
const glow=(x,y,r,a=.6,c='255,170,60')=>{X.save();X.globalCompositeOperation='screen';a*=c==='255,170,60'?.5:1;const q=X.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(${c},${a})`);q.addColorStop(1,`rgba(${c},0)`);X.fillStyle=q;X.fillRect(x-r,y-r,2*r,2*r);X.restore()};
const tint=(c,a=1,m='multiply')=>{X.save();X.setTransform(SS,0,0,SS,0,0);X.globalCompositeOperation=m;X.globalAlpha=a;X.fillStyle=c;X.fillRect(0,0,cv.width/SS,cv.height/SS);X.restore()};
const shake=(t,a)=>{X.translate(a*sin(t*47),a*cos(t*39))};

const ov=fn=>{X.save();X.setTransform(SS,0,0,SS,0,0);fn();X.restore()};
// --- chữ to giữa hình, mũi tên, số có dấu chấm nghìn: a là giây hiện ra. Tập nào muốn khác thì khai báo lại cùng tên trong tap.js
KhoHinh.them('chu-to','Chữ to giữa hình, mũi tên, số',()=>{
const TB=(s,y,sz,t,a,c='#ffd62e',r=0)=>T(s,W/2,y,W<1000?min(sz,(W-60)/wd(s,1)):sz,c,{k:pop(t,a),r}),TX=(s,x,y,sz,t,a,c='#ffd62e',o={})=>T(s,x,y,sz,c,{k:pop(t,a),...o});
const MTEN=(x,y,k,r=0,c='#ffd62e')=>on(x,y,k,r,()=>D(p('M-20 -52H20V-6H50L0 48L-50 -6H-20z',c,8)));
const nghin=v=>(''+v).replace(/\B(?=(\d{3})+$)/g,'.');
return {TB,TX,MTEN,nghin};
});
// nenNgang: đặt bối cảnh vẽ cho khung ngang (mọi kho hình) vào khung dọc hoặc vuông, phủ kín hình; x là chỗ của bối cảnh muốn thấy ở giữa
function nenNgang(fn,x=640){const w=W,h=H,z=zoomHint,k=max(h/720,w/1280),n=w/k/2;x=min(max(x,n),1280-n);X.save();X.translate(w/2,h/2);X.scale(k,k);X.translate(-x,-360);W=1280;H=720;zoomHint=z*k;try{fn()}finally{W=w;H=h;zoomHint=z;X.restore()}}
// Côn trùng: conTrung('bee',x,y,cỡ,t,{fly:true,expr:'happy',flip:true})
const conTrung=(loai,x,y,s,t,o={})=>{const{_rot=0,_bob=0,...q}=o,d=typeof loai==='string'?{kind:loai}:loai;if(!q.fly&&!d.fly)G(e_(0,0,82,12,K,0,.17),x,y+2,s);on(x,y-_bob*s,s,_rot,()=>D(flatBug(0,0,1,{...d,t:fl(t*12)/12,...q})))};
// --- cảnh: SH('cụm từ mở cảnh',(t,d,q)=>{...},{tuỳ chọn}), xem references/video.md
const SHOTS=[];const SH=(a,fn,o={})=>SHOTS.push({a,fn,...o});
