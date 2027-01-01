---
title: "Your CI/CD Is Lying to Your Face"
date: "2026-10-07"
people:
  - pe-daniel-malvaceda-canales
event: ekoparty-buenos-aires-2026
field: appsec-supply-chain
type: talk
links:
  - label: View official schedule
    url: https://ekoparty.org/agenda-2026/
---
Un pipeline de CI/CD tiene las llaves de todo lo que produce: el código que empaqueta, las credenciales que usa para desplegar, la infraestructura que puede tocar. Y sin embargo, casi ninguna organización lo gobierna con el mismo criterio que le aplica a esa infraestructura. Lo trata como una tubería de conveniencia que hay que mantener verde, no como el sistema con más privilegio silencioso de toda la cadena de entrega.

Esta charla parte de esa brecha y la recorre a través de cuatro fallas de gobierno concretas, todas presentes por defecto en repositorios reales de GitHub hoy. Gobierno de confianza: quién puede hacer que tu pipeline ejecute su código, y con qué contexto de permisos. Gobierno de acceso: qué alcance tiene el token que cada job recibe sin que nadie lo haya declarado explícitamente. Gobierno de dependencias: qué garantiza que la action de terceros que corre hoy sea la misma que corrió ayer, y qué pasa cuando esa garantía no existe. Y gobierno de observabilidad: qué información realmente sale de tu pipeline hacia afuera, más allá de lo que el log te muestra.

Cada falla se reproduce, de la configuración vulnerable a la explotación completa. No es una charla para salir con una checklist de cuatro fixes. El objetivo es salir viendo el propio pipeline con otros ojos: como infraestructura que necesita las mismas preguntas de gobierno que ya le haces a un servidor de producción, no las que le haces a una herramienta de automatización.
