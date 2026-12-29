export const operations=Object.freeze(['I','R','R2','R3','S','RS','R2S','R3S']);
const pair=id=>{let index=operations.indexOf(id);if(index<0)throw Error('Unknown operation');return [index%4,index>=4?1:0]};
const name=(k,s)=>operations[((k%4)+4)%4+4*s];
// id=R^k S^s, apply S (left-right reflection) then k clockwise quarter turns in screen coordinates.
export function transform(id,[x,y]){let [k,s]=pair(id);if(s)x=-x;for(let i=0;i<k;i++)[x,y]=[-y,x];return [x===0?0:x,y===0?0:y]}
export function compose(first,second){let [a,f]=pair(first),[b,g]=pair(second);return name(b+(g?-a:a),f^g)}
export function inverse(id){return operations.find(op=>compose(id,op)==='I'&&compose(op,id)==='I')}
export const points=Object.freeze([Object.freeze([-2,-1]),Object.freeze([1,-2]),Object.freeze([2,1]),Object.freeze([0,2])]);
export const initial=Object.freeze({first:'R',second:'S'});
export function register(c){pair(c.first);pair(c.second);let forward=compose(c.first,c.second),reverse=compose(c.second,c.first),inv=inverse(forward);return {forward,reverse,inv,commute:forward===reverse,undoProof:compose(forward,inv),forwardPoints:points.map(p=>transform(forward,p)),reversePoints:points.map(p=>transform(reverse,p)),restored:points.map(p=>transform(inv,transform(forward,p)))}}
export class Editor{constructor(){this.reset()}reset(){this.current=initial;this.history=[]}apply(c){register(c);let next=Object.freeze({first:c.first,second:c.second});if(next.first===this.current.first&&next.second===this.current.second)return false;this.history.push(this.current);if(this.history.length>32)this.history.shift();this.current=next;return true}undo(){if(!this.history.length)return false;this.current=this.history.pop();return true}}
