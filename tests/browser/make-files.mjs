// Makes public/Samir-Thapa-Resume.pdf from the /resume page and public/og.jpg from the home page.
// Run after a build, then build again so that dist/ gets the new files.
import { serve,open,DIST } from './lib.mjs'
const s=await serve(DIST,4406),b=await open(),U='http://localhost:4406'
await Promise.all([
 (async()=>{const p=await b.newPage();await p.goto(U+'/resume',{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);await p.pdf({path:'public/Samir-Thapa-Resume.pdf',preferCSSPageSize:true,printBackground:true,tagged:true})})(),
 (async()=>{const p=await b.newPage({viewport:{width:1200,height:630}});await p.goto(U,{waitUntil:'networkidle'});await p.addStyleTag({content:'header{display:none!important}.hero{height:630px!important}.hero .wrap>div{display:none!important}'});await p.waitForTimeout(300);await p.screenshot({path:'public/og.jpg',type:'jpeg',quality:88})})(),
])
await b.close();s.close();console.log('ok')
