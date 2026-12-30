// Vai mẫu và bảng màu người, tóc dùng cho đám đông
KhoHinh.them('vai-mau','Vai mẫu: trẻ em, ông bà, bác sĩ, trọng tài',()=>{
const KID='#e07a2a',OLD='#22809a';
const TI={build:'child',hair:'spikyUp',hairC:'#3a2114',face:'chubby',eyeSize:1.2,outfit:'tee',shirt:'#f0483e',trim:'#fff3d6',pants:'#2f4a7a',headband:'#ffd23f',seed:4,blush:true};
const NA={build:'child',hair:'bob',hairC:'#1f1a22',face:'round',eyes:'lash',eyeSize:1.15,outfit:'overalls',shirt:'#fff0c2',pants:'#2f9a86',seed:12,blush:true};
const BO={build:'child',hair:'bowl',hairC:'#6b3d1c',face:'chubby',eyeSize:1.05,outfit:'hoodie',shirt:'#f7a832',pants:'#5a4636',marks:['freckles'],seed:23,blush:true,_w:1.16};
const LAM={hat:'safety',hatC:'#f7c832',hair:'crew',hairC:'#d8d4cc',mustache:true,mustacheC:'#cfcac0',face:'square',brows:'thick',marks:['wrinkles'],outfit:'shirt',pattern:'plaid',patternC:'#dfe8f2',shirt:'#4a6a9a',pants:'#3a3f4c',skin:'#e6b48c',seed:31};
const BAY={hair:'bald',hairC:'#eeebe4',brows:'thick',marks:['wrinkles','squareGlasses','browsWhite'],outfit:'shirt',shirt:'#5d7a46',trim:'#42592f',pants:'#4a3a2c',details:['buttons','pocket'],seed:9,_ria:true};
const SAU={hair:'bun',hairC:'#d5d0c8',face:'round',marks:['wrinkles','earring'],outfit:'ao',pattern:'flowers',patternC:'#ffd9e6',shirt:'#a04a78',pants:'#3a2e3a',details:['apron'],skin:'#f2cba8',seed:17};
const TI6={hair:'spikyUp',hairC:'#dcd8d0',face:'chubby',headband:'#ffd23f',marks:['wrinkles'],outfit:'tee',shirt:'#f0483e',trim:'#fff3d6',pants:'#2f4a7a',seed:4,brows:'thick'};
const NA6={hair:'bob',hairC:'#d8d4cc',eyes:'lash',marks:['wrinkles','glasses'],outfit:'overalls',shirt:'#fff0c2',pants:'#2f9a86',seed:12};
const DOC={hair:'sidePart',hairC:'#2a1a14',outfit:'blouse',shirt:'#f6f4ee',pants:'#4a5a78',marks:['glasses'],seed:41};
const REF={hair:'crew',hairC:'#1f1a1c',hat:'cap',hatC:'#2a2a34',outfit:'tee',pattern:'stripes',patternC:'#17120f',shirt:'#f6f4ee',pants:'#22222a',seed:44};
const YOU={hair:'messy',hairC:'#2a1a14',outfit:'tee',shirt:'#5a78c8',pants:'#34384a',seed:51},ATH={hair:'undercut',hairC:'#1f1a1c',build:'slim',outfit:'tee',shirt:'#8a5fd0',pants:'#22222a',headband:'#ffffff',seed:55};
// đám đông: old=true là ông bà, false là trẻ em
function damDong(old,k){const L=old?OS:KS,[a,c]=L[(k*5+((k/9)|0))%L.length];return{hair:a,hairC:old?['#efece6','#d2cec6','#bdb8b0'][k%3]:['#2a1a14','#4a2c18','#1c1614'][k%3],shirt:c,pants:'#33364a',skin:SK[(k*7)%4],outfit:old?['shirt','sweater','shirt'][k%3]:['tee','tee','overalls'][k%3],build:old?(k%4==0?'stout':'normal'):'child',marks:old?(k%3==1?['wrinkles','glasses']:['wrinkles']):[],hat:k%6==5?(old?'nonla':'cap'):undefined,hatC:!old?'#e8483e':undefined,mustache:old&&k%4==2,mustacheC:'#e8e4dc',seed:k}}
return {damDong,KID,OLD,TI,NA,BO,LAM,BAY,SAU,TI6,NA6,DOC,REF,YOU,ATH};
});
