// Utilidades compartidas
export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
export const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const wait = ms => new Promise(r => setTimeout(r, ms));

// localStorage puede fallar (modo privado, bloqueos): nunca debe romper la página
export const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { /* sin almacenamiento */ } },
};

// Ejecuta fn una sola vez cuando el elemento entra en pantalla
export function onVisible(el, fn, threshold = 0.25) {
  if (!el) return;
  if (!('IntersectionObserver' in window)) { fn(el); return; }
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { fn(e.target); io.unobserve(e.target); }
  }), { threshold });
  io.observe(el);
}
