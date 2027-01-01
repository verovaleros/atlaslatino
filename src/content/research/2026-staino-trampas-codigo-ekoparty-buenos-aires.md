---
title: "Trampas en tu código: una buena mentira para tu aplicación"
date: "2026-10-07"
people:
  - ar-diego-staino
event: ekoparty-buenos-aires-2026
field: appsec-supply-chain
type: talk
links:
  - label: View official schedule
    url: https://ekoparty.org/agenda-2026/
---
"Una buena mentira para tu aplicación. No un honeypot en la DMZ: hablamos de rutas,
filas y cuentas falsas dentro de tu propio desarrollo, en veinte líneas y con
""cero FP"". ¿Por dónde empezar? El Top 10 que ya conocemos te dice dónde sembrar lo
primero. Nadie legítimo toca lo que no existe.

Detalles:

Nadie legítimo toca lo que no existe. Si nada en tu aplicación referencia un
objeto, la única forma de llegar a él es buscándolo, y buscar es una intención.
De ahí sale todo lo demás. Un objeto que existe sólo para ser tocado es la fuente
de señal más limpia que un equipo defensivo puede construir, porque no necesita
parecerse a nada: le alcanza con estar en un lugar donde nadie tiene motivo para
llegar. Eso es lo que quiere decir ""cero falsos positivos por diseño"". No es que
afinamos bien la regla. Es que no hay regla.

La charla es ""cómo"" se construyen esas mentiras, ""dónde"" se ponen, ""qué"" señal emiten y
""cómo"" se opera todo eso sin lastimarse.

POR QUÉ EL TOP 10 COMO FOCO

Se toma Como andamio, no como tema directo.

La objeción que frena a un equipo no suele ser ""no entiendo el engaño"". Es ""no sé
por dónde empezar"", y detrás de eso hay un ejercicio de threat modeling que nadie
tiene tiempo de hacer. El Top 10 resuelve eso gratis: ya es vocabulario compartido,
ya describe dónde duele, y ya está priorizado por alguien más. Sirve perfecto para
elegir los primeros tres señuelos en una tarde.

Una vez que elegimos las técnicas, el Top 10 sale de escena y la charla es puro ""COMO"""
