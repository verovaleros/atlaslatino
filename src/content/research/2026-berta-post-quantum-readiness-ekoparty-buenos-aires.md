---
title: "A Practical Approach to Post-Quantum Readiness at Scale!"
date: "2026-10-09"
people:
  - ar-sheila-berta
event: ekoparty-buenos-aires-2026
field: other
type: talk
links:
  - label: View official schedule
    url: https://ekoparty.org/agenda-2026/
---
La transición hacia la criptografía post-cuántica ya no es únicamente un problema de investigación criptográfica: las organizaciones necesitan formas prácticas de determinar si la infraestructura que operan hoy está realmente preparada para ella. Si bien las estrategias de migración y los estándares se discuten cada vez más, una pregunta mucho más básica suele quedar sin respuesta: ¿cómo medimos el "post-quantum readiness" de miles –o millones– de servicios TLS en infraestructuras reales?

A principios de este año, extendimos el ecosistema ZMap para hacer posible esta medición. Agregamos soporte para el intercambio de claves híbrido X25519MLKEM768 y para múltiples key shares de TLS 1.3 en la librería zcrypto, seguido por la opción de habilitarlo en zgrab2, permitiendo que los escáneres a gran escala negocien activamente TLS post-cuántico híbrido, utilizando de forma transparente X25519 clásico como alternativa cuando el servidor no lo soporta.

En esta charla, comenzaremos por los fundamentos criptográficos de ML-KEM y del intercambio de claves híbrido en TLS 1.3, para luego adentrarnos en los detalles internos de su implementación en zcrypto y zgrab2, y finalmente utilizar estas capacidades para realizar mediciones sobre infraestructura real. Escanearemos infraestructura TLS expuesta a Internet en Argentina, analizaremos su preparación post-cuántica por sector, inspeccionaremos algunos casos reales seleccionados y discutiremos qué significan realmente los resultados. Por último, convertiremos la medición en acción: mostraremos cómo las organizaciones pueden construir su propio proceso de evaluación de preparación post-cuántica, habilitar intercambio de claves híbrido post-cuántico en infraestructura web moderna y abordar los desafíos de migración, mucho más complejos, que presentan los entornos legacy y OT.
