import {sub,unit,cross,dot,faceNormal} from './geometry.js';
export function projectNet(faces,root=0){const f=faces[root],origin=f[0],u=unit(sub(f[1],origin)),n=faceNormal(f),v=cross(n,u);return faces.map(face=>face.map(p=>{const d=sub(p,origin);return [dot(d,u),dot(d,v)];}));}
