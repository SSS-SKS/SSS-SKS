"""Build the public PrOx comparison. Usage: python build_eis.py PrOx.zip Electrochemistry-Toolkit
Toolkit commit 3d81875d15b35ba9e5713d2bf65c3ce4a8c5820c. Requires numpy and scipy.
The reader accepts only the published archive SHA-256. No local instrument metadata exported.
"""
import json
import sys
from pathlib import Path
import numpy as np
from scipy.integrate import quad
sys.path.insert(0, str(Path(sys.argv[2]).resolve()))
from validate_prox import read
from lin_kk import lin_kk
from joint_rq import infer, density

def check_area(p):
    # Test the analytic kernel at representative parameters. The integral of a
    # pointwise posterior median need not be the median of posterior integrals.
    r, t, n = (p[k][1] for k in ('R','tau','n'))
    u = (n-.3)/.695
    x = np.array([[0., 0., np.log(r), np.log(t), np.log(u/(1-u))]])
    def kernel(log_ratio):
        return density(x, np.array([t*np.exp(log_ratio)])).item()
    area = 2*quad(kernel, 0, 110, epsabs=1e-10, points=[.01,.1,1,10])[0]
    return abs(area/r-1)

def build(a):
    rows=a[a[:,0]<=50000]
    f,re,im=rows.T
    assert len(set(f))==len(f) and np.all(np.diff(f)<0)
    kk=lin_kk(rows)
    out=dict(f=f.tolist(),re=re.tolist(),im=im.tolist(),raw=len(a),
             kk={k:kk[k] for k in ('rms_pct','elements','mu','warnings')},models=[])
    for n in range(1,4):
        result=infer(rows,n,noise=.01,draws=1000,seed=42)
        err=np.hypot(re-result['fit_re'],im-result['fit_im'])
        rms=100*np.linalg.norm(err)/np.sqrt(len(f))/np.ptp(re)
        assert abs(rms-result['rms_pct'])<1e-10
        assert max(map(check_area,result['processes']))<1e-7
        for band in [result['total']]+[p['density'] for p in result['processes']]:
            assert np.min(band)>=0 and np.all(np.diff(band,axis=0)>=0)
        out['times']=result['times']
        out['models'].append({k:result[k] for k in ('fit_re','fit_im','rms_pct','total','processes')})
    return out

spectra=read(Path(sys.argv[1]))
series=[dict(o2=p,**build(spectra[450,p/100])) for p in (1,3,5,10,21)]
assert sum(len(s['f']) for s in series)==214
for s in series:
    print(s['o2'],s['kk'],[(round(m['rms_pct'],4),round(max(m['total'][1]),3),round(m['processes'][0]['in_band'],3)) for m in s['models']])
path=Path(__file__).resolve().parents[1]/'docs/eis/spectra.js'
path.write_text('const spectra='+json.dumps(series,allow_nan=False,separators=(',',':'))+';\n',encoding='utf8')
# Compact homepage uses the same 601 points as the 2-RQ detail view.
preview=[dict(o2=s['o2'],times=s['times'],values=s['models'][1]['total'][1]) for s in series]
path.with_name('preview.js').write_text('const previewDRT='+json.dumps(preview,separators=(',',':'))+';\n',encoding='utf8')
