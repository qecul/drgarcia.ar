# drgarcia2026 - Mejoras respecto al sitio actual

## Resumen de cambios

### 1. ESTRUCTURA Y ORGANIZACION
- **Antes:** Todo el CSS inline via Bootstrap, sin archivos propios
- **Ahora:** Arquitectura limpia con carpetas `css/`, `js/`, `img/`
- **Antes:** Codigo HTML desordenado con tags deprecados (`<font>`, `<hr>` como espaciado, `<p></p>` vacios)
- **Ahora:** HTML5 semantico con `<section>`, `<main>`, `<footer>`, `<nav>` correctos
- **Antes:** Modales duplicados (MODAL_SOBRETURNOS y MODAL_SOBRETURNO)
- **Ahora:** Un solo modal unificado

### 2. DISENO Y CSS
- **Antes:** Solo clases Bootstrap sin identidad visual
- **Ahora:** CSS custom con variables (design tokens), paleta de colores profesional medica
  - Paleta: azul oscuro (#1a5276), verde acento (#2ecc71), gradientes
  - Sombras y bordes redondeados consistentes
  - Tipografia jerarquica
- **Hero section** con gradiente y tarjeta del doctor
- **Cards** con hover effects y sombras
- **Timeline** visual para titulos y antecedentes
- **Location cards** con iconos
- **Pricing items** con layout flex alineado
- **Print styles** para imprimir la pagina limpiamente

### 3. SEO
- **Antes:** Solo meta description y keywords basicos
- **Ahora:**
  - Open Graph tags (og:title, og:description, og:url, og:locale)
  - Schema.org JSON-LD structured data (tipo Physician)
  - Title tag optimizado con keywords
  - Meta description mejorada

### 4. ACCESIBILIDAD (A11Y)
- **Antes:** Alt texts vacios, sin ARIA labels
- **Ahora:**
  - Skip to content link
  - ARIA labels en navbar toggler, botones de cerrar modales
  - Alt texts descriptivos en todas las imagenes
  - Iconos Bootstrap Icons (no depende de imagenes para iconografia)
  - Focus styles via Bootstrap + custom
  - Modales con aria-labelledby y aria-hidden

### 5. JAVASCRIPT
- **Antes:** `document.execCommand("copy")` deprecado, jQuery innecesario
- **Ahora:**
  - Clipboard API moderna con fallback
  - Feedback visual al copiar (sin `alert()`)
  - Navbar scroll effect
  - Smooth scrolling nativo
  - Auto-cierre del menu mobile al hacer click
  - Bootstrap tooltips sin jQuery
  - `defer` en scripts para mejor performance
  - `'use strict'` en todos los archivos

### 6. PRECIOS.JS
- **Antes:** Variables globales, sin organizacion, codigo comentado viejo
- **Ahora:**
  - Config centralizada en `CONFIG_PRECIOS`
  - Funcion `calcularPrecios()` limpia
  - Funcion `formatearPrecio()` con `toLocaleString('es-AR')` (separador de miles)
  - `Math.round()` para evitar decimales
  - Documentacion JSDoc
  - Calculo regional mantenido (GBA +15%, CABA +30%)

### 7. BOOTSTRAP
- **Antes:** Versiones mixtas (5.3.1 en index, 5.2.2 en pagos, Bootstrap 4 JS en pagos)
- **Ahora:** Bootstrap 5.3.3 unificado en ambas paginas
- **Antes:** jQuery cargado para tooltips
- **Ahora:** Sin jQuery - tooltips via Bootstrap 5 vanilla JS

### 8. PERFORMANCE
- **Antes:** Multiples scripts cargados (jQuery, Popper, BS4 JS, BS5 JS)
- **Ahora:** Solo Bootstrap Bundle + 2 scripts propios con `defer`
- Bootstrap Icons via CDN (sin descargar iconos individuales)
- Input CBU oculto (type="hidden") en vez de visible

### 9. CONTENIDO
- Badge "precios 2023" actualizado a fecha dinamica desde precios.js
- Eliminado texto en ruso que estaba en la pagina
- Corregidos typos: "comprabnante" -> "comprobante", "epecializados" -> "especializados"
- Eliminado codigo PayPal incompleto y con credenciales expuestas
- Eliminados comentarios HTML de debug

### 10. SEGURIDAD
- Eliminado PayPal SDK con client-id expuesto
- Eliminado `app.js` referenciado en pagos.html que no existia
- `rel="noopener noreferrer"` en links externos con `target="_blank"`

---

## Estructura del proyecto

```
drgarcia2026/
├── index.html       # Pagina principal (rediseñada)
├── pagos.html       # Pagina de pagos (rediseñada)
├── MEJORAS.md       # Este documento
├── css/
│   └── styles.css   # Estilos custom (400+ lineas)
├── js/
│   ├── precios.js   # Sistema de precios modernizado
│   └── app.js       # Funcionalidad general del sitio
└── img/             # Directorio para imagenes (usar las mismas del sitio actual)
```

## Proximos pasos sugeridos

1. **Imagenes:** Copiar las imagenes del sitio actual a `img/` y optimizarlas (WebP, compresion)
2. **Favicon:** Agregar favicon.ico y apple-touch-icon
3. **Google Analytics:** Agregar tracking si se desea
4. **Formulario de contacto:** Considerar reemplazar Google Forms con algo integrado
5. **PWA:** Agregar manifest.json y service worker para uso offline
6. **SSL:** Verificar que drgarcia.ar tenga HTTPS activo
7. **Dolar blue automatico:** Integrar API para obtener el valor del dolar blue automaticamente
