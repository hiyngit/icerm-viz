import {add,sub,scale,dot,cross} from './geometry.js';
export function rotate(v,u,a){return add(add(scale(v,Math.cos(a)),scale(cross(u,v),Math.sin(a))),scale(u,dot(u,v)*(1-Math.cos(a))));}
export const identity=()=>p=>p.slice();
export function hingeTransform(parent,origin,axis,angle){return p=>parent(add(origin,rotate(sub(p,origin),axis,angle)));}
