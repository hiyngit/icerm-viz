import {minimumRectangle} from './bounds.js';
import {dot,sub,unit,distance} from './geometry.js';
import {signedArea,overlaps} from './overlap.js';
export function seededRandom(seed){if(!Number.isInteger(seed)||seed<0||seed>4294967295)throw Error('Seed must be an unsigned 32-bit integer');let s=seed>>>0;return ()=>{s=(s+0x6D2B79F5)>>>0;let t=Math.imul(s^(s>>>15),s|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296;};}
// Randomized Kruskal, not uniform over spanning trees.
export function randomTree(graph,seed){const rng=seededRandom(seed),edges=[];graph.adjacency.forEach((list,a)=>list.forEach(({to,edge})=>{if(a<to)edges.push([a,to,edge]);}));for(let i=edges.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[edges[i],edges[j]]=[edges[j],edges[i]];}const p=Array.from({length:graph.count},(_,i)=>i),find=a=>p[a]===a?a:(p[a]=find(p[a]));const result=[];for(const [a,b,e] of edges){const x=find(a),y=find(b);if(x!==y){p[x]=y;result.push(e);}}return result;}
export function steepestTree(solid,graphs,direction=[1,Math.sqrt(2),Math.sqrt(3)]){if(direction.length!==3||direction.some(x=>!Number.isFinite(x))||Math.hypot(...direction)===0)throw Error('Invalid direction');const d=unit(direction),h=solid.vertices.map(v=>dot(v,d)),top=h.indexOf(Math.max(...h));if(h.some((v,i)=>i!==top&&Math.abs(v-h[top])<1e-12))throw Error('Direction has tied highest vertices; choose a generic direction');return solid.vertices.flatMap((v,i)=>{if(i===top)return [];const candidates=graphs.primal.adjacency[i].map(({to,edge})=>({edge,score:dot(unit(sub(solid.vertices[to],v)),d),rise:h[to]-h[i]})).filter(x=>x.rise>1e-12).sort((a,b)=>b.score-a.score||a.edge-b.edge);if(!candidates.length)throw Error('No strictly ascending edge; choose another direction');return [candidates[0].edge];});}
export function netMetrics(net,solid,graphs,trees,report=overlaps(net)){const points=net.flat(),xs=points.map(p=>p[0]),ys=points.map(p=>p[1]),boxArea=(Math.max(...xs)-Math.min(...xs))*(Math.max(...ys)-Math.min(...ys)),faceArea=net.reduce((s,p)=>s+Math.abs(signedArea(p)),0),pairArea=report.pairs.reduce((s,p)=>s+p.area,0);const orientedBoxArea=minimumRectangle(points).area;return {orientedBoxArea,orientedCompactness:report.pairs.length?null:faceArea/orientedBoxArea,pairs:report.pairs.length,affected:report.marked.size,faceArea,boxArea,pairArea,pairRatio:pairArea/faceArea,cutLength:trees.cut.reduce((s,id)=>{const [a,b]=graphs.edges[id].vertices;return s+distance(solid.vertices[a],solid.vertices[b]);},0),compactness:report.pairs.length?null:faceArea/boxArea};}

// Wilson's loop-erased random walk on a connected undirected graph.
export function wilsonTree(graph,seed){
 const rng=seededRandom(seed),n=graph.count;
 if(!Number.isInteger(n)||n<1)throw Error('Empty graph');
 const reachable=new Set([0]),queue=[0];
 for(const v of queue)for(const {to} of graph.adjacency[v])if(!reachable.has(to)){reachable.add(to);queue.push(to);}
 if(reachable.size!==n)throw Error('Disconnected graph');
 const included=new Set([0]),result=[];
 for(let start=1;start<n;start++){
  if(included.has(start))continue;
  const path=[start],edges=[],positions=new Map([[start,0]]);
  while(!included.has(path.at(-1))){
   const list=graph.adjacency[path.at(-1)],{to,edge}=list[Math.floor(rng()*list.length)];
   if(positions.has(to)){
    const k=positions.get(to);for(const v of path.slice(k+1))positions.delete(v);
    path.length=k+1;edges.length=k;
   }else{positions.set(to,path.length);path.push(to);edges.push(edge);}
  }
  for(const v of path)included.add(v);result.push(...edges);
 }
 return result;
}
