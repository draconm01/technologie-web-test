"""Original instrumental praise / heroic march arrangements for TECHNOLOGIE.
No borrowed scores, recordings or melodies. Synthesized piano, plucked guitar,
violin, strings, brass, bass and drums; deliberately no organ or vocals.
These are seven independent, distinct compositions in a 16-bar form.
"""
import math, random
from array import array
from functools import lru_cache

R=22050;TAU=math.tau
sin=math.sin; exp=math.exp
NAMES=('menu','synode','nyx','spectre','biosyn','helios','nexus')
# Different tempi, keys, harmonic pathways and thematic rhythm cells.
# Voicings are expressed as relative pitch sets, not copied from any composition.
VOICES={
 'I':(-12,0,4,7,14),'I6':(-8,0,4,7,9),'I9':(-12,0,4,7,14),
 'IV':(-7,0,5,9,12),'IV9':(-7,0,5,9,14),
 'V':(-5,2,7,11,14),'Vsus':(-5,2,7,12,17),'V7':(-5,2,5,7,11),
 'vi':(-3,0,4,9,12),'ii':(-10,2,5,9,14),'iii':(-8,4,7,11,14),
 'i':(-12,0,3,7,14),'i9':(-12,0,3,7,14),
 'bIII':(-9,3,7,10,14),'bVI':(-4,0,3,8,12),'bVII':(-2,2,5,10,14),
 'iv':(-7,0,5,8,12),'IVm':(-7,0,5,8,12),
 'Vmin':(-5,2,7,10,14),'majorV':(-5,2,7,11,14),
}
CONFIG={
 'menu':dict(title='Debout dans la foi',bpm=110,key=2,progression='I9 IV9 vi Vsus I6 ii IV V I9 iii IV9 Vsus vi ii IV V',style='anthem',pattern=((0,2,.75),(1.25,3,.65),(2.25,1,.75),(3.25,2,.65))),
 'synode':dict(title='Couronne de lumiere',bpm=114,key=3,progression='I6 IV V vi IV I9 ii V I IV9 iii vi ii IV Vsus V',style='soaring',pattern=((0,1,1.10),(1.5,3,.55),(2.25,2,.70),(3.5,1,.50))),
 'nyx':dict(title='Un roc inebranlable',bpm=124,key=2,progression='i bVI bIII bVII i iv bVI majorV i9 bIII iv bVII bVI bIII iv majorV',style='march',pattern=((0,0,.60),(.75,2,.50),(1.5,1,.65),(2.5,2,.60),(3.25,3,.50))),
 'spectre':dict(title='Au-dela des ombres',bpm=116,key=0,progression='i9 iv bVI bVII i bIII iv majorV i bVI bIII Vmin iv bVI Vsus majorV',style='rally',pattern=((.25,2,.65),(1.25,1,.75),(2.5,3,.50),(3.25,2,.60))),
 'biosyn':dict(title='Souffle de vie',bpm=104,key=7,progression='I9 ii IV9 Vsus I6 vi IV V I9 IV iii vi I6 ii IV9 V',style='hope',pattern=((0,1,.85),(1.25,2,.55),(2,3,1.0),(3.5,1,.40))),
 'helios':dict(title='Victoire dans la lumiere',bpm=128,key=9,progression='I IV9 V I6 vi IV ii V I9 V iii vi IV I6 Vsus V',style='victory',pattern=((0,3,.75),(.75,2,.55),(1.75,1,.55),(2.5,3,.50),(3.25,2,.50))),
 'nexus':dict(title='Unis dans le combat',bpm=120,key=11,progression='i bIII bVII bVI i9 iv bIII majorV i bVI bVII bIII iv bVI majorV Vsus',style='sync',pattern=((.5,0,.50),(1.25,2,.65),(2.25,3,.50),(3,1,.70))),
}
def smooth(x):
    x=max(0.,min(1.,x));return x*x*(3-2*x)
def env(t,d,a,r):
    return smooth(t/a)*smooth((d-t)/r)
def buf(n):return array('f',[0])*n
def freq(n):return 440*2**((n-69)/12)
def mix(out,x,start,gain):
    off=round(start*R);n=len(out)
    for i,v in enumerate(x):out[(off+i)%n]+=gain*v

@lru_cache(maxsize=280)
def instrument(kind,pitch,frames):
    f=freq(pitch);d=frames/R;out=buf(frames)
    rng=random.Random(kind+str(pitch)+'worship')
    phase=rng.random()*TAU
    # Plucked-string waveguide with a damped body and short pluck transient.
    if kind=='guitar':
        period=max(8,round(R/f-.5));ring=[rng.uniform(-1,1) for _ in range(period)]
        avg=sum(ring)/period;ring=[v-avg for v in ring];j=0;lp=0.
        for i in range(frames):
            t=i/R;s=ring[j];ring[j]=.996*(s+ring[(j+1)%period])*.5;j=(j+1)%period
            lp+=.26*(s-lp)
            body=.70*s+.42*lp+.10*sin(TAU*f*t)*exp(-4.3*t)
            out[i]=env(t,d,.007,min(.14,d*.35))*body*exp(-.65*t)
        return out
    for i in range(frames):
        t=i/R;p=TAU*f*t
        if kind=='piano':
            e=env(t,d,.008,min(.16,d*.35))*exp(-1.6*t)
            v=.58*sin(p)+.25*sin(2.003*p)*exp(-2.8*t)+.125*sin(3.008*p)*exp(-4.0*t)+.06*sin(4.016*p)*exp(-7.3*t)+.035*sin(5.031*p)*exp(-12*t)
        elif kind=='violin':
            # Bowed lead: controlled vibrato, bright upper register without buzzing.
            vibr=.052*sin(TAU*5.25*t+phase);pp=p+vibr
            e=env(t,d,min(.075,d*.25),min(.18,d*.36))
            v=.48*sin(pp)+.26*sin(2*pp+.16)+.14*sin(3*pp+.28)+.075*sin(4*pp)+.039*sin(5*pp+.45)
            v*=.92+.08*sin(TAU*3.0*t+phase)
        elif kind=='strings':
            e=env(t,d,min(.28,d*.30),min(.35,d*.35))
            v=.40*sin(p)+.19*sin(p*1.0016+.25)+.19*sin(p*.9987-.21)+.12*sin(2*p)+.075*sin(3*p)
            v*=.87+.13*sin(TAU*.65*t+phase)
        elif kind=='brass':
            e=env(t,d,min(.042,d*.22),min(.15,d*.36))
            bite=.24+.36*exp(-4*t)
            v=.65*sin(p+bite*sin(p))+.20*sin(2*p)+.11*sin(3*p)*exp(-1.8*t)+.04*sin(4*p)
        elif kind=='bass':
            e=env(t,d,.018,min(.14,d*.30))*exp(-.55*t)
            v=.66*sin(p)+.25*sin(2*p)+.10*sin(3*p)+.04*sin(4*p)
        else:raise ValueError(kind)
        out[i]=e*v
    return out

@lru_cache(maxsize=36)
def drum(kind,variant):
    d={'kick':.24,'tom':.34,'snare':.21,'hat':.11,'cymbal':.52}[kind]
    out=buf(round(d*R));rng=random.Random('worship'+kind+str(variant));lo=hi=0.
    for i in range(len(out)):
        t=i/R;x=rng.uniform(-1,1);lo+=.23*(x-lo);hi+=.047*(lo-hi);band=lo-hi
        if kind=='kick':
            v=.87*sin(TAU*((105+variant*3)*t-132*t*t))*exp(-t*18)+.22*band*exp(-t*38)
        elif kind=='tom':
            v=.62*sin(TAU*((145+variant*13)*t-75*t*t))*exp(-t*9)+.24*sin(TAU*231*t)*exp(-t*17)+.25*band*exp(-t*15)
        elif kind=='snare':
            v=.84*(x*.48+band*.52)*exp(-t*21)+.26*sin(TAU*(178+variant*7)*t)*exp(-t*26)
        elif kind=='hat':
            v=.9*(x-lo)*exp(-t*45)
        else:v=.78*(x-lo)*exp(-t*9)
        out[i]=env(t,d,.004,min(.045,d*.40))*v
    return out

def render_worship(name):
    c=CONFIG[name];beat=60/c['bpm'];duration=64*beat;out=buf(round(duration*R));key=60+c['key']
    style=c['style'];chords=c['progression'].split();assert len(chords)==16
    def play(kind,pitch,start,length,level):
        frames=max(16,round(length*beat*R));mix(out,instrument(kind,pitch,frames),start*beat,level)
    def hit(kind,when,g,variant=0):mix(out,drum(kind,variant%4),when*beat,g)
    # A, B and triumphant reprise: distinct instrumental entrances and dynamics.
    for b,ch in enumerate(chords):
        s=b*4;v=VOICES[ch];bass=key+v[0]-12
        harm=[key+n for n in v[1:]]
        swell=((.92,.96,1.025,1.0) if style=='anthem' else (.83,.93,1.06,1.0))[b//4]
        # Piano broken chords and full accented chord on the downbeat.
        for j,n in enumerate(harm):play('piano',n,s+j*.027,1.26,.105*swell)
        pseq=(0,1,2,1,3,2) if style in ('hope','anthem','soaring') else (0,2,1,3,1,2)
        for j,nidx in enumerate(pseq):
            q=(.50,1.0,1.5,2.25,2.75,3.5)[j]
            play('piano',harm[nidx]+(12 if j in (2,5) and b%2==0 else 0),s+q,.82,.078*swell)
        # Real plucked-string synthesis: clean guitar strums and off-beat arpeggios.
        for q in ([.5,1.5,2.5,3.5] if style not in ('march','rally') else [.75,2.25,3.25]):
            for j,n in enumerate(harm[:3]):
                play('guitar',n-12 if n>72 else n,s+q+j*.034,.66,.072*swell)
        # Broad orchestral strings, with a second layer in the climactic section.
        for j,n in enumerate(harm[:3]):
            play('strings',n-12 if j==0 else n,s-.11,4.35,.067*swell)
        if b>=8:play('strings',harm[3]+12,s+.72,3.05,.061*swell)
        # Violin melody: independent rhythmic cells, response to the piano,
        # rising phrases in the second half, cadence into the next cycle.
        pattern=c['pattern']
        for j,(q,idx,length) in enumerate(pattern):
            if b%4==1 and j==0:idx=(idx+1)%4
            if b%4==3 and j==len(pattern)-1:idx=0
            n=harm[idx]+(12 if harm[idx]<76 else 0)
            if n>88:n-=12
            if b>=8 and j==1 and n<78:n+=5 if style=='soaring' and (n+5)%12 in [x%12 for x in harm] else 0
            play('violin',n,s+q,length,.105*swell if b<8 else .135*swell)
        # Brass answers the violin in short martial phrases.
        if b%2==0 or b>=8:
            pp=(0,2.5) if style in ('march','victory','rally') else (0,3)
            for q in pp:
                for j,idx in enumerate((0,2)):
                    n=harm[idx]-12 if harm[idx]>=72 else harm[idx]
                    play('brass',n,s+q+j*.025,.72,.080*swell if b<8 else .103*swell)
        # Grounded bass, accented low toms and marching snare with fills.
        for j,q in enumerate((0,1.5,2.5,3.25) if style in ('march','victory','sync') else (0,2,3.25)):
            n=bass if j!=len((0,1.5,2.5,3.25))-1 else bass+7
            play('bass',max(35,n),s+q,.73,.145*swell)
        for j,q in enumerate((0,2,3.5) if style in ('victory','march','sync') else (0,2)):
            hit('kick',s+q,.16*swell,j+b)
        for j,q in enumerate((1,3)):
            hit('snare',s+q,.13*swell,b+j)
            if style in ('march','victory','rally') or b>=8:hit('snare',s+q-.16,.062*swell,b+j+1)
        for j,q in enumerate((0.5,1.5,2.5,3.5)):
            hit('hat',s+q,.045*swell,b+j)
        if b%4 in (0,2):
            for j,q in enumerate((.0,2.25,2.75)):hit('tom',s+q,.11*swell,b+j)
        if b%4==3:
            for j,q in enumerate((2.5,2.75,3.0,3.25,3.5)):hit('tom',s+q,(.09+j*.014)*swell,b+j)
            hit('cymbal',s+3.75,.066*swell,b)
        if b in (0,8,12):hit('cymbal',s,.073*swell,b)
    # Short room reflections; looping additions retain continuous rhythms.
    dry=array('f',out)
    for delay,g in ((.035,.10),(.081,.07),(.137,.045),(.228,.028)):
        mix(out,dry,delay,g)
    instrument.cache_clear()
    return out