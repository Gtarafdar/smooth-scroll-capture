(() => {
  let rafId = null;
  let delayId = null;
  let countdownId = null;

  function startSmoothScroll({ durationMs = 10000, delayMs = 0 }) {
    stopSmoothScroll();
    const run = () => {
      const docEl = document.documentElement;
      const body = document.body || docEl;
      let win = window;
      let total = Math.max(docEl.scrollHeight, body.scrollHeight) - window.innerHeight;
      // Fallback: main window can't scroll (e.g. WPBakery frontend editor), scroll the biggest same-origin iframe
      if (total <= 0) {
        for (const f of document.querySelectorAll("iframe")) {
          try {
            const w = f.contentWindow, d = w.document;
            const t = Math.max(d.documentElement.scrollHeight, d.body ? d.body.scrollHeight : 0) - w.innerHeight;
            if (t > total) { total = t; win = w; }
          } catch (_) { /* cross-origin iframe, skip */ }
        }
      }
      if (total <= 0) return;
      const startY = win.scrollY || 0;
      const t0 = performance.now();

      function frame(t) {
        const p = Math.min((t - t0) / durationMs, 1);
        win.scrollTo(0, startY + total * p);
        if (p < 1) rafId = requestAnimationFrame(frame);
        else stopSmoothScroll();
      }
      rafId = requestAnimationFrame(frame);
    };
    if (delayMs > 0) {
      let left = Math.ceil(delayMs / 1000);
      showCountdown(left);
      countdownId = setInterval(() => {
        left -= 1;
        if (left > 0) showCountdown(left);
      }, 1000);
      delayId = setTimeout(() => { clearCountdown(); run(); }, delayMs);
    } else run();
  }

  function stopSmoothScroll() {
    if (rafId) cancelAnimationFrame(rafId), (rafId = null);
    if (delayId) clearTimeout(delayId), (delayId = null);
    clearCountdown();
  }

  // On-page countdown shown during the start delay
  function showCountdown(sec) {
    let el = document.getElementById("__ssc_countdown");
    if (!el) {
      el = document.createElement("div");
      el.id = "__ssc_countdown";
      el.style.cssText = "position:fixed;top:20px;right:20px;z-index:2147483647;" +
        "background:rgba(0,0,0,.75);color:#fff;font:600 28px/1 system-ui,sans-serif;" +
        "padding:14px 20px;border-radius:10px;pointer-events:none;";
      document.documentElement.appendChild(el);
    }
    el.textContent = "Starting in " + sec;
  }

  function clearCountdown() {
    if (countdownId) clearInterval(countdownId), (countdownId = null);
    const el = document.getElementById("__ssc_countdown");
    if (el) el.remove();
  }

  chrome.runtime.onMessage.addListener((msg, _s, send) => {
    if (msg?.type === "SMOOTH_SCROLL_START") { startSmoothScroll(msg.payload || {}); send({ ok: true }); return true; }
    if (msg?.type === "SMOOTH_SCROLL_STOP")  { stopSmoothScroll(); send({ ok: true }); return true; }
  });
})();
