import assert from "node:assert/strict";
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
const base=fileURLToPath(new URL(".",import.meta.url));
const configs=JSON.parse(readFileSync(path.join(base,"site-config.json"),"utf8"));
const hosting=JSON.parse(readFileSync(path.join(base,"firebase.json"),"utf8")).hosting;
const publisher="google.com, pub-7279753852255468, DIRECT, f08c47fec0942fa0\n";
for(const site of configs){
 const root=path.join(base,"sites",site.slug,"public");
 const h=hosting.find(x=>x.target===site.target);assert.equal(h.public,"sites/"+site.slug+"/public");
 assert.ok(!h.rewrites,"Do not mask missing routes with index rewrite");
 const host="https://"+site.host;
 const pages=["/","/fr/"];if(!site.package)pages.push("/privacy/","/fr/privacy/");
 const expectedLocs=pages.map(p=>host+p);
 const sitemap=readFileSync(path.join(root,"sitemap.xml"),"utf8");
 assert.deepEqual([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(x=>x[1]),expectedLocs);
 const robots=readFileSync(path.join(root,"robots.txt"),"utf8");
 assert.ok(robots.includes("Sitemap: "+host+"/sitemap.xml"));
 const adfile=path.join(root,"app-ads.txt");assert.equal(existsSync(adfile),site.ads);
 if(site.ads)assert.equal(readFileSync(adfile,"utf8"),publisher);
 for(const page of pages){
  const html=readFileSync(path.join(root,page,"index.html"),"utf8");
  assert.ok(html.includes('rel="canonical" href="'+host+page+'"'));
  assert.ok(html.includes('hreflang="en"')&&html.includes('hreflang="fr"'));
  const enPage=page.endsWith("/privacy/")?"/privacy/":"/";
  const frPage=enPage==="/" ? "/fr/" : "/fr/privacy/";
  for(const [lang,route] of [["en",enPage],["fr",frPage],["x-default",enPage]]){
   assert.ok(html.includes('hreflang="'+lang+'" href="'+host+route+'"'),site.slug+" invalid alternate");
  }
  assert.ok(html.includes('property="og:url" content="'+host+page+'"'),site.slug+" wrong social URL");
  assert.ok(!/https:\/\/boyoapps(?:-powerwave|-duct-tape|-next-up|-ti-pwen)?\.web\.app/.test(html),site.slug+" old hostname");

  assert.ok(html.includes('<meta name="description"')&&html.includes('<meta property="og:title"'));
  if(page==="/"||page==="/fr/"){
   if(site.package)assert.ok(html.includes("id="+site.package)&&html.includes("data-store-link"));
   else assert.ok(html.includes('data-release-status="pending"')&&!html.includes("data-store-link"));
   assert.ok((html.match(/<figure>/g)||[]).length>=2);
  }
  for(const match of html.matchAll(/(?:src|href)="(\/[^"#]*)(?:#[^"]*)?"/g)){
    const local=match[1];const target=path.join(root,local);
    assert.ok(existsSync(local.endsWith("/")?path.join(target,"index.html"):target),site.slug+" missing "+local);
  }
 }
 console.log(site.slug+" verified ("+pages.length+" localized pages, exact links/assets/SEO)");
}
console.log("All four independent microsite directories verified.");
