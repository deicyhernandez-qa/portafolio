// Animaciones aprobadas en la fase 2: titular localizado, bloques, cifras y línea de tiempo
import { $, $$, reduceMotion, wait, onVisible } from './utils.js';

// 1 · El titular recorre las exigencias del material: enseña → incluye → acompaña → funciona
export async function titularLocalizado() {
  const hero = $('.hero');
  const word = $('.loc-word'), text = $('.loc-text'), lang = $('.loc-lang');
  if (!hero) return;
  $$('.kicker li').forEach((li, i) => { li.style.transitionDelay = `${i * 0.15}s`; });
  requestAnimationFrame(() => hero.classList.add('is-ready'));
  if (!word || !text || !lang) return;
  if (reduceMotion()) { word.classList.add('is-done'); return; }

  // El titular recorre lo que un material didactico debe hacer y aterriza en
  // «funciona · QA», que es la tesis del negocio: material verificado, no supuesto.
  const secuencia = [['enseña', 'PEDAGOGÍA'], ['incluye', 'DUA'], ['acompaña', 'AULA'], ['funciona', 'QA']];

  // Corrección QA (Lighthouse CLS): se reserva el ancho de la palabra más larga
  // para que el cambio de idioma no desplace el resto del titular ni la página.
  const reservarAncho = () => {
    word.style.minWidth = '';
    const original = text.textContent;
    const anchos = secuencia.map(([p]) => { text.textContent = p; return word.getBoundingClientRect().width; });
    text.textContent = original;
    word.style.minWidth = Math.ceil(Math.max(...anchos)) + 'px';
  };
  await document.fonts.ready;
  reservarAncho();
  addEventListener('resize', reservarAncho);

  await wait(600);
  for (const [palabra, idioma] of secuencia) {
    word.classList.add('is-swapping');
    await wait(180);
    text.textContent = palabra;
    lang.textContent = idioma;
    word.classList.remove('is-swapping');
    await wait(520);
  }
  word.classList.add('is-done');
}

// Bloques que siguen el cursor con distinta profundidad
export function bloquesInteractivos() {
  const zona = $('.hero');
  const bloques = $$('.block');
  if (!zona || !bloques.length) return;
  if (reduceMotion() || !matchMedia('(pointer: fine)').matches) return;
  zona.addEventListener('pointermove', e => {
    const r = zona.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    bloques.forEach((b, i) => { b.style.transform = `translate(${x * (i + 1) * 16}px, ${y * (i + 1) * 16}px)`; });
  });
  zona.addEventListener('pointerleave', () => bloques.forEach(b => { b.style.transform = ''; }));
}

// 2 · Cifras que suben al aparecer
export function cifras() {
  onVisible($('#cifras'), () => {
    $$('.stat-n').forEach(n => {
      const destino = Number(n.dataset.to), sufijo = n.dataset.suffix || '';
      if (reduceMotion()) return; // el HTML ya muestra el valor final
      const t0 = performance.now(), dur = 1400;
      const paso = t => {
        const p = Math.min((t - t0) / dur, 1), e = 1 - Math.pow(1 - p, 3);
        n.textContent = Math.round(destino * e) + (p === 1 ? sufijo : '');
        if (p < 1) requestAnimationFrame(paso);
      };
      requestAnimationFrame(paso);
    });
  }, 0.4);
}

// 4 · Línea de tiempo que se dibuja; los hitos aparecen en orden
export function lineaDeTiempo() {
  const tl = $('#linea-tiempo');
  if (!tl) return;
  $$('.milestone', tl).forEach((m, i) => { m.style.transitionDelay = `${0.2 + i * 0.35}s`; });
  onVisible(tl, el => el.classList.add('is-visible'), 0.15);
}

// 7 · Aparición suave de los bloques de contenido al hacer scroll
export function aparicionAlScroll() {
  $$('.reveal').forEach(el => onVisible(el, e => e.classList.add('is-visible'), 0.15));
}
