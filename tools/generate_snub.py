import numpy as np
from scipy.spatial.transform import Rotation
from scipy.optimize import least_squares
R=Rotation.create_group('I').as_matrix()
for i in range(30):
 def pts(x):
  v=np.array([1,*x]);v/=np.linalg.norm(v);return v,R@v
 def fun(x):
  v,p=pts(x);d=np.sort(np.linalg.norm(p-v,axis=1))[1:6];return np.diff(d)
 r=least_squares(fun,np.random.default_rng(i).uniform(-2,2,2),gtol=1e-14,ftol=1e-14,xtol=1e-14)
 v,p=pts(r.x);d=np.sort(np.linalg.norm(p-v,axis=1));
 if np.linalg.norm(r.fun)<1e-10 and d[1]>.1 and d[6]-d[5]>.01:
  print(v,r.x,d[:8]);print(repr(p.tolist()));break
