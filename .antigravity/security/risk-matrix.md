# Risk Matrix (L/M/H)

## Low
Ejemplos:
- Cambios de texto, refactors sin impacto funcional, tests, docs.
Permisos:
- Read repo + write en /src y /tests
Gates:
- QA check básico (tests + lint)

## Medium
Ejemplos:
- Nuevas integraciones, cambios en auth, acceso a datos no sensibles, cambios de permisos.
Permisos:
- Read + write limitado + acceso a tool externa con allowlist
Gates:
- QA/Security review obligatorio
- Evidencia de pruebas ampliada (incluye casos negativos)

## High
Ejemplos:
- Producción, datos sensibles, pagos, PII, elevación de privilegios, borrados/migraciones.
Permisos:
- Mínimos + time-bound + justificación
Gates:
- Aprobación explícita (Owner + Security)
- Registro de evidencias (capturas/logs) + plan de rollback
- Browser/E2E si aplica
