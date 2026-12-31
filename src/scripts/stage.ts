import { createFilm } from "./film";
import film_ from "@/data/film.json";

const stage = document.querySelector<HTMLElement>("[data-stage]");
if (stage && document.documentElement.classList.contains("motion")) init(stage);

function init(root: HTMLElement): void {
  const $ = <T extends HTMLElement>(s: string) => root.querySelector<T>(s)!;
  const $$ = <T extends HTMLElement>(s: string) => [...root.querySelectorAll<T>(s)];
  const canvas = $<HTMLCanvasElement>("[data-film]");
  const plate = $("[data-plate]"), shade = $("[data-shade]"), wrap = $("[data-pizzas]"), head = $("[data-head]"), pick = $("[data-pick]");
  const caps = $$("[data-cap]").map((el) => { const [from = 0, full = 0, out = 1] = el.dataset["cap"]!.split(",").map(Number); return { el, from, full, out }; });
  const pizzas = $$("[data-pizza]").map((el) => ({ el, pie: el.querySelector<HTMLElement>(".pie")!, copy: el.querySelector<HTMLElement>(".copy")! }));
  const thumbs = $$<HTMLButtonElement>("[data-go]");
  const rtl = document.documentElement.dir === "rtl" ? -1 : 1;

  const tall = matchMedia("(max-aspect-ratio: 4/5)").matches;
  const cut = tall ? film_.portrait : film_.landscape;
  const film = createFilm(canvas, (i) => `/film/${tall ? "phone" : "l"}/${String(i).padStart(3, "0")}.webp`, cut.frames, tall ? 6 : 10, tall ? 2.1 : 1.5, () => { canvas.style.visibility = "visible"; });

  const FILM = tall ? 3.2 : 6.2; // scroll length of the film, in screens
  const STEP = tall ? 0.3 : 0.46; // and of each pizza
  const clamp = (x: number) => Math.min(1, Math.max(0, x));
  const ease = (x: number) => { const c = clamp(x); return c * c * (3 - 2 * c); };
  const show = (el: HTMLElement, o: number) => { el.style.opacity = o.toFixed(3); el.style.visibility = o < 0.01 ? "hidden" : "visible"; };

  /** Frame for a point of the camera move; frames are not evenly spaced in time */
  const frameAt = (t: number): number => {
    let lo = 0, hi = cut.times.length - 1;
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (cut.times[m]! <= t) lo = m; else hi = m; }
    const a = cut.times[lo]!, b = cut.times[hi]!;
    return lo + clamp((t - a) / (b - a || 1));
  };

  let H = 1, W = 1, target = 0, now = -1, raf = 0;
  let lean = 0; // when scrolling rests, the picture drifts to the closest fully rendered frame
  let still = 0;

  const measure = () => {
    W = root.clientWidth;
    H = $(".view").clientHeight;
    film.resize();
    // Same size on screen as the pizza in the last film frame, so the hand-over is invisible
    const s = Math.max(W / cut.width, H / cut.height);
    root.style.setProperty("--pie", `${(cut.pie * cut.width * s).toFixed(1)}px`);
    now = -1;
    read();
  };

  const render = (y: number) => {
    const f = y / FILM;
    film.draw(frameAt(clamp(f)) + lean);
    let read_ = 0;
    for (const c of caps) {
      const span = Math.max(0.03, c.full - c.from);
      const o = Math.min(ease((f - c.from) / span), 1 - ease((f - c.out) / 0.06));
      show(c.el, o);
      read_ = Math.max(read_, o);
      c.el.style.transform = `translate3d(0,${((1 - o) * (f < c.full ? 5 : -5)).toFixed(2)}svh,0)`;
    }

    const live = ease((f - 0.985) / 0.015);
    plate.style.opacity = live.toFixed(3);
    show(wrap, live);
    if (live <= 0) { shade.style.opacity = tall ? read_.toFixed(3) : String(1 - ease((f - 0.88) / 0.08)); return; }

    const raw = Math.min(pizzas.length - 1, Math.max(0, (y - FILM - 0.25) / STEP));
    const i0 = Math.floor(raw);
    const pos = i0 + ease((raw - i0 - 0.22) / 0.56); // rest on every pizza, then roll
    const settle = ease((y - FILM) / 0.22); // the hero pizza makes room for its name
    shade.style.opacity = (tall ? settle : settle * 0.55).toFixed(3);
    show(head, settle);
    show(pick, settle);

    const pie = parseFloat(root.style.getPropertyValue("--pie"));
    const full = Math.min(W * 0.88, H * 0.44); // on phones the pizza grows to fill the space above its name
    const scale = tall ? 1 + settle * (full / pie - 1) : 1;
    const ax = tall ? 0 : settle * W * 0.19 * rtl;
    const ay = tall ? settle * (60 + full / 2 - H / 2) : 0;
    pizzas.forEach(({ el, pie: img, copy }, i) => {
      const d = i - pos;
      const near = Math.abs(d) < 1;
      el.style.visibility = near ? "visible" : "hidden";
      if (!near) return;
      const travel = d * (W * 0.5 + pie * 0.75) * rtl;
      // A disc that rolls without slipping turns by distance over radius
      const turn = (travel / (pie * scale / 2)) * 57.2958;
      img.style.transform = `translate3d(${(ax + travel).toFixed(1)}px,${ay.toFixed(1)}px,0) scale(${scale.toFixed(4)}) rotate(${turn.toFixed(2)}deg)`;
      const o = ease(1 - Math.abs(d) * 3.2) * settle;
      copy.style.opacity = o.toFixed(3);
      copy.style.transform = `translate3d(0,${(d * 60).toFixed(1)}px,0)`;
    });
    const current = Math.round(pos);
    thumbs.forEach((b, i) => {
      if ((b.getAttribute("aria-current") === "true") === (i === current)) return;
      if (i === current) {
        b.setAttribute("aria-current", "true");
        const box = b.parentElement!;
        box.scrollTo({ left: b.offsetLeft - box.clientWidth / 2 + b.offsetWidth / 2, behavior: "smooth" });
      } else b.removeAttribute("aria-current");
    });
  };

  const tick = () => {
    raf = 0;
    if (now < 0) now = target;
    now += (target - now) * 0.16;
    if (Math.abs(target - now) < 0.0006) now = target;
    const moving = now !== target;
    still = moving ? 0 : still + 1;
    let rest = 0;
    if (still > 8 && now < FILM) {
      const at = frameAt(clamp(now / FILM));
      rest = cut.keys.reduce((p, k) => (Math.abs(k - at) < Math.abs(p - at) ? k : p), 0) - at;
    }
    lean += (rest - lean) * (moving ? 0.2 : 0.12);
    if (Math.abs(rest - lean) < 0.05) lean = rest;
    render(now);
    if (moving || still <= 9 || lean !== rest) raf = requestAnimationFrame(tick);
  };
  const read = () => {
    target = Math.max(0, -root.getBoundingClientRect().top / H);
    if (!raf) raf = requestAnimationFrame(tick);
  };

  thumbs.forEach((b, i) => b.addEventListener("click", () => scrollTo({ top: root.offsetTop + (FILM + 0.25 + (i + 0.08) * STEP) * H, behavior: "smooth" })));
  // Phones: swipe sideways through the pizzas
  let sx = 0, sy = 0;
  wrap.addEventListener("touchstart", (e) => { sx = e.touches[0]!.clientX; sy = e.touches[0]!.clientY; }, { passive: true });
  wrap.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0]!.clientX - sx, dy = e.changedTouches[0]!.clientY - sy;
    if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
    const i = thumbs.findIndex((b) => b.hasAttribute("aria-current")) + (dx * rtl < 0 ? 1 : -1);
    thumbs[Math.min(thumbs.length - 1, Math.max(0, i))]?.click();
  }, { passive: true });
  addEventListener("scroll", read, { passive: true });
  let width = innerWidth;
  addEventListener("resize", () => { if (!tall || innerWidth !== width) { width = innerWidth; measure(); } });
  measure();
  if (location.hash === "#pizzat") scrollTo({ top: (FILM + 0.3) * H });
}
