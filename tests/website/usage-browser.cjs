// Run after npm run build with Playwright available via NODE_PATH. No test event leaves the browser.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const {chromium} = require("playwright");
const base = "https://charlesriver.accountinganalyticshub.com";
const build = path.resolve(__dirname, "../../build");
const live = process.argv.includes("--published");
async function check(browser, width, mode) {
  const context = await browser.newContext({serviceWorkers: "block", viewport: {width, height: 850}, javaScriptEnabled: mode !== "disabled"});
  const events = [], errors = [];
  await context.route("**/*", async route => {
    const request = route.request(), url = new URL(request.url());
    if (url.origin !== base) return route.abort();
    if (url.pathname === "/v1/river") {
      const h = await request.allHeaders();
      events.push({body: request.postDataJSON(), clean: !h.cookie && !h.referer && h.origin === base});
      return route.fulfill({status:202, body:""});
    }
    if (request.method() !== "GET") return route.abort();
    if (live) return route.continue();
    const file = path.resolve(build,"."+decodeURIComponent(url.pathname));
    if (file!==build && !file.startsWith(build+path.sep)) return route.abort();
    const found = [file,file+".html",path.join(file,"index.html")].find(p=>fs.statSync(p,{throwIfNoEntry:false})?.isFile());
    return found ? route.fulfill({path:found}) : route.fulfill({status:404, body:""});
  });
  if (mode) await context.addInitScript(mode=>{
    if (mode==="storage") Object.defineProperty(window,"localStorage",{get(){throw Error("blocked");}});
    if (mode==="gpc" || mode==="dnt") Object.defineProperty(navigator,mode==="gpc"?"globalPrivacyControl":"doNotTrack",{value:mode==="gpc"?true:"1"});
  },mode);
  try {
    const p = await context.newPage();
    p.on("pageerror",e=>errors.push(e.name));
    p.setDefaultTimeout(13000);
    const visit = async route => {
      const result=await p.goto(base+route);
      assert.equal(result.status(),200);
      await p.locator(route.startsWith("/search")?"h1":"main").first().waitFor();
      assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),route);
    };
    const sent = kind => p.waitForResponse(r=>r.url()===base+"/v1/river" && r.request().postDataJSON().kind===kind);
    if(mode){
      await visit("/docs/downloads");await visit("/");
      assert.equal(events.length,0);
    }else{
      await Promise.all([sent("view"),visit("/?source=synthetic#start")]);
      assert.equal(events[0].body.page,"cr-001");
      assert.equal(await p.evaluate(()=>localStorage.getItem("cr-usage-off")),null);
      await Promise.all([sent("view"),p.locator('footer a[href="/docs/downloads"]').first().click()]);
      await p.waitForURL("**/docs/downloads");
      const link=p.locator('a[href$="/CharlesRiver.sqlite"]').first();
      await link.evaluate(node=>node.addEventListener("click",e=>e.preventDefault(),{once:true}));
      await Promise.all([sent("outbound"),link.click()]);
      assert.equal(events.at(-1).body.target,"data-sqlite");
      assert.equal(events.filter(e=>e.body.kind==="view").length,2);
      assert(events.some(e=>e.body.kind==="active"));
      assert.equal(await p.locator('footer a[href="/privacy"]').count(), 0);
      await visit("/privacy");
      const off=p.getByRole("button",{name:"Turn off usage statistics"});
      await off.focus();await off.press("Space");
      await p.getByRole("button",{name:"Turn on usage statistics"}).waitFor();
      assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
      const size=events.length;
      await visit("/docs/analytics#report-ar-aging");
      await p.locator("#report-ar-aging").waitFor();
      await visit("/privacy");assert.equal(events.length,size);
      await p.getByRole("button",{name:"Turn on usage statistics"}).click();
      await visit("/search?q=synthetic");
      assert.equal(events.length,size);
      await Promise.all([sent("view"),visit("/docs/company-story")]);
      assert(events.every(({body:b,clean})=>clean && b.v===2 && /^cr-\d{3}$/.test(b.page) && Object.keys(b).every(k=>["v","id","page","kind","at","ms","target"].includes(k))));
      assert.equal(new Set(events.map(e=>e.body.id)).size,events.length);
      assert(!JSON.stringify(events).includes("synthetic"));
    }
    assert.deepEqual(errors,[]);
    console.log(width,mode||"usage and privacy","passed");
  } finally {await context.close();}
}
(async()=>{
  const browser=await chromium.launch();
  try {
    for(const width of [360,768,1280])await check(browser,width);
    for(const mode of ["gpc","dnt","storage","disabled"])await check(browser,390,mode);
  } finally {await browser.close();}
})().catch(e=>{console.error(e.message.slice(0,500),e.stack.split("\n").filter(s=>s.includes("usage-browser")).slice(0,2));process.exitCode=1});
