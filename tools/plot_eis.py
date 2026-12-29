import matplotlib as mpl, matplotlib.pyplot as plt,numpy as np,json
from matplotlib.colors import LinearSegmentedColormap,PowerNorm
from matplotlib.ticker import NullLocator
from pathlib import Path
root=Path(__file__).resolve().parents[1]
rows=json.loads((root/'docs/eis/spectra.js').read_text(encoding='utf-8').split('=',1)[1].strip().rstrip(';'))
s=next(r for r in rows if r['o2']==5)
m=s['models'][1]
d=dict(o=[r['o2'] for r in rows],t=[r['times'] for r in rows],g=[r['models'][1]['total'][1] for r in rows],x=s['re'],y=s['im'],u=m['fit_re'],v=m['fit_im'])
mpl.rcParams.update({'font.family':'Liberation Serif','mathtext.fontset':'stix','font.size':13,'axes.linewidth':1.05,'xtick.direction':'in','ytick.direction':'in','text.color':'#182e42','axes.labelcolor':'#182e42','axes.edgecolor':'#182e42','xtick.color':'#182e42','ytick.color':'#182e42'})
fig=plt.figure(figsize=(11.6,4.18))
a=fig.add_axes([.069,.188,.373,.646]);b=fig.add_axes([.522,.188,.36,.646]);c=fig.add_axes([.902,.188,.016,.646])
for ax,letter,title in [(a,'a','Nyquist plot'),(b,'b','DRT contour map')]:
 ax.set_title(title,loc='left',fontsize=16,pad=13,fontweight='bold')
 ax.text(-.13,1.07,letter,transform=ax.transAxes,fontsize=19,fontweight='bold')
 ax.tick_params(length=4,width=1,pad=6)
a.plot(d['u'],-np.array(d['v']),lw=2,color='#dc7182',label='2 RQ fit')
a.plot(d['x'],-np.array(d['y']),'o',ms=5.4,mew=1.28,mfc='white',mec='#30769c',label='Measured')
a.set(xlim=(18.65,22.25),ylim=(0,1.52),xticks=[19,20,21,22],yticks=[0,.3,.6,.9,1.2,1.5])
a.set_xlabel(r"$Z^{\prime}$ (Ω cm²)",fontsize=15);a.set_ylabel(r"$-Z^{\prime\prime}$ (Ω cm²)",fontsize=15)
a.text(.045,.9,'5% O₂',transform=a.transAxes,fontsize=14,fontweight='bold',color='#30769c')
a.legend(frameon=False,loc='upper right',ncol=2,handlelength=1.6,columnspacing=1,handletextpad=.4,fontsize=12)
x=np.linspace(-4,0,801);y=np.linspace(0,np.log10(21),501)
g=np.array([np.interp(x,np.log10(t),z) for t,z in zip(d['t'],d['g'])])
z=np.array([np.interp(y,np.log10(d['o']),v) for v in g.T]).T
cm=LinearSegmentedColormap.from_list('drt',['#f7fbfd','#e4eff6','#bcd8e8','#85b5d1','#759fc5','#afaed0','#e9b1c1','#df7792','#ae365c'])
norm=PowerNorm(.5,0,7)
b.contourf(10**x,10**y,z,levels=np.linspace(0,np.sqrt(7),161)**2,cmap=cm,norm=norm)
b.contour(10**x,10**y,z,levels=[.15,.5,1,2,3,4,5,6],colors='#36496b',linewidths=.45,alpha=.3)
b.set_xscale('log');b.set_yscale('log');b.set_yticks(d['o'],labels=d['o']);b.yaxis.set_minor_locator(NullLocator())
b.set_xlabel(r'$\tau$ (s)',fontsize=15);b.set_ylabel('O₂ (%)',fontsize=15)
b.tick_params(right=True)
b.scatter([t[np.argmax(v)] for t,v in zip(d['t'],d['g'])],d['o'],s=36,c='white',edgecolors='#243f5b',clip_on=False,zorder=5)
cb=fig.colorbar(mpl.cm.ScalarMappable(norm=norm,cmap=cm),cax=c,ticks=[0,.5,1,2,3,4,5,6,7])
cb.set_label(r'$\gamma$ (Ω cm²)',fontsize=14);cb.ax.tick_params(direction='out',length=3)
fig.savefig(root/'assets/arc-demo.png',dpi=210)
