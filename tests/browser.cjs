const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const http=require('node:http');
const {chromium}=require('playwright');
const root=path.resolve(__dirname,'../site'),prefix='/square-operator-register/';
const files=new Set(fs.readdirSync(root,{recursive:true}).filter(x=>fs.statSync(path.join(root,x)).isFile()));
const mime={'.html':'text/html','.mjs':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.txt':'text/plain','.xml':'application/xml'};
const server=http.createServer((req,res)=>{
  const u=new URL(req.url,'http://localhost');
  let name=u.pathname.startsWith(prefix)?u.pathname.slice(prefix.length):'';
  if(u.pathname===prefix)name='index.html';
  const ok=files.has(name);if(!ok)name='404.html';
  res.writeHead(ok?200:404,{'Content-Type':mime[path.extname(name)]||'text/plain'});
  res.end(fs.readFileSync(path.join(root,name)));
});
async function text(page,id,value){assert.equal(await page.locator('#'+id).textContent(),String(value),id);}
async function receipt(page,a,b,forward,reverse,inverse,commute){for(let [id,v] of Object.entries({forward,reverse,inverse,commute}))await text(page,id,v);await text(page,'applied',a+' then '+b);await text(page,'proof',forward+' then '+inverse+' = I');assert.equal(await page.locator('#first').inputValue(),a);assert.equal(await page.locator('#second').inputValue(),b);assert.equal(await page.locator('.table-button').count(),64);assert.equal(await page.locator('.table-button[aria-pressed=true]').count(),1);assert.equal(await page.locator('.table-button.reverse-cell').count(),a===b?0:1);}
async function coord(page,id,index,x,y){let c=page.locator('#'+id+' circle[data-index="'+index+'"]');assert.equal(await c.getAttribute('cx'),String(50+x*18));assert.equal(await c.getAttribute('cy'),String(50+y*18));assert.equal(await c.getAttribute('data-x'),String(x));assert.equal(await c.getAttribute('data-y'),String(y));}
async function journey(browser,url,width,motion){
 const ctx=await browser.newContext({viewport:{width,height:900},hasTouch:width<=390,reducedMotion:motion});const page=await ctx.newPage(),errors=[],outside=[];page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(!r.url().startsWith(url))outside.push(r.url());});
 for(let name of ['', 'method.html','studio.html','privacy.html']){assert.equal((await page.goto(url+name)).status(),200);assert.equal(await page.locator('h1').count(),1);assert.equal(await page.locator('img').evaluateAll(a=>a.every(e=>e.complete&&e.naturalWidth>0)),true)}
 await page.goto(url+'lab.html');await page.locator('.table-button').first().waitFor();await receipt(page,'R','S','R3S','RS','R3S','Different results');await coord(page,'forward-mark',0,-1,-2);await coord(page,'reverse-mark',0,1,2);await coord(page,'restored-mark',0,-2,-1);
 await page.locator('#swap').click();await text(page,'draft','S then R = RS');await text(page,'forward','R3S');if(width<=390)await page.locator('#apply').tap();else await page.locator('#apply').click();await receipt(page,'S','R','RS','R3S','RS','Different results');await coord(page,'forward-mark',0,1,2);
 await page.locator('.table-button[data-first=R][data-second=R]').focus();await page.keyboard.press('Space');await text(page,'draft','R then R = R2');await text(page,'forward','RS');await page.locator('#apply').click();await receipt(page,'R','R','R2','R2','R2','Same result');await coord(page,'forward-mark',0,2,1);
 await page.locator('#undo').click();await receipt(page,'S','R','RS','R3S','RS','Different results');
 await page.locator('#first').selectOption({value:'R3'});await page.locator('#second').selectOption({value:'R'});await page.locator('#apply').click();await receipt(page,'R3','R','I','I','I','Same result');await coord(page,'forward-mark',0,-2,-1);
 await page.locator('#reset').click();await receipt(page,'R','S','R3S','RS','R3S','Different results');await text(page,'history',0);assert.equal(await page.locator('#undo').isDisabled(),true);
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));assert.equal((await page.goto(url+'unknown')).status(),404);assert.match(await page.locator('h1').innerText(),/missing/);assert.deepEqual(errors,[]);assert.deepEqual(outside,[]);await ctx.close();
}
(async()=>{
  assert.ok(process.env.CHROMIUM_PATH,'Use an existing Chrome executable.');
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const url='http://127.0.0.1:'+server.address().port+prefix;
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,headless:true,args:['--no-sandbox']});
  try{for(const width of [1280,768,390,320])for(const motion of ['no-preference','reduce']){
    await journey(browser,url,width,motion);console.log('Passed',width,motion);
  }}finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
