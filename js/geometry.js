export const add=(a,b)=>a.map((x,i)=>x+b[i]);
export const sub=(a,b)=>a.map((x,i)=>x-b[i]);
export const scale=(a,s)=>a.map(x=>x*s);
export const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
export const cross=([a,b,c],[d,e,f])=>[b*f-c*e,c*d-a*f,a*e-b*d];
export const norm=a=>Math.hypot(...a);
export const unit=a=>{const n=norm(a);if(!n)throw Error('Zero vector');return scale(a,1/n);};
export const centroid=ps=>scale(ps.reduce(add,[0,0,0]),1/ps.length);
export const distance=(a,b)=>norm(sub(a,b));
export function faceNormal(ps){const o=ps[0];return unit(ps.slice(1,-1).reduce((s,p,i)=>add(s,cross(sub(p,o),sub(ps[i+2],o))),[0,0,0]));}
// Recover maximal supporting polygons from small, strictly convex vertex sets.
export function convexFaces(v){const center=centroid(v),eps=1e-9*Math.max(...v.map(p=>distance(p,center)));const found=new Map();
for(let i=0;i<v.length;i++)for(let j=i+1;j<v.length;j++)for(let k=j+1;k<v.length;k++){
let n=cross(sub(v[j],v[i]),sub(v[k],v[i]));if(norm(n)<=eps*eps)continue;n=unit(n);const offset=dot(n,v[i]);let positive=false,negative=false;const ds=[];
for(const p of v){const d=dot(n,p)-offset;ds.push(d);if(d>eps)positive=true;if(d< -eps)negative=true;if(positive&&negative)break;}
if(positive&&negative)continue;if(positive)n=scale(n,-1);
const ids=ds.flatMap((d,l)=>Math.abs(d)<=eps?[l]:[]),key=ids.join(',');if(found.has(key))continue;
const c=centroid(ids.map(l=>v[l])),u=unit(sub(v[ids[0]],c)),w=cross(n,u);ids.sort((a,b)=>Math.atan2(dot(sub(v[a],c),w),dot(sub(v[a],c),u))-Math.atan2(dot(sub(v[b],c),w),dot(sub(v[b],c),u)));found.set(key,ids);
}return [...found.values()];}
