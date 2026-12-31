// Daily anonymous active/new/total user heartbeat for docs.onetapsave.com
(function () {
  try {
    var ua = navigator.userAgent || "";
    if (navigator.webdriver || /HeadlessChrome|PhantomJS|Playwright|Puppeteer|Bytespider|GPTBot|ClaudeBot|CCBot|AhrefsBot|SemrushBot|\b(?:bot|crawler|spider)\b/i.test(ua)) return;
    if (localStorage.getItem("ot_notrack") === "1") return;
    var today = new Date().toISOString().slice(0, 10);
    if (localStorage.getItem("ot_hb_d") === today) return;
    var cid = localStorage.getItem("ot_hb_cid");
    if (!cid) {
      cid = (crypto.randomUUID ? crypto.randomUUID() : (Date.now().toString(36) + Math.random().toString(36).slice(2))).replace(/-/g, "");
      localStorage.setItem("ot_hb_cid", cid);
    }
    var platform = /Android|iPhone|iPad|iPod|Mobile/i.test(ua) ? "mobile-web" : "desktop-web";
    fetch("https://onetapsave.com/api/usage/v1/web", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        event: "heartbeat",
        clientId: cid,
        product: "web-docs",
        platform: platform,
        language: (document.documentElement.lang || "en").toLowerCase(),
      }),
    }).then(function (r) {
      if (r.ok || r.status === 204) localStorage.setItem("ot_hb_d", today);
    }).catch(function () {});
  } catch (e) {}
})();
