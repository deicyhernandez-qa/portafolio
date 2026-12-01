# Contenido del sitio anterior

Rescate del Google Sites que ocupó `www.soporteseducativos.com` hasta el 1 de
diciembre de 2026. Material de trabajo para integrarlo al sitio nuevo, no se
publica tal cual.

## Por qué está aquí

El sitio original sigue existiendo en
`sites.google.com/soporteseducativos.com/soportes-educativos`, pero vive en una
cuenta de Google y basta un clic para borrarlo. El dominio ya no apunta ahí, así
que nadie lo visita y es justo cuando se olvida.

Se recuperó forzando el host antiguo (`ghs.googlehosted.com`) con la cabecera
`Host`, porque el DNS ya apuntaba a GitHub.

## Qué hay

| Archivo | Qué es |
| --- | --- |
| `texto-inicio.txt` | Todo el texto visible de la portada |
| `texto-portafolio.txt` | Todo el texto visible de la página de portafolio |
| `pagina-*-original.html` | El HTML crudo de Google Sites, por si falta algo |
| `img/` | 22 imágenes, nombradas por página y orden de aparición |
| `img/urls-originales.txt` | De qué URL salió cada imagen |

## Imágenes identificadas

- `inicio-02.png` — **el logo de Soportes Educativos**, el rompecabezas rojo con
  las letras «se». Es la marca de la empresa y no existe en ningún otro lado.
- `inicio-03.jpg` — foto de portada: escritorio azul con teclado y útiles.
- `inicio-05.png` — portadas del *Laboratorio de Letras* (Inicial, Niños
  Lectores, Primeros Pasos), los libros físicos.

Las demás están sin identificar: Google Sites no puso texto alternativo en
ninguna imagen, lo que además las hacía invisibles para un lector de pantalla.
En el sitio nuevo cada una lleva su `alt`.

## Lo que no se pudo recuperar

Tres URLs de imagen venían firmadas y ya habían expirado. Si hacen falta, se
descargan entrando al sitio original mientras siga existiendo.

El formulario de contacto era un bloque embebido de Google; no se recuperó
porque hay que rehacerlo de todos modos: un sitio estático en GitHub Pages no
procesa formularios.

## Cuándo borrar esta carpeta

Cuando el contenido esté integrado en el sitio nuevo y las imágenes que se usen
estén en `assets/img/`. Mientras tanto es el único respaldo que controlamos.
