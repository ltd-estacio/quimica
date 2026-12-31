"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
/** Entradas do modelo ligadas à rolagem. Sem JavaScript ou com movimento reduzido, tudo aparece parado. */
export function Efeitos() {
  const rota = usePathname();
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger); const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const $ = (s: string) => document.querySelectorAll<HTMLElement>(`.site ${s}`), ini = (e: Element, s = "top 90%") => ({ trigger: e, start: s, once: true }), desfaz: (() => void)[] = [];
      $("[data-letras]").forEach((e) => { const t = e.textContent ?? "", h = e.innerHTML; e.setAttribute("aria-label", t); e.setAttribute("role", "text"); e.innerHTML = ""; t.split(/(\s+)/).forEach((p) => { if (!p.trim()) { e.append(p); return; } const w = document.createElement("span"); w.ariaHidden = "true"; w.className = "ltr"; [...p].forEach((c) => w.append(Object.assign(document.createElement("i"), { textContent: c, className: "ltr not-italic" }))); e.append(w); }); gsap.from(e.querySelectorAll("i"), { y: 22, opacity: 0, rotate: 12, duration: 0.55, stagger: 0.03, ease: "back.out(2)", scrollTrigger: ini(e) }); desfaz.push(() => { e.innerHTML = h; e.removeAttribute("aria-label"); e.removeAttribute("role"); }); });
      $("[data-tit]").forEach((e) => gsap.from(e, { rotateX: -70, y: 46, opacity: 0, transformPerspective: 700, transformOrigin: "50% 100%", duration: 0.95, ease: "power3.out", scrollTrigger: ini(e) }));
      $("[data-sobe]").forEach((e) => gsap.from(e, { y: 54, opacity: 0, duration: 0.9, delay: Number(e.dataset.sobe || 0), ease: "power3.out", scrollTrigger: ini(e) }));
      $("[data-fila]").forEach((e) => gsap.from(e.children, { y: 50, opacity: 0, duration: 0.7, stagger: 0.08, ease: "back.out(1.5)", clearProps: "transform", scrollTrigger: ini(e) }));
      $("[data-cai]").forEach((e) => gsap.from(e.children, { y: -170, opacity: 0, duration: 0.9, stagger: 0.1, ease: "bounce.out", clearProps: "transform", scrollTrigger: ini(e, "top 95%") }));
      $("[data-conta]").forEach((e) => { const o = { v: 0 }, fim = Number(e.dataset.conta); gsap.to(o, { v: fim, duration: 1.7, ease: "power2.out", onUpdate: () => { e.textContent = String(Math.round(o.v)); }, scrollTrigger: ini(e) }); });
      $("[data-anda]").forEach((e) => gsap.fromTo(e, { yPercent: Number(e.dataset.anda) }, { yPercent: -Number(e.dataset.anda), ease: "none", scrollTrigger: { trigger: e, start: "top bottom", end: "bottom top", scrub: 0.6 } }));
      return () => desfaz.forEach((f) => f());
    });
    const t = setTimeout(() => ScrollTrigger.refresh(), 700); return () => { clearTimeout(t); mm.revert(); };
  }, [rota]);
  return null;
}
