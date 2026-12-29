import {operations,compose,register,Editor} from './model.mjs';
const $=id=>document.getElementById(id),editor=new Editor(),ns='http://www.w3.org/2000/svg',cells=[];
function draft(){return {first:$('first').value,second:$('second').value}};
function choose(a,b){$('first').value=a;$('second').value=b;preview();}
function preview(){let c=draft();$('draft').textContent=c.first+' then '+c.second+' = '+compose(c.first,c.second);$('status').textContent='Draft selected. Apply to compare.'}
function el(tag,attrs){let e=document.createElementNS(ns,tag);for(let [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));return e}
function drawing(id,p){let g=$(id),f=document.createDocumentFragment();f.append(el('polygon',{points:p.map(([x,y])=>(50+x*18)+','+(50+y*18)).join(' '),class:'shape'}));p.forEach(([x,y],i)=>{let c=el('circle',{cx:50+x*18,cy:50+y*18,r:5,class:'point p'+i,'data-index':i,'data-x':x,'data-y':y});f.append(c)});g.replaceChildren(f)}
function render(){let c=editor.current,r=register(c);$('first').value=c.first;$('second').value=c.second;$('draft').textContent=c.first+' then '+c.second+' = '+r.forward;
 $('forward').textContent=r.forward;$('reverse').textContent=r.reverse;$('inverse').textContent=r.inv;$('commute').textContent=r.commute?'Same result':'Different results';$('proof').textContent=r.forward+' then '+r.inv+' = '+r.undoProof;$('applied').textContent=c.first+' then '+c.second;
 drawing('forward-mark',r.forwardPoints);drawing('reverse-mark',r.reversePoints);drawing('restored-mark',r.restored);
 $('point-receipt').textContent=r.forwardPoints.map(([x,y],i)=>'P'+(i+1)+' ('+x+', '+y+')').join(' / ');
 $('undo').disabled=!editor.history.length;$('history').textContent=String(editor.history.length);
 for(let cell of cells){let on=cell.dataset.first===c.first&&cell.dataset.second===c.second;cell.setAttribute('aria-pressed',String(on));cell.classList.toggle('reverse-cell',cell.dataset.first===c.second&&cell.dataset.second===c.first&&!on);}
}
for(let a of operations){let tr=document.createElement('tr'),th=document.createElement('th');th.scope='row';th.textContent=a;tr.append(th);for(let b of operations){let td=document.createElement('td'),button=document.createElement('button');button.type='button';button.className='table-button';button.dataset.first=a;button.dataset.second=b;button.textContent=compose(a,b);button.setAttribute('aria-label',a+' then '+b+' gives '+compose(a,b));button.addEventListener('click',()=>choose(a,b));cells.push(button);td.append(button);tr.append(td)}$('table-rows').append(tr)}
for(let k of ['first','second'])$(k).addEventListener('change',preview);
$('swap').addEventListener('click',()=>{let c=draft();choose(c.second,c.first)});
$('apply').addEventListener('click',()=>{let changed=editor.apply(draft());render();$('status').textContent=changed?'Comparison applied.':'Settings unchanged.'});
$('undo').addEventListener('click',()=>{if(editor.undo()){render();$('status').textContent='Previous comparison restored.'}});
$('reset').addEventListener('click',()=>{editor.reset();render();$('status').textContent='Opening comparison restored.'});render();
