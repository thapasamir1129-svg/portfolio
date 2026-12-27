import { serve,open,DIST,KEY } from './lib.mjs'; import sharp from 'sharp'
const s=await serve(DIST,4404),k=await serve(KEY,4405,true),b=await open()
const L=[['home','/'],['about','/about'],['skills','/skills'],['projects','/projects'],['mc','/projects/my-clothing'],['bus','/projects/bussathi'],['journey','/journey'],['resume','/resume'],['contact','/contact',4405],['nf','/nope']]
const q=L.flatMap(l=>[1440,820,390].map(w=>({n:l[0],u:`http://localhost:${l[2]||4404}${l[1]}`,w})))
await Promise.all([1,2,3].map(async()=>{while(q.length){const{n,u,w}=q.shift(),p=await b.newPage({viewport:{width:w,height:w>1000?900:800},reducedMotion:'reduce'});await p.goto(u,{waitUntil:'networkidle'});const h=await p.evaluate(()=>document.body.scrollHeight);for(let y=0;y<h;y+=700){await p.evaluate(y=>scrollTo(0,y),y);await p.waitForTimeout(40)}await p.evaluate(()=>scrollTo(0,0));await p.waitForTimeout(150);await p.screenshot({path:`tests/browser/shots/${n}-${w}.png`,fullPage:true});await p.close()}}))
await b.close();s.close();k.close()
for(const w of[1440,820,390]){const W=w>1000?640:w>600?480:300,B=await Promise.all(L.map(async([n])=>{const i=await sharp(`tests/browser/shots/${n}-${w}.png`).resize(W).toBuffer({resolveWithObject:true});return i}));for(const[g,a]of[['a',B.slice(0,3)],['b',B.slice(3,6)],['c',B.slice(6)]]){const H=Math.max(...a.map(x=>x.info.height));await sharp({create:{width:a.length*(W+12),height:H,channels:3,background:'#f0f'}}).composite(a.map((x,i)=>({input:x.data,left:i*(W+12),top:0}))).png().toFile(`tests/browser/shots/sheet-${g}-${w}.png`)}}
console.log('ok')
