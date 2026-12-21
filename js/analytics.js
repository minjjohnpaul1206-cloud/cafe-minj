/* =========================================================
   ANALYTICS — Google Analytics 4 (G-91HLYZG35Y).
   Only runs on johnpaulminj.com itself: never on staging, previews or a local copy.
   Your own visits: open johnpaulminj.com/?notrack=1 once on each
   of your devices and they stop counting (?notrack=0 undoes it).
   Cafe.track("name", {...}) sends one event (window.cafeTrack underneath); it is safe to call
   even when tracking is off.
   ========================================================= */
(() => {
  const ID = "G-91HLYZG35Y";
  const q = new URLSearchParams(location.search);
  try { if (q.has("notrack")) localStorage.setItem("cafeminj.notrack", q.get("notrack") === "0" ? "0" : "1"); } catch {}
  const mine = (() => { try { return localStorage.getItem("cafeminj.notrack") === "1"; } catch { return false; } })();
  // exact production hosts only: staging.johnpaulminj.com, previews and local copies never count
  const live = ["johnpaulminj.com", "www.johnpaulminj.com"].includes(location.hostname) && !mine;

  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  window.cafeTrack = (name, params = {}) => { if (live) gtag("event", name, params); };
  /* every way of getting in touch, wherever it is on the site */
  document.addEventListener("click", e => {
    const t = e.target.closest("[data-track]");
    if (t) cafeTrack(t.dataset.track, { place: location.hash.slice(1).split("/")[0] || "street" });
    const a = e.target.closest("a[href]");
    if (!a) return;
    const h = a.getAttribute("href");
    const method = h.startsWith("mailto:") ? "email" : h.startsWith("tel:") ? "phone"
      : /linkedin\.com\/in\//.test(h) ? "linkedin" : /wa\.me|whatsapp/.test(h) ? "whatsapp" : null;
    if (method) cafeTrack("contact_click", { method, place: a.closest("[id]")?.id || "page" });
    else if (/linkedin\.com\/(feed|posts|pulse)/.test(h)) cafeTrack("read_post", { link_url: h });
  }, true);

  if (!live) return;

  const s = document.createElement("script");
  s.async = true; s.src = `https://www.googletagmanager.com/gtag/js?id=${ID}`;
  document.head.appendChild(s);
  gtag("js", new Date());
  gtag("config", ID);

})();
