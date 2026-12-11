import {sub,unit,dot,cross,faceNormal} from './geometry.js';
import {isTree} from './spanning-trees.js';
import {identity,hingeTransform} from './transforms.js';
export function createUnfolding(solid,graphs,keep,root=0){
 if(!Number.isInteger(root)||root<0||root>=solid.faces.length)throw Error('Invalid unfolding root');
 if(!isTree(graphs.dual,keep))throw Error('Invalid keep-tree');
 const normals=solid.faces.map(f=>faceNormal(f.map(i=>solid.vertices[i]))), selected=new Set(keep), order=[root], seen=new Set(order), hinges=[];
 for(const parent of order)for(const {to:child,edge} of graphs.dual.adjacency[parent])if(selected.has(edge)&&!seen.has(child)){
  seen.add(child);order.push(child);const [a,b]=graphs.edges[edge].vertices,origin=solid.vertices[a],axis=unit(sub(solid.vertices[b],origin));
  const angle=Math.atan2(dot(axis,cross(normals[child],normals[parent])),dot(normals[child],normals[parent]));
  hinges.push({parent,child,edge,origin,axis,angle});
 }
 function at(t,mode="simultaneous"){if(!["simultaneous","sequential"].includes(mode))throw Error("Invalid animation mode");if(!Number.isFinite(t)||t<0||t>1)throw Error('Invalid progress');const transforms=[];transforms[root]=identity();for(const [i,h] of hinges.entries()){const progress=mode==="sequential"?Math.max(0,Math.min(1,t*hinges.length-i)):t;transforms[h.child]=hingeTransform(transforms[h.parent],h.origin,h.axis,progress*h.angle);}return solid.faces.map((f,i)=>f.map(v=>transforms[i](solid.vertices[v])));}
 return {root,hinges,at};
}
