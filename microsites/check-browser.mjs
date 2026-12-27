import assert from "node:assert/strict";
import {spawn} from "node:child_process";
import {mkdir,readFile} from "node:fs/promises";
import {fileURLToPath,pathToFileURL} from "node:url";
import path from "node:path";
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE?pathToFileURL(process.env.PLAYWRIGHT_MODULE).href:"playwright");
const base=fileURLToPath(new URL(".",import.meta.url));
const configs=JSON.parse(await readFile(path.join(base,"site-config.json"),"utf8"));
const screenshotDir=path.join(base,"screenshots");
await mkdir(screenshotDir,{recursive:true});
const browser=await chromium.launch({headless:true});
const servers=[];
try{
 for(const [i,site] of configs.entries()){
  const port=4180+i, url="http://127.0.0.1:"+port;
  const proc=spawn("python3",["-m","http.server",String(port),"--directory",path.join(base,"sites",site.slug,"public")],{stdio:"ignore"});
  servers.push(proc);
  for(let retry=0;retry<30;retry++){try{const res=await fetch(url);if(res.ok)break;}catch{}await new Promise(r=>setTimeout(r,100));}
  for(const width of [320,390,1280]){
   const page=await browser.newPage({viewport:{width,height:900},deviceScaleFactor:1});
   for(const lang of ["en","fr"]){
    const route=lang==="fr"?"/fr/":"/";
    const response=await page.goto(url+route);assert.equal(response.status(),200);
    assert.equal(await page.locator("html").getAttribute("lang"),lang);
    for(const img of await page.locator("img").all()){
     await img.scrollIntoViewIfNeeded();assert.ok(await img.evaluate(async e=>{await e.decode();return e.naturalWidth>0}));
    }
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),site.slug+" overflows "+width+" "+lang);
    assert.equal(await page.locator("a a").count(),0);
    await page.locator("summary").first().click();assert.equal(await page.locator("details[open]").count(),1);
    await page.locator("summary").first().click();
    if(site.package){assert.equal(await page.locator("[data-store-link]").count(),2);}
    else {assert.equal(await page.locator("[data-store-link]").count(),0);await page.locator("[data-release-status]").waitFor();}
    await page.evaluate(()=>scrollTo(0,0));
    if(lang==="en"&&(width===390||width===1280))await page.screenshot({path:path.join(screenshotDir,site.slug+"-"+width+".png"),fullPage:true});
    await page.locator(".lang").click();assert.equal(new URL(page.url()).pathname,lang==="en"?"/fr/":"/");
   }
   if(!site.package){const res=await page.goto(url+"/privacy/");assert.equal(res.status(),200);assert.ok(await page.locator("h1").innerText());}
   await page.close();
  }
 }
}finally{await browser.close();for(const p of servers)p.kill();}
console.log("24 responsive localized marketing renders, links, images and FAQ interactions verified.");
