// Unweighted tree distances, measured in edges. Root affects depth only.
export function treeFeatures(graph, ids, root=0){
 const n=graph.count, selected=new Set(ids);
 if(!Number.isInteger(root)||root<0||root>=n||selected.size!==n-1||ids.length!==n-1)throw Error('Invalid tree or root');
 const adj=graph.adjacency.map(list=>list.filter(e=>selected.has(e.edge)).map(e=>e.to));
 function distances(start){const d=Array(n).fill(-1),q=[start];d[start]=0;for(const v of q)for(const u of adj[v])if(d[u]<0){d[u]=d[v]+1;q.push(u);}if(q.length!==n)throw Error('Disconnected tree');return d;}
 const depth=distances(root),far=depth.indexOf(Math.max(...depth)),diameter=Math.max(...distances(far));
 let sum=0;for(let i=0;i<n;i++)for(const d of distances(i))sum+=d;
 return {diameter,maxDepth:Math.max(...depth),meanDepth:depth.reduce((a,b)=>a+b,0)/n,leaves:adj.filter(a=>a.length===1).length,maxDegree:Math.max(...adj.map(a=>a.length)),meanPath:n>1?sum/(n*(n-1)):0};
}
