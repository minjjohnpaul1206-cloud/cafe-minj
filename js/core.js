/* =========================================================
   CORE — shared helpers, visitor state and storage.
   Every other script reads from window.Cafe.
   ========================================================= */
window.Cafe = (() => {
  const D = window.CAFE;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  /* one knob for the speed of every animation (lower = faster); "Skip" turns it right down */
  const speed = { normal: 0.7, k: 0.7 };
  const wait = ms => new Promise(r => setTimeout(r, reduce ? 0 : ms * speed.k));

  /* remembered between visits, if the browser allows it */
  const store = {
    get(k, d) { try { const v = localStorage.getItem("cafeminj." + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem("cafeminj." + k, JSON.stringify(v)); } catch {} },
  };

  /* menu lookups */
  const item = id => D.items.find(i => i.id === id);
  const shelf = id => D.shelves.find(s => s.id === id);
  const shelfItems = id => D.items.filter(i => i.shelf === id);
  const short = it => it.name.replace(/^The /, "");

  const savedName = store.get("name", null);
  const fromTimes = (() => { try { const v = sessionStorage.getItem("cafeminj.backFromTimes") === "1"; sessionStorage.removeItem("cafeminj.backFromTimes"); return v; } catch { return false; } })();
  const state = {
    view: null, greeted: false, busy: false,
    step: "greet", shelf: null, pending: null,
    tray: [],                                   // ordered this visit
    stamps: [...new Set(store.get("stamps", []))].filter(item), // loyalty card, all visits: one stamp per chapter
    name: savedName,                            // null = not asked yet, "" = skipped
    holder: store.get("holder", savedName || ""), // whose loyalty card this is (the person paying)
    cupFor: null,                               // a cup for someone else: their name, your stamp
    forOther: false, renaming: false, pendingName: null,
    returning: savedName !== null,
    /* coming back from the newspaper ("Put it back"): no tour, a welcome-back line instead of hello */
    backFromTimes: fromTimes,
    cameFromTimes: fromTimes,
    togo: store.get("togo", false),
    wroteOnce: false,
    queued: null,                               // an item picked from the street menu
  };

  /* machine drinks come in a named paper cup when the order is "to go" */
  const usesCup = it => it.station === "machine" && state.togo;

  /* smooth-scroll to an element; true if it actually had to move */
  function scrollToEl(sel, onlyIfAway = false) {
    const el = $(sel), top = el.getBoundingClientRect().top;
    if (onlyIfAway && top > -80 && top < innerHeight * 0.4) return false;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    return true;
  }

  const track = (name, params) => (window.cafeTrack || (() => {}))(name, params);
  return { track, D, P: D.person, A: window.ART, $, $$, esc, reduce, speed, wait, store, item, shelf, shelfItems, short, state, usesCup, scrollToEl };
})();
