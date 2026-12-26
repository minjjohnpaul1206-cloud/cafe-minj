/* =========================================================
   MAIN — the street front, switching between views
   (street / inside / cv), and the one click handler that
   runs every [data-act] button on the site.
   ========================================================= */
(() => {
  const { D, P, A, $, esc, reduce, state, shelfItems, scrollToEl } = Cafe;
  const { counter, pages, scene } = Cafe;

  /* ---------- the street front ---------- */
  document.querySelectorAll(".intro-face").forEach(i => (i.src = P.illustration)); // seasonal portrait
  $("#street-art").innerHTML = D.streetArt?.[D.season] ? A.paintedStreet(D.streetArt[D.season], D.season) : A.street(P, D.season);
  const street = $("#street-svg");
  function fitStreet() { // phones see the whole shop front above the intro card
    const phone = innerWidth < 700;
    street.setAttribute("viewBox", phone ? "300 90 1000 820" : "0 0 1600 900");
    street.setAttribute("preserveAspectRatio", phone ? "xMidYMax meet" : "xMidYMax slice");
  }
  fitStreet(); addEventListener("resize", fitStreet);

  /* the menu outside: every item, one tap from being made */
  $("#street-shelves").innerHTML = D.shelves.map(s => `<div class="street-shelf">
      <h3>${esc(s.label)}</h3><p>${esc(s.sub)}</p>
      <ul>${shelfItems(s.id).map(i => `<li><button type="button" data-act="visit:${i.id}">${esc(i.name)}</button></li>`).join("")}</ul>
    </div>`).join("");

  const words = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty"];
  const count = n => words[n] || String(n);
  $("#street-count").textContent = `${count(D.shelves.length)[0].toUpperCase() + count(D.shelves.length).slice(1)} shelves, ${count(D.items.length)} chapters of my work. Pick anything and I'll make it for you inside.`;
  if (P.pitch) $("#intro-pitch").textContent = P.pitch;

  /* on touch screens people tap, they don't click */
  if (matchMedia("(pointer: coarse)").matches) $("#door-hint-text").textContent = "Tap the door!";
  /* the café's pictures start loading once the street has settled, so walking in is instant */
  addEventListener("load", () => setTimeout(() => { if (state.view === "street") scene.wake(); }, 1500));

  let entering = false;
  async function enter() { // the door swings open and we walk into the light
    if (entering) return;
    entering = true;
    scrollTo(0, 0); // the door is at the top, even if they came from the menu below
    if (!reduce) {
      $(".street-intro").animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: "forwards" });
      await scene.tw($("#door"), "perspective(600px) scaleX(.14)", 650, "cubic-bezier(.6,0,.3,1)");
      $(".flash").animate([{ opacity: 0 }, { opacity: 0 }, { opacity: 1 }], { duration: 850, fill: "forwards" });
      await $("#street-art").animate([{ transform: "scale(1)" }, { transform: "scale(3.4)" }],
        { duration: 850, easing: "cubic-bezier(.6,0,.4,1)", fill: "forwards" }).finished;
    }
    location.hash = "inside";
    entering = false;
  }
  function resetStreet() {
    ["#street-art", ".flash", ".street-intro", "#door"].forEach(s => $(s).getAnimations().forEach(a => a.cancel()));
    $("#door").style.transform = "";
  }

  /* ---------- views: #inside, #cv, or the street ---------- */
  const views = { street: $("#view-street"), inside: $("#view-inside"), cv: $("#view-cv"), work: $("#view-work") };
  const titles = {
    street: `${P.name} | Business Development, Market Research & Marketing`,
    inside: `Inside Café Minj | ${P.name}'s portfolio`,
    cv: `${P.name} | CV`,
    work: `The Express Counter | ${P.name}'s work in 30 seconds`,
  };
  function show(v, story) {
    if (state.view === v) { if (v === "work") pages.focusStory(story); return; }
    const from = state.view;
    state.view = v;
    Object.entries(views).forEach(([k, el]) => (el.hidden = k !== v));
    scrollTo(0, 0);
    document.title = titles[v];
    if (v === "inside") { Cafe.track("walk_in", { from: from || "direct link" }); scene.wake(); }
    if (v === "cv") Cafe.track("view_cv", { from: from || "direct link" });
    if (v === "work") Cafe.track("view_work", { from: from || "direct link", story: story || "none" });
    /* keyboard and screen-reader users land at the top of the new view, not on a hidden button */
    if (from) {
      const target = { cv: "#cv-paper h1", work: "#work-title", inside: ".stage", street: "#view-street h1" }[v];
      const el = $(target);
      if (el) { if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1"); el.focus({ preventScroll: true }); }
    }
    if (v === "work" && story) pages.focusStory(story);
    if (v === "street") resetStreet();
    if (v === "inside") {
      if (!reduce) views.inside.animate([{ opacity: 0, filter: "brightness(1.6)" }, { opacity: 1, filter: "none" }], { duration: 700, easing: "ease-out" });
      if (!state.greeted || from === "street") {
        const first = !state.greeted;
        state.greeted = true;
        setTimeout(async () => {
          const q = state.queued; state.queued = null;
          if (!q) {                             // hand up first, so he waves as he talks
            if (first) scene.wave();
            await counter.greet(first);
            if (first) Cafe.guide.auto();       // then a short tour, on a first visit
            return;
          }
          await counter.greet(first);
          counter.order(q); // they already chose on the street
        }, reduce ? 0 : 450);
      }
    }
  }
  function route() {
    const [v, story] = location.hash.slice(1).split("/");
    show({ cv: "cv", inside: "inside", work: "work" }[v] || "street", story);
  }
  function goStreet() {
    history.pushState(null, "", location.pathname + location.search);
    route();
  }

  /* ---------- every button on the site: data-act="verb" or "verb:arg" ---------- */
  const actions = {
    enter, street: goStreet,
    visit: id => { state.queued = id; enter(); },
    streetmenu: () => scrollToEl("#street-menu"),
    board: () => scrollToEl("#board"),
    reading: () => scrollToEl("#reading"),
    skip: () => { Cafe.track("skip_show"); counter.skip(); },
    books: counter.openBooks, book: counter.serveBook, openbook: counter.reopenBook,
    certs: counter.openCerts, cert: counter.serveCert,
    "close-book": pages.closeBook,
    shelf: counter.openShelf, item: counter.order, greet: () => counter.greet(false),
    wifi: counter.wifi, rules: counter.rules, surprise: counter.surprise,
    skipname: () => counter.setName("", false), rename: counter.rename,
    jar: i => counter.order(D.items.find(it => it.jarIndex === +i).id),
    guide: () => Cafe.guide.start(),
    cup: counter.pickCup, othername: counter.otherName,
    card: counter.cardChoice,
    bill: counter.bill, "close-bill": pages.closeBill, print: () => { Cafe.track("print_cv"); print(); },
    cv: () => { Cafe.track("recruiter_shortcut", { to: "cv", place: state.view }); location.hash = "cv"; },
    shortcut: to => { Cafe.track("recruiter_shortcut", { to, place: state.view }); location.hash = to; },
    storynow: () => counter.storyNow(),
    story: () => scrollToEl("#served"), counter: () => scrollToEl(".stage"),
  };
  const allowedWhileBusy = ["cv", "shortcut", "bill", "close-bill", "print", "story", "board", "reading", "close-book", "skip", "storynow"];

  document.addEventListener("click", e => {
    const el = e.target.closest("[data-act]");
    if (!el) return;
    const [verb, arg] = el.dataset.act.split(":");
    if (el.tagName === "A") e.preventDefault();
    if (state.busy && !allowedWhileBusy.includes(verb)) return;
    actions[verb]?.(arg);
  });

  /* the drawings you can click (door, jars, shelves, books, frames) are buttons for the keyboard too */
  function labelFor(act) {
    const [verb, arg] = act.split(":");
    const it = verb === "item" ? Cafe.item(arg) : verb === "jar" ? D.items.find(i => i.jarIndex === +arg) : null;
    return {
      enter: "Open the café door and walk in", rules: "Read the house rules", books: "Browse my bookshelf", bill: "Ask for the bill and contact details",
      certs: "Look at the certificates on the wall",
      shelf: Cafe.shelf(arg) ? `${Cafe.shelf(arg).label}: ${Cafe.shelf(arg).sub}` : "Open this shelf",
      book: D.writing?.[+arg] ? `Read "${D.writing[+arg].title}"` : "Read this book",
      cert: D.learning?.[+arg] ? `See the certificate: ${D.learning[+arg].title}` : "See this certificate",
    }[verb] || (it ? `Order ${it.name}` : null);
  }
  document.querySelectorAll("svg [data-act]").forEach(el => {
    if (el.closest('[aria-hidden="true"]')) return;   // the street picture is decorative: "Walk in" is its button
    const label = labelFor(el.dataset.act);
    if (!label) return;
    el.setAttribute("role", "button"); el.setAttribute("tabindex", "0"); el.setAttribute("aria-label", label);
  });
  document.addEventListener("keydown", e => {
    const el = e.target.closest?.('[role="button"][data-act]');
    if (!el || el.tagName === "BUTTON" || (e.key !== "Enter" && e.key !== " ")) return;
    e.preventDefault();
    el.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  });

  /* restored from history after reading the paper: the page is as they left it, so drop the welcome-back flag */
  addEventListener("pageshow", e => { if (e.persisted) try { sessionStorage.removeItem("cafeminj.backFromTimes"); } catch {} });
    addEventListener("hashchange", route);
  counter.updateStamps();
  route();
})();
