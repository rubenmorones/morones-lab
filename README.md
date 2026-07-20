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
| **Trabajos insignia** (más citados) | se arman solos: los `publications` con campo `citations: N` |
| Publicaciones (cuadrícula) | `publications` |
| **Columna "La Ingeniería de lo Cotidiano"** | `column` (edita `entries` para agregar entregas) |
| Divulgación | `outreach` |
| Patentes | `patents` |
| Financiamiento / Premios / Editorial / Estancias | `funding` · `awards` · `editorial` · `stays` |
| Noticias | `news` |
| Integrantes del equipo | `team` |
| Reclutamiento (Únete) | `join` |
| Afiliaciones ("Part of") | `affiliations` |
| Contacto | `contact` |
| Redes (footer) | `social` |

Para agregar algo, **copia un bloque existente, pégalo y cambia el contenido.** Cada bloque
lleva comentarios que te dicen qué va en cada campo. Los textos en dos idiomas usan
`{ en: "...", es: "..." }`; los nombres, títulos de artículos y DOIs no se traducen.

**Publicaciones:** se muestran en cuadrícula (las 9 más recientes; el botón
"Ver todos los artículos" despliega el resto). Cada una acepta `doi`, `image`
(nombre de archivo en `assets/img/pubthumbs/`; si no, se usa un placeholder con el
nombre de la revista), `tags` (para los filtros), `press` (cobertura) y
`citations: N` (con esto entra a **Trabajos insignia**, ordenados por citas).

> **Al actualizar el sitio**, sube el número de versión de los assets en `index.html`
> (busca `?v=2` en las etiquetas de `styles.css`/`data.js`/`main.js` y ponlo `?v=3`, etc.).
> Eso obliga a los navegadores a cargar la versión nueva en vez de la de caché.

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
