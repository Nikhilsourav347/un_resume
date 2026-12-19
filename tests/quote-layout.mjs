import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const browser=await chromium.launch({headless:true,executablePath:process.env.BROWSER_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe'});
try{
 const page=await browser.newPage({reducedMotion:'reduce'});
 await page.goto(process.env.PREVIEW_URL||'http://localhost:4173',{waitUntil:'networkidle'});
 for(const width of [1440,768,390,320]){
  await page.setViewportSize({width,height:900});
  for(const id of ['turning','choice']){
   const node=page.locator('#'+id);const size=await node.boundingBox();assert.ok(size.height>=828);
   const fits=await node.locator('blockquote').evaluate(el=>{const a=el.getBoundingClientRect(),b=el.closest('section').getBoundingClientRect();return a.left>=b.left&&a.right<=b.right&&a.bottom<=b.bottom});assert.ok(fits,`${width}: ${id} typography clipped`);
   await node.screenshot({path:`test-results/final-${width}-${id}.png`,style:'.header,.skip-link,.page-dots{visibility:hidden!important}'});
  }
 }
 console.log('PASS full-screen quote layouts at desktop, tablet, mobile and small mobile');
}finally{await browser.close()}
