import {add,scale,sub} from './geometry.js';
// Uniform truncation and rectification of regular solids.
export function edgeOperation(solid, fraction){const edges=new Map();for(const f of solid.faces)for(let i=0;i<f.length;i++){const a=f[i],b=f[(i+1)%f.length];edges.set([Math.min(a,b),Math.max(a,b)].join(','),[a,b]);}return [...edges.values()].flatMap(([a,b])=>{const p=solid.vertices[a],q=solid.vertices[b];const x=add(p,scale(sub(q,p),fraction));return fraction===.5?[x]:[x,add(q,scale(sub(p,q),fraction))];});}
