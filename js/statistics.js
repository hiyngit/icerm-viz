// Descriptive statistics only: repeated roots and shared seeds are not independent trials.
export function summarize(rows){
 const groups=new Map();
 for(const r of rows){const key=`${r.mode} ${r.method}`;if(!groups.has(key))groups.set(key,{key,valid:0,clear:0,errors:0,compactness:[],overlap:[]});const g=groups.get(key);if(r.error){g.errors++;continue;}g.valid++;if(r.pairs===0){g.clear++;if(Number.isFinite(r.orientedCompactness))g.compactness.push(r.orientedCompactness);}if(Number.isFinite(r.pairArea))g.overlap.push(r.pairArea);}
 const median=a=>{if(!a.length)return null;const b=[...a].sort((x,y)=>x-y),i=Math.floor(b.length/2);return b.length%2?b[i]:(b[i-1]+b[i])/2;};
 return [...groups.values()].map(g=>({...g,rate:g.valid?g.clear/g.valid:null,medianCompactness:median(g.compactness),medianOverlap:median(g.overlap)}));
}
