"""Musique originale (synthétisée ici, aucun échantillon externe), bruitages calés sur les animations, mixage avec la voix."""
import json, os, subprocess, wave
import numpy as np

D = os.path.dirname(os.path.abspath(__file__))
TL = json.load(open(os.path.join(D, 'timeline.json'), encoding='utf8'))
L = {l['id']: l for l in TL['lines']}
R, T = 48000, TL['total']
N = int(T * R) + R
rng = np.random.default_rng(7)
mus, drums, sfx = (np.zeros(N) for _ in range(3))

def add(buf, s, t, g=1.0):
    i = int(t * R)
    if 0 <= i < N:
        s = s[:N - i]
        buf[i:i + len(s)] += s * g

def ax(d): return np.arange(int(d * R)) / R
def hz(m): return 440 * 2 ** ((m - 69) / 12)
def fade(s, a=.005, r=.02):
    n, k = max(1, int(a * R)), max(1, int(r * R))
    s[:n] *= np.linspace(0, 1, n); s[-k:] *= np.linspace(1, 0, k)
    return s

def pluck(m, d=.7):   # timbre marimba
    t = ax(d); f = hz(m)
    return fade((np.sin(2*np.pi*f*t) + .35*np.sin(2*np.pi*4*f*t)*np.exp(-t*22) + .15*np.sin(4*np.pi*f*t)) * np.exp(-t * 6))
def pad(m, d):
    t = ax(d); f = hz(m)
    return fade(sum(np.sin(2*np.pi*f*k*t + k)/k**2 for k in (1, 2, 3)) * (1 + .12*np.sin(2*np.pi*4*t)), .15, .3)
def bass(m, d):
    t = ax(d); f = hz(m)
    return fade(np.tanh(1.6*(np.sin(2*np.pi*f*t) + .3*np.sin(4*np.pi*f*t))) * np.exp(-t*1.8))
def kick():
    t = ax(.3); return fade(np.sin(2*np.pi*(48*t + 9*(1-np.exp(-t*30)))) * np.exp(-t*12))
def hat():
    s = np.diff(rng.standard_normal(int(.06*R)+1)); return s*np.exp(-np.arange(len(s))/R*70)*.5
def clap():
    s = np.diff(rng.standard_normal(int(.18*R)+1)); return s*np.exp(-np.arange(len(s))/R*24)*.6

# --- musique : 104 bpm, do majeur, boucle de 4 accords (Fa, Sol, Mi m, La m) ---
BT = 60 / 104
CH = [([53, 57, 60, 64], 41), ([55, 59, 62, 65], 43), ([52, 55, 59, 62], 40), ([57, 60, 64, 67], 45)]
RIFF = [0, 2, 3, 2, 1, 3, 2, 3]
quiz0, quiz1 = L['q2']['end'], L['q3']['t']
last = L['z4']['end']
K, H, C = kick(), hat(), clap()
bar = 0
while bar * 4 * BT < last:
    t0 = bar * 4 * BT; ch, root = CH[bar % 4]
    for n in ch: add(mus, pad(n, 4*BT), t0, .05)
    for e in range(8):
        te = t0 + e*BT/2
        calm = quiz0 - .2 <= te <= quiz1
        if te >= last: continue
        if not calm: add(mus, pluck(ch[RIFF[e]] + 12), te + (.02 if e % 2 else 0), .16 if e % 2 else .22)
        # petite réponse mélodique toutes les 2 mesures
        if bar % 2 and e in (3, 6, 7) and not calm: add(mus, pluck(ch[(e + bar) % 4] + 24, .5), te, .08)
        if e in (0, 3, 4, 6) and not calm: add(mus, bass(root, BT*.9), te, .24 if e in (0, 4) else .15)
        if not calm:
            if e in (0, 4) or (e == 5 and bar % 4 == 3): add(drums, K, te, .42)
            if e in (2, 6): add(drums, C, te, .20)
            add(drums, H, te + (.02 if e % 2 else 0), .10 if e % 2 else .06)
    bar += 1
for n in (41, 53, 57, 60, 64, 72): add(mus, pluck(n, 2.4), last, .25)
for n in (53, 57, 60, 64): add(mus, pad(n, 2.3), last, .06)

# --- bruitages ---
def pop(f=520):
    t = ax(.12); return fade(np.sin(2*np.pi*(f*t + f*3*t*t)) * np.exp(-t*28))
def ding(m=84):
    t = ax(.9); f = hz(m); return fade((np.sin(2*np.pi*f*t) + .4*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*8)) * np.exp(-t*5))
def whoosh(d=.5):
    n = int(d*R); s = rng.standard_normal(n); k = np.ones(40)/40
    return np.convolve(s, k, 'same') * np.sin(np.linspace(0, np.pi, n))**2
def tick():
    t = ax(.05); return fade(np.sin(2*np.pi*1500*t) * np.exp(-t*90), .001, .01)
def buzz():
    t = ax(.35); return fade(np.tanh(3*np.sin(2*np.pi*120*t)) * np.exp(-t*5))
def boom():
    t = ax(.6); return fade(np.sin(2*np.pi*(40*t + 10*(1-np.exp(-t*18)))) * np.exp(-t*6))
at = lambda k, o=0: L[k]['t'] + o
for k in ('d1', 's1', 't0', 'p1', 'a1', 'c1', 'q1', 'z1'): add(sfx, whoosh(), at(k, -.42), .9)
# accroche : un pop par nombre doublé, boum quand Tant que arrive
for i in range(11): add(sfx, pop(360 + 40*i), at('h1', .9 + i*.32), .26)
add(sfx, ding(88), at('h1', .9 + 10*.32), .2)
add(sfx, buzz(), at('h2', .1), .14)
add(sfx, boom(), at('h3', -.05), .6)
for k in ('h4', 'd1', 'd2', 'd3', 's1', 's2', 's3', 's4', 'z1', 'z2', 'z3', 'q1', 'c1'): add(sfx, pop(), at(k), .3)
add(sfx, pop(380), at('d3', .9), .3)
# pas à pas : vrai = ding, n change = pop ; montage rapide ; faux = buzz, stop = boum
for k, m in (('t1', 76), ('t2', 78), ('t4', 81)):
    add(sfx, ding(m), at(k, .3), .14); add(sfx, pop(500), at(k, L[k]['d']*.55), .3)
for i in range(1, 8): add(sfx, pop(420 + 40*i), at('t3', i*L['t3']['d']/7.6), .24)
add(sfx, buzz(), at('t5', .3), .22); add(sfx, boom(), at('t5', 1.3), .5)
# boucle infinie : tic-tac qui accélère
u = 0.0
while u < L['p3']['end'] - L['p2']['t']:
    add(sfx, tick(), at('p2', u), .25); u += max(.06, .3 - u*.03)
add(sfx, ding(84), at('p4', .1), .2)
# chiffres : nb + 1 = ding, chiffre retiré = whoosh court
for i, k in enumerate(('a3', 'a4', 'a5')):
    add(sfx, ding(76 + 2*i), at(k, L[k]['d']*.3), .14); add(sfx, whoosh(.3), at(k, L[k]['d']*.55), .5)
add(sfx, ding(86), at('a6', 1), .2)
add(sfx, pop(450), at('c2'), .3); add(sfx, pop(520), at('c3'), .3)
for i in range(5): add(sfx, tick(), quiz1 - 5 + i, .6); add(sfx, tick(), quiz1 - 4.5 + i, .22)
for i in range(4): add(sfx, pop(380 + 60*i), at('q4', .1 + i*.45), .24)
for k in ('q3', 'z4'):
    for i, n in enumerate((72, 76, 79, 84)): add(sfx, ding(n), at(k, i*.09), .16)

mus += drums
for b in (mus, sfx): b[:] = np.tanh(b)
def save(name, s):
    p = os.path.join(D, name)
    with wave.open(p, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(R)
        w.writeframes((np.clip(s[:int(T*R)], -1, 1) * 32000).astype('<i2').tobytes())
    return p
m, s, v = save('musique.wav', mus * .75), save('bruitages.wav', sfx * .7), os.path.join(D, 'voix.wav')
# la musique s'efface automatiquement sous la voix
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', v, '-i', m, '-i', s, '-filter_complex',
    f'[0]apad=whole_dur={T:.3f},asplit=2[v][k];[1]volume=0.55,lowpass=f=9000[m];[m][k]sidechaincompress=threshold=0.03:ratio=3.5:attack=15:release=350[md];'
    f'[2]volume=0.7[s];[v][md][s]amix=inputs=3:duration=longest:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=9,atrim=0:{T},afade=t=out:st={T-.8}:d=0.8',
    '-t', f'{T:.3f}', '-ac', '2', '-ar', str(R), os.path.join(D, 'mix.wav')], check=True)
print('mix OK')
