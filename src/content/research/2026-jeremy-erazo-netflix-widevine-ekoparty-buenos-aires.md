---
title: "Reversing el DRM de Netflix: anatomía de Widevine L1 en Windows"
date: "2026-10-08"
people:
  - ec-jeremy-erazo
event: ekoparty-buenos-aires-2026
field: offensive-security
type: talk
links:
  - label: View official schedule
    url: https://ekoparty.org/agenda-2026/
---
Cada vez que abres Netflix, Disney+ o Prime Video en Chrome, Edge o Brave sobre Windows, una biblioteca cerrada llamada widevinecdm.dll se encarga del descifrado del contenido. Se trata de código desarrollado por Google, parcialmente ofuscado, y hasta ahora nadie fuera de la compañía había publicado un análisis detallado de su funcionamiento interno en la variante L1, la implementación que utiliza hardware protegido para la reproducción de contenido 4K.

Esta investigación abre esa caja negra. Se presenta un mapeo byte a byte del modelo de despacho utilizado en Chrome 149 y Edge 150, revelando una arquitectura compuesta por tres vtables concéntricas, diecinueve métodos y una distribución de ofuscación basada en técnicas MBA que no aparece donde intuitivamente se esperaría. Además, se documenta un hallazgo de ejecución particularmente contraintuitivo: los métodos del CDM que aparentemente serían el punto lógico para interceptar cuadros descifrados —Decrypt y DecryptAndDecodeFrame— no son invocados durante la reproducción acelerada por hardware de Netflix. Durante 90 segundos continuos de reproducción 4K HDR no se registró una sola llamada a dichos métodos.

La presentación explica por qué ocurre este comportamiento, cómo fue verificado experimentalmente y cuáles son sus implicaciones tanto para investigadores ofensivos como para defensores interesados en comprender o monitorear el stack DRM desde el proceso renderer.
