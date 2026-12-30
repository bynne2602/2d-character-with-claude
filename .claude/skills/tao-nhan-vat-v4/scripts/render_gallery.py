"""Vẽ bộ nhân vật mẫu theo thể loại, để chọn vai và tham khảo.

    python render_gallery.py [dan-nhan-vat.json] -o out/nhan-vat [--nhom hoc-duong,co-tich]

Ra mỗi thể loại một ảnh <mã>.png, ảnh tổng tat-ca.png và bang-bieu-cam.png. Mặc định dùng examples/dan-nhan-vat.json.
Lấy khai báo của một vai: tìm theo tên hoặc id trong file json, chép phần "def".
"""
import argparse, base64, json, sys
from pathlib import Path

GOC = Path(__file__).resolve().parents[1]
JS = r"""
const INKC='#17120f', esc=s=>s.replace(/&/g,'&amp;');
const bad=ALL.flatMap(g=>g.vai.flatMap(v=>(v.bug?BUG.check(v.bug):FLAT.check({...v.def,...(v.pose?{pose:v.pose}:{})})).map(m=>v.name+' · '+m)));
if(bad.length)throw new Error('KHAI BÁO SAI\n  '+bad.join('\n  '));
const txt=(s,x,y,sz,w,c=INKC,an='middle')=>`<text x="${x}" y="${y}" font-size="${sz}" font-weight="${w}" fill="${c}" text-anchor="${an}">${esc(s)}</text>`;
const nv=(v,x,y,s,o={})=>v.bug?flatBug(x,y,s*(v.bug.kind==="scorpion"?.95:1.1),{...v.bug,expr:'happy',t:1}):flatChar(x,y,s,{...v.def,t:1,blink:false,...(v.pose?{pose:v.pose}:{}),...o});
const svg=(id,w,h,q)=>{const d=document.createElement('div');d.id=id;d.style.width=w+'px';d.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" font-family="BL">${q}</svg>`;document.body.append(d)};
const toi=c=>{const v=parseInt(c.slice(1),16);return (v>>16)*.3+(v>>8&255)*.59+(v&255)*.11<110};
for(const g of ALL){const cot=6,n=g.vai.length,hang=Math.ceil(n/cot),W=1500,o=240,cao=g.vai[0].bug?300:448;let q=`<rect width="${W}" height="${90+hang*cao}" fill="${g.nen}"/>`;
 q+=txt(g.nhom,34,60,40,800,toi(g.nen)?'#fff':INKC,'start');
 for(let r=0;r<hang;r++)q+=`<rect y="${90+r*cao+cao-104}" width="${W}" height="104" fill="${g.san}"/><path d="M0 ${90+r*cao+cao-104}H${W}" stroke="${INKC}" stroke-width="5"/>`;
 g.vai.forEach((v,i)=>{const x=150+(i%cot)*o,y=90+(i/cot|0)*cao+cao-86;q+=`<ellipse cx="${x}" cy="${y+2}" rx="62" ry="9" fill="${INKC}" opacity=".18"/>`+nv(v,x,y,.66)+txt(v.name,x,y+42,25,800,toi(g.san)?'#fff':INKC)+(v.look?txt(v.look,x,y+68,19,600,toi(g.san)?'#fff':INKC):'')});
 svg(g.ma,W,90+hang*cao,q)}
// ảnh tổng: mọi vai đứng thành hàng
{const P=ALL.flatMap(g=>g.vai).filter(v=>!v.bug),B=ALL.flatMap(g=>g.vai).filter(v=>v.bug),c=15,W=1800,hg=Math.ceil(P.length/c),H=70+hg*200+170;let q=`<rect width="${W}" height="${H}" fill="#f7d774"/><rect y="${H-250}" width="${W}" height="250" fill="#e8b84a"/>`;
 // trộn thể loại để hàng nào cũng nhiều màu; xếp so le như ảnh chụp tập thể
 const Q=P.map((v,i)=>P[(i*13)%P.length]);
 Q.forEach((v,i)=>{const r=i/c|0;q+=nv(v,78+(i%c)*114+(r%2)*46,250+r*200,.47)});
 B.forEach((v,i)=>q+=nv(v,100+i*146,H-22,.42));svg('tat-ca',W,H,q)}
// một vai, mọi biểu cảm và động tác
{const v=ALL[0].vai[0],E=['normal','happy','angry','sad','surprised','scared','suspicious','disgust','smug','cry','tired','squeeze'],N=['Bình thường','Vui','Giận','Buồn','Ngạc nhiên','Sợ','Nghi ngờ','Ghê','Đắc ý','Khóc','Mệt','Nhắm tịt'],A=['wave','point','think','cheer','facepalm','coverEyes','clap','shrug','stop','lantern','magnifier','hips'],M=['Vẫy tay','Chỉ','Nghĩ','Ăn mừng','Úp mặt','Che mắt','Vỗ tay','Nhún vai','Ngăn lại','Xách đèn','Soi kính','Chống nạnh'],X={facepalm:'tired',coverEyes:'scared',cheer:'happy',wave:'happy',clap:'happy',hips:'angry',stop:'angry',think:'suspicious'};
 let q='<rect width="1500" height="900" fill="#f6f4ee"/>'+txt('Một nhân vật, nhiều biểu cảm và động tác',34,56,36,800,INKC,'start');
 E.forEach((e,i)=>{const x=66+i*124.5;q+=flatChar(x,290,.45,{...v.def,expr:e,t:1,blink:false})+txt(N[i],x+4,322,18,700)});
 A.forEach((a,i)=>{const x=135+(i%6)*245,y=580+(i/6|0)*280;q+=flatChar(x,y,.52,{...v.def,expr:X[a]||'normal',pose:a,t:1,blink:false})+txt(M[i],x,y+32,20,700)});svg('bang-bieu-cam',1500,900,q)}
"""


def main():
    a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    a.add_argument('file', nargs='?', default=GOC / 'examples' / 'dan-nhan-vat.json'); a.add_argument('-o', default='out/nhan-vat'); a.add_argument('--nhom')
    a = a.parse_args(); D = json.loads(Path(a.file).read_text(encoding='utf-8-sig')); o = Path(a.o); o.mkdir(parents=True, exist_ok=True)
    chon = a.nhom.split(',') if a.nhom else [g['ma'] for g in D] + ['tat-ca', 'bang-bieu-cam']
    from playwright.sync_api import sync_playwright
    with sync_playwright() as pw:
        b = None
        for kw in ({}, {'channel': 'msedge'}, {'channel': 'chrome'}):
            try: b = pw.chromium.launch(**kw); break
            except Exception: continue
        if not b: sys.exit('Không mở được trình duyệt: chạy "python -m playwright install chromium"')
        p = b.new_page(viewport={'width': 1800, 'height': 900}, device_scale_factor=1.2); loi = []
        p.on('pageerror', lambda e: loi.append(str(e))); p.on('console', lambda m: loi.append(m.text) if m.type in ('error', 'warning') else None)

        f = base64.b64encode((GOC / 'video' / 'web' / 'baloo.ttf').read_bytes()).decode()
        p.set_content(f'<style>@font-face{{font-family:BL;src:url(data:font/ttf;base64,{f});font-weight:400 800}}body{{margin:0;font-family:BL}}svg{{display:block}}</style><p style="font:800 9px BL">.</p>')
        for e in ('pegflat.js', 'flatbug.js'): p.add_script_tag(path=GOC / 'engine' / e)
        try: p.add_script_tag(content='const ALL=' + json.dumps(D, ensure_ascii=False) + ';' + JS)
        except Exception as e: loi.append(str(e))
        if loi: sys.exit('\n'.join(loi))
        p.evaluate('document.fonts.ready')
        for m in chon: p.locator(f'#{m}').screenshot(path=o / f'{m}.png'); print(o / f'{m}.png')
        b.close()


if __name__ == '__main__': main()
