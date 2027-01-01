---
title: "Dónde se rompe OAuth cuando el que llama es un agente"
date: "2026-10-07"
people:
  - ar-valentin-torassa-colombero
event: ekoparty-buenos-aires-2026
field: ai-security
type: talk
links:
  - label: View official schedule
    url: https://ekoparty.org/agenda-2026/
---
OAuth asume dos tipos de llamador: una persona frente a una pantalla que acepta un consentimiento, y un servicio con credenciales propias. Un agente de IA no es ninguno de los dos, y esa grieta ya está en producción.

El agente llega con un token que el usuario aprobó una vez, para algo puntual, y después actúa solo, en loop, a velocidad de máquina. El scope que se pidió para "leer un archivo" queda abierto para siempre. El refresh token convierte un permiso de cinco minutos en acceso permanente. Y como el token es válido, se asume que la acción también lo es: ahí autenticar y autorizar se mezclan, y alcanza con estar adentro para hacer cualquier cosa.

El caso central es el confused deputy. El agente tiene más permisos que la persona que le pidió la tarea, así que se convierte en la forma más limpia de escalar privilegios que existe en el sistema. No hay exploit, no hay CVE. Se le pide bien y lo hace. Lo recorremos sobre un flujo concreto, paso por paso, mirando qué ve el usuario, qué firma el token y qué termina ejecutándose.

La segunda mitad es qué se pone en el medio, y por qué el orden importa. Cada acción del agente debería pasar por normalización, política default-deny, aprobación humana para lo sensible y audit log append-only, en ese orden. Vemos por qué normalizar primero es lo que sostiene todo lo demás: un path no se valida comparando strings, hay que resolver symlinks y ruta real antes de decidir, o la política se evade con un enlace. Por qué lo que se le muestra a la persona para aprobar tiene que ser la acción ya normalizada y no la que escribió el agente. Y por qué el sistema tiene que fallar cerrado: si el parser se rompe o el audit log no puede escribir, se deniega.

Te llevás dos cosas: un modelo mental para revisar cualquier integración con agentes, y el pipeline concreto, con el código de las decisiones en pantalla, para copiar en la propia.
