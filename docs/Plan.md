# Plan — WF-01 Build / Baseline

## 1) Referencias
- PRS: /docs/assets/prd-shopeess.txt
- Reglas del proyecto: /.antigravity/rules/global.rules.md
- Workflows: /.antigravity/rules/workflows.rules.md

## 2) Objetivo de esta iteración
Validar el loop completo de Antigravity (Planner → Builder → QA/Security)  
mediante la creación del **layout base** y **rutas vacías** del sitio Shopeess.

Este plan NO cubre contenido final ni diseño detallado.

## 3) Alcance (IN)
- Header global (estructura, sin copy final)
- Footer global (links legales placeholder)
- Rutas creadas:
  - `/`
  - `/demo`
  - `/blog`
  - `/privacy`
  - `/legal`
  - `/cookies`
  - `404`
- Integración de placeholders de configuración:
  - `FORM_ESTACION_URL`
  - `FORM_PROVEEDOR_URL`
  - `CANAL_COMUNICACION_URL`
  - `SITE_DOMAIN`

## 4) Fuera de alcance (OUT)
- Contenido real de la landing (11 secciones)
- Estilos finales y animaciones
- Blog real (posts)
- Copy legal definitivo
- SEO / OG final

## 5) Criterios de aceptación
- Navegación entre rutas sin errores
- Header y footer visibles en TODAS las páginas
- 404 visible en ruta inexistente
- No hay enlaces rotos
- Build exitoso sin warnings críticos

## 6) Riesgo
- Nivel: **Low**
- Justificación:
  - No se modifican legales finales
  - No hay datos sensibles
  - No hay tracking ni integraciones externas reales

## 7) Supuestos
- El naming final “Shopeess” se confirma más adelante
- Los textos definitivos llegarán en iteraciones posteriores
- El dominio final aún no se publica

## 8) Workflow y gates
- Workflow: **WF-01 Build/Update pages**
- Gates requeridos: ninguno adicional (riesgo Low)

## 9) Artefactos esperados
- docs/Plan.md
- docs/Changeset.md
- docs/TestReport.md
- docs/RiskReview.md
