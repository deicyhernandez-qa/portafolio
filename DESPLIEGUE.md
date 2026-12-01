# Publicar el portafolio en www.soporteseducativos.com

Cuatro pasos. Los dos primeros los hace Deicy en GitHub; el tercero se hace en
Squarespace, que es donde está el dominio; el cuarto es esperar.

## Lo que hay hoy

| Pieza | Estado actual |
| --- | --- |
| `www.soporteseducativos.com` | CNAME a `ghs.googlehosted.com` → sirve el Google Sites viejo |
| `soporteseducativos.com` (sin www) | **no resuelve**, no tiene registro A |
| Correo del dominio | Google Workspace, activo (`aspmx.l.google.com`) |
| Registrador y DNS | Squarespace Domains, con nameservers de Google (`ns-cloud-c1…c4`) |

El sitio viejo sigue en pie hasta el momento exacto en que se cambie el DNS, y
volver atrás es cambiar el mismo registro de vuelta.

## 1. Subir el código (cuenta de Deicy)

El repositorio tiene que ser **público**: GitHub Pages solo publica repos
privados en los planes de pago.

```sh
cd portafolio-deicy
gh repo create portafolio --public --source=. --push
```

Sin la CLI de GitHub: crear el repo `portafolio` desde la web y luego

```sh
git remote add origin https://github.com/deicyhernandez-qa/portafolio.git
git push -u origin main
```

## 2. Activar GitHub Pages

En el repo → **Settings → Pages**:

- **Source:** Deploy from a branch
- **Branch:** `main`, carpeta `/ (root)`

El archivo `CNAME` ya trae `www.soporteseducativos.com`, así que el campo
*Custom domain* se rellena solo al desplegar. **No marcar todavía** *Enforce
HTTPS*: esa casilla no se puede activar hasta que el DNS apunte aquí y GitHub
emita el certificado.

Mientras tanto el sitio queda vivo en
`https://deicyhernandez-qa.github.io/portafolio/`, útil para revisarlo antes de
tocar el dominio.

## 3. Cambiar el DNS en Squarespace

En [domains.squarespace.com](https://domains.squarespace.com) → el dominio →
**DNS → DNS Settings**.

**Cambiar este registro:**

| Tipo | Host | Valor actual | Valor nuevo |
| --- | --- | --- | --- |
| CNAME | `www` | `ghs.googlehosted.com` | `deicyhernandez-qa.github.io` |

**Agregar estos cuatro** (son las IP de GitHub Pages, verificadas el 1 de
diciembre de 2026). Hacen que el dominio sin `www` también funcione: GitHub lo
redirige solo a `www` porque así lo dice el archivo `CNAME`.

| Tipo | Host | Valor |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |

**No tocar nada más.** En particular:

- Los **MX** (`aspmx.l.google.com` y `alt1.aspmx.l.google.com`). Son el correo
  de Google Workspace. Borrarlos deja a Deicy sin recibir correo y el remitente
  ni se entera de que rebotó.
- El **TXT** `google-site-verification=…`, que sostiene la verificación del
  dominio ante Google.

Por eso el DNS se queda en Squarespace y solo se cambian los registros de arriba.
Mover los nameservers a otro proveedor obligaría a recrear el correo a mano, que
es justo donde se rompen estas migraciones.

## 4. Esperar y cerrar

La propagación toma entre unos minutos y un par de horas. Después:

1. Abrir `http://www.soporteseducativos.com` y confirmar que sale el portafolio.
2. Volver a **Settings → Pages** y marcar **Enforce HTTPS**. Si aparece gris con
   un aviso de certificado, es que el DNS aún no terminó de propagar: esperar y
   reintentar.
3. Probar `soporteseducativos.com` sin `www`: debe redirigir a `www`.
4. Pegar el enlace en WhatsApp y confirmar que sale la tarjeta con la imagen.

Comprobar el DNS desde la terminal:

```sh
dig +short www.soporteseducativos.com      # debe dar deicyhernandez-qa.github.io
dig +short MX soporteseducativos.com       # debe seguir dando aspmx.l.google.com
```

## El Google Sites viejo

No hay que borrarlo. Al cambiar el CNAME deja de recibir visitas por el dominio,
pero sigue accesible desde su dirección `sites.google.com` y sirve de respaldo.

Cuando el sitio nuevo lleve unas semanas estable, conviene entrar a Google Sites
y quitar ahí el dominio personalizado, para que nadie lo reconecte por error más
adelante.

## Si algo sale mal

Revertir es devolver el CNAME de `www` a `ghs.googlehosted.com` y borrar los
cuatro registros A. El Google Sites vuelve a aparecer en cuanto propague. No se
pierde nada: el contenido del portafolio vive en el repositorio de GitHub.
