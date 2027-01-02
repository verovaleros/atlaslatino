---
title: "Advanced AWS Detection & Response"
date: "2026-10-05"
people:
  - ar-santiago-abastante
event: ekoparty-buenos-aires-2026
field: incident-response
type: training
links:
  - label: View official training
    url: https://ekoparty.org/trainings-advanced-aws-detection-response/
---
AWS es el management plane detrás de una parte creciente de la infraestructura crítica del mundo — y los atacantes lo saben. Las intrusiones en entornos de nube tienden a ser cloud-native, orientadas a identidades, e ingeniadas para dejar la menor evidencia posible: Guardduty suprimido, Cloudtrail degradado, actividad cronometrada para pasar por los gaps de ingesta del SIEM.

Esta capacitación enseña a los defensores a detectar exactamente eso. Los estudiantes ejecutan una cadena de ataque real y completa — incluyendo técnicas antiforenses — contra una cuenta de AWS provista, para luego detectar, cazar e investigar la telemetría que ellos mismos generaron.

Sin muestras sintéticas. Actividad real de adversarios, detecciones reales, playbooks de IR reales.

El foco diferenciador es el problema más difícil en la defensa de AWS: reconstruir las acciones de un atacante que está tratando activamente de borrarse — mediante validación de integridad de Cloudtrail, detección de evasión, investigación nativa cuando el SIEM falla, y forense en hosts. Fundamentado en investigación publicada del instructor en Virus Bulletin 2024 y SEC-T 2025.

Los estudiantes se llevan un toolkit completo y un repositorio Terraform para reconstruir el entorno completo en su propio tenant de AWS.

**Qué van a poder hacer?**

- Construir detecciones de nivel productivo para técnicas de ataque cloud-native en AWS a través de Cloudtrail, EventBridge y pipelines de SIEM.
- Detectar tampering de Cloudtrail y actividad antiforense usando validación de digest-chain, análisis de integridad de logs y señales de configuration drift.
- Investigar un entorno AWS comprometido con Athena, Cloudtrail Event History y tooling nativo cuando el SIEM no está disponible, tiene delay o fue manipulado.
- Detectar evasión de controles incluyendo puntos ciegos y supresión de Guardduty, y razonar sobre dónde el modelo de responsabilidad compartida deja sin telemetría a los defensores.
- Realizar adquisición forense y aislamiento de red en instancias EC2 comprometidas, y hacer triage de una muestra real de infostealer (TeamTNT).
- Detectar mecanismos de persistencia en AWS, incluyendo implantes SSH y técnicas living-off-the-land sobre identidades.
- Razonar sobre el tradecraft del adversario ejecutando la cadena de ataque completa — acceso inicial, escalada de privilegios, movimiento lateral, evasión y persistencia.
- Traducir hallazgos en hardening usando Control Tower, Service Control Policies, Guardduty, Config y Security Hub.
