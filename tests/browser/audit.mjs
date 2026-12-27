import { serve,open,PAGES,DIST } from './lib.mjs'; import fs from 'node:fs'
const s=await serve(DIST,4401),b=await open(),U='http://localhost:4401',axe=fs.readFileSync('node_modules/axe-core/axe.min.js','utf8'); let bad=0; const say=(...a)=>{bad++;console.log('PROBLEM',...a)}, links=new Set, ext=new Set
const q=[...PAGES]; await Promise.all([1,2,3].map(async()=>{const p=await b.newPage({viewport:{width:1440,height:900}}); let cur; p.on('pageerror',e=>say(cur,e.message)); p.on('console',m=>{if(m.type()==='error'&&!/404/.test(m.text()))say(cur,m.text())})
 while(q.length){cur=q.shift(); const r=await p.goto(U+cur,{waitUntil:'networkidle'}); const html=await r.text(); const want=cur.includes('nope')?404:200; if(r.status()!==want)say(cur,r.status())
  const d=await p.evaluate(()=>({t:document.title,h:document.querySelectorAll('h1').length,rb:document.querySelector('[name=robots]').content,l:[...document.querySelectorAll('a[href]')].map(a=>a.getAttribute('href')),img:[...document.images].filter(i=>i.complete&&!i.naturalWidth).map(i=>i.src),ul:[...document.querySelectorAll('a')].filter(a=>getComputedStyle(a).textDecorationLine!=='none').length}))
  if(d.h!==1)say(cur,'h1',d.h); if(d.img.length)say(cur,d.img); if(d.ul)say(cur,'underlined links',d.ul); if((d.rb==='noindex')!==cur.includes('nope'))say(cur,'robots',d.rb)
  const st=html.match(/<title>([^<]*)/)[1].replace(/&amp;/g,'&'); if(st!==d.t)say(cur,'title',st,'|',d.t)
  d.l.forEach(l=>l.startsWith('/')?links.add(l):ext.add(l))
  await p.evaluate(axe); const v=await p.evaluate(()=>axe.run().then(r=>r.violations.map(v=>v.id+': '+v.nodes.slice(0,2).map(n=>n.html.slice(0,120)).join(' || ')))); v.forEach(x=>say(cur,'axe',x))
  for(const w of [320,390,768,1024]){await p.setViewportSize({width:w,height:800}); const o=await p.evaluate(()=>{const W=document.documentElement.clientWidth;return [...document.querySelectorAll('main *,header *,footer *')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.right>W+1&&!e.closest('svg')&&!e.closest('.sr-only')&&!e.classList.contains('hero-photo')}).slice(0,2).map(e=>e.outerHTML.slice(0,90))}); if(o.length)say(cur,w,'overflow',o)}
  await p.setViewportSize({width:1440,height:900})}}))
for(const l of links){const r=await fetch(U+l); if(!r.ok)say('dead link',l,r.status)}
await Promise.all([...ext].filter(e=>e.startsWith('http')&&!e.includes('linkedin')).map(async e=>{const r=await fetch(e).catch(e=>({status:e.message})); if(r.status!==200)say('external',e,r.status)}))
console.log('pages',PAGES.length,'internal links',links.size,'external',[...ext]); console.log('problems',bad); await b.close(); s.close()
