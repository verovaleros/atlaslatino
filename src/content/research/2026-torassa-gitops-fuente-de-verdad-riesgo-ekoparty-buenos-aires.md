---
title: "GitOps: cuando la fuente de verdad también es el riesgo"
date: "2026-10-09"
people:
  - ar-valentin-torassa-colombero
event: ekoparty-buenos-aires-2026
field: appsec-supply-chain
type: talk
links:
  - label: View official schedule
    url: https://ekoparty.org/agenda-2026/
---
GitOps promete que el cluster se parece a lo que dice Git. Eso es una ventaja operativa… y un riesgo concentrado: si alguien cambia el repo, el controller o los manifests con demasiados privilegios, la automatización despliega el estado equivocado de forma consistente y “correcta” según el sistema.

Esta es una charla técnica (no live demo ni taller). Modelamos GitOps como cadena de confianza: repositorio, reviews, CI, controller, RBAC, secrets y políticas. Con diagramas y ejemplos de laboratorio en pantalla recorremos qué pasa cuando un manifest inseguro se vuelve “estado deseado”, y dónde conviene poner frenos antes de que eso llegue al cluster: branch protection, políticas, least privilege del controller, manejo de secretos y detección de drift.

El objetivo es criterio de diseño y revisión, no abandonar GitOps ni montar un cluster en vivo durante la sesión.
