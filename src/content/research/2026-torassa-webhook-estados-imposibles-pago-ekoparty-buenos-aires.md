---
title: "Cuando el webhook llega dos veces: estados imposibles en flujos de pago"
date: "2026-10-08"
people:
  - ar-valentin-torassa-colombero
event: ekoparty-buenos-aires-2026
field: appsec-supply-chain
type: talk
links:
  - label: View official schedule
    url: https://ekoparty.org/agenda-2026/
---
Los sistemas de pago fallan menos por “el exploit de moda” y más por lógica de negocio mal cerrada: webhooks que se reenvían, firmas que no se verifican bien, reintentos del proveedor, condiciones de carrera y falta de conciliación.

En esta charla armo un flujo de pago de laboratorio (proveedor simulado + API receptora) y recorro fallos comunes: replay de webhook, acreditación duplicada, orden incorrecto de eventos y estados que nadie sabe cómo deshacer. Después aplicamos controles concretos — verificación de origen, claves de idempotencia, máquina de estados y audit trail — y vemos qué cambia en la práctica.

El objetivo no es asustar: es dejar un modelo mental y una checklist para equipos de fintech, backend y seguridad que conviven con pasarelas de pago todos los días.
