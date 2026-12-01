// Fichas del portafolio (aprobadas en la fase 4: docs/fases/04-curaduria-portafolio.md)

export const CATEGORIAS = {
  qa:          { nombre: 'Testing y QA',            forma: 'arc' },
  aprendizaje: { nombre: 'Aprendizaje interactivo', forma: 'square' },
  juegos:      { nombre: 'Juegos educativos',       forma: 'circle' },
  web:         { nombre: 'Diseño web y multimedia', forma: 'triangle' },
};

const GH = 'https://github.com/deicyhernandez-qa/';

export const PROYECTOS = [
  {
    slug: 'urban-routes-qa', cat: 'qa', titulo: 'Urban Routes · QA de reserva',
    desc: 'Verifiqué diseño, formularios de pago y lógica de reserva de un servicio de car-sharing, con clases de equivalencia y valores límite, en Chrome y Firefox.',
    metrica: '218 verificaciones · 23 bugs', herramientas: ['Jira', 'Postman', 'DevTools'], url: GH + 'urban-routes-qa',
  },
  {
    slug: 'compliancetracker-qa', cat: 'qa', titulo: 'ComplianceTracker · QA de un SaaS',
    desc: 'Revisión funcional y de contenido del sitio, los planes y el portal de una plataforma SaaS, trabajando con el equipo de desarrollo.',
    metrica: '69 hallazgos', herramientas: ['Jira', 'Revisión de contenido'], url: GH + 'compliancetracker-qa',
  },
  {
    slug: 'urban-scooter-qa', cat: 'qa', titulo: 'Urban Scooter · proyecto integrador',
    desc: 'Testing completo de un servicio de alquiler de patinetes: web, app móvil y API, con validación en base de datos.',
    metrica: '75+ verificaciones · 23 bugs', herramientas: ['Postman', 'Jira', 'SQL'], url: GH + 'urban-scooter-qa',
  },
  {
    slug: 'urban-routes-automation', cat: 'qa', titulo: 'Urban Routes · automatización E2E',
    desc: 'Suite automatizada que recorre todo el flujo de reserva de taxi con el patrón Page Object.',
    metrica: '8 pruebas encadenadas', herramientas: ['Python', 'Selenium', 'pytest'], url: GH + 'urban-routes-automation',
  },
  {
    slug: 'urban-grocery-qa', cat: 'qa', titulo: 'Urban Grocery · pruebas de API',
    desc: 'Pruebas de los endpoints de kits y entregas de una API REST, centradas en la validación de datos.',
    metrica: '41 casos · 19 bugs', herramientas: ['Postman', 'Jira'], url: GH + 'urban-grocery-qa',
  },
  {
    slug: 'urban-lunch-qa', cat: 'qa', titulo: 'Urban Lunch · app Android',
    desc: 'Checklist funcional de una app móvil de pedidos, con evidencias del emulador y Logcat.',
    metrica: '52 casos · 7 bugs', herramientas: ['Android Studio', 'Logcat', 'Jira'], url: GH + 'urban-lunch-qa',
  },
  {
    slug: 'quiz-madrid', cat: 'aprendizaje', titulo: 'Quiz de Madrid',
    desc: 'Cinco preguntas con feedback inmediato, puntuación y pantalla final. Accesible con teclado y lector de pantalla.',
    qa: 'Revisión QA: sin bugs detectados ✓', herramientas: ['HTML', 'CSS', 'JavaScript'], url: 'proyectos/quiz-madrid/',
  },
  {
    slug: 'contador-agua', cat: 'aprendizaje', titulo: 'Contador de agua',
    desc: 'Registra los vasos de agua del día y muestra el avance hacia el objetivo.',
    qa: 'Revisión QA: sin bugs · mejora: barra de progreso accesible', herramientas: ['HTML', 'CSS', 'JavaScript'], url: 'proyectos/contador-agua/',
  },
  {
    slug: 'aplasta-el-topo', cat: 'juegos', titulo: 'Aplasta el topo',
    desc: 'Juego de reflejos y atención: 30 segundos para aplastar todos los topos posibles.',
    qa: '4 bugs encontrados y corregidos', herramientas: ['HTML', 'CSS', 'JavaScript'], url: 'proyectos/aplasta-el-topo/',
  },
  {
    slug: 'mueve-el-cohete', cat: 'juegos', titulo: 'Mueve el cohete',
    desc: 'Coordinación y lateralidad: mueve el cohete con el teclado o con botones sin salir del lienzo.',
    qa: '3 bugs encontrados y corregidos', herramientas: ['HTML', 'CSS', 'JavaScript'], url: 'proyectos/mueve-el-cohete/',
  },
  {
    slug: 'atrapa-la-estrella', cat: 'juegos', titulo: 'Atrapa la estrella',
    desc: 'Juego de puntería: atrapa 10 estrellas que saltan cada segundo.',
    qa: '4 bugs encontrados y corregidos', herramientas: ['HTML', 'CSS', 'JavaScript'], url: 'proyectos/atrapa-la-estrella/',
  },
  {
    slug: 'botonera-sonidos', cat: 'web', titulo: 'Botonera de sonidos',
    desc: 'Botonera que reproduce sonidos con el ratón o con las teclas A, S, D y F.',
    qa: '3 bugs encontrados y corregidos', herramientas: ['HTML', 'CSS', 'JavaScript', 'Audio'], url: 'proyectos/botonera-sonidos/',
  },
  {
    slug: 'cafe-pixel', cat: 'web', titulo: 'Café Píxel',
    desc: 'Web responsive de una cafetería con menú hamburguesa sin JavaScript.',
    qa: '1 corrección de contenido', herramientas: ['HTML', 'CSS'], url: 'proyectos/cafe-pixel/',
  },
  {
    slug: 'carta-que-gira', cat: 'web', titulo: 'Carta que gira',
    desc: 'Animación 3D de una carta que se da la vuelta al tocarla.',
    qa: '2 correcciones · se gira con el teclado', herramientas: ['HTML', 'CSS 3D', 'JavaScript'], url: 'proyectos/carta-que-gira/',
  },
];
