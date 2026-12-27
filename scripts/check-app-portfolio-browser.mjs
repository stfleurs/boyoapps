import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE ? pathToFileURL(process.env.PLAYWRIGHT_MODULE).href : "playwright");
const browser = await chromium.launch({headless:true});
try {
 for (const width of [360,1280]) {
  const page = await browser.newPage({viewport:{width,height:800}});
  for (const locale of ["en","fr"]) {
   for (const slug of ["","powerwave/","duct-tape-protocol/","solar-merge/","ti-pwen-ti-kwa/","next-up/"]) {
    const res=await page.goto("http://127.0.0.1:4173/"+locale+"/work/"+slug);
    assert.equal(res.status(),200);
    await page.locator("h1").first().waitFor();
    for (const img of await page.locator('img[src^="/images/"]').all()) {
     await img.scrollIntoViewIfNeeded();
     await img.waitFor({state:"visible"});
     assert.ok(await img.evaluate(async el=>{await el.decode();return el.naturalWidth>0;}));
    }
    const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2);
    assert.ok(!overflow,locale+"/"+slug+" overflows at "+width);
    assert.equal(await page.locator("a a").count(),0,"Nested link");
   }
  }
  await page.close();
 }
} finally {await browser.close();}
console.log("24 rendered portfolio pages checked at mobile and desktop widths.");
