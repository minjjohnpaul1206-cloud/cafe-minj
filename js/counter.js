/* =========================================================
   COUNTER — the conversation with the barista: what he says,
   the choices under the counter, taking orders, the story card,
   the menu board and the loyalty card.
   ========================================================= */
(() => {
  const { D, P, A, $, $$, esc, reduce, speed, wait, store, item, shelf, shelfItems, short, state, usesCup, scrollToEl } = Cafe;
  const speech = $("#bubble-text"), srSay = $("#sr-say"), choicesEl = $("#choices");
  let sayToken = 0;

  /* ---------- the comic speech bubble (typewriter) ---------- */
  function say(text) {
    const token = ++sayToken;
    Cafe.scene.bubble();
    srSay.textContent = text;                   // screen readers get the whole line at once
    if (reduce) { speech.textContent = text; return Promise.resolve(); }
    speech.innerHTML = '<span></span><span class="caret">|</span>';
    const t = speech.firstChild;
    Cafe.scene.talk(true);                      // he bobs a little while he speaks
    return new Promise(done => {
      let i = 0;
      (function type() {
        if (token !== sayToken) return done();
        t.textContent = text.slice(0, (i += 3));
        if (i < text.length) setTimeout(type, 16);
        else { speech.textContent = text; Cafe.scene.talk(false); done(); }
      })();
    });
  }
  const sayHTML = (html, short = "") => {
    sayToken++; Cafe.scene.bubble(); speech.innerHTML = html;
    const tmp = document.createElement("div"); tmp.innerHTML = html; srSay.textContent = tmp.textContent;
  };

  /* ---------- choices under the counter, one layout per step ---------- */
  const btn = (title, sub, act, cls = "") =>
    `<button type="button" class="choice ${cls}" data-act="${esc(act)}"><b>${esc(title)}</b>${sub ? `<small>${esc(sub)}</small>` : ""}</button>`;

  /* a small drawing of each cup, for the here / to-go choice */
  const cupPic = art => `<svg class="cup-pic" viewBox="${art === "togo" ? "14 6 92 112" : "8 46 104 74"}" aria-hidden="true">${A.item(art, {})}</svg>`;

  /* whose name is on the cup, with the way to change it right beside it */
  const who = () => state.name ? `<p class="who">Ordering as <b>${esc(state.name)}</b>
      <button type="button" class="who-change" data-act="rename">Not ${esc(state.name)}? Change name</button></p>` : "";

  const layouts = {
    greet: () => who() + (D.special ? btn("Today's special", short(item(D.special)) + ", what I do now", "item:" + D.special, "primary") : "")
      + D.shelves.map(s => btn(s.label, s.sub, "shelf:" + s.id)).join("")
      + ((D.writing || []).length ? btn("Something to read?", "From my bookshelf", "books") : "")
      + ((D.learning || []).length ? btn("The frames on the wall?", "Courses I've finished", "certs") : "")
      + `<a class="choice" href="times/?from=counter" data-track="open_times"><b>Today's paper</b><small>The Café Minj Times, Issue 1</small></a>`
      + btn("Just here for the wifi", "Bold choice", "wifi")
      + btn("I'm hiring, keep it short", "Straight to the CV", "cv"),
    shelf: () => shelfItems(state.shelf).map(i => btn(i.name + (state.stamps.includes(i.id) ? " ✓" : ""), i.kind, "item:" + i.id)).join("")
      + btn("Something else", "", "greet"),
    served: () => {
      const s = shelf(state.shelf), full = state.stamps.length === D.items.length;
      return who() + btn("Tell me the story", "The full details, below", "story", "primary")
        + (full ? "" : btn("Another from " + s.label, "", "shelf:" + s.id) + btn("Surprise me", "Barista's choice", "surprise"))
        + btn("Bring the bill", "And get in touch", "bill") + btn("Back to the menu", "", "greet");
    },
    name: () => `<form class="name-form" id="name-form">
        <label for="name-input">${state.forOther ? `Who is this one for? <span class="optional">(the stamp still goes on ${esc(cardOwner())})</span>`
          : `Name for the cup <span class="optional">(any name will do, it just goes on the cup)</span>`}</label>
        <input id="name-input" maxlength="20" autocomplete="given-name" placeholder="Your first name">
        <div class="name-btns">
          <button type="submit" class="choice primary cup-pick" value="here">${cupPic("espresso")}<span><b>For here</b><small>In a proper cup</small></span></button>
          <button type="submit" class="choice cup-pick" value="togo">${cupPic("togo")}<span><b>To go</b><small>Paper cup, name on it</small></span></button>
          ${state.pending ? btn("Just the story, please", "No name, no cup, no show", "storynow", "quiet") + btn("Something else", "Back to the menu", "greet") : btn(state.renaming ? "Keep my name" : "Skip", "", "skipname")}
        </div></form>`,
    cup: () => `<p class="who">This one is for <b>${esc(state.name)}</b>
        <button type="button" class="who-change" data-act="othername">For someone else?</button></p>`
      + `<button type="button" class="choice primary cup-pick" data-act="cup:here">${cupPic("espresso")}<span><b>For here</b><small>In a proper cup</small></span></button>
         <button type="button" class="choice cup-pick" data-act="cup:togo">${cupPic("togo")}<span><b>To go</b><small>Paper cup, name on it</small></span></button>`
      + btn("Just the story, please", "Skip the cup and the show", "storynow", "quiet") + btn("Something else", "Back to the menu", "greet"),
    billname: () => `<form class="name-form" id="name-form">
        <label for="name-input">Name for the bill <span class="optional">(optional)</span></label>
        <input id="name-input" maxlength="20" autocomplete="given-name" placeholder="Your first name">
        <div class="name-btns">
          <button type="submit" class="choice primary" value="bill"><b>Bring the bill</b><small>With my name on it</small></button>
          ${btn("Skip", "Just the bill", "skipname")}
        </div></form>`,
    books: () => (D.writing || []).map((b, i) => btn(b.title, b.kicker, "book:" + i)).join("") + btn("Something else", "", "greet"),
    certs: () => (D.learning || []).slice(0, 3).map((x, i) => btn(x.title, `${x.by}, ${x.date}`, "cert:" + i)).join("") + btn("Something else", "", "greet"),
    certserved: () => (lastCert?.url ? `<a class="choice primary" href="${esc(lastCert.url)}" target="_blank" rel="noopener"><b>See it on LinkedIn</b><small>The certificate post</small></a>` : "")
      + btn("Another frame", "", "certs") + btn("Back to the menu", "", "greet"),
    bookserved: () => btn("Open the book", "", "openbook", "primary") + btn("Another book", "", "books") + btn("Back to the menu", "", "greet"),
    cardq: () => btn(`Same card, new name`, `Keep ${state.stamps.length} of ${D.items.length} stamps, now as ${state.pendingName}`, "card:move", "primary")
      + btn(`Fresh card for ${state.pendingName}`, `${state.holder}'s card is kept safe`, "card:fresh")
      + btn("Never mind", `Stay as ${state.holder}`, "card:keep"),
    working: () => `<p class="working">Making your order… keep your eyes on the counter.</p>${btn("Skip the show", "Serve it right away", "skip")}${state.making ? btn("Just the story, please", "Straight to the details", "storynow", "quiet") : ""}`,
    back: () => btn("Show me the menu", "", "greet", "primary"),
  };
  function step(name) {
    state.step = name; choicesEl.innerHTML = layouts[name]();
    $("#hint").hidden = name !== "greet" || state.stamps.length > 0; // first-visit tip, only at the start
  }

  /* ---------- the loyalty card belongs to the person paying, not to the name on a cup ---------- */
  const cardOwner = () => state.holder ? `${state.holder}'s card` : "your card";
  const cardLine = () => `${state.stamps.length} of ${D.items.length}`;
  const lc = n => (n || "").toLowerCase();
  function saveCard() {
    state.stamps = [...new Set(state.stamps)].filter(item);   // one stamp per chapter, never more
    store.set("stamps", state.stamps); store.set("holder", state.holder);
  }
  function parkCard() {                         // keep the current card safe in the drawer
    if (!state.holder || !state.stamps.length) return;
    const cards = store.get("cards", {}); cards[lc(state.holder)] = { name: state.holder, stamps: state.stamps }; store.set("cards", cards);
  }
  function becomes(n) { state.name = n; store.set("name", n); }
  function cardChoice(which) {
    const n = state.pendingName; state.pendingName = null;
    if (which === "fresh") { parkCard(); state.stamps = []; state.holder = n; }
    else if (which === "move") state.holder = n;
    if (which !== "keep") becomes(n); else becomes(state.holder);
    saveCard(); updateStamps(); step("greet");
    say(which === "fresh" ? `A brand-new card for ${n}, not a single stamp yet. Every chapter you open fills one. What can I get you?`
      : which === "move" ? `Done: the card now says ${n}, and every stamp came along. ${cardLine()}. What can I get you?`
      : `${state.holder} it stays. What can I get you?`);
  }

  /* ---------- conversation ---------- */
  function greet(first) {
    state.pending = null; state.pendingBill = false; state.forOther = false; state.renaming = false; state.cupFor = null;
    step("greet");
    const h = new Date().getHours(), hi = h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
    if (state.backFromTimes) { state.backFromTimes = false;
      return say(`Back from the paper? I'll pop it on the rack. ${state.stamps.length ? `Your card still stands at ${cardLine()}. ` : ""}What can I get you?`); }
    if (!first) return say("What else can I tempt you with?");
    if (state.returning && (state.holder || state.name))
      return say(`${hi}, ${state.holder || state.name}. Back again? I had a feeling you would be. Your loyalty card stands at ${cardLine()}. What shall I make appear today?`);
    return say(`${hi}, and welcome. You've wandered into Café Minj, my resume dressed up as a café. I'm ${P.firstName}: born on the Andaman Islands, barista by night, business development and market research by day. Everything on the menu is a chapter of my work, and all of it is on the house. Choose well.`);
  }
  function openShelf(id) {
    const s = shelf(id);
    state.shelf = id; step("shelf");
    scrollToEl(".stage", true);
    Cafe.scene.react("point", 2600);            // points down at the choices
    say(`${s.label}. ${s.blurb} Go on, pick one. I promise nothing explodes.`);
  }
  function wifi() {
    Cafe.track("ask_wifi");
    step("back");
    Cafe.scene.react("laugh", 3200);
    say(`The password is "breweddaily". But you didn't come all this way for the wifi. Nobody ever does. Shall I show you the menu?`);
  }
  function rules() {
    step("back");
    sayHTML(`The house rules. I follow most of them:<ol class="rules-list">${D.rules.map(r => `<li>${esc(r.full)}</li>`).join("")}</ol>`, "The house rules. I follow most of them.");
  }
  function openBooks() {
    step("books"); scrollToEl(".stage", true);
    say("Ah, a reader. These are a few things I've written. Pick one and I'll fetch it off the shelf.");
  }
  let lastBook = null;
  async function serveBook(i) {
    if (state.busy) return;
    const b = D.writing[+i];
    Cafe.track("open_book", { title: b.title });
    if (!b) return;
    state.busy = true; step("working");
    if (scrollToEl(".stage", true)) await wait(550);
    say(`"${b.title}". One of my favourites. Give me a second.`);
    await Cafe.scene.serve({ ...b, station: "books", art: "book", bookIndex: +i });
    await say("Here you go. Careful, it's still warm.");
    lastBook = b;
    step("bookserved");
    state.busy = false;
    speed.k = speed.normal;
    await wait(500);
    Cafe.pages.openBook(b);
  }
  const reopenBook = () => lastBook && Cafe.pages.openBook(lastBook);

  /* ---------- the certificate wall: he takes a frame down and shows it to you ---------- */
  let lastCert = null;
  function openCerts() {
    step("certs"); scrollToEl(".stage", true);
    say("Those frames? Courses I finished after hours. Pick one and I'll take it down for you.");
  }
  async function serveCert(i) {
    if (state.busy) return;
    const c = (D.learning || [])[+i];
    Cafe.track("open_certificate", { title: c?.title });
    if (!c) return;
    state.busy = true; step("working");
    if (scrollToEl(".stage", true)) await wait(550);
    say(`"${c.title}". Let me get it down.`);
    await Cafe.scene.serve({ ...c, station: "certs", art: "frame", certIndex: +i, sealColor: ["#B5452E", "#2F5D8A", "#4E7A4A"][+i % 3] });
    await say(`${c.title}, ${c.by}, ${c.date}. The certificate itself is on my LinkedIn.`);
    lastCert = c;
    step("certserved");
    state.busy = false;
    speed.k = speed.normal;
  }

  function surprise() {
    const left = D.items.filter(i => !state.tray.includes(i.id)), pool = left.length ? left : D.items;
    order(pool[Math.floor(Math.random() * pool.length)].id);
  }

  /* ---------- name for the order ---------- */
  function askName(id) {
    state.pending = id; step("name");
    scrollToEl(".stage", true);
    Cafe.scene.react("think", 2600);
    say("Excellent taste. Now, a name for the cup, your real one ideally. And is it for here or to go?");
    setTimeout(() => $("#name-input")?.focus({ preventScroll: true }), reduce ? 0 : 400);
  }
  function setName(raw, togo) {
    const n0 = (raw || "").trim().split(/\s+/)[0].replace(/[^\p{L}'-]/gu, "").slice(0, 14);
    const n = n0 ? n0[0].toUpperCase() + n0.slice(1) : "";

    /* a cup for a friend: their name on the cup, the stamp on the payer's card */
    if (state.forOther) {
      if (!n) { say("Who's the lucky one? A first name is enough."); return $("#name-input")?.focus({ preventScroll: true }); }
      state.forOther = false; state.cupFor = n; state.togo = !!togo; store.set("togo", state.togo);
      const id = state.pending; state.pending = null;
      return order(id, true);
    }

    /* changing your own name: same card, a fresh one, or an old card found again */
    if (state.renaming) {
      state.renaming = false;
      if (!n || lc(n) === lc(state.holder)) { becomes(state.holder || n); step("greet"); return say(`${state.name || "No name"} it stays. What can I get you?`); }
      const cards = store.get("cards", {}), found = cards[lc(n)];
      if (found) {
        parkCard();                             // put the current card away first
        const left = store.get("cards", {}); delete left[lc(n)]; store.set("cards", left);
        state.stamps = found.stamps.filter(item); state.holder = found.name; becomes(found.name); saveCard(); updateStamps(); step("greet");
        Cafe.scene.react("tada", 2200);
        return say(`Ah, ${found.name}! Found your card. ${cardLine()}. Welcome back. What can I get you?`);
      }
      if (state.holder && state.stamps.length) {
        state.pendingName = n; step("cardq"); Cafe.scene.react("think", 2200);
        return say(`${n}, noted. And the loyalty card: shall I move ${state.holder}'s card over to ${n}, or start a fresh card for ${n}?`);
      }
      state.holder = n; becomes(n); saveCard(); updateStamps(); step("greet");
      return say(`${n} it is. What can I get you?`);
    }

    if (!n && state.pending && item(state.pending).station === "machine") { // a coffee never goes out without a name
      say("A cup needs a name. Any name will do, I won't check your ID.");
      return $("#name-input")?.focus({ preventScroll: true });
    }
    state.name = n;
    if (n && !state.holder) { state.holder = n; saveCard(); updateStamps(); } // the first name given is the card's
    const forBill = state.pendingBill; state.pendingBill = false;
    if (!forBill) state.togo = !!togo;          // the bill form doesn't ask here / to go
    store.set("name", state.name); store.set("togo", state.togo);
    const id = state.pending; state.pending = null;
    if (id && item(id).station === "machine") return order(id, true); // the form already asked here / to go
    if (forBill) {
      step(state.tray.length ? "served" : "greet");
      say(state.name ? `Thank you, ${state.name}. Here is the damage: nothing at all.` : "Here is the damage: nothing at all.");
      return Cafe.pages.openBill();
    }
    if (id) return order(id);
    step("greet");
    say(state.name ? `${state.name} it is. What can I get you?` : "No name, no problem. What can I get you?");
  }
  function rename() {
    state.name = null; state.returning = false; state.renaming = true; state.forOther = false;
    state.pending = null; step("name");         // ask straight away, no order needed
    say(state.stamps.length ? "A new name? I admire that. What shall I call you? Then we'll sort out your loyalty card." : "A new name? I admire that. What shall I write on the cup, and is it for here or to go?");
    setTimeout(() => $("#name-input")?.focus({ preventScroll: true }), reduce ? 0 : 400);
  }
  /* every coffee: proper cup or paper cup? (the name is already known) */
  function askCup(id) {
    state.pending = id; step("cup");
    scrollToEl(".stage", true);
    Cafe.scene.react("think", 2200);
    say(`One ${short(item(id))}. Shall I put it under ${state.name}, or is it for someone else? And is it for here or to go?`);
  }
  function otherName() {                        // same order, a different name on the cup
    const id = state.pending;
    if (!id) return rename();
    state.pending = id; state.forOther = true; step("name");
    say(`Buying for a friend? Lovely. Who is this one for, and is it for here or to go? The stamp still goes on ${cardOwner()}.`);
    setTimeout(() => $("#name-input")?.focus({ preventScroll: true }), reduce ? 0 : 400);
  }
  function pickCup(where) {
    const id = state.pending; state.pending = null;
    state.togo = where === "togo"; store.set("togo", state.togo);
    if (id) order(id, true);
  }
  /* the bill: anyone who hasn't given a name yet (no coffee ordered) is asked once, here */
  function bill() {
    if (state.busy || state.name || state.billAsked) return Cafe.pages.openBill();
    state.billAsked = true; state.pendingBill = true; state.pending = null;
    step("billname");
    scrollToEl(".stage", true);
    say("Of course. And whose name shall I put on the bill?");
    setTimeout(() => $("#name-input")?.focus({ preventScroll: true }), reduce ? 0 : 400);
  }
  /* the classic: get the name a little wrong on the first cup */
  function misspell(n) {
    const i = [...n].findIndex((c, k) => k > 0 && /[aeiouy]/i.test(c));
    return i > 0 ? n.slice(0, i) + n[i] + n.slice(i) : n + n.slice(-1);
  }

  /* ---------- taking an order ---------- */
  async function order(id, cupChosen = false) {
    if (state.busy) return;
    const it = item(id);
    if (it.station === "machine" && !state.name) return askName(id); // a coffee always has a name on the cup
    if (it.station === "machine" && !cupChosen) return askCup(id);   // and every coffee gets the cup question
    const nm = state.cupFor || state.name, friend = state.cupFor;
    state.busy = true; state.making = id; state.shelf = it.shelf; step("working");
    if (scrollToEl(".stage", true)) await wait(550);
    say(`One ${short(it)}${nm ? " for " + nm : ""}. Watch closely.`);

    /* what goes on the cup is decided before he writes it (the first cup gets it a little wrong) */
    let wrong = null;
    const named = usesCup(it) && nm;
    if (named) {
      wrong = !state.wroteOnce && nm.length >= 3 ? misspell(nm) : null;
      state.wroteOnce = true;
    }
    state.cupText = named ? wrong || nm : "";
    const el = await Cafe.scene.serve(it);
    if (named) el.querySelector(".cup-name-slot").innerHTML = A.cupName(nm, wrong);

    if (!state.tray.includes(id)) state.tray.push(id);
    const newStamp = !state.stamps.includes(id);
    if (newStamp) { state.stamps.push(id); saveCard(); }
    if (state.quick !== id) Cafe.track("order_chapter", { item_name: it.name, shelf: shelf(it.shelf).label, first_time: newStamp ? "yes" : "no" });
    state.quick = null;
    updateStamps();
    renderStory(it, wrong, nm);

    if (nm) {
      const stampNote = friend ? (newStamp ? ` And I've stamped ${state.holder ? state.holder + "'s" : "your"} card: ${cardLine()}.` : ` (${state.holder || "Your"} card already has this one.)`) : "";
      await say((wrong ? `${wrong}! …a small trick of the pen. ${nm}, of course. One ${short(it)}, at the pick-up counter.`
                       : `${nm}! One ${short(it)}, at the pick-up counter.`) + stampNote);
      await wait(friend ? 2200 : 1300);
    }
    state.cupFor = null;
    const full = newStamp && state.stamps.length === D.items.length;
    if (full) Cafe.track("loyalty_card_full");
    await say(full ? `${it.line} And with that, your loyalty card is full: every chapter, my whole career so far. The prize is a real coffee with me, no tricks. Shall I bring the bill?` : it.line);
    step("served");
    state.busy = false; state.making = null;
    speed.k = speed.normal;                     // back to normal after a "Skip"
    Cafe.scene.react(full ? "tada" : "thumbs", full ? 3000 : 1500);
    await wait(900);
    if (state.step === "served") scrollToEl("#served"); // open the story, unless they've already moved on
  }

  /* ---------- "Just the story, please": the chapter, no name, no cup, no show ---------- */
  function storyNow() {
    const id = state.pending || state.making;
    if (!id) return;
    const it = item(id);
    state.pending = null; state.forOther = false; state.cupFor = null; state.shelf = it.shelf;
    if (state.busy) { speed.k = 0.08; state.quick = id; } // a show already running finishes in a blink (counted once)
    if (!state.tray.includes(id)) state.tray.push(id);
    const newStamp = !state.stamps.includes(id);
    if (newStamp) { state.stamps.push(id); saveCard(); }
    Cafe.track("just_the_story", { item_name: it.name, first_time: newStamp ? "yes" : "no" });
    updateStamps();
    renderStory(it, null, null);
    if (!state.busy) { step("served"); say(`${it.line} The whole story is just below.`); }
    scrollToEl("#served");
  }

  /* ---------- the story card under the counter ---------- */
  function renderStory(it, wrong, nm = state.name) {
    const facts = [["Role", it.role], ["Where", it.org], ["When", it.period], ["Based in", it.place]]
      .filter(([, v]) => v).map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join("");
    const art = usesCup(it) && nm
      ? `<svg viewBox="0 0 120 120" aria-hidden="true">${A.item("togo", it).replace('<g class="cup-name-slot"></g>', A.cupName(nm, wrong))}</svg>`
      : A.itemSVG(it.art, it);
    const box = $("#served");
    box.hidden = false;
    box.innerHTML = `<article class="served-card">
      <div class="served-art"><span class="served-shelf">${esc(shelf(it.shelf).label)}</span><div class="on-counter">${art}<div class="marble"></div></div></div>
      <div class="served-body">
        <h3>${esc(it.name)}</h3>
        <p class="served-kind">${esc(it.kind)}</p>
        ${facts ? `<dl class="facts">${facts}</dl>` : ""}
        <p class="said">“${esc(it.line)}”</p>
        <ul class="notes">${it.notes.map(n => `<li>${esc(n)}</li>`).join("")}</ul>
        <div class="tags">${(it.tags || []).map(t => `<span>${esc(t)}</span>`).join("")}</div>
      </div></article>
      <nav class="story-next" aria-label="What next">
        <p>What next?</p>
        ${btn("Another from " + shelf(it.shelf).label, "", "shelf:" + it.shelf)}
        ${btn("Surprise me", "Barista's choice", "surprise")}
        ${btn("See the whole menu", "", "board")}
        ${btn("Get in touch", "Email, phone, LinkedIn", "bill", "primary")}
      </nav>`;
  }

  /* ---------- menu board + loyalty card ---------- */
  $("#board-groups").innerHTML = D.shelves.map(s => `<div class="board-group">
      <h3>${esc(s.label)}</h3><p class="sub">${esc(s.sub)}</p>
      ${shelfItems(s.id).map(i => `<button type="button" class="board-item" data-act="item:${i.id}">
        <span class="n">${esc(i.name)}</span><span class="dots"></span><span class="p">0.00</span><span class="k">${esc(i.kind)}</span></button>`).join("")}
    </div>`).join("");

  /* ---------- the reading corner: my posts, each opens on LinkedIn ---------- */
  $("#books").innerHTML = (D.writing || []).map(b => `<a class="book" href="${esc(b.url)}" target="_blank" rel="noopener">
      <span class="book-cover">${A.bookCover(b)}</span>
      <span class="book-body">
        <span class="book-meta">${esc(b.date)} · ${esc(b.platform)}</span>
        <span class="book-title">${esc(b.title)}</span>
        <span class="book-kicker">${esc(b.kicker)}</span>
        <span class="book-summary">${esc(b.summary)}</span>
        <span class="book-link">Read the full post on ${esc(b.platform)}</span>
      </span></a>`).join("");
  $("#learning").innerHTML = (D.learning || []).map(c => `<li><a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.title)}</a><span>${esc(c.by)}, ${esc(c.date)}</span></li>`).join("");

  function updateStamps() {
    const n = state.stamps.length, total = D.items.length;
    $$(".board-item").forEach(b => b.classList.toggle("had", state.stamps.includes(b.dataset.act.slice(5))));
    $("#stamps").innerHTML = D.items.map((_, i) => `<span class="stamp-dot${i < n ? " on" : ""}"></span>`).join("");
    $("#stamp-count").textContent = n === total ? "Card full: coffee with John Paul unlocked" : `${n} of ${total} stamps`;
    $(".loyalty-label").textContent = state.holder ? `${state.holder}'s loyalty card` : "Loyalty card";
  }

  /* the card is shared by every tab of the café in this browser */
  addEventListener("storage", e => {
    if (!e.key || !/^cafeminj\.(stamps|holder|name)$/.test(e.key)) return;
    state.stamps = [...new Set(store.get("stamps", []))].filter(item);
    state.holder = store.get("holder", state.holder);
    if (e.key === "cafeminj.name" && !state.busy) state.name = store.get("name", state.name);
    updateStamps();
    if (state.step === "greet" && !state.busy) step("greet");
  });

  choicesEl.addEventListener("submit", e => {
    e.preventDefault();
    setName($("#name-input").value, e.submitter?.value === "togo");
  });

  const skip = () => { speed.k = 0.08; };       // fast-forward the making of this order
  Cafe.counter = { storyNow, cardChoice, bill, pickCup, otherName, skip, greet, openShelf, wifi, rules, surprise, order, setName, rename, updateStamps, openBooks, serveBook, reopenBook, openCerts, serveCert };
})();
