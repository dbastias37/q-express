"""Mañana, aunque llueva. Partitura original para el cierre de Q-Express.
Desde la raíz, python3 tools/invierno.py. Requiere NumPy, SciPy y FFmpeg.
No hay muestras de terceros. El último movimiento retoma Sol de cordillera.
"""
import subprocess
import numpy as np
from scipy import signal

# Motivo de Sol de cordillera en los últimos cinco compases del epílogo.
tema = [
 ([38,57,61,64,66], [1,66,1.5, 2.75,69,1, 4,76,2, 6.5,74,1]),
 ([35,54,57,62,64], [0,73,1.8, 2.5,69,3, 6,66,1.5]),
 ([43,54,57,59,62], [1,67,2, 3.5,71,1, 5,69,2.5]),
 ([45,52,59,62,64], [0,64,2.5, 4,66,.8, 5,64,.6, 6,62,1.5]),
 ([38,57,61,64,66], [0,66,2, 2.5,64,1.1, 4,62,3.4])
]
sr=32000
length=136
rng=np.random.default_rng(4251)
audio=np.zeros((sr*length,2),'f')
time=lambda seconds:np.arange(round(seconds*sr),dtype='f')/sr
def curve(u):
 x=np.clip(u,0,1)
 return x*x*(3-2*x)
def put(at,y,v,p=0):
 n=round(at*sr); k=min(len(y),len(audio)-n)
 if k>0:
  audio[n:n+k,0]+=y[:k]*v*np.sqrt((1-p)*.5)
  audio[n:n+k,1]+=y[:k]*v*np.sqrt((1+p)*.5)
def noise(n,lo,hi):
 x=signal.sosfilt(signal.butter(2,[lo,hi],'bandpass',fs=sr,output='sos'),rng.standard_normal(n))
 return np.asarray(x/max(1e-6,x.std()),'f')
def felt(at,n,d,v,p=0):
 f=440*2**((n-69)/12)
 t=time(d+2.6); y=np.zeros_like(t)
 for j,h in enumerate([1,.39,.18,.092,.091,.047,.018,.012,.007,.004,.003],1):
  phase=rng.uniform(-1,1)
  fr=f*j*(1+.000039*j*j)
  y+=h*np.exp(-t*(.7+f/1600+j**1.2*.14))*np.cos(2*np.pi*fr*t+phase)*(.76+.24*np.cos(.0048*fr*t))
 y+=.035*np.exp(-t*38)*noise(len(t),380,2600)
 put(at,y*curve(t/.017)*curve((d+2.2-t)/2.2),v,p)
def strings(at,n,d,v,p=0,solo=False,low=False):
 f=440*2**((n-69)/12)
 for k in range(2 if solo else 3):
  t=time(d+1.4)
  va=(5.04+.47*rng.random())
  vibr=(.0028 if solo else .0016)*curve(t/.69)*np.sin(2*np.pi*va*t+.24*np.sin(4*t)+k*1.1)
  freq=f*(1+vibr+.00078*np.sin(t*4.4+k)-.0026*np.exp(-t*7)+.00083*(k-1))
  ph=np.cumsum(freq*(2*np.pi/sr),dtype='d')+rng.uniform(0,6.28)
  voice=np.zeros_like(t)
  for j in range(1, min(int(9400/f),17 if solo else 10)):
   body=.62+.56*np.exp(-((f*j-490)/170)**2)+.34*np.exp(-((f*j-1340)/440)**2)
   h=body*(j**(-1.14 if solo else -1.58))*np.exp(-f*j/(4500 if solo else 2300))
   voice+=h*np.sin(ph*j+rng.uniform(-.13,.13))
  voice+=.008*noise(len(t),960,5200)
  env=curve(t/min(.46 if solo else 1.55,d*.42))*curve((d+(.6 if solo else 1.23)-t)/min(1.09 if solo else 2.11,d*.75))
  put(at+.052*k,voice*env*(1+.065*np.sin(3*t+.21*k)+.041*np.sin(va*6.28*t)),v/(2.45 if solo else 3.2),p+(.103 if solo else .22)*(k-1))
# La espera y la despedida. Violonchelo y viola, primero en si menor.
chords=[[35,54,57,62,66],[31,50,57,59,62],[38,54,57,61,64],[33,52,57,59,61],[35,54,57,62,66],[31,50,55,59,62],[40,52,55,59,66],[33,52,57,59,62],[31,50,57,59,62]]
for j,c in enumerate(chords):
 start=8+j*8;gain=[.70,.79,.85,.51,.72,.9,.84,.94,.66][j]
 strings(start,c[0],8.08,.107*gain,-.17,low=True)
 for k,n in enumerate(c[1:]):strings(start+.12*k,n,7.64,.059*gain,(-1)**k*.35)
 for k,offset in enumerate([.33,1.16,2.985,4.88,6.54]):
  note=c[[2,3,4,1,2][k]]+([0,0,0,0,12][k] if j%2==0 else 0)
  if j!=3 or k<2:felt(start+offset,note,3,(.08 if k else .15)*gain,.14*np.sin(j+k))
melody=[
 (10.1,66,2.95),(13.15,69,1.26),(14.49,66,1.65),(16.53,62,3.19),(20.06,59,2.5),
 (24.38,62,2.46),(27.11,64,1.13),(28.48,66,3.72),(32.37,64,2.93),(36.04,61,2.1),
 (41,54,2.41),(43.78,57,1.2),(45.14,59,3.03),(48.95,62,3.25),(52.36,66,2.81),
 (56.25,67,2.52),(59.19,71,2.02),(61.42,69,2.9),(64.48,64,2.93),(67.95,62,3.48),
 (72.49,59,2.09),(75.33,57,3.8)]
for a,n,d in melody:strings(a,n,d,.087 if a<40 else .099,.104,True)
# El tema de la primera sucursal entra en la placa. Se mantiene el tempo de 48.
beat=60/48
for j,(c,line) in enumerate(tema):
 start=80+j*10
 strings(start,c[0],10,.1,.05)
 for k,n in enumerate(c[1:]):strings(start+k*.134,n,9.71,.047,(-1)**k*.34)
 for k,b in enumerate([.0,1.5,3.5,5.,6.5]):felt(start+beat*b,c[[0,2,1,3,2][k]],4,.134 if not k else .086,-.22)
 for k in range(0,len(line),3):
  b,n,d=line[k:k+3];a=start+beat*b
  felt(a,n,d*beat,.113,.23)
  if j<4:strings(a+.04,n-12,beat*d+.07,.082,.08,True)
for k,n in enumerate([38,57,62,66,69]):felt(128.47+.15*k,n,5,.091,.18*(-1)**k)
# Sala, primeras reflexiones y decaimiento estéreo.
for ch in range(2):
 t=time(3.96);ir=noise(len(t),85,6200)*np.exp(-t*1.79)*curve((t-.033)/.095)
 ir=ir/(np.sum(ir*ir)**.5)
 wet=signal.oaconvolve(audio[:,ch],ir,mode='full')
 audio[:,ch]+=.425*wet[:len(audio)]
 for ms,gain in [(29,.093),(129,.054),(420,.084),(838,.047)]:
  d=int((ms+ch*7)*.001*sr);audio[d:,ch]+=gain*audio[:-d,ch]
 t=time(length)
 air=noise(len(t),120,490)*.004+noise(len(t),1040,6400)*.00122
 audio[:,ch]+=air*(.87+.19*np.sin(t*.52)+.17*np.sin(t*1.41))*curve(t/4.1)*curve((119-t)/9)
 # Dos notas pequeñas del aviso de la tableta y el timbre de la puerta al alejarse.
for a,n in [(.92,74),(1.103,81),(98.16,78),(98.49,74)]:felt(a,n,1.8,.041,-.27)
audio*=curve((length-1-time(length))/5.2)[:,None]
audio=np.tanh(audio*1.63)
print('RMS por tramos',[(i,round(float(np.sqrt(np.mean(audio[i*sr:(i+8)*sr]**2))),4)) for i in range(0,length,8)],'pico',abs(audio).max())
subprocess.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar',str(sr),'-ac','2','-i','-','-af','loudnorm=I=-18:TP=-1.9:LRA=13','-ar',str(sr),'-codec:a','libvorbis','-q:a','5','-fflags','+bitexact','-flags:a','+bitexact','-metadata','title=Mañana, aunque llueva','-metadata','artist=Q-Express','dist/audio/invierno.ogg'],input=audio.astype('<f4').tobytes(),check=True)
