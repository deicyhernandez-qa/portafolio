// Punto de entrada del sitio
import { $, $$, store } from './utils.js';
import { titularLocalizado, bloquesInteractivos, cifras, lineaDeTiempo, aparicionAlScroll } from './animaciones.js';
import { portafolio } from './portafolio.js';

// ---------- Tema: solo cambia cuando la persona lo pide ----------
const botonTema = $('#tema');
function aplicarTema(oscuro) {
  document.documentElement.dataset.theme = oscuro ? 'dark' : 'light';
  botonTema.setAttribute('aria-pressed', oscuro);
  botonTema.textContent = oscuro ? '☀ Claro' : '☾ Oscuro';
  $('meta[name="theme-color"]').content = oscuro ? '#1A1917' : '#F6F2EA';
}
aplicarTema(document.documentElement.dataset.theme === 'dark');
botonTema.addEventListener('click', () => {
  const oscuro = document.documentElement.dataset.theme !== 'dark';
  aplicarTema(oscuro);
  store.set('tema', oscuro ? 'dark' : 'light');
});

// ---------- Menú móvil ----------
const menu = $('#menu'), abrir = $('#abrir-menu');
function cerrarMenu() { menu.classList.remove('is-open'); abrir.setAttribute('aria-expanded', 'false'); }
abrir.addEventListener('click', () => {
  const abierto = menu.classList.toggle('is-open');
  abrir.setAttribute('aria-expanded', abierto);
});
$$('a', menu).forEach(a => a.addEventListener('click', cerrarMenu));
addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('is-open')) { cerrarMenu(); abrir.focus(); } });

// ---------- Indicador de sección activa ----------
const enlaces = $$('.main-nav a'), indicador = $('.nav-indicator');
function moverIndicador(a) {
  if (!a) return;
  indicador.style.left = a.offsetLeft + 'px';
  indicador.style.width = a.offsetWidth + 'px';
}
function marcar(id) {
  enlaces.forEach(a => {
    const activo = a.getAttribute('href') === '#' + id;
    a.classList.toggle('is-active', activo);
    if (activo) { a.setAttribute('aria-current', 'true'); moverIndicador(a); } else a.removeAttribute('aria-current');
  });
}
const visibles = new Map();
const io = new IntersectionObserver(entries => {
  entries.forEach(e => visibles.set(e.target.id, e.intersectionRatio));
  const [id] = [...visibles.entries()].sort((a, b) => b[1] - a[1])[0] || [];
  if (id) marcar(id);
}, { threshold: [0, 0.25, 0.5, 0.75, 1], rootMargin: '-20% 0px -40% 0px' });
$$('main section[id]').forEach(s => io.observe(s));
addEventListener('load', () => moverIndicador($('.main-nav a.is-active')));
addEventListener('resize', () => moverIndicador($('.main-nav a.is-active')));

// Borde de la cabecera al hacer scroll
const cabecera = $('#cabecera');
let conBorde = false;
addEventListener('scroll', () => {
  const debe = scrollY > 8;
  if (debe !== conBorde) { conBorde = debe; cabecera.classList.toggle('is-scrolled', debe); }
}, { passive: true });

// ---------- Año del pie ----------
$('#anio').textContent = new Date().getFullYear();

// ---------- Animaciones y componentes ----------
portafolio();
aparicionAlScroll();
cifras();
lineaDeTiempo();
bloquesInteractivos();
titularLocalizado();
