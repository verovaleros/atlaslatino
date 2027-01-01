---
title: "LeapFix: Análisis Estático para Codebases de SCADA y HMI"
date: "2026-10-08"
people:
  - br-fernando-mengali
event: ekoparty-buenos-aires-2026
field: appsec-supply-chain
type: talk
links:
  - label: View official schedule
    url: https://ekoparty.org/agenda-2026/
---
El software industrial rara vez recibe el mismo nivel de atención en seguridad de aplicaciones que las aplicaciones web modernas y los entornos cloud. Sin embargo, los sistemas industriales pueden contener las mismas clases de vulnerabilidades presentes en el software convencional, mientras que las herramientas tradicionales de SAST suelen ofrecer una cobertura limitada o inexistente para estos entornos.

Esta charla presenta LeapFix, una extensión SAST de código abierto o Open Source con más de 1.800 instalaciones en el VSCode Marketplace, diseñada para incorporar el análisis estático de seguridad directamente en el flujo de desarrollo de aplicaciones SCADA, HMI, PLC, RTU y otros sistemas industriales.

La presentación demuestra el ciclo completo de una vulnerabilidad. Primero, se muestra una aplicación SCADA/HMI vulnerable y su exposición a un escenario de explotación controlado. A continuación, LeapFix identifica mediante análisis estático la vulnerabilidad presente en el código fuente. El código es corregido manualmente y el análisis se ejecuta nuevamente para verificar que el hallazgo haya desaparecido. Finalmente, la aplicación es recompilada y sometida al mismo intento de explotación, demostrando que la vulnerabilidad ha sido mitigada.

En lugar de presentar SAST como una herramienta que simplemente genera hallazgos, esta charla conecta detección, explotación, remediación y verificación dentro de un mismo flujo práctico, utilizando SCADA/HMI como caso de demostración. El mismo enfoque puede aplicarse a PLC, RTU y otras clases de dispositivos y software industriales compatibles con LeapFix.

El objetivo es demostrar cómo las herramientas AppSec de código abierto pueden ir más allá de las aplicaciones web y empresariales tradicionales, llevando las prácticas de desarrollo seguro, detección de vulnerabilidades, remediación y verificación al desarrollo de software industrial.
