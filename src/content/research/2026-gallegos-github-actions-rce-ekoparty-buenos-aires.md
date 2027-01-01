---
title: "Explotando GitHub actions: de PR a RCE"
date: "2026-10-08"
people:
  - ec-santos-gallegos
event: ekoparty-buenos-aires-2026
field: appsec-supply-chain
type: talk
links:
  - label: View official schedule
    url: https://ekoparty.org/agenda-2026/
---
¿Qué tan seguro es el entorno donde construyes tu software? Si un atacante logra comprometer tu pipeline de CI/CD, podría tener acceso a tus secretos, manipular el código fuente y desplegar versiones maliciosas de tu software.

En esta charla exploraremos las vulnerabilidades más comunes en GitHub Actions y cómo proteger tus pipelines de CI/CD contra ataques. Analizaremos un caso real de un programa de bug bounty, donde pude explotar un workflow vulnerable, escalando privilegios para obtener acceso de escritura al repositorio con acceso persistente usando el cache de GitHub Actions con sólo abrir un pull request en el repositorio sin interacción de los maintainers.
