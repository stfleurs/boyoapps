import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";

const root = "https://boyoapps.web.app";
const live = {
 "vendrex-pos": "vendrex.pos", "tally-cart": "tally.cart", "receet-pro": "receet.pro",
 "solar-align": "com.solaralign", "boyomart": "com.boyomart.app", "next-up": "com.next.up",
 "gqrly": "qrtrack.hub", "solar-merge": "com.solar.merge", powerwave: "com.powerwave.app",
 "duct-tape-protocol": "com.boyoapps.ducttapeprotocol",
};
const external = { "wovia-transit": ["com.stfleurs.com","https://woviatransit.web.app/"], "media-relay": ["media.relay.app","https://mediarelayapp.web.app/"], kalkil: ["com.boyoapps.kalkil","https://kalkil.pages.dev/"] };
const standalone = { powerwave: "boyoapps-powerwave.web.app", "duct-tape-protocol": "boyoapps-duct-tape.web.app", "next-up": "boyoapps-next-up.web.app", "ti-pwen-ti-kwa": "boyoapps-ti-pwen.web.app" };
const html = (path) => readFileSync("out" + path + "index.html", "utf8");
const sitemap = readFileSync("out/sitemap.xml","utf8");
const locs = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
assert.equal(locs.length,new Set(locs).size,"Duplicate sitemap URLs");
assert.equal(readFileSync("out/app-ads.txt","utf8").trim(),"google.com, pub-7279753852255468, DIRECT, f08c47fec0942fa0");
for (const locale of ["en","fr"]) {
 const catalog = html("/"+locale+"/work/");
 for (const [slug,id] of Object.entries(live)) {
   assert.ok(catalog.includes("id="+id),slug+" not linked in catalog");
   const path = "/"+locale+"/work/"+slug+"/"; const page = html(path);
   const canonical = standalone[slug] ? "https://"+standalone[slug]+(locale==="fr"?"/fr/":"/") : root+path;
   const canonicalTag = [...page.matchAll(/<link\b[^>]*>/g)].map(x=>x[0]).find(tag=>tag.includes('rel="canonical"'));
   const actualCanonical = canonicalTag?.match(/href="([^"]+)"/)?.[1];
   assert.ok(actualCanonical,slug+" missing canonical");
   assert.equal(new URL(actualCanonical).href,new URL(canonical).href,slug+" canonical");
   if(standalone[slug])assert.ok(catalog.includes(canonical),slug+" standalone link");
   assert.ok(page.includes("id="+id),slug+" no Play CTA");
   assert.equal(locs.includes(root+path),!standalone[slug],slug+" local sitemap canonical mismatch");
 }
 for (const [slug,[id,url]] of Object.entries(external)) {
   assert.ok(catalog.includes(url) && catalog.includes("id="+id),slug+" external listing");
   assert.ok(!existsSync("out/"+locale+"/work/"+slug+"/index.html"),slug+" redundant page");
 }
 const pending = html("/"+locale+"/work/ti-pwen-ti-kwa/");
 assert.ok(pending.includes('data-release-status="pending"'));
 assert.ok(pending.includes("https://"+standalone["ti-pwen-ti-kwa"]+(locale==="fr"?"/fr/":"/")));
 assert.ok(!pending.includes("data-store-link"));
 assert.ok(catalog.includes("https://"+standalone["ti-pwen-ti-kwa"]+(locale==="fr"?"/fr/":"/")));
 assert.ok(!catalog.includes("id=ht.lakay.tipwentikwa"));
 assert.ok(html("/"+locale+"/work/ti-pwen-ti-kwa/privacy/").includes("boyoapps@gmail.com"));
 for (const slug of ["solar-merge","powerwave","duct-tape-protocol","ti-pwen-ti-kwa","next-up"]) {
   const page=html("/"+locale+"/work/"+slug+"/");
   const images=[...page.matchAll(/src="(\/images\/screenshots\/[^"]+)"/g)].map(m=>m[1]);
   assert.ok(images.length>=2,slug+" lacks genuine images");
   for (const img of images) assert.ok(existsSync("out"+img),img+" not exported");
 }
}
console.log("App catalog, store links, canonical sitemap, local images and root app-ads.txt verified.");
