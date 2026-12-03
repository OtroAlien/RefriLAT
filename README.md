# RefriLAT · Refrigeración y mantenimiento (sitio web)

Sitio estático de una sola página, sin frameworks ni dependencias. Pesa menos de 100 KB y se puede subir tal cual a cualquier hosting.

## Estructura

```
index.html          Página principal (todas las secciones)
404.html            Página de error
css/styles.css      Estilos (mobile-first, colores en :root)
js/main.js          Menú móvil y eventos de analítica
img/                Logo, íconos, imagen para redes (og-image.png) e ilustraciones
robots.txt          Indicaciones para buscadores
sitemap.xml         Mapa del sitio para Google
site.webmanifest    Ícono y colores al "agregar a pantalla de inicio"
_headers            Cabeceras de seguridad y caché (Netlify / Cloudflare Pages)
MEJORAS.md          Lista de todo lo útil para el sitio: qué está hecho y qué falta
```

## Verlo en tu compu

Abrí `index.html` con doble clic. Para probarlo como en un servidor real:

```
python -m http.server 8000
```

y entrá a http://localhost:8000

## Datos a reemplazar antes de publicar

Ya están cargados los datos reales de contacto (Luis Torres, WhatsApp 11-5654-9844, lat27ymlm@gmail.com). Falta buscar y reemplazar:

| Placeholder | Qué poner |
|---|---|
| `https://www.tudominio.com.ar` | Dominio real (index.html, robots.txt, sitemap.xml) |
| `CABA y GBA`, lista de barrios, `Ciudad Autónoma de Buenos Aires` | Zona real de trabajo |
| `+15 años de oficio` | Dato real |
| Horarios | Horarios reales (en el HTML y en el schema JSON-LD) |
| Testimonios "Texto de ejemplo" | Reseñas reales con permiso del cliente |
| `img/hero.svg` y `img/trabajo-*.svg` | Fotos reales (ver MEJORAS.md) |

Todos los lugares a cambiar en el HTML están marcados con un comentario `REEMPLAZAR`.

Todas las consultas llegan por WhatsApp: no hay formulario. La visita se cobra y queda incluida en el presupuesto si el cliente hace el trabajo.

## Publicar

Opciones gratuitas recomendadas: Cloudflare Pages o Netlify (arrastrar la carpeta). Ver MEJORAS.md para dominio, Google Business Profile y analítica.
