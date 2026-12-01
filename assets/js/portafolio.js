// 5 · Portafolio: tarjetas generadas desde los datos + filtros con recolocación suave (FLIP)
import { $, $$, reduceMotion } from './utils.js';
import { CATEGORIAS, PROYECTOS } from './data/proyectos.js';

const forma = { circle: 'sh--circle', square: 'sh--square', triangle: 'sh--triangle', arc: 'sh--arc' };

function tarjeta(p) {
  const cat = CATEGORIAS[p.cat];
  const externo = p.url.startsWith('http');
  const accion = externo ? 'Ver en GitHub' : 'Ver demo';
  return `
  <li class="project" data-cat="${p.cat}">
    <div class="project-thumb">
      <img src="assets/img/thumbs/${p.slug}.webp" alt="" width="1200" height="750" loading="lazy" decoding="async">
    </div>
    <div class="project-body">
      <p class="project-cat"><i class="sh ${forma[cat.forma]}" aria-hidden="true"></i>${cat.nombre}</p>
      <h3><a href="${p.url}"${externo ? ' target="_blank" rel="noopener"' : ''}>${p.titulo}</a></h3>
      <p class="project-desc">${p.desc}</p>
      ${p.metrica ? `<p class="project-metric">${p.metrica}</p>` : ''}
      ${p.qa ? `<p class="project-qa">${p.qa}</p>` : ''}
      <ul class="project-tools" aria-label="Herramientas">${p.herramientas.map(h => `<li>${h}</li>`).join('')}</ul>
      <span class="project-link" aria-hidden="true">${accion} ${externo ? '↗' : '→'}</span>
    </div>
  </li>`;
}

export function portafolio() {
  const lista = $('#proyectos'), filtros = $('#filtros'), estado = $('#resultado-filtro');
  if (!lista || !filtros || !estado) return;
  lista.innerHTML = PROYECTOS.map(tarjeta).join('');

  const opciones = [['todos', 'Todos', null], ...Object.entries(CATEGORIAS).map(([id, c]) => [id, c.nombre, c.forma])];
  filtros.innerHTML = opciones.map(([id, nombre, f], i) => `
    <button class="tab" type="button" data-filtro="${id}" aria-pressed="${i === 0}">
      ${f ? `<i class="sh ${forma[f]}" aria-hidden="true"></i>` : ''}${nombre}
      <span class="sr-only">(${id === 'todos' ? PROYECTOS.length : PROYECTOS.filter(p => p.cat === id).length})</span>
    </button>`).join('');

  filtros.addEventListener('click', e => {
    const b = e.target.closest('[data-filtro]');
    if (!b) return;
    $$('[data-filtro]', filtros).forEach(x => x.setAttribute('aria-pressed', x === b));
    filtrar(b.dataset.filtro);
    const visibles = $$('.project:not([hidden])', lista).length;
    estado.textContent = `${visibles} proyectos: ${b.textContent.replace(/\(\d+\)/, '').trim()}`;
  });

  function filtrar(cat) {
    const tarjetas = $$('.project', lista);
    const antes = new Map(tarjetas.filter(t => !t.hidden).map(t => [t, t.getBoundingClientRect()]));
    tarjetas.forEach(t => { t.hidden = !(cat === 'todos' || t.dataset.cat === cat); });
    if (reduceMotion()) return;
    tarjetas.filter(t => !t.hidden).forEach(t => {
      const a = antes.get(t), d = t.getBoundingClientRect();
      if (a) t.animate([{ transform: `translate(${a.left - d.left}px, ${a.top - d.top}px)` }, { transform: 'none' }], { duration: 450, easing: 'cubic-bezier(.2,.8,.2,1)' });
      else t.animate([{ opacity: 0, transform: 'scale(.95)' }, { opacity: 1, transform: 'none' }], { duration: 350, easing: 'ease-out' });
    });
  }
}
