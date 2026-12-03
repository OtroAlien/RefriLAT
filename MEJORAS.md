# Qué hace falta para que la web funcione y traiga clientes

Leyenda: ✅ incluido en la web · 🟡 preparado, falta un dato o una acción · ⬜ pendiente (lo tiene que hacer Luis o quien publique)

## 1. Lo indispensable para salir online

| Estado | Ítem | Por qué importa | Cómo |
|---|---|---|---|
| 🟡 | **Datos reales de contacto** | Sin esto la web no sirve | WhatsApp, teléfono, email y nombre ya cargados. Faltan zona, horarios y dominio (ver README) |
| ⬜ | **Dominio propio** `.com.ar` | Da confianza y se recuerda fácil | NIC Argentina (nic.ar), con CUIT/CUIL y clave fiscal. Ej: `refrilat.com.ar` (verificar disponibilidad) |
| ⬜ | **Hosting** | Donde vive la web | Cloudflare Pages o Netlify: gratis, HTTPS automático, rápido. No hace falta hosting pago para una web así |
| ✅ | HTTPS y cabeceras de seguridad | Navegadores marcan "no seguro" sin HTTPS | Automático en Cloudflare/Netlify. Cabeceras listas en `_headers` |
| ⬜ | **Email con el dominio** (opcional) | `contacto@refrilat.com.ar` se ve más profesional que Gmail | Hoy se usa lat27ymlm@gmail.com. Con Cloudflare Email Routing (gratis) se puede redirigir al mismo Gmail |

## 2. Conseguir clientes de la zona (lo que más rinde)

| Estado | Ítem | Por qué importa | Cómo |
|---|---|---|---|
| ⬜ | **Perfil de Empresa en Google (Google Business Profile)** | Es lo #1 para un oficio local: aparece en Google Maps y en "plomero cerca de mí" | Crear perfil como "empresa de servicios en zona" (sin mostrar dirección), cargar rubros, zonas, horarios, fotos y el link a la web |
| ⬜ | **Reseñas en Google** | Es lo que más decide al cliente | Pedir reseña a cada cliente al terminar, con el link directo que da Google Business |
| ✅ | SEO on-page | Que Google entienda qué hace y dónde | Título, descripción, H1/H2 con rubros, textos por servicio, idioma `es-AR` |
| ✅ | Datos estructurados (schema.org) | Google lee nombre, rubros, zona, horario y teléfono | JSON-LD `HomeAndConstructionBusiness` + `FAQPage` en `index.html` |
| 🟡 | Zona de trabajo | Clave para búsquedas tipo "electricista en Caballito" | Sección y schema listos; poner barrios reales |
| ✅ | sitemap.xml y robots.txt | Que Google encuentre la web | Incluidos; cambiar el dominio |
| ⬜ | **Google Search Console** | Ver con qué búsquedas aparece y detectar errores | Verificar el dominio y enviar el sitemap |
| ⬜ | Páginas por servicio (fase 2) | Una página por rubro posiciona mejor ("termofusión en CABA") | Crear `/plomeria/`, `/electricidad/`, etc. con fotos y preguntas propias de cada rubro |
| ⬜ | Directorios y redes | Más visibilidad y enlaces | Instagram/Facebook con fotos de trabajos, Bing Places, Apple Maps, páginas amarillas, Mercado Libre Servicios. Agregar los links en `sameAs` del schema |
| ✅ | Vista previa al compartir el link | Se ve prolijo en WhatsApp/Facebook | Open Graph + `og-image.png` (1200×630) con la marca RefriLAT |
| ✅ | Marca RefriLAT | Nombre, colores y logo tomados de la tarjeta | Logo redibujado en SVG; si existe el logo original en buena calidad, conviene usarlo |

## 3. Convertir visitas en pedidos de presupuesto

| Estado | Ítem | Cómo |
|---|---|---|
| ✅ | Botón de WhatsApp en el menú, el inicio, cada servicio, contacto y flotante | Cada botón abre WhatsApp con un mensaje ya escrito según el rubro |
| ⬜ | **WhatsApp Business** | App gratuita: respuesta automática fuera de horario, catálogo de servicios, etiquetas para clientes |
| ✅ | Todo el contacto por WhatsApp | Se sacó el formulario: todas las consultas llegan a WhatsApp (botones con mensaje según el rubro) |
| ✅ | Llamada directa (`tel:`) | Un toque desde el celular |
| ✅ | Señales de confianza | Explicación clara de la visita (se cobra y queda incluida si se hace el trabajo), garantía escrita, factura, proceso claro, preguntas frecuentes |
| ⬜ | Precio de la visita | Decidir si se muestra el valor en la web o se informa por WhatsApp |
| ⬜ | **Fotos reales de trabajos** (antes/después) | Lo que más convence. 6 a 12 fotos, horizontales, buena luz, sin datos de clientes. Reemplazar `img/trabajo-*.svg` y `img/hero.svg` |
| ⬜ | **Foto de Luis** | Ver la cara de quién entra a tu casa genera confianza |
| ⬜ | Testimonios reales | Hoy son de ejemplo: no publicar sin reemplazar. Ideal: copiar reseñas de Google con permiso |
| ⬜ | Matrícula / seguro / certificaciones | Si tiene matrícula de electricista o gasista, o seguro de responsabilidad civil/ART, mostrarlo: es muy valorado por consorcios |
| ⬜ | Medios de pago reales | Confirmar (efectivo, transferencia, Mercado Pago, tarjeta) |
| ⬜ | Abono para consorcios | La web lo ofrece: definir qué incluye y precio orientativo, y armar un PDF para administradores |

## 4. Medir

| Estado | Ítem | Cómo |
|---|---|---|
| 🟡 | Analítica | El código ya registra cada clic en WhatsApp y en llamar (`data-track`). Falta pegar el script: **Plausible** o **Cloudflare Web Analytics** (sin cookies, no requieren aviso) o Google Analytics 4 (requiere aviso de cookies) |
| ⬜ | Preguntar "¿cómo nos conociste?" | Medir de dónde vienen los clientes reales |

## 5. Velocidad, accesibilidad y calidad técnica

| Estado | Ítem | Detalle |
|---|---|---|
| ✅ | Sitio liviano | HTML + CSS + JS propios, sin frameworks ni fuentes externas. Menos de 100 KB |
| ✅ | Mobile-first y responsive | Pensado primero para celular (la mayoría de las consultas llegan desde ahí) |
| ✅ | Imágenes con tamaño fijo y carga diferida | Evita saltos de contenido y acelera la carga |
| 🟡 | Fotos optimizadas | Al cargar fotos reales: WebP, ~1200 px de ancho, menos de 200 KB cada una (Squoosh.app lo hace gratis) |
| ✅ | Accesibilidad | Contraste adecuado, navegable con teclado, "saltar al contenido", respeta "reducir movimiento" |
| ✅ | Página 404 | Incluida |
| ✅ | Ícono para el celular | favicon, apple-touch-icon y manifest |

## 6. Legal y seguridad

| Estado | Ítem | Detalle |
|---|---|---|
| ⬜ | Política de privacidad | Necesaria si se agrega analítica con cookies (Ley 25.326 de Protección de Datos Personales) |
| ⬜ | Datos fiscales | Mostrar condición frente a AFIP/ARCA si factura (lo piden los consorcios) |
| ✅ | Cabeceras de seguridad | CSP, HSTS, anti-clickjacking en `_headers` |

## 7. Mantenimiento de la web

| Estado | Ítem | Detalle |
|---|---|---|
| ⬜ | Subir fotos nuevas cada mes | Mantiene la web viva y ayuda al SEO |
| ⬜ | Renovar el dominio cada año | Activar aviso de vencimiento en NIC Argentina |
| ⬜ | Revisar Search Console y Google Business cada mes | Responder reseñas, ver búsquedas |
| ⬜ | Control de versiones | La carpeta todavía no está en Git: cuando quieras la subimos a un repositorio |

## Orden recomendado

1. Zona, horarios y fotos reales → 2. Dominio + publicar en Cloudflare Pages → 3. Google Business Profile + primeras 5 reseñas → 4. Search Console + analítica → 5. Páginas por servicio y redes.
