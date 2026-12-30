// Zombie: một con, đám đông, bóng ở xa
KhoHinh.them('zombie','Zombie: một con, đám đông, bóng ở xa',()=>{
// k từ 900 trở lên trong M()/crowd() luôn là zombie, không cần sửa pdef.
const ZSK=['#9cc07a','#8ab088','#a9bf86','#7fa877','#b3c79a'],ZSH=['#7a6a5a','#5f7a8a','#8a5a4a','#6a7050','#7a6a8a','#a08a5a','#50606a'];
const ZHR=['messy','short','bald','long','undercut','bob','curly','wavy','sidePart','ponytail'];
const zdef=k=>{k=abs(k-900);return{hair:ZHR[(k*7)%10],hairC:['#3a3a30','#4a4038','#6a6a5a','#2a2a26'][k%4],skin:ZSK[(k*3)%5],shirt:ZSH[(k*5)%7],trim:'#4a4a3a',pants:['#3a3a3a','#4a4236','#38424a'][k%3],outfit:['shirt','tee','sweater','blouse','suit','tee'][k%6],build:['normal','slim','normal','stout','slim'][k%5],face:['oval','square','round'][k%3],details:k%2?['patch']:[],seed:k+3,_z:k+1}};
// lớp phủ: quầng mắt, miệng há răng cưa, vết khâu, áo rách, hai tay đưa ra trước
function zov(d,o){const k=d._z,y=0,e=o.zt!==0;return `<g transform="scale(${o.flip?-1:1} 1)"><g transform="translate(0 ${FLAT.headY(d)}) rotate(${o.tilt||0} 0 96)">`+
 e_(-14,y+14,29,31,d.skin,0)+e_(46,y+14,29,31,d.skin,0)+e_(-14,y+14,30,25,'#4a5a44',0,.5)+e_(46,y+14,30,25,'#4a5a44',0,.5)+c_(-14,y+14,15,k%3?'#fff6b0':'#ffe0d0',4)+c_(46,y+14,k%2?15:11,k%3?'#fff6b0':'#ffe0d0',4)+c_(-10,y+15,4.5,K,0)+c_(49,y+13,4.5,K,0)+
 (o.zm===0?l(`M-10 ${y+58}Q16 ${y+50} 42 ${y+60}`,6):p(`M-14 ${y+46}Q16 ${y+36} 48 ${y+48}Q50 ${y+82} 18 ${y+84}Q-12 ${y+82} -14 ${y+46}z`,'#4a1a20',6)+f(`M-6 ${y+47}L2 ${y+59}L10 ${y+45}L18 ${y+59}L26 ${y+45}L33 ${y+58}L40 ${y+47}z`,'#efe8c0')+f(`M2 ${y+82}L9 ${y+70}L16 ${y+83}L24 ${y+70}L31 ${y+81}z`,'#efe8c0'))+
 (k%3===0?l(`M-66 ${y-26}L-34 ${y-44}M-60 ${y-42}l10 16M-48 ${y-48}l10 16`,4.5):k%3===1?l(`M62 ${y+34}l22 20M66 ${y+48}l14 -12`,4.5):e_(-58,y+42,15,11,'#6f8f5a',4))+'</g>'+
 f('M-66 -60l14 20l10 -22l12 26l14 -20l6 24H-70z','#26241e',.5)+f('M-40 -146l22 8l-12 12l20 10l-34 0z','#26241e',.45)+
 (e?FLAT.hand(104,-150+(k%2)*16,d.skin,20,false,1.25)+FLAT.hand(74,-112-(k%2)*14,d.skin,-10,false,1.25):'')+'</g>'}
const zom=(k,x,y,s,t,o={})=>C(zdef(900+k),x,y,s,t,{expr:'normal',tilt:o.flip?-7:7,...o});
// a: 'lech' (mặc định, đi lảo đảo) | idle | run | still ; o.fn như crowd() ; o.v: trôi ngang px/giây
function Zs(rows,t,o={}){const{a='lech',fn,v=0,...q}=o;if(a!=='lech')return crowd(false,rows,t,{k0:900,ex:'normal',a,fn,...q});crowd(false,rows,t,{k0:900,ex:'normal',a:'still',...q,fn:(i,k,x,y,s)=>{const h=rn(k),w=t*(2.6+h*1.6)+h*9,r=fn?fn(i,k,x,y,s):[x,y];return r&&[r[0]+sin(w)*10*s+v*t,r[1],{_rot:7*sin(w)+(q.flip?-4:4),_bob:abs(sin(w))*9,...(r[2]||{})}]}})}
// bóng đen đám zombie ở xa (rất nhẹ, cho hàng nghìn con): n con trên dải y, x0..x1
function zxa(t,y,x0,x1,n,s,c='#2c3a34'){X.fillStyle=c;for(let i=0;i<n;i++){const h=rn(i+7),x=x0+(x1-x0)*((i+.5)/n)+(h-.5)*20*s,b=3*s*sin(t*(2+h*2)+i),yy=y+(rn(i+91)-.5)*16*s;X.save();X.translate(x,yy);X.rotate(.09*sin(t*2+i*2));X.beginPath();X.arc(0,-34*s-b,9*s,0,7);X.fill();X.beginPath();X.moveTo(-9*s,0);X.lineTo(-7*s,-27*s-b);X.lineTo(8*s,-27*s-b);X.lineTo(9*s,0);X.fill();X.fillRect(4*s,-25*s-b,16*s,4*s);X.restore()}}
return {
 ZSK,ZSH,ZHR,zdef,zov,zom,Zs,zxa};
});
