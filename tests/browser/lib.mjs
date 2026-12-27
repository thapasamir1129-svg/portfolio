// Browser checks for the built site. How to run them: README.md
import { chromium } from 'playwright-core'; import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'
const here=import.meta.dirname
export const DIST=path.join(here,'../../dist'), KEY=path.join(here,'withkey')
const T={html:'text/html',js:'text/javascript',css:'text/css',svg:'image/svg+xml',jpg:'image/jpeg',webp:'image/webp',woff2:'font/woff2',pdf:'application/pdf'}
export const serve=(dir,port,spa)=>new Promise(r=>{const s=http.createServer((q,a)=>{const u=decodeURI(q.url.split('?')[0]);let f=[path.join(dir,u),path.join(dir,u==='/'?'index.html':u.replace(/\/$/,'')+'.html')].find(x=>fs.existsSync(x)&&fs.statSync(x).isFile()),c=200
 if(!f){f=path.join(dir,spa?'index.html':'404.html');c=spa?200:404} a.writeHead(c,{'content-type':T[f.split('.').pop()]||'text/plain'});fs.createReadStream(f).pipe(a)}).listen(port,()=>r(s))})
export const open=()=>chromium.launch({channel:'chrome'})
export const PAGES=['/','/about','/skills','/projects','/journey','/resume','/contact',...['my-clothing','shopzone','storly','cyber','gloreye','bussathi','krishiconnect-nepal','gloreya'].map(s=>'/projects/'+s),'/nope','/projects/nope']
