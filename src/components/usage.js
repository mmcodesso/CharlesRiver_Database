// Only reviewed document paths have codes. Keep the catalog in sync with the collector.
const codes = new Map(Object.entries({
  "/": "cr-001",
  "/docs": "cr-002",
  "/docs/analytics": "cr-003",
  "/docs/analytics/analysis-tracks": "cr-004",
  "/docs/analytics/cases": "cr-005",
  "/docs/analytics/cases/audit-review-pack-case": "cr-006",
  "/docs/analytics/cases/design-services-performance-case": "cr-007",
  "/docs/analytics/cases/financial-statement-bridge-case": "cr-008",
  "/docs/analytics/cases/manufacturing-labor-cost-case": "cr-009",
  "/docs/analytics/cases/o2c-trace-case": "cr-010",
  "/docs/analytics/cases/p2p-accrual-settlement-case": "cr-011",
  "/docs/analytics/cases/product-portfolio-profitability-case": "cr-012",
  "/docs/analytics/cases/workforce-coverage-and-attendance-case": "cr-013",
  "/docs/analytics/excel-guide": "cr-014",
  "/docs/analytics/reports/absence-rate-by-work-location-job-family-month": "cr-015",
  "/docs/analytics/reports/annual-balance-sheet": "cr-016",
  "/docs/analytics/reports/annual-direct-cash-flow": "cr-017",
  "/docs/analytics/reports/annual-income-statement": "cr-018",
  "/docs/analytics/reports/annual-indirect-cash-flow": "cr-019",
  "/docs/analytics/reports/ap-aging": "cr-020",
  "/docs/analytics/reports/approval-and-sod-review": "cr-021",
  "/docs/analytics/reports/ar-aging": "cr-022",
  "/docs/analytics/reports/budget-vs-actual-by-cost-center": "cr-023",
  "/docs/analytics/reports/budget-vs-actual-revenue-price-volume-cost-bridge": "cr-024",
  "/docs/analytics/reports/budget-vs-actual-statement-bridge-monthly": "cr-025",
  "/docs/analytics/reports/budget-vs-actual-working-capital-and-cash-bridge": "cr-026",
  "/docs/analytics/reports/cash-conversion-timing-review": "cr-027",
  "/docs/analytics/reports/customer-credit-and-refunds": "cr-028",
  "/docs/analytics/reports/customer-deposits-and-unapplied-cash-aging": "cr-029",
  "/docs/analytics/reports/customer-sales-mix-by-region-and-item-group": "cr-030",
  "/docs/analytics/reports/debt-amortization-and-cash-impact": "cr-031",
  "/docs/analytics/reports/design-service-revenue-and-billed-hours": "cr-032",
  "/docs/analytics/reports/design-service-utilization-and-labor-margin": "cr-033",
  "/docs/analytics/reports/fixed-asset-rollforward": "cr-034",
  "/docs/analytics/reports/forecast-error-and-bias-by-collection-and-style-family": "cr-035",
  "/docs/analytics/reports/gross-to-net-payroll-review": "cr-036",
  "/docs/analytics/reports/headcount-by-cost-center-and-job-family": "cr-037",
  "/docs/analytics/reports/hourly-payroll-hours-to-paid-earnings-bridge": "cr-038",
  "/docs/analytics/reports/inventory-coverage-and-projected-stockout-risk": "cr-039",
  "/docs/analytics/reports/labor-and-headcount-by-work-location-job-family-cost-center": "cr-040",
  "/docs/analytics/reports/monthly-ap-aging-detail": "cr-041",
  "/docs/analytics/reports/monthly-ap-aging-summary": "cr-042",
  "/docs/analytics/reports/monthly-ar-aging-detail": "cr-043",
  "/docs/analytics/reports/monthly-ar-aging-summary": "cr-044",
  "/docs/analytics/reports/monthly-balance-sheet": "cr-045",
  "/docs/analytics/reports/monthly-direct-cash-flow": "cr-046",
  "/docs/analytics/reports/monthly-income-statement": "cr-047",
  "/docs/analytics/reports/monthly-indirect-cash-flow": "cr-048",
  "/docs/analytics/reports/monthly-revenue-and-gross-margin": "cr-049",
  "/docs/analytics/reports/monthly-work-center-utilization": "cr-050",
  "/docs/analytics/reports/overtime-approval-coverage-and-concentration": "cr-051",
  "/docs/analytics/reports/paid-without-clock-and-clock-without-pay-review": "cr-052",
  "/docs/analytics/reports/payroll-and-people-cost-mix-by-cost-center-job-family-level": "cr-053",
  "/docs/analytics/reports/payroll-cash-payments-and-remittances": "cr-054",
  "/docs/analytics/reports/payroll-control-review": "cr-055",
  "/docs/analytics/reports/payroll-expense-mix-by-cost-center-and-pay-class": "cr-056",
  "/docs/analytics/reports/payroll-liability-rollforward": "cr-057",
  "/docs/analytics/reports/potential-anomaly-review": "cr-058",
  "/docs/analytics/reports/price-realization-vs-list-by-customer-and-portfolio": "cr-059",
  "/docs/analytics/reports/pro-forma-monthly-balance-sheet": "cr-060",
  "/docs/analytics/reports/pro-forma-monthly-income-statement": "cr-061",
  "/docs/analytics/reports/pro-forma-monthly-indirect-cash-flow": "cr-062",
  "/docs/analytics/reports/punch-to-pay-bridge-for-hourly-workers": "cr-063",
  "/docs/analytics/reports/rough-cut-capacity-load-vs-available-hours": "cr-064",
  "/docs/analytics/reports/sales-and-margin-by-collection-and-style": "cr-065",
  "/docs/analytics/reports/sales-commission-expense-by-rep-segment": "cr-066",
  "/docs/analytics/reports/sales-commission-payable-rollforward": "cr-067",
  "/docs/analytics/reports/supplier-lead-time-and-receipt-reliability": "cr-068",
  "/docs/analytics/reports/supplier-purchasing-activity-by-category": "cr-069",
  "/docs/analytics/reports/trial-balance-by-period": "cr-070",
  "/docs/analytics/reports/work-order-throughput": "cr-071",
  "/docs/analytics/reports/working-capital-bridge-by-month": "cr-072",
  "/docs/analytics/sql-guide": "cr-073",
  "/docs/company-story": "cr-074",
  "/docs/dataset-overview": "cr-075",
  "/docs/downloads": "cr-076",
  "/docs/learn-and-practice": "cr-077",
  "/docs/learn-and-practice/bpmn-controls-workshop": "cr-078",
  "/docs/learn-and-practice/connect-the-records": "cr-079",
  "/docs/learn-and-practice/find-the-accounting-entries": "cr-080",
  "/docs/learn-and-practice/follow-an-estimate-into-settlement": "cr-081",
  "/docs/learn-and-practice/follow-customer-settlement": "cr-082",
  "/docs/learn-and-practice/follow-design-time-into-billing": "cr-083",
  "/docs/learn-and-practice/follow-hours-into-payroll": "cr-084",
  "/docs/learn-and-practice/manufacturing-cost-flow": "cr-085",
  "/docs/learn-and-practice/meet-the-records": "cr-086",
  "/docs/learn-and-practice/read-an-order": "cr-087",
  "/docs/learn-and-practice/receipt-to-payable": "cr-088",
  "/docs/learn-and-practice/source-to-ledger": "cr-089",
  "/docs/learn-and-practice/turn-records-into-a-conclusion": "cr-090",
  "/docs/process-flows": "cr-091",
  "/docs/processes/design-services": "cr-092",
  "/docs/processes/manual-journals-and-close": "cr-093",
  "/docs/processes/manufacturing": "cr-094",
  "/docs/processes/o2c": "cr-095",
  "/docs/processes/p2p": "cr-096",
  "/docs/processes/payroll": "cr-097",
  "/docs/reference/posting": "cr-098",
  "/docs/reference/schema": "cr-099",
  "/docs/roadmap": "cr-100",
  "/docs/teach-with-data/instructor-adoption": "cr-101",
  "/docs/technical-guide": "cr-102",
  "/docs/technical/dataset-delivery": "cr-103",
  "/docs/why-this-dataset": "cr-104"
}));
const release = "https://github.com/mmcodesso/CharlesRiver_Database/releases/latest/download/CharlesRiver";
const resources = new Map([
  [release + ".sqlite", "data-sqlite"],
  [release + ".xlsx", "data-xlsx"],
  [release + "_csv.zip", "data-csv"],
  ["https://aa.accountinganalyticshub.com/", "textbook"],
  ["https://accountinganalyticshub.com/", "hub-home"],
]);
const offKey = "cr-usage-off";
let page, viewed = false, started = false, checkpoint = 0, idle = 0;

export function preference() {
  try {
    if (navigator.globalPrivacyControl || navigator.doNotTrack === "1" || window.doNotTrack === "1")
      return "signal";
    return localStorage.getItem(offKey) === "1" ? "off" : "on";
  } catch {
    return "unavailable";
  }
}

export function choose(off) {
  try {
    if (off) localStorage.setItem(offKey, "1");
    else localStorage.removeItem(offKey);
    reset();
    return preference();
  } catch {
    return "unavailable";
  }
}

function allowed() {
  return page && window.top === window && !window.opener && preference() === "on" &&
    navigator.webdriver !== true && !document.prerendering &&
    !/bot\b|crawler|spider|headless(?:chrome|bot)|GoogleOther|ChatGPT-User|Claude-User|lighthouse|facebookexternalhit/i.test(navigator.userAgent);
}
function send(details) {
  try {
    if (!allowed()) return;
    const event = {v: 2, id: crypto.randomUUID(), at: new Date().toISOString(), page, ...details};
    void fetch("/v1/river", {
      method: "POST", credentials: "omit", referrerPolicy: "no-referrer",
      headers: {"Content-Type": "application/json"}, keepalive: true,
      redirect: "error", body: JSON.stringify(event)
    }).catch(() => {});
  } catch {
    // Reading, navigation and file access never depend on statistics.
  }
}
function reset() {
  viewed = false;
  checkpoint = idle = 0;
}
function flush() {
  const now = performance.now();
  const ms = Math.floor(Math.min(now, idle) - checkpoint);
  if (viewed && ms >= 1000 && ms <= 60000) send({kind: "active", ms});
  checkpoint = now;
}
function resume() {
  if (document.visibilityState !== "visible" || !allowed()) return;
  if (!viewed) send({kind: "view"});
  viewed = true;
  checkpoint = performance.now();
  idle = checkpoint + 30000;
}
function activity(e) {
  if (!e.isTrusted || !viewed || document.hidden) return;
  const now = performance.now();
  if (now > idle) { flush(); checkpoint = now; }
  idle = now + 30000;
}
function start() {
  started = true;
  for (const name of ["pointerdown", "scroll", "keydown", "touchstart"])
    window.addEventListener(name, activity, {capture:true, passive:true});
  document.addEventListener("click", e => {
    if (!e.isTrusted || !viewed || document.hidden) return;
    const target = resources.get(e.target?.closest?.("a[href]")?.href);
    if (target) send({kind:"outbound", target});
  }, true);
  window.addEventListener("storage", e => {
    if (e.key === offKey || e.key === null) { reset(); resume(); }
  });
  document.addEventListener("prerenderingchange", () => { if (!viewed) resume(); });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { flush(); idle = 0; }
    else resume();
  });
  window.addEventListener("pagehide", () => { flush(); reset(); });
  window.addEventListener("pageshow", e => { if (e.persisted) resume(); });
  window.setInterval(() => { if (viewed && !document.hidden) flush(); }, 15000);
}
export function onRouteDidUpdate({location}) {
  try {
    if (window.location.origin !== "https://charlesriver.accountinganalyticshub.com") return;
    const next = codes.get(location.pathname.replace(/\/$/, "") || "/");
    if (page === next) return;
    flush();
    reset();
    page = next;
    if (!started && page) start();
    resume();
  } catch {
    reset();
  }
}
