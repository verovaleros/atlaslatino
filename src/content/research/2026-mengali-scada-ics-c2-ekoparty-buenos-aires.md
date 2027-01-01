---
title: "Beyond SCADA/ICS: Chaining Exploits, Malware and C2 in Industrial Environments"
date: "2026-10-08"
people:
  - br-fernando-mengali
event: ekoparty-buenos-aires-2026
field: offensive-security
type: talk
links:
  - label: View official schedule
    url: https://ekoparty.org/agenda-2026/
---
"¿Qué sucede cuando una vulnerabilidad no es el objetivo final, sino apenas el comienzo de un ataque?

 Esta presentación adopta un enfoque 90% práctico y 10% teórico para demostrar cómo un atacante puede encadenar múltiples técnicas para comprometer un entorno industrial. El ataque comienza con la explotación de una vulnerabilidad de buffer overflow y evoluciona hacia la ejecución de shellcode multietapa, entrega de payloads, ejecución de malware y comunicación con un servidor de Command and Control (C2).

La demostración muestra cómo un acceso inicial puede convertirse en control remoto del entorno comprometido, permitiendo ejecución de comandos, movimiento lateral y acceso a información sensible, incluyendo configuraciones, licencias y otros activos propietarios utilizados en entornos industriales.

 La cadena de ataque va más allá del entorno IT y alcanza la capa OT, incluyendo la interacción con RTUs (Remote Terminal Units) y sistemas industriales. Esto permite demostrar la diferencia crítica entre comprometer un endpoint convencional y comprometer un sistema capaz de influir directamente sobre procesos físicos.

 La presentación también aborda la ejecución de payloads directamente en memoria y cómo los atacantes pueden combinar exploits, malware y C2 para reducir su exposición frente a mecanismos tradicionales de detección.

 Los escenarios presentados están basados en experiencias reales de pentesting realizadas en una empresa del sector industrial en Brasil, proporcionando una perspectiva práctica sobre cómo técnicas modernas de Red Team pueden utilizarse contra entornos ICS/SCADA.

 El objetivo no es simplemente explotar una vulnerabilidad, sino demostrar la evolución completa de una operación ofensiva como una simulación/emulación de brechas y ataques:

 Exploit → Shellcode → Malware → C2 → Movimiento Lateral → Acceso OT → Impacto Industrial

 Porque en un entorno industrial, comprometer una máquina puede ser apenas el comienzo."
