import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { initStatus } from "./status";

const motion = document.documentElement.classList.contains("motion");

// Smooth wheel scrolling on desktop; touch keeps its native feel
export const lenis = motion && matchMedia("(pointer: fine)").matches ? new Lenis({ autoRaf: true, lerp: 0.11, anchors: true }) : null;

// Header: hides on the way down, returns on the way up
const bar = document.querySelector<HTMLElement>("[data-bar]");
const stage = document.querySelector<HTMLElement>("[data-stage]");
let last = scrollY;
addEventListener("scroll", () => {
  const y = scrollY;
  const past = stage ? y > stage.offsetHeight - innerHeight : true;
  bar?.classList.toggle("solid", past);
  if (Math.abs(y - last) > 6) {
    bar?.classList.toggle("away", y > last && y > innerHeight * 0.6);
    last = y;
  }
}, { passive: true });

// Mobile menu
const sheet = document.querySelector<HTMLDialogElement>("[data-menu]");
const opener = document.querySelector<HTMLButtonElement>("[data-menu-open]");
opener?.addEventListener("click", () => { sheet?.showModal(); opener.setAttribute("aria-expanded", "true"); lenis?.stop(); document.documentElement.style.overflow = "hidden"; });
sheet?.addEventListener("close", () => { opener?.setAttribute("aria-expanded", "false"); lenis?.start(); document.documentElement.style.overflow = ""; });
document.querySelector("[data-menu-close]")?.addEventListener("click", () => sheet?.close());

// Reveal on scroll
if (motion) {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }, { rootMargin: "0px 0px -12% 0px" });
  document.querySelectorAll("[data-rise]").forEach((el) => io.observe(el));

  // Gentle depth on full-bleed pictures
  const drift = [...document.querySelectorAll<HTMLElement>("[data-drift]")];
  if (drift.length) {
    const move = () => {
      for (const el of drift) {
        const r = el.parentElement!.getBoundingClientRect();
        if (r.bottom < 0 || r.top > innerHeight) continue;
        const p = (r.top + r.height / 2 - innerHeight / 2) / (innerHeight + r.height);
        el.style.transform = `translate3d(0,${(p * -14).toFixed(2)}%,0) scale(1.16)`;
      }
    };
    addEventListener("scroll", move, { passive: true });
    addEventListener("resize", move);
    move();
  }
}

initStatus();
