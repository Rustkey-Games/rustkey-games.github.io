/* Builds the doors and one world per game from games.js. */
(() => {
  const { games } = window.RUSTKEY, calm = matchMedia("(prefers-reduced-motion: reduce)");
  const el = (tag, props = {}, ...kids) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) k in n && k !== "style" ? n[k] = v : n.setAttribute(k, v);
    n.append(...kids); return n;
  };
  const pic = (src, className = "", alt = "") => el("img", { src, className, alt, loading: "lazy", draggable: false });

  const scenes = {
    plain(world, g) { return el("div", { className: "stage plain" }, pic(g.art)); },

    river(world, g) {
      const a = f => `assets/games/${g.id}/${f}.webp`;
      const edge = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      edge.setAttribute("class", "edge"); edge.setAttribute("viewBox", "0 0 1200 60"); edge.setAttribute("preserveAspectRatio", "none"); edge.setAttribute("aria-hidden", "true");
      edge.innerHTML = '<path fill="#fff" stroke="#1b1450" stroke-width="5" vector-effect="non-scaling-stroke" stroke-linejoin="round" d="M-9 -9H1209V30L1168 52 1130 24 1092 40 1050 20 1012 58 968 22 920 36 876 18 830 46 784 22 742 34 700 16 652 56 604 22 560 38 512 18 470 44 424 20 380 34 338 16 290 54 244 20 200 36 156 18 110 48 66 22 30 36 -9 20Z"/>';
      world.append(edge, el("div", { className: "peaks" }), el("div", { className: "water" }));
      const bank = edge.cloneNode();
      bank.setAttribute("class", "bank");
      bank.innerHTML = '<path fill="#bfeaff" stroke="#1b1450" stroke-width="5" vector-effect="non-scaling-stroke" d="M-20 34C160 8 300 26 440 20S700 34 830 16 1080 2 1220 10V80H-20Z"/><path fill="#fff" stroke="#1b1450" stroke-width="5" vector-effect="non-scaling-stroke" d="M-20 44C180 22 330 40 480 30S760 44 900 24 1110 14 1220 22V80H-20Z"/>';
      world.append(bank);
      const coins = el("div", { className: "coins" }, pic(a("coin")), pic(a("coin")), pic(a("coin")));
      const penguin = pic(a("penguin"));
      const jump = el("button", { className: "jump tap", type: "button", "aria-label": "Make the penguin jump" }, penguin);
      let busy = false;
      jump.addEventListener("click", () => {
        if (busy) return; busy = true;
        const up = calm.matches ? 0 : -42;
        penguin.animate([
          { transform: "none", easing: "ease-out" },
          { transform: "scale(1.06,.9)", offset: .14, easing: "cubic-bezier(.2,.8,.4,1)" },
          { transform: `translateY(${up}%) rotate(-5deg)`, offset: .5, easing: "cubic-bezier(.6,0,.8,.4)" },
          { transform: "scale(1.05,.93)", offset: .88 }, { transform: "none" }
        ], { duration: 760 });
        [...coins.children].forEach((c, i) => c.animate([
          { transform: "none", opacity: 1 }, { transform: "translateY(-90%) scale(1.25)", opacity: 0, offset: .3 },
          { transform: "none", opacity: 0, offset: .85 }, { transform: "none", opacity: 1 }
        ], { duration: 1500, delay: 230 + i * 70 }));
        setTimeout(() => busy = false, 780);
      });
      const stage = el("div", { className: "stage" }, pic(a("pine"), "pine b"), pic(a("pine"), "pine"), pic(a("igloo"), "igloo"), pic(a("floe"), "floe"), pic(a("seal"), "seal"), coins, jump);
      const hint = el("p", { className: "hint" }, "Tap the penguin");
      stage.append(hint);
      return stage;
    },

    tunnel(world, g) {
      const a = f => `assets/games/${g.id}/${f}.webp`;
      const space = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      space.setAttribute("class", "space"); space.setAttribute("viewBox", "0 0 1440 810"); space.setAttribute("preserveAspectRatio", "xMidYMid slice"); space.setAttribute("aria-hidden", "true");
      const star = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0-10 3-3 10 0 3 3 0 10-3 3-10 0-3-3Z"/>`;
      space.innerHTML = `<g fill="#6d3cf0"><circle cx="120" cy="720" r="330"/><circle cx="1330" cy="70" r="260"/></g>
        <g stroke="#1b1450" stroke-width="6" stroke-linejoin="round"><circle cx="560" cy="96" r="46" fill="#2fd07a"/><path d="M518 82q40 22 84 2M520 114q38 16 76 0" fill="none"/>
        <circle cx="1360" cy="690" r="74" fill="#ff4f87"/><path d="M1262 726c-26 18 20 22 98-6s130-70 100-72" fill="none" stroke-width="20"/><path d="M1262 726c-26 18 20 22 98-6s130-70 100-72" fill="none" stroke="#ffd12e" stroke-width="9"/>
        <circle cx="70" cy="700" r="38" fill="#29c5f6"/><circle cx="58" cy="690" r="8" fill="#1b9fcb" stroke-width="4"/><circle cx="82" cy="712" r="6" fill="#1b9fcb" stroke-width="4"/></g>
        <g fill="#ffd12e" stroke="#1b1450" stroke-width="2.5">${star(300, 90, 2.4)}${star(90, 330, 1.7)}${star(610, 640, 2)}${star(1380, 330, 2.4)}${star(420, 740, 1.6)}${star(1240, 90, 1.7)}</g>`;
      world.append(space);
      const GAP = 112, make = kind => {
        const ring = el("div", { className: "ring" }, pic(a(kind + "-body"), "body"));
        // the gap is centred on 0deg (top) of the ring; head closes one side, tail the other
        const body = ring.firstChild, from = GAP / 2;
        body.style.maskImage = body.style.webkitMaskImage = `conic-gradient(#0000 ${from}deg,#000 0 ${360 - from}deg,#0000 0)`;
        const head = pic(a(kind + "-head"), "cap"), tail = pic(a(kind + "-tail"), "cap");
        const put = (n, deg) => n.style.transform = `rotate(${deg}deg) translateY(-191%)`;
        put(head, 360 - from + 7.5); put(tail, from - 9);
        ring.append(head, tail); return ring;
      };
      const rings = [make("ice"), make("void")];
      rings[1].hidden = true;
      const ship = el("div", { className: "ship" }, pic(a("ship")), pic(a("flame"), "flame"));
      const tube = el("div", { className: "tube" }, el("div", { className: "iris" }), ...rings, ship);
      const left = el("button", { type: "button", className: "btn" }, "Turn left"), right = el("button", { type: "button", className: "btn" }, "Turn right");
      const score = el("p", { className: "score", role: "status" }, "Hold a side to turn the ring");
      const stage = el("div", { className: "stage" }, tube, el("div", { className: "turn" }, left, right), score);

      let dir = 0, playing = false, angle = 180, z = 1, cur = 0, passed = 0, judged = false, last = 0, raf = 0, seen = false, touched = false;
      const paint = () => {
        const s = calm.matches ? 1 : .1 + 1.35 * z * z, r = rings[cur];
        r.style.transform = `rotate(${angle}deg) scale(${s})`;
        r.style.opacity = z > .9 && !calm.matches && playing ? Math.max(0, 1 - (z - .9) / .14) : Math.min(1, z * 5);
      };
      const next = () => {
        rings[cur].hidden = true; cur = 1 - cur; rings[cur].hidden = false;
        z = 0; judged = touched = false; angle = 180 + (60 + Math.random() * 110) * (Math.random() < .5 ? -1 : 1);
      };
      const off = () => Math.abs(((angle - 180) % 360 + 540) % 360 - 180);
      const frame = t => {
        raf = 0;
        const dt = Math.min(.05, (t - last) / 1000 || 0); last = t;
        angle += dir * 150 * dt;
        if (playing) {
          z += dt / Math.max(1.9, 3.4 - passed * .1);
          if (!judged && z >= .815) {
            judged = true;
            if (off() < 36) { passed++; score.textContent = passed === 1 ? "Through! 1 ring" : `Through! ${passed} rings`; }
            else {
              score.textContent = passed ? `Crashed after ${passed}. Go again` : "Crashed. Go again"; passed = 0;
              ship.animate([{ transform: "none" }, { transform: "translateX(-12%) rotate(-9deg)" }, { transform: "translateX(12%) rotate(9deg)" }, { transform: "none" }], { duration: 380 });
            }
          }
          if (z > 1.05) {
            if (touched) next();
            else { playing = false; z = .816; angle = 180; }   // nobody is playing: rest
          }
        }
        paint();
        if (seen && (playing || dir)) raf = requestAnimationFrame(frame);
      };
      const run = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };
      const hold = d => {
        dir = d; if (d) touched = true; left.classList.toggle("on", d < 0); right.classList.toggle("on", d > 0);
        if (d && !playing && !calm.matches) { playing = true; z = .45; judged = false; angle = 180 + 70 * -d; }
        run();
      };
      for (const [b, d] of [[left, -1], [right, 1]]) {
        b.addEventListener("pointerdown", e => { b.setPointerCapture(e.pointerId); hold(d); });
        for (const ev of ["pointerup", "pointercancel", "lostpointercapture", "blur"]) b.addEventListener(ev, () => hold(0));
        b.addEventListener("keydown", e => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); if (!e.repeat) hold(d); } });
        b.addEventListener("keyup", () => hold(0));
        b.addEventListener("contextmenu", e => e.preventDefault());
      }
      tube.addEventListener("pointerdown", e => {
        const r = tube.getBoundingClientRect(); hold(e.clientX < r.left + r.width / 2 ? -1 : 1);
        if (e.pointerType === "mouse") tube.setPointerCapture(e.pointerId);
      });
      for (const ev of ["pointerup", "pointercancel"]) tube.addEventListener(ev, () => hold(0));
      new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) run(); else dir = 0; }).observe(tube);
      // resting pose: ring at the ship's distance, gap over the ship
      z = .816; paint();
      return stage;
    }
  };

  const doors = document.querySelector(".doors"), worlds = document.getElementById("worlds");
  const shut = doors.lastElementChild;
  for (const g of games) {
    const c = g.colors;
    const leaf = el("a", { className: "leaf", href: "#" + g.id, style: `--back:${c.back};--door:${c.door}` },
      el("span", { className: "frame" }, el("span", { className: "inside" }, pic(g.art)), el("span", { className: "panel" }, el("span", { className: "knob" }))),
      el("b", {}, g.name));
    doors.insertBefore(el("li", {}, leaf), shut);

    const world = el("section", { className: "world " + (g.scene || ""), id: g.id, style: `--back:${c.back};--w-ink:${c.ink};--btn:${c.button};--btn-ink:${c.buttonInk}` });
    const title = el("h2", {}, g.logo ? el("img", { src: g.logo, alt: g.name, loading: "lazy" }) : g.name);
    if (g.font) title.style.fontFamily = `"${g.font}",var(--head)`;
    const get = g.playUrl
      ? el("a", { className: "btn get", href: g.playUrl, rel: "noopener" }, "Get it on Google Play")
      : el("span", { className: "btn get" }, "Coming soon to Google Play");
    const say = el("div", { className: "say" }, title, el("div", { className: "card" }, el("p", {}, g.line), el("p", { className: "facts" }, g.facts)), get);
    const stage = (scenes[g.scene] || scenes.plain)(world, g);
    world.append(say, stage);
    worlds.append(world);
  }

  // doors swing open one after another when the street comes into view
  const leaves = [...doors.querySelectorAll("a.leaf")];
  new IntersectionObserver(([e], me) => {
    if (!e.isIntersecting) return;
    me.disconnect();
    leaves.forEach((l, i) => setTimeout(() => l.classList.add("open"), 250 + i * 220));
  }, { threshold: .35 }).observe(doors.querySelector(".frame"));
  const locked = doors.querySelector(".shut");
  locked.addEventListener("click", () => { locked.classList.remove("no"); void locked.offsetWidth; locked.classList.add("no"); });

  // Rusty jumps and throws coins
  const rusty = document.querySelector(".rustybtn");
  rusty.addEventListener("click", () => {
    if (rusty.classList.contains("hop")) return;
    rusty.classList.add("hop");
    setTimeout(() => rusty.classList.remove("hop"), 1500);
    if (calm.matches) return;
    rusty.firstElementChild.animate([
      { transform: "none" }, { transform: "scale(1.08,.88)", offset: .15 }, { transform: "translateY(-16%) rotate(6deg)", offset: .5, easing: "ease-in" },
      { transform: "scale(1.06,.9)", offset: .86 }, { transform: "none" }], { duration: 700, easing: "ease-out" });
    for (let i = 0; i < 9; i++) {
      const coin = pic("assets/games/penguin-dash/coin.webp", "fly"), x = (i - 4) * 3.4 + "rem";
      coin.loading = "eager"; rusty.parentNode.append(coin);
      coin.animate([{ transform: "scale(.2)", opacity: 1 }, { transform: `translate(calc(${x} * .7),${-7 - (i % 3) * 2.5}rem) rotate(160deg)`, offset: .45, easing: "ease-in" },
        { transform: `translate(${x},16rem) rotate(400deg)`, opacity: 1 }], { duration: 1200 + (i % 4) * 110, easing: "ease-out" }).onfinish = () => coin.remove();
    }
  });
})();
