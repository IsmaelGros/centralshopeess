# Antigravity Workflows (Reusable)

## WF-01: Feature / Task delivery (default)
1) Planner: define alcance + criterios de aceptación → Plan.md
2) Builder: implementa cambios → Changeset.md
3) QA/Security: valida pruebas + política → TestReport.md + RiskReview.md
4) Gate: si riesgo Medium/High → aprobación explícita antes de merge/deploy

## WF-02: Change control (infra/policies/tools)
1) Planner: impacto + rollback plan → Plan.md
2) Builder: cambio mínimo, reversible cuando sea posible → Changeset.md
3) QA/Security: revisión estricta, ejecutar checklist → TestReport.md + RiskReview.md
4) Gate High: requiere 2 aprobaciones (Owner + Security)

## WF-03: Incident / secret leak
1) Stop-the-line: congelar acción que expone datos
2) Redactar evidencia, rotar secreto (fuera del agente), documentar en RiskReview.md
3) Añadir regla preventiva (lint/scan/policy)
