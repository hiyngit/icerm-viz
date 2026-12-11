import {centroid,faceNormal,dot,sub,distance} from './geometry.js';
export function buildGraphs({vertices,faces}){const map=new Map();const center=centroid(vertices);const eps=1e-9*Math.max(...vertices.map(p=>distance(p,center)));
for(const [f,ids] of faces.entries()){
if(ids.length<3||new Set(ids).size!==ids.length||ids.some(i=>!Number.isInteger(i)||!vertices[i]))throw Error('Invalid face');
const ps=ids.map(i=>vertices[i]),n=faceNormal(ps);if(dot(n,sub(centroid(ps),center))<=eps||ps.some(p=>Math.abs(dot(n,sub(p,ps[0])))>eps)||vertices.some(p=>dot(n,sub(p,ps[0]))>eps))throw Error('Invalid supporting face');
for(let i=0;i<ids.length;i++){const a=ids[i],b=ids[(i+1)%ids.length],key=[Math.min(a,b),Math.max(a,b)].join(',');if(!map.has(key))map.set(key,{vertices:[Math.min(a,b),Math.max(a,b)],faces:[],directions:[]});const e=map.get(key);e.faces.push(f);e.directions.push(a<b?1:-1);}}
const edges=[...map.values()].sort((a,b)=>a.vertices[0]-b.vertices[0]||a.vertices[1]-b.vertices[1]).map((e,id)=>({...e,id}));
if(edges.some(e=>e.faces.length!==2||e.directions[0]===e.directions[1]))throw Error('Nonmanifold or inconsistent winding');if(vertices.length-edges.length+faces.length!==2)throw Error('Euler characteristic not 2');
function graph(count,field){const adjacency=Array.from({length:count},()=>[]);for(const e of edges){const [a,b]=e[field];adjacency[a].push({to:b,edge:e.id});adjacency[b].push({to:a,edge:e.id});}adjacency.forEach(a=>a.sort((x,y)=>x.to-y.to||x.edge-y.edge));const seen=new Set([0]),q=[0];for(const a of q)for(const {to} of adjacency[a])if(!seen.has(to)){seen.add(to);q.push(to);}if(seen.size!==count)throw Error('Disconnected graph');return {count,adjacency};}
return {edges,primal:graph(vertices.length,'vertices'),dual:graph(faces.length,'faces')};}
