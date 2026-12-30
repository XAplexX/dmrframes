import json,numpy as np
st=np.load('stems.npy'); SR=48000; tj=json.load(open('timing.json')); bad=[]
for lid,l in tj['lines'].items():
    for i,sg in enumerate(l['segs']):
        a,b=int((l['start']+sg['t0'])*SR),int((l['start']+sg['t1'])*SR)
        snr=20*np.log10(np.sqrt(np.mean(st[0,a:b]**2))/(np.sqrt(np.mean(st[1,a:b]**2))+1e-9))
        if snr<8: bad.append((lid,i,round(snr,1)))
print('low SNR:',bad)
