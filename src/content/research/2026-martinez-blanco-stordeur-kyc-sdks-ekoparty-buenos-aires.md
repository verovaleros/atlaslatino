---
title: "Bypassing KYC SDKs in the AI Era"
date: "2026-10-07"
people:
  - ar-juan-martinez-blanco
  - ar-juan-urbano-stordeur
event: ekoparty-buenos-aires-2026
field: offensive-security
type: talk
links:
  - label: View official schedule
    url: https://ekoparty.org/agenda-2026/
---
Entre 2024 y 2025, mientras evaluamos aplicaciones bancarias y fintech, empezamos a encontrar el mismo problema en integraciones KYC en distintos proveedores: el backend confiaba en paquetes biométricos creados por la SDK móvil como prueba de que la evidencia provenía del flujo de captura esperado.

Básicamente, en lugar de atacar cada protección de la aplicación por separado (SSL Pinning, Anti-root, Anti-frida, Anti-CamSpofing, etc), investigamos cómo se construían esos paquetes dentro del SDK, qué parte de ellos influía realmente en la decisión del servidor y si era posible reproducir ese proceso fuera de la aplicación. El resultado fue una técnica que nos permitió generar, a partir de imágenes controladas (descargadas de internet, generadas por IA, modificadas con IA, etc), estructuras que el backend procesaba como evidencia válida y permite generar un bypass biométrico.

La charla reconstruye esta investigación evidenciando contexto histórico referido a explotaciones KYCy vulnerabilidades actuales  del proceso de KYC que no refieren directamente a la validación de identidad (IDORs, CamSpoofing, explotacion de componentes móviles, Modificación/Generacion Documentos (DNI, DPIs, etc).Finalizando con dos explotaciones de SDK completas, un tercer caso protegido (de otro SDK) con código nativo y ofuscación.

Como nota adicional sobre la charla, se siguen realizando pruebas sobre otros SDKs los cuales pueden ser introducidos en la presentación.

El impacto de esta investigación, no es solamente aceptar una imagen manipulada. Básicamente apunta con la explotación a nivel SDK, en donde dependiendo del flujo una validación incorrecta podía habilitar account takeover mediante la recuperación de una cuenta, onboarding fraudulento, creación de cuentas con identidades falsas y solicitud o activación de productos financieros, etc.

Haciendo de este vector una vulnerabilidad crítica para todos aquellos quienes implementen dichos SDKs.
