import {snubDodecahedronVertices} from './snub-dodecahedron.js';
import {edgeOperation} from './archimedean.js';
import {convexFaces,norm,scale} from './geometry.js';
const phi=(1+Math.sqrt(5))/2;
const signs=[-1,1];
const cube=()=>signs.flatMap(x=>signs.flatMap(y=>signs.map(z=>[x,y,z])));
const cyclic=(a,b,c)=>[[a,b,c],[b,c,a],[c,a,b]];
const orbit=(a,b)=>signs.flatMap(s=>signs.flatMap(t=>cyclic(0,s*a,t*b)));
const definitions={tetrahedron:()=>[[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]],cube,octahedron:()=>signs.flatMap(s=>[[s,0,0],[0,s,0],[0,0,s]]),dodecahedron:()=>[...cube(),...orbit(1/phi,phi)],icosahedron:()=>orbit(1,phi)};
const signedPermutations=(a,b,c)=>{const ps=[...cyclic(a,b,c),...cyclic(b,a,c)];return [...new Map(ps.flatMap(p=>signs.flatMap(x=>signs.flatMap(y=>signs.map(z=>[x*p[0],y*p[1],z*p[2]])))).map(p=>[p.join(","),p])).values()];};
// Even coordinate permutations with independent signs (deduplicate zeros).
const evenSigned=(a,b,c)=>[...new Map(cyclic(a,b,c).flatMap(p=>signs.flatMap(x=>signs.flatMap(y=>signs.map(z=>[x*p[0],y*p[1],z*p[2]])))).map(p=>[p.join(','),p])).values()];
// One handedness of the snub cube: even permutations with even sign parity,
// odd permutations with odd sign parity.
const snubCube=()=>{let t=1.84;for(let i=0;i<8;i++)t-=(t*t*t-t*t-t-1)/(3*t*t-2*t-1);return [cyclic(1,1/t,t),cyclic(1/t,1,t)].flatMap((ps,parity)=>ps.flatMap(p=>signs.flatMap(x=>signs.flatMap(y=>signs.filter(z=>x*y*z===(parity?-1:1)).map(z=>[x*p[0],y*p[1],z*p[2]])))));};
Object.assign(definitions,{
 "snub dodecahedron":()=>snubDodecahedronVertices,
 "truncated icosidodecahedron":()=>[...evenSigned(1/phi,1/phi,3+phi),...evenSigned(2/phi,phi,1+2*phi),...evenSigned(1/phi,phi**2,3*phi-1),...evenSigned(2*phi-1,2,2+phi),...evenSigned(phi,3,2*phi)],
 rhombicosidodecahedron:()=>[...evenSigned(1,1,phi**3),...evenSigned(phi**2,phi,2*phi),...evenSigned(2+phi,0,phi**2)],
 'snub cube':snubCube,
 rhombicuboctahedron:()=>signedPermutations(1,1,1+Math.sqrt(2)),
 "truncated cuboctahedron":()=>signedPermutations(1,1+Math.sqrt(2),1+2*Math.sqrt(2)),
 'truncated tetrahedron':()=>edgeOperation(createPolyhedron('tetrahedron'),1/3),
 'cuboctahedron':()=>edgeOperation(createPolyhedron('cube'),.5),
 'truncated cube':()=>edgeOperation(createPolyhedron('cube'),1/(2+Math.sqrt(2))),
 'truncated octahedron':()=>edgeOperation(createPolyhedron('octahedron'),1/3),
 'icosidodecahedron':()=>edgeOperation(createPolyhedron('icosahedron'),.5),
 'truncated icosahedron':()=>edgeOperation(createPolyhedron('icosahedron'),1/3),
 'truncated dodecahedron':()=>edgeOperation(createPolyhedron('dodecahedron'),1/(2+phi)),
});
export const solidNames=Object.keys(definitions);
export function createPolyhedron(name){if(!Object.hasOwn(definitions,name))throw Error('Unknown solid: '+name);const vertices=definitions[name]().map(p=>scale(p,1/norm(p)));return {name,vertices,faces:convexFaces(vertices)};}
