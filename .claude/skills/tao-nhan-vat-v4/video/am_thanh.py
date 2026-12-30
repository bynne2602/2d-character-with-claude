"""Tiếng động tổng hợp (không dùng file có bản quyền). Mỗi hàm trả về một mảng 44,1 kHz; LV là độ to mặc định.
Thêm tiếng mới: viết hàm trả về mảng rồi thêm một dòng vào LV. Muốn dùng file có sẵn thì bỏ vào thư mục tieng/ của dự án."""
import numpy as np
from scipy.signal import butter, sosfilt

SR = 44100
R = np.random.default_rng(3)

def bp(x,a,b,o=2): return sosfilt(butter(o,[a,b],'band',fs=SR,output='sos'),x)
def lp(x,b): return sosfilt(butter(2,b,'low',fs=SR,output='sos'),x)
def tt(d): return np.arange(int(d*SR))/SR
def nz(d): return R.standard_normal(int(d*SR))
def thunder():
    t=tt(3.2);x=lp(nz(3.2),160)*4*np.exp(-t*1.2)*(1+.6*np.sin(t*9)*np.exp(-t))+bp(nz(3.2),300,2500)*.5*np.exp(-t*9);return x*np.minimum(1,t/.01)
def whistle():
    t=tt(.75);f=2500+60*np.sign(np.sin(2*np.pi*32*t));p=2*np.pi*np.cumsum(f)/SR;return (np.sin(p)*.6+.12*bp(nz(.75),2000,4000))*np.minimum(1,t/.02)*np.minimum(1,(.75-t)/.08)*(1+.35*np.sin(2*np.pi*32*t))
def whoosh():
    d=.6;t=tt(d);return bp(nz(d),400,2600)*np.sin(np.pi*t/d)**2
def rewind():
    d=1.3;t=tt(d);f=900+700*np.sin(2*np.pi*11*t)+600*t;return (.35*np.sin(2*np.pi*np.cumsum(f)/SR)+.4*bp(nz(d),1500,5000)*(np.sin(2*np.pi*14*t)>0))*np.minimum(1,t/.05)*np.minimum(1,(d-t)/.1)
def heli():
    d=2.4;t=tt(d);e=np.exp(-((t*13)%1)*5);return lp(nz(d),420)*3*e*np.sin(np.pi*t/d)
def snore():
    d=2.6;t=tt(d);o=0
    for a in (0,1.3):
        u=np.clip((t-a)/.85,0,1);env=np.sin(np.pi*u)**1.2;o=o+env*bp(nz(d),90,700)*(.5+.5*np.sign(np.sin(2*np.pi*(27+6*u)*t)))
    return o
def thud():
    t=tt(.45);return np.sin(2*np.pi*(90*t-60*t*t))*np.exp(-t*11)+.3*lp(nz(.45),500)*np.exp(-t*20)
def clink():
    t=tt(1.0);o=0
    for a,f in((0,2100),(.13,2650),(.27,1900),(.42,2400)):
        u=np.maximum(0,t-a);o=o+(t>=a)*np.exp(-u*16)*(np.sin(2*np.pi*f*u)+.5*np.sin(2*np.pi*f*2.76*u))
    return o*.5
def cheer():
    d=2.8;t=tt(d);o=bp(nz(d),500,2600)*.5
    for i in range(22):
        f=R.uniform(280,700);o=o+.07*np.sin(2*np.pi*np.cumsum(f*(1+.12*np.sin(2*np.pi*R.uniform(1,4)*t+i)))/SR)
    return o*np.minimum(1,t/.3)*np.minimum(1,(d-t)/1.2)
def rumble():
    d=3.4;t=tt(d);return lp(nz(d),110)*(1+.4*np.sin(2*np.pi*1.7*t))*np.minimum(1,t/.8)*np.minimum(1,(d-t)/1.0)
def tick():
    t=tt(.12);return np.sin(2*np.pi*1500*t)*np.exp(-t*60)+.3*nz(.12)*np.exp(-t*160)
def strike():
    d=.8;t=tt(d);return bp(nz(d),1800,8000)*(np.exp(-((t-.12)/.07)**2)+.55*np.exp(-np.maximum(0,t-.2)*6)*(t>.2))
def fire():
    d=2.6;t=tt(d);x=lp(nz(d),420)*2.2;c=np.zeros(len(t));c[R.integers(0,len(t)-1,45)]=R.uniform(.4,1,45)*8;return (x+bp(np.convolve(c,np.exp(-np.arange(300)/40),'same'),600,6000)*.6)*np.minimum(1,t/.25)*np.minimum(1,(d-t)/1.2)
def wind():
    d=3.6;t=tt(d);x=bp(nz(d),200,900)*(1+.6*np.sin(2*np.pi*.6*t));return x*np.sin(np.pi*t/d)
def water():
    d=1.3;t=tt(d);return (bp(nz(d),350,3500)*np.exp(-t*4.5)+1.2*lp(nz(d),300)*np.exp(-t*9))*np.minimum(1,t/.01)
def hiss():
    d=1.4;t=tt(d);return bp(nz(d),2500,9000)*np.exp(-t*2.6)*np.minimum(1,t/.03)
def crack():
    d=.7;t=tt(d);o=0
    for a,g in((0,1),(.09,.5),(.15,.8),(.31,.4)): u=np.maximum(0,t-a);o=o+(t>=a)*g*np.exp(-u*45)*bp(nz(d),600,6000)
    return o
def alarm():
    d=2.4;t=tt(d);return (np.sin(2*np.pi*1900*t)+.4*np.sin(2*np.pi*3800*t))*(((t*8)%1<.55)&((t%.8)<.5))*np.minimum(1,(d-t)/.4)
def off():
    d=.7;t=tt(d);f=420*np.exp(-t*3.2)+40;return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*3.5)*np.minimum(1,t/.01)
def beep():
    d=.62;t=tt(d);o=0
    for a,f in((0,880),(.16,1175),(.32,1480)): u=np.maximum(0,t-a);o=o+(t>=a)*(u<.12)*np.sin(2*np.pi*f*u)*np.sin(np.pi*np.minimum(1,u/.12))
    return o
def kettle():
    d=1.9;t=tt(d);f=1250+650*np.minimum(1,t/.9)+35*np.sin(2*np.pi*6*t);return (np.sin(2*np.pi*np.cumsum(f)/SR)+.25*bp(nz(d),1500,5000))*np.minimum(1,t/.35)*np.minimum(1,(d-t)/.4)
def surf():
    d=4.0;t=tt(d);return bp(nz(d),250,2600)*(np.sin(np.pi*np.minimum(1,t/2.2))*(t<2.2)+.55*np.clip((t-1.6)/.8,0,1)*np.minimum(1,(d-t)/1.4))
def rainfx():
    d=3.2;t=tt(d);return bp(nz(d),1200,8000)*np.minimum(1,t/.4)*np.minimum(1,(d-t)/1.4)
def caw():
    d=1.5;t=tt(d);o=0
    for a in (0,.5,1.0):
        u=np.clip((t-a)/.36,0,1);f=560-120*u;q=np.sign(np.sin(2*np.pi*np.cumsum(f)/SR));o=o+np.sin(np.pi*u)**.6*(q*.6+.5*nz(d))
    return bp(o,700,2800)
def tit():
    d=.42;t=tt(d);o=0
    for a in (0,.16): u=t-a;o=o+((u>=0)&(u<.09))*np.sin(2*np.pi*3900*t)
    return o
def wh(d,f0=3400):
    t=tt(d);f=f0+200*np.minimum(1,t/.06)+40*np.sin(2*np.pi*7*t);return (np.sin(2*np.pi*np.cumsum(f)/SR)+.18*bp(nz(d),2500,6000))*np.minimum(1,t/.03)*np.minimum(1,(d-t)/.07)
def coi3(): return np.concatenate([np.concatenate([wh(.55),np.zeros(int(.12*SR))]) for _ in range(3)])
def chiu():
    d=.75;t=tt(d);f=700+4200*np.exp(-t*11);x=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*6);y=x.copy();k=int(.09*SR);y[k:]+=.35*x[:-k];return y*np.minimum(1,t/.003)
def hit():
    d=1.8;t=tt(d);return (np.sin(2*np.pi*(62*t+9*np.exp(-t*9)))+.4*np.sin(2*np.pi*93*t))*np.exp(-t*2.4)*np.minimum(1,t/.006)
def twt(kind,d=.7):
    t=tt(d);n=[3,5,4,7][kind%4];o=0;b=[3300,4100,2900,3800][kind%4]
    for i in range(n):
        L=d/n*.7;u=(t-i*d/n)/L;m=(u>=0)&(u<1);f=b+[600,-500,900,300][(i+kind)%4]*np.clip(u,0,1);o=o+m*np.sin(np.pi*np.clip(u,0,1))*np.sin(2*np.pi*np.cumsum(f)/SR)
    return o
def chim1(): return twt(0)
def chimN():
    d=5.6;o=np.zeros(int(d*SR))
    for i in range(26):
        x=twt(int(R.integers(4)),R.uniform(.45,.9))*R.uniform(.25,1);a=int(min(4.6,i*.17+R.uniform(0,.3))*SR);o[a:a+len(x)]+=x[:len(o)-a]
    t=tt(d);return o*np.minimum(1,(d-t)/1.3)
def oe():
    # tiếng em bé khóc: 3 nhịp 'oe', cao độ vồng lên rồi rơi, lọc qua 3 vùng cộng hưởng
    d=2.5;t=tt(d);o=0
    for a,L,g in((0,.62,.8),(.82,.68,1),(1.68,.72,.85)):
        u=np.clip((t-a)/L,0,1);f=430+130*np.sin(np.pi*u**.7)-60*u+9*np.sin(2*np.pi*7*t);p=2*np.pi*np.cumsum(f)/SR
        x=sum(np.sin(p*k)/k**.8 for k in range(1,12))+.12*nz(d)
        w=np.clip(u*2.5,0,1);x=(1-w)*bp(x,350,900)+w*(bp(x,800,1500)+.7*bp(x,2300,3600)+.3*bp(x,350,800))
        o=o+g*x*np.sin(np.pi*u)**.55*((u>0)&(u<1))
    return o
def gay():
    # gà gáy: 3 tiếng ngắn rồi một tiếng kéo dài
    d=2.3;t=tt(d);o=0
    for a,L,f0,f1 in((0,.2,520,640),(.27,.2,640,760),(.52,.3,760,900),(.88,1.25,960,620)):
        u=np.clip((t-a)/L,0,1);f=f0+(f1-f0)*u**(1.6 if L>1 else 1)+14*np.sin(2*np.pi*24*t);p=2*np.pi*np.cumsum(f)/SR
        x=sum(np.sin(p*k)/k**.75 for k in range(1,9))+.18*nz(d);o=o+x*np.sin(np.pi*np.clip(u,0,1))**.45*((u>0)&(u<1))
    return bp(o,600,4200)
def ding():
    d=1.5;t=tt(d);o=0
    for a,f in((0,1318),(.38,1046)): u=np.maximum(0,t-a);o=o+(t>=a)*np.exp(-u*4.5)*(np.sin(2*np.pi*f*u)+.3*np.sin(2*np.pi*f*2*u))
    return o
def knock():
    d=.8;t=tt(d);o=0
    for a in(0,.2,.4): u=np.maximum(0,t-a);o=o+(t>=a)*np.exp(-u*38)*(np.sin(2*np.pi*190*u)+.5*np.sin(2*np.pi*410*u)+.2*nz(d))
    return o
def vo():
    d=1.1;t=tt(d);o=1.2*np.exp(-t*30)*bp(nz(d),300,5000)
    for i in range(14):
        a=R.uniform(.02,.6);f=R.uniform(1700,4600);u=np.maximum(0,t-a);o=o+(t>=a)*np.exp(-u*24)*np.sin(2*np.pi*f*u)*R.uniform(.15,.5)
    return o
def coixa():
    # tiếng còi nghe từ dưới cát: hai hồi, bị lọc trầm
    x=np.concatenate([wh(.5),np.zeros(int(.25*SR)),wh(.75)]);return sosfilt(butter(1,1500,'low',fs=SR,output='sos'),x)
def boong():
    # gõ vào bồn sắt
    d=1.6;t=tt(d);o=.5*lp(nz(d),900)*np.exp(-t*40)
    for f,g,k in((196,1,2.6),(311,.6,3.4),(523,.45,5),(784,.25,7),(1190,.15,10)): o=o+g*np.sin(2*np.pi*f*t)*np.exp(-t*k)
    return o*np.minimum(1,t/.003)

# tên: (độ to, nghĩa)
LV = {
    'hiss': (.06, 'xì hơi'),
    'thunder': (.13, 'sấm'),
    'surf': (.07, 'sóng biển'),
    'rainfx': (.05, 'mưa'),
    'whistle': (.05, 'còi trọng tài'),
    'water': (.10, 'nước bắn'),
    'rumble': (.12, 'rung chuyển'),
    'whoosh': (.10, 'vút qua'),
    'rewind': (.11, 'tua ngược'),
    'thud': (.20, 'rơi bịch'),
    'cheer': (.10, 'đám đông reo'),
    'tick': (.08, 'tích tắc'),
    'strike': (.09, 'quẹt diêm'),
    'wind': (.07, 'gió'),
    'crack': (.16, 'gãy, nứt'),
    'off': (.13, 'tắt máy'),
    'beep': (.06, 'bíp'),
    'kettle': (.06, 'ấm sôi'),
    'clink': (.10, 'leng keng'),
    'caw': (.07, 'quạ kêu'),
    'tit': (.06, 'tít tít'),
    'coi3': (.075, 'ba hồi còi'),
    'chiu': (.09, 'tia bắn'),
    'hit': (.17, 'đòn nặng, chốt ý'),
    'chim1': (.055, 'một tiếng chim'),
    'chimN': (.10, 'bầy chim'),
    'gay': (.10, 'gà gáy'),
    'ding': (.06, 'chuông cửa'),
    'knock': (.13, 'gõ cửa'),
    'vo': (.15, 'vỡ kính'),
    'fire': (.05, 'lửa cháy'),
    'oe': (.075, 'em bé khóc'),
    'coixa': (.07, 'còi ở xa'),
    'alarm': (.06, 'báo động'),
    'boong': (.17, 'gõ bồn sắt'),
    'heli': (.10, 'trực thăng'),
    'snore': (.08, 'ngáy'),
}
