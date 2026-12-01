# Portafolio · Deicy Hernández Zamora

Sitio de una sola página: educación, diseño instruccional, localización y QA.
Destino: **https://www.soporteseducativos.com**

## Qué es

HTML, CSS y JavaScript escritos a mano. Sin framework, sin compilación, sin
dependencias que instalar. Tipografía Questrial desde Google Fonts; todo lo
demás es local.

```
index.html
assets/css/   tokens, base, layout, components
assets/js/    main, animaciones, portafolio, utils + data/proyectos.js
assets/img/   og.png (imagen de previsualización al compartir el enlace)
CNAME         dominio personalizado que lee GitHub Pages
.nojekyll     apaga el procesado de Jekyll
```

Los proyectos del portafolio viven en `assets/js/data/proyectos.js`: para
agregar uno se edita ese archivo, no el HTML.

## Verlo en local

Las rutas son relativas y los `.js` son módulos ES, así que abrir `index.html`
con doble clic **no funciona** (el navegador bloquea los módulos en `file://`).
Hace falta un servidor:

```sh
python3 -m http.server 8787
# http://localhost:8787
```

## Origen

Recuperado el 1 de diciembre de 2026 desde `deicyhernandez.desinginnovate.dev`,
un subdominio prestado por el profesor de un curso de desarrollo, al que no
tenemos acceso de administración. Esta copia es la única que controlamos
nosotros.

Cambios hechos sobre el original, todos en el `<head>`: `canonical`, `og:url`,
`og:site_name`, `og:image` y `twitter:card`, más `robots.txt` y `sitemap.xml`.
El cuerpo de la página no se tocó.

## Publicar

Ver [`DESPLIEGUE.md`](DESPLIEGUE.md).
