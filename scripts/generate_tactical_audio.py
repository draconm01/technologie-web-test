"""TECHNOLOGIE original sound design V2, deterministic offline PCM.
Original compositions and synthesized Foley: no third-party music or samples.
Regenerate from a checkout with Python 3 (standard library only).
"""
import math, random, wave, hashlib, json, sys
from array import array
from pathlib import Path

R=22050
TAU=math.tau
OUT=Path(__file__).resolve().parents[1]/'assets'/'audio'
OUT.mkdir(parents=True,exist_ok=True)
manifest={}
sin=math.sin
exp=math.exp
def hz(n): return 440*2**((n-69)/12)
def smooth(x):
    x=max(0.,min(1.,x))
    return x*x*(3-2*x)
def shape(t,d,a,r):
    return smooth(t/a)*smooth((d-t)/r)
def buffer(d): return array('f',[0.0])*round(R*d)
def add(dst,src,offset=0,level=1.,wrap=False):
    pos=round(offset*R);n=len(dst)
    for i,x in enumerate(src):
        j=pos+i
        if wrap: j%=n
        elif j>=n: break
        elif j<0: continue
        dst[j]+=x*level
def note(midi,d,kind='keys',gain=1.,seed=''):
    f=hz(midi); N=round(R*d);out=buffer(d)
    rng=random.Random(str(seed)+str(midi)+kind)
    ph=rng.random()*TAU
    for i in range(N):
        t=i/R; p=TAU*f*t
        if kind=='pad':
            e=shape(t,d,min(.60,d*.30),min(.75,d*.35))
            v=.58*sin(p)+.20*sin(p+0.20*sin(TAU*.38*t+ph))+.11*sin(2*p+.08*sin(TAU*.28*t))+.035*sin(3*p)
            v*=.94+.06*sin(TAU*.17*t+ph)
        elif kind=='bass':
            e=shape(t,d,.035,min(.16,d*.35))*exp(-.65*t)
            v=.55*sin(p)+.30*sin(2*p)+.10*sin(3*p)+.035*sin(4*p)
        elif kind=='bell':
            e=shape(t,d,.012,min(.22,d*.40))*exp(-3.1*t)
            v=.56*sin(p+.30*exp(-7*t)*sin(2.01*p))+.19*sin(2*p)*exp(-4*t)+.06*sin(3.01*p)*exp(-6*t)
        else:
            e=shape(t,d,.012,min(.22,d*.35))*exp(-2.2*t)
            v=.62*sin(p+.17*exp(-5*t)*sin(2*p))+.18*sin(2*p)*exp(-3*t)+.077*sin(3*p)*exp(-5*t)+.03*sin(5*p)*exp(-7*t)
        out[i]=gain*e*v
    return out

def band_noise(d,seed,lo=180.,hi=2400.):
    # Broad, soft, band-limited texture without oscillator buzzing.
    rng=random.Random(seed); out=buffer(d)
    a=1-exp(-TAU*hi/R);b=1-exp(-TAU*lo/R)
    lp=hp=0.
    for i in range(len(out)):
        x=rng.uniform(-1.,1.)
        lp+=a*(x-lp);hp+=b*(lp-hp)
        out[i]=lp-hp
    return out

def sweep(d,f0,f1,noise=0.25,seed='sweep',lo=170,hi=3000,attack=.015,release=.14,decay=1.5,partials=(1.,2.,3.),flutter=0.):
    n=band_noise(d,seed,lo,hi);out=buffer(d)
    for i in range(len(out)):
        t=i/R;q=t/d
        p=TAU*(f0*t+(f1-f0)*t*t/(2*d))
        v=.72*sin(p)
        if len(partials)>1:v+=.22*sin(partials[1]*p)*exp(-4*q)
        if len(partials)>2:v+=.075*sin(partials[2]*p)*exp(-6*q)
        amp=shape(t,d,attack,min(release,d*.5))*exp(-decay*q)
        if flutter:amp*=.88+.12*sin(TAU*flutter*t)
        out[i]=amp*((1-noise)*v+noise*n[i]*2.3)
    return out

def breath(d,seed,lo=400,hi=3400,attack=.035,release=.14,decay=1.5):
    out=band_noise(d,seed,lo,hi)
    for i in range(len(out)):
        t=i/R;out[i]*=shape(t,d,attack,min(release,d*.5))*exp(-decay*t/d)
    return out

def echo(dst,delays=((.043,.08),(.092,.06),(.161,.04)),wrap=False):
    dry=array('f',dst)
    for delay,g in delays:add(dst,dry,delay,g,wrap)

def seam(dst,n=round(R*.40)):
    # Equal trajectory at the loop join, without an audible silence or fade to zero.
    # A short overlap is blended into the start; the last sample joins the new first sample.
    tail=array('f',dst[-n:])
    for i in range(n):
        k=smooth(i/(n-1))
        dst[i]=tail[i]*(1-k)+dst[i]*k
    # Match the end to the first value over 60ms, retaining texture variation.
    m=round(R*.060);delta=dst[0]-dst[-1]
    for i in range(m):dst[len(dst)-m+i]+=delta*smooth(i/(m-1))

def write(name,dst,peak,loop=False):
    if loop:seam(dst)
    else:
        n=min(round(.018*R),len(dst)//4)
        for i in range(n):
            s=smooth(i/max(1,n-1));dst[i]*=s;dst[-1-i]*=s
    mx=max(abs(x) for x in dst) or 1
    # Gentle compression of the largest transients; no clipping or peak overshoot.
    scal=peak/math.tanh(1.20)
    vals=array('h',(round(math.tanh(1.20*x/mx)*scal*32767) for x in dst))
    if loop:
        # Rotate a continuous cycle to a near-zero crossing. This avoids endpoint
        # resampling artifacts in browsers even when the unrotated values match.
        pivot=min(range(1,min(round(.10*R),len(vals))),key=lambda i:abs(vals[i-1])+abs(vals[i]))
        vals=vals[pivot:]+vals[:pivot]
        # Three-millisecond edge taper prevents resampler ringing/clicks at the
        # join without the old half-second dip in every six-second ambience.
        guard=round(.003*R)
        for i in range(guard):
            gain=smooth(i/(guard-1))
            vals[i]=round(vals[i]*gain)
            vals[-1-i]=round(vals[-1-i]*gain)
    if sys.byteorder!='little':vals.byteswap()
    p=OUT/(name+'.wav')
    with wave.open(str(p),'wb') as w:
        w.setparams((1,2,R,len(dst),'NONE','not compressed'));w.writeframes(vals.tobytes())
    manifest[name]={'file':p.name,'seconds':len(dst)/R,'sha256':hashlib.sha256(p.read_bytes()).hexdigest(),'bytes':p.stat().st_size,'peak':peak,'loop':loop}
    print(name,round(len(dst)/R,2),flush=True)

# Targeted regeneration keeps all non-ambience files byte-for-byte unchanged.
if '--ambience-only' in sys.argv:
    from worship_ambiences import CONFIG, NAMES, render_worship
    p=OUT/'manifest.json'
    original=json.loads(p.read_text(encoding='utf-8-sig'))
    selected=sys.argv[sys.argv.index('--ambience-only')+1:] or NAMES
    assert all(x in NAMES for x in selected)
    for name in selected:
        write('amb_'+name,render_worship(name),.56,True)
        manifest['amb_'+name].update({'title':CONFIG[name]['title'],'bpm':CONFIG[name]['bpm'],'style':'original instrumental praise / martial cinematic','instruments':['piano','guitar','violin','strings','brass','bass','percussion']})
    original['assets'].update(manifest)
    original['origin']='Original procedural audio; original instrumental praise ambiences; no external media.'
    p.write_text(json.dumps(original,indent=2)+'\n',encoding='utf-8')
    sys.exit(0)
# Musical sound design: original shared harmonic language, with distinct arrangements.
# Short melodic fragments are deliberately sparse; each composition has a 16-bar form.
CHORDS=[
 (45,57,60,64,67),(41,53,57,60,64),(48,55,59,64,67),(43,55,57,62,69),
 (45,57,60,64,71),(38,50,53,57,60),(41,53,57,60,67),(43,55,59,62,65),
 (45,57,60,64,67),(48,55,60,64,71),(41,53,57,60,64),(40,52,55,59,62),
 (38,50,53,57,64),(41,53,57,60,67),(43,55,59,62,69),(45,57,60,64,71)]
MOTIFS={
 'menu':{0:[(0.5,72),(2.0,76)],2:[(.75,74),(2.75,71)],4:[(.25,76),(1.75,79),(3,74)],6:[(1,72),(2.5,69)],8:[(.5,76),(1.75,72)],10:[(.75,74),(2.5,77)],12:[(.5,72),(2,76)],14:[(.75,71),(2.5,69)]},
 'strategy':{0:[(1.5,72)],3:[(.5,74)],5:[(2.5,69)],7:[(1,74)],8:[(2,76)],11:[(.75,71)],13:[(2,72)],15:[(1.5,69)]},
 'combat':{0:[(.5,69),(1.5,72),(3,76)],2:[(.75,71),(2.0,74)],4:[(0,76),(1.75,72),(3.25,74)],6:[(.5,72),(2.5,69)],8:[(.5,76),(1.5,79),(3,76)],10:[(.75,77),(2.5,72)],12:[(0,69),(1.5,72),(3.0,76)],14:[(.5,74),(2.25,71)]}}
def percussion(dst,when,kind,seed,level,wrap=True):
    if kind=='kick':
        x=sweep(.24,105,46,.04,seed,70,900,.004,.09,3.8,(1,1.98,2.95))
    elif kind=='rim':
        x=breath(.16,seed,750,3800,.007,.08,4.0)
        add(x,sweep(.10,570,330,.18,seed+'t',600,3100,.003,.055,4),0,.20)
    else:
        x=breath(.10,seed,1100,5200,.005,.06,4.0)
    add(dst,x,when,level,wrap)
def music(mode,bpm):
    beat=60/bpm;bar=beat*4;dst=buffer(bar*16)
    for b,chord in enumerate(CHORDS):
        start=b*bar
        # Overlapping, rounded pads and moving harmonic voices.
        for j,n in enumerate(chord[1:]):
            add(dst,note(n,bar+beat*.38,'pad',(.13,.10,.095,.07)[j],f'{mode}{b}{j}'),start-beat*.19,1,True)
        density={'menu':.075,'strategy':.048,'combat':.110}[mode]
        bassbeats=[0,2.5] if mode!='combat' else [0,1.5,2.5,3.5]
        for j,q in enumerate(bassbeats):
            n=chord[0]+(12 if j==len(bassbeats)-1 and b%4==3 else 0)
            add(dst,note(n,beat*(1.55 if mode!='combat' else .76),'bass',.15 if mode=='combat' else .10,f'{b}'),start+q*beat,1,True)
        pattern=[.5,1.75,3.25] if mode=='menu' else [1.25,3.] if mode=='strategy' else [.25,.75,1.5,2.25,2.75,3.5]
        for j,q in enumerate(pattern):
            n=chord[1+(j+b)%4]+(12 if j%3==2 else 0)
            add(dst,note(n,beat*1.35,'keys',density,f'{mode}{b}{j}'),start+q*beat,1,True)
        for j,(q,n) in enumerate(MOTIFS[mode].get(b,[])):
            add(dst,note(n,beat*2.35,'bell' if mode=='menu' else 'keys',.11 if mode!='strategy' else .075,f'{b}{j}'),start+q*beat,1,True)
        if mode=='combat':
            for q in (0,2.,3.5):percussion(dst,start+q*beat,'kick',f'k{b}{q}',.14)
            for q in (1,3):percussion(dst,start+q*beat,'rim',f'r{b}{q}',.14)
            for q in (.5,1.5,2.5,3.5):percussion(dst,start+q*beat,'hat',f'h{b}{q}',.045)
        elif mode=='menu' and b>=4:
            percussion(dst,start,'kick',f'm{b}',.065)
            percussion(dst,start+2.5*beat,'hat',f'mh{b}',.033)
        elif mode=='strategy' and b%2==0:
            percussion(dst,start+2*beat,'hat',f'sh{b}',.021)
    echo(dst,((.047,.07),(.113,.06),(.201,.045),(.313,.027)),True)
    write('music_'+mode,dst,.60,True)
music('menu',94);music('strategy',82);music('combat',116)

# Original Christian-praise-inspired instrumentals, heroic rhythmic orchestration.
# Seven independent tracks, no organs or voices, no third-party musical material.
from worship_ambiences import CONFIG, NAMES, render_worship
for name in NAMES:
    write('amb_'+name,render_worship(name),.56,True)
    manifest['amb_'+name].update({'title':CONFIG[name]['title'],'bpm':CONFIG[name]['bpm'],'style':'original instrumental praise / martial cinematic','instruments':['piano','guitar','violin','strings','brass','bass','percussion']})
# Foley/transients: short layered surfaces, energy, mechanical confirmations and musical alerts.
def foley(name,d,style,variant=0):
    dst=buffer(d)
    if style=='button':
        add(dst,breath(.07,name,850,3900,.004,.045,4),0,.32)
        add(dst,note(76+variant, min(.12,d),'keys',.35,name),0)
    elif style=='card':
        add(dst,breath(d*.86,name,520,4900,.023,.12,1),.01,.70)
        add(dst,breath(.09,name+'edge',900,5400,.006,.05,4),d*.55,.26)
        add(dst,sweep(.17,330+variant*45,210,.35,name+'surface',300,1700,.012,.09,3),d*.31,.22)
    elif style=='deploy':
        add(dst,sweep(d*.8,180+variant*40,90,.52,name,140,1700,.014,.14,2),.01,.72)
        for k,pos in enumerate((.05,.14,.23)):
            add(dst,breath(.10,name+str(k),650,3500,.005,.06,3),pos,.24/(1+k*.2))
        add(dst,note(48+variant*4,.33,'bass',.34,name),.03)
    elif style=='attack':
        add(dst,breath(d*.72,name,440,3800,.018,.14,1.4),0,.55)
        add(dst,sweep(d*.64,660+variant*120,170+variant*35,.36,name+'energy',250,3500,.009,.12,2.6,(1,1.98,2.95)),.018,.62)
        add(dst,sweep(.20,200,75,.38,name+'body',130,1200,.008,.09,2.9),.09,.34)
    elif style=='impact':
        add(dst,sweep(d*.73,124+variant*27,62,.32,name,95,1600,.006,.13,3.5),0,.70)
        add(dst,breath(d*.64,name+'crush',210,3700,.004,.11,3.4),.01,.58)
        add(dst,note(43+variant*2,.24,'bass',.32,name),.016)
    elif style=='destroy':
        add(dst,sweep(.43,180,60,.55,name,140,2800,.006,.15,2.0),0,.68)
        for k,q in enumerate((.035,.10,.17,.27,.39,.48)):
            add(dst,breath(.15,name+str(k),400+k*120,3700,.007,.085,2.9),q,.38/(1+k*.32))
        add(dst,breath(.42,name+'tail',240,1500,.06,.22,1),.22,.23)
    elif style=='shield':
        add(dst,sweep(.42,340,750,.21,name,400,2800,.025,.18,1.3,(1,1.49,2.01)),.015,.48)
        for j,n in enumerate((64,71,76)):add(dst,note(n,.40,'bell',.18,name),.035+j*.045)
        add(dst,breath(.19,name+'air',720,3600,.03,.10,2),.05,.25)
    else:
        raise ValueError(style)
    echo(dst,((.034,.075),(.074,.042)),False)
    write(name,dst,.55 if style=='card' else .64 if style=='destroy' else .70 if style in ('impact','attack','deploy') else .61)

for name,d,style,v in [
 ('click',.115,'button',0),('draw',.40,'card',0),('draw2',.42,'card',2),
 ('deploy',.48,'deploy',0),('install',.61,'deploy',2),
 ('attack',.46,'attack',0),('attack2',.47,'attack',1),
 ('impact',.42,'impact',0),('impact2',.44,'impact',1),
 ('shield',.61,'shield',0),('destroy',.79,'destroy',0)
]:foley(name,d,style,v)

def signal(name,notes,d,spacing=.105,instrument='bell',level=.62,down=False,air=False):
    dst=buffer(d)
    for j,n in enumerate(notes):
        pos=j*spacing
        add(dst,note(n,min(.72,d-pos),instrument,.52/(1+j*.12),name),pos)
        if air:add(dst,breath(min(.24,d-pos),name+str(j),580,2800,.035,.09,1.7),pos,.09)
    echo(dst,((.047,.10),(.104,.065)),False)
    write(name,dst,level)
# Each cue is purposeful, short and restrained. Turns, energy and errors remain distinguishable.
for name,notes,d,spacing,inst,lev,air in [
 ('select',(69,76),.22,.075,'keys',.60,False),
 ('select2',(71,77),.23,.075,'keys',.60,False),
 ('cancel',(72,65),.23,.085,'keys',.58,False),
 ('tech',(57,64,71,76),.79,.105,'bell',.66,True),
 ('ping',(76,81),.34,.10,'bell',.59,False),
 ('strike',(72,64,48),.64,.11,'keys',.68,True),
 ('heal',(60,64,69,76),.85,.13,'bell',.64,True),
 ('boost',(57,64,69),.65,.105,'bell',.65,True),
 ('jam',(65,66,59),.62,.105,'keys',.64,True),
 ('counter',(76,69,62),.65,.10,'bell',.64,True),
 ('countered',(69,64,57),.57,.10,'keys',.61,True),
 ('energy_gain',(67,74,79),.39,.085,'keys',.62,False),
 ('energy_spent',(74,69,64),.33,.07,'keys',.58,False),
 ('warning',(62,59),.49,.18,'keys',.64,False),
 ('danger',(55,58,55),.87,.245,'keys',.66,False),
 ('tour_joueur',(60,67,72),.58,.12,'bell',.65,False),
 ('tour_adversaire',(64,59,55),.59,.12,'keys',.63,False),
 ('draw_game',(60,65,67),1.25,.25,'bell',.63,False),
 ('victory',(57,64,69,72,76,81),2.65,.25,'bell',.67,True),
 ('defeat',(64,60,57,53,50),2.35,.29,'keys',.64,True),
]:signal(name,notes,d,spacing,inst,lev,air=air)
for name,notes in {
 'helios':(60,67,76),'nyx':(53,60,65),'synode':(64,71,81),
 'spectre':(57,61,68),'biosyn':(60,65,74),'nexus':(64,69,76)
}.items():signal('sig_'+name,notes,.66,.135,'bell' if name in ('helios','synode','biosyn','nexus') else 'keys',.59,air=True)
expected=47
assert len(manifest)==expected,len(manifest)
(OUT/'manifest.json').write_text(json.dumps({'origin':'Original procedural audio; original instrumental praise ambiences; no external media.','format':'PCM 16-bit mono 22050 Hz','assets':manifest},indent=2)+'\n',encoding='utf-8')
print(len(manifest),'audio files',sum(x['bytes'] for x in manifest.values()),'bytes')