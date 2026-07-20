# Morones Lab — sitio web

Sitio estático (HTML/CSS/JS puro, sin dependencias) listo para **GitHub Pages gratis**.
Todo el contenido vive en un solo archivo, así que puedes ir agregando datos sin tocar el diseño.

---

## 🗂️ Qué archivo edito

**Solo `assets/js/data.js`.** Ahí están:

| Sección | Dónde en `data.js` |
|---|---|
| Nombre y tagline | `brand` |
| Investigador principal (tú) | `pi` |
| Encabezado + foto de fondo del hero | `hero` (campo `image` para la foto) |
| Texto "sobre el laboratorio" | `about` |
| Números del laboratorio (contadores) | `stats` |
| Líneas de investigación (bento) | `research` |
| Publicaciones (con abstract + descripción) | `publications` |
| Noticias | `news` |
| Integrantes del equipo | `team` |
| Reclutamiento (Únete) | `join` |
| Afiliaciones ("Part of") | `affiliations` |
| Contacto | `contact` |
| Redes (footer) | `social` |

Para agregar algo, **copia un bloque existente, pégalo y cambia el contenido.** Cada bloque
lleva comentarios que te dicen qué va en cada campo. Los textos en dos idiomas usan
`{ en: "...", es: "..." }`; los nombres, títulos de artículos y DOIs no se traducen.

**Publicaciones:** cada una acepta `abstract` (se muestra en un desplegable "Resumen"),
`description` bilingüe (blurb corto), `tags` (para los filtros) y `featured: true`
(insignia + una se destaca arriba en grande). Se agrupan y ordenan por año solas.

### Fotos
Pon las imágenes (integrantes, tu foto, foto del hero) en `assets/img/` y escribe el nombre
del archivo en el campo `photo` (o `hero.image`). Si lo dejas vacío se muestran las iniciales.
La foto del hero recibe un tratamiento duotono azul automático.

> Nota técnica: el sitio usa un campo de partículas animado en el hero. Para depurar en
> local sin animaciones, agrega `?nofx` a la URL. Los visitantes normales no lo necesitan.

---

## 👀 Ver el sitio en tu computadora

Ábrelo con un servidor local (necesario porque carga archivos `.js`):

```bash
cd morones-lab-site
python3 -m http.server 8000
```

Luego abre <http://localhost:8000> en tu navegador.

---

## 🚀 Publicar gratis en GitHub Pages

1. Crea un repositorio en GitHub (por ejemplo `morones-lab`).
2. Sube el **contenido de esta carpeta** (que `index.html` quede en la raíz del repo).
   ```bash
   cd morones-lab-site
   git init
   git add .
   git commit -m "Sitio Morones Lab"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/morones-lab.git
   git push -u origin main
   ```
3. En GitHub: **Settings → Pages → Build and deployment**.
   En *Source* elige **Deploy from a branch**, rama `main`, carpeta `/ (root)`. Guarda.
4. En ~1 minuto tu sitio estará en:
   `https://TU-USUARIO.github.io/morones-lab/`

Cada vez que quieras actualizar el contenido, edita `data.js`, y:
```bash
git add . && git commit -m "Actualizo contenido" && git push
```
El sitio se actualiza solo.

### ¿Dominio propio? (opcional)
Si más adelante quieres algo como `moroneslab.mx`, en *Settings → Pages → Custom domain*
puedes conectarlo. Avísame y te ayudo con la configuración DNS.

---

## 🎨 Cambiar el color de marca
En `assets/css/styles.css`, arriba del todo, edita la variable `--brand`.
Todo el sitio (botones, acentos, enlaces) se actualiza a partir de ella.
