import test from 'node:test';import assert from 'node:assert/strict';import {minimumRectangle,convexHull2D} from '../js/bounds.js';
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,`${a} != ${b}`);
test('rectangle area invariant under rotation and translation',()=>{for(let i=0;i<100;i++){const a=i*.071,c=Math.cos(a),s=Math.sin(a);const p=[[0,0],[4,0],[4,2],[0,2],[2,1]].map(([x,y])=>[x*c-y*s+12,x*s+y*c-7]);close(minimumRectangle(p).area,8);}});
test('hull removes duplicate and interior points',()=>{assert.equal(convexHull2D([[0,0],[1,0],[1,1],[0,1],[.5,.5],[0,0]]).length,4);});
test('degenerate bounds',()=>{for(const p of [[],[[1,2]],[[0,0],[1,1],[2,2]]])close(minimumRectangle(p).area,0);});
test('triangle minimum rectangle',()=>close(minimumRectangle([[0,0],[4,0],[1,2]]).area,8));
