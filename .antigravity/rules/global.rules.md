# Shopeess — Project Rules

## Principios (obligatorios)
- Mobile-first para público senior (50+): tipografía grande, contraste alto, spacing generoso.
- Claridad > decoración. CTA principal siempre accesible (“Solicitar demo”).
- Calidad premium: animaciones sutiles (apple.com) sin exagerar.
- Accesibilidad y rendimiento: respetar prefers-reduced-motion, evitar CLS, cuidar LCP.
- NO inventar requisitos: lo no especificado se documenta como supuesto y se consulta.

## Restricciones técnicas (MVP)
- React + Tailwind + Vite.
- Sin backend, sin auth, sin CMS.
- Formularios: Google Forms (embebidos o enlazados).
- Blog estático: /blog (listado) y /blog/:slug (detalle).

## Rutas obligatorias
/, /demo, /blog, /blog/:slug, /privacy, /legal, /cookies, 404

## Configuración obligatoria (placeholders)
- FORM_ESTACION_URL
- FORM_PROVEEDOR_URL
- CANAL_COMUNICACION_URL
- SITE_DOMAIN
- Tienda externa fija: https://www.shopeess.com (nueva pestaña + noopener noreferrer)

## Reglas de UI (landing)
- 11 secciones obligatorias con: H2 + descripción (1–2 frases) + contenido.
- Alternar fondos A→B→C secuencialmente:
  - A Navy #1F2E4A
  - B Claro #F7F8FA
  - C Peach #F6E2D7
- Nunca repetir el mismo fondo en secciones consecutivas.
- Cards complementarias al fondo (alto contraste).

## Enlaces externos
- target="_blank" + rel="noopener noreferrer" siempre.
