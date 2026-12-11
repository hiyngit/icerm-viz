import {treeFeatures} from './tree-features.js';
import {generateTrees} from './spanning-trees.js';
import {createUnfolding} from './unfolding.js';
import {projectNet} from './projection.js';
import {netMetrics,seededRandom} from './research.js';
// Uniform directions on the unit sphere; Kruskal trees are not uniform.
export function* batchExperiment(solid,graphs,{samples=20,seed=1,anchor=0}={}){
 if(!Number.isInteger(samples)||samples<1||samples>500)throw Error('Samples must be 1–500');
 const rng=seededRandom(seed);
 for(let i=0;i<samples;i++){
 const z=2*rng()-1,a=2*Math.PI*rng(),r=Math.sqrt(1-z*z),direction=[r*Math.cos(a),r*Math.sin(a),z],trialSeed=Math.floor(rng()*4294967296);
 for(const mode of ['primal','dual'])for(const method of ['bfs','dfs','random','wilson','steepest']){
 if(mode==='dual'&&method==='steepest')continue;
 const root=i%graphs[mode].count,options={mode,method,root,seed:trialSeed,direction,solid};
 const row={solid:solid.name,trial:i,mode,method,root:method==='bfs'||method==='dfs'?root:null,anchor,seed:['random','wilson'].includes(method)?trialSeed:null,direction:method==='steepest'?direction.join(' '):null};
 try{const trees=generateTrees(graphs,options),net=projectNet(createUnfolding(solid,graphs,trees.keep,anchor).at(1),anchor);const features={};for(const [prefix,g,ids,r] of [["cut",graphs.primal,trees.cut,mode==="primal"?root:0],["keep",graphs.dual,trees.keep,anchor]])for(const [k,v] of Object.entries(treeFeatures(g,ids,prefix==="cut"&&!["bfs","dfs"].includes(method)?0:r)))features[prefix+k[0].toUpperCase()+k.slice(1)]=v;yield {...row,...features,...netMetrics(net,solid,graphs,trees),error:''};}catch(e){yield {...row,error:e.message};}
 }
 }
}
export function csvResults(rows){const keys=[...new Set(rows.flatMap(Object.keys))],quote=v=>'"'+String(v??'').replaceAll('"','""')+'"';return [keys.map(quote).join(','),...rows.map(r=>keys.map(k=>quote(r[k])).join(','))].join('\r\n');}

// Prefer overlap-free nets, then lower pairwise overlap area, then smaller box.
// The first candidate wins exact ties; failed evaluations are excluded.
export function bestNet(rows,objective="axis"){
 const metric={axis:"boxArea",oriented:"orientedBoxArea",cut:"cutLength"}[objective];if(!metric)throw Error("Unknown objective");
 let best=null;
 const score=r=>[r.pairs===0?0:1,r.pairArea,r[metric]];
 for(const row of rows){
  if(row.error||![row.pairs,row.pairArea,row[metric]].every(Number.isFinite))continue;
  if(!best){best=row;continue;}
  const a=score(row),b=score(best),i=a.findIndex((v,j)=>v!==b[j]);
  if(i>=0&&a[i]<b[i])best=row;
 }
 return best;
}
