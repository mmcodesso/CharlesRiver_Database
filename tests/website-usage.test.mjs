import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {test} from "node:test";
import vm from "node:vm";

const source = readFileSync(new URL("../src/components/usage.js", import.meta.url), "utf8");
function fixture({webdriver = false, userAgent = "synthetic", off = false, prerendering = false} = {}) {
  let now = 0;
  const events = [], listeners = {};
  const listen = (event, fn) => { listeners[event] = fn; };
  const window = {location:{origin:"https://charlesriver.accountinganalyticshub.com"}, addEventListener:listen, setInterval() {}};
  window.top = window;
  const document = {addEventListener:listen, visibilityState:"visible", prerendering};
  const context = vm.createContext({
    document, window, performance:{now:()=>now}, navigator:{webdriver, userAgent},
    localStorage:{getItem:()=>off ? "1" : null}, crypto:{randomUUID:()=>"synthetic"},
    fetch:(path, init)=>{events.push({path, init, ...JSON.parse(init.body)}); return Promise.resolve();}
  });
  vm.runInContext(source.replaceAll("export function", "function"), context);
  const visit = pathname => context.onRouteDidUpdate({location:{pathname}});
  visit("/");
  return {events, visit, document, listeners, tick:ms=>{now+=ms;}};
}

test("send only approved pages and whole intervals of at least a second", () => {
  const {events, visit, tick, listeners} = fixture();
  tick(999);
  visit("/docs");
  tick(1000);
  visit("/docs/downloads/");
  tick(80000);
  listeners.pagehide();
  visit("/unknown");
  assert.deepEqual(events.map(e=>e.ms ?? e.page), ["cr-001","cr-002",1000,"cr-076",30000]);
  for (const {path, init} of events) {
    assert.equal(path,"/v1/river");
    assert.equal(init.credentials,"omit");
    assert.equal(init.referrerPolicy,"no-referrer");
    assert.equal(init.redirect,"error");
    assert.deepEqual(Object.keys(init.headers),["Content-Type"]);
  }
});
test("skip opt-outs, automation and prerenders until activation", () => {
  for (const options of [{off:true},{webdriver:true},{userAgent:"Googlebot/2.1"},{userAgent:"HeadlessChrome"}]) {
    assert.equal(fixture(options).events.length,0);
  }
  const {events,document,listeners} = fixture({prerendering:true});
  assert.equal(events.length,0);
  document.prerendering = false;
  listeners.prerenderingchange();
  assert.equal(events.length,1);
});
