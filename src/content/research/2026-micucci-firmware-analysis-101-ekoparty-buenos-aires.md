---
title: "Firmware Analysis 101: Lo que debes saber antes y después de abrir un binario"
date: "2026-10-09"
people:
  - ar-mario-micucci
event: ekoparty-buenos-aires-2026
field: malware-reversing
type: talk
links:
  - label: View official schedule
    url: https://ekoparty.org/agenda-2026/
---
El análisis de firmware suele presentarse como una secuencia de herramientas: descargar una imagen, correr binwalk, extraer archivos, buscar credenciales y abrir binarios en un desensamblador. Sin embargo, antes de llegar a ese punto es necesario entender qué tipo de firmware tenemos enfrente, cómo fue obtenido, para qué arquitectura fue construido y qué partes esperamos encontrar dentro de él.

Esta charla propone una introducción práctica al análisis de firmware en sistemas embebidos. Veremos qué es un firmware, qué tipos existen, cómo varía su estructura según el hardware, qué diferencias hay entre obtenerlo desde el fabricante o extraerlo desde interfaces como UART, JTAG, SPI Flash o eMMC, y por qué no todos los métodos entregan la misma información.

A partir de esa base, abordaremos cómo encarar el análisis estático y dinámico, cuándo tiene sentido emular, cuándo conviene usar herramientas como Binwalk, Firmwalker, EMBA, FACT_core, FirmAE, Fuzzware o Ghidra, y cómo apoyarse en guías como OWASP IoT Security Testing Guide y OWASP Embedded Application Security para ordenar el proceso de evaluación.

El objetivo es que quienes recién comienzan puedan construir una metodología antes de abrir el primer binario, y que quienes ya analizaron firmwares encuentren una forma más ordenada de conectar arquitectura, extracción, análisis y hallazgos de seguridad.
