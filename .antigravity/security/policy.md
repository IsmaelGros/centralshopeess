# Security / Review Policy

## 1) Default deny
- Por defecto: herramientas en modo "read-only".
- Escritura y ejecución se habilitan solo por workflow y nivel de riesgo.

## 2) Allowlist de herramientas y destinos (a mapear)
- Web/Browsing: solo dominios aprobados (allowlist).
- APIs externas: solo endpoints aprobados.
- FS write: solo rutas permitidas (/src, /tests, /docs, /.antigravity).

## 3) Controles por tipo de acción
- Destructivo (delete, drop, revoke, rotate): requiere gate Medium/High según impacto.
- Cambios de permisos/roles: siempre Medium mínimo.
- Acceso a datos: clasificar (Public/Internal/Confidential/Restricted).

## 4) Logging y auditoría
- Log de:
  - prompts/resúmenes (sin secretos)
  - acciones (tool calls) y resultados
  - artefactos generados
- Retención: definir según tu compliance (a configurar en Antigravity).

## 5) Revisión obligatoria
- QA/Security valida: policy compliance + pruebas + riesgos.
- Prohibido "auto-approve" de cambios High.
