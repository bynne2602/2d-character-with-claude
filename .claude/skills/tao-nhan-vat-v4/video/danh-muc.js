// Ảnh danh mục một kho hình: mỗi ô một bối cảnh, hình hoặc nhân vật, kèm tên hàm. Dùng bởi: dung.py kho <tên>
window.danhMuc=k=>{W=1280;H=720;cv.width=1920;cv.height=1080;const o=KhoHinh[k],B=[],V=[];const sach=()=>{X=ctxMain;X.setTransform(SS,0,0,SS,0,0);X.globalAlpha=1;X.globalCompositeOperation='source-over';X.filter='none';SZ='day'};
 for(const[n,v]of Object.entries(o)){if(typeof v==='string'){if(v.startsWith('<'))V.push([n,()=>D(v),'hình'])}
  else if(typeof v==='function'){const a=/^(?:function \w*)?\(?([^)=]*)/.exec(v.toString())[1].replace(/\s/g,''),q=v.toString();
   if(/^t(,o)?$/.test(a)&&!/diem|^nguQ|^luat|^lo17|^chup/.test(n))B.push([n,()=>v(1.4,{})]);
   else if(/^x,y,s,t(,o)?$/.test(a))V.push([n,()=>v(0,0,1,1.4,{}),'gọi (x,y,s,t,o)'])}
  else if(v&&typeof v==='object'&&!Array.isArray(v)&&(v.hair||v.hat)&&v.outfit)V.push([n,()=>C(v,0,0,1,1.4,{}),'khai báo người'])}
 if(o.damDong){const f=o.damDong;B.push(['pdef=damDong (trái: true, phải: false)',()=>{full('#f4ead2');const p=pdef;pdef=f;crowd(true,[[500,20,630,5,.75],[690,0,650,4,.95]],1.4,{});crowd(false,[[500,650,1260,5,.75],[690,640,1280,4,.95]],1.4,{});pdef=p}])}
 if(o.NV)for(const v of Object.values(o.NV))V.push(['NV.'+v.voice,()=>C(v,0,0,1,1.4,{}),'nhân vật']);
 // đo khung thật của hình bằng cách vẽ thử rồi dò điểm ảnh
 const cell=(fn,kind)=>{sach();if(kind==='nen'){X.save();try{fn()}catch(e){X.restore();return null}X.restore();return cv}
  X.setTransform(1,0,0,1,0,0);X.clearRect(0,0,1920,1080);X.save();X.translate(960,700);X.scale(.8,.8);try{fn()}catch(e){X.restore();return null}X.restore();const d=ctxMain.getImageData(0,0,1920,1080).data;let a=1920,b=0,c=1080,e=0;for(let y=0;y<1080;y+=4)for(let x=0;x<1920;x+=4)if(d[(y*1920+x)*4+3]>8){a=Math.min(a,x);b=Math.max(b,x);c=Math.min(c,y);e=Math.max(e,y)}return b>a?[a-6,c-6,b-a+16,e-c+16]:null};
 const R=[];for(const[n,f]of B)R.push([n,f,'nen']);for(const[n,f,g]of V)R.push([n,f,g]);const O=document.createElement('canvas'),g=O.getContext('2d');const W1=400,H1=225,S1=200,H2=190;const ok=[];
 for(const r of R){const z=cell(r[1],r[2]);if(z){const c=document.createElement('canvas');if(r[2]==='nen'){c.width=W1;c.height=H1;c.getContext('2d').drawImage(cv,0,0,W1,H1)}else{const q=Math.min(1.2,184/z[2],150/z[3]);c.width=Math.max(1,z[2]*q);c.height=Math.max(1,z[3]*q);c.getContext('2d').drawImage(cv,z[0],z[1],z[2],z[3],0,0,c.width,c.height)}ok.push([r[0],c,r[2]])}}
 const N=ok.filter(r=>r[2]==='nen'),M=ok.filter(r=>r[2]!=='nen'),h1=Math.ceil(N.length/4)*(H1+26);if(!ok.length)return null;O.width=1600;O.height=50+h1+Math.ceil(M.length/8)*H2+10;g.fillStyle='#fbf7ec';g.fillRect(0,0,O.width,O.height);g.fillStyle='#17120f';g.font='700 26px BL';g.fillText(k+' · '+KhoHinh._[k],12,34);
 N.forEach(([n,c],i)=>{const x=(i%4)*W1,y=50+(i/4|0)*(H1+26);g.drawImage(c,x+2,y,W1-4,H1);g.font='700 17px BL';g.fillText(n,x+8,y+H1+18)});
 M.forEach(([n,c,t],i)=>{const x=(i%8)*S1,y=50+h1+(i/8|0)*H2;g.drawImage(c,x+(S1-c.width)/2,y+(156-c.height)/2);g.font='700 16px BL';g.textAlign='center';g.fillText(n+(t[0]==='g'?' ƒ':t[0]==='k'?' ☺':''),x+S1/2,y+176);g.textAlign='left'});
 return O.toDataURL('image/jpeg',.85)};
