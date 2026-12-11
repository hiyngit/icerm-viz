// Monotone-chain convex hull, followed by an exhaustive scan of hull-edge axes.
export function convexHull2D(points){
 const p=points.map(([x,y])=>[x,y]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).filter((v,i,a)=>!i||v[0]!==a[i-1][0]||v[1]!==a[i-1][1]);
 if(p.length<2)return p;
 const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
 const chain=seq=>{const h=[];for(const v of seq){while(h.length>=2&&cross(h.at(-2),h.at(-1),v)<=0)h.pop();h.push(v);}return h;};
 return [...chain(p).slice(0,-1),...chain([...p].reverse()).slice(0,-1)];
}
export function minimumRectangle(points){
 const hull=convexHull2D(points);if(hull.length<2)return {area:0,width:0,height:0,angle:0};
 let best=null;
 for(let i=0;i<hull.length;i++){
 const a=hull[i],b=hull[(i+1)%hull.length],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy),u=dx/l,v=dy/l;
 let lo=Infinity,hi=-Infinity,bot=Infinity,top=-Infinity;
 for(const p of hull){const x=(p[0]-a[0])*u+(p[1]-a[1])*v,y=-(p[0]-a[0])*v+(p[1]-a[1])*u;lo=Math.min(lo,x);hi=Math.max(hi,x);bot=Math.min(bot,y);top=Math.max(top,y);}
 const width=hi-lo,height=top-bot,area=width*height;if(!best||area<best.area)best={area,width,height,angle:Math.atan2(v,u)};
 }return best;
}
