---
title: "CRYPT - STEG DIA 1 - SALA  \"A1\"  ASCON en IoT"
date: "2026-10-07"
people:
  - ar-german-bollmann
externalPeople:
  - name: "Aranda Diego Salvador"
event: ekoparty-buenos-aires-2026
field: other
type: talk
links:
  - label: View official schedule
    url: https://ekoparty.org/agenda-2026/
---
ASCON en IoT.

En un caso practico, se mostrará como asegurar la comunicación de dispositivos IoT con ASCON  Los dispositivos IoT siguen transmitiendo datos en texto plano porque "no les da el hardware" para cifrar. En 2025, NIST estandarizó ASCON como su algoritmo de criptografía ligera, pensado justamente para ese escenario: microcontroladores con pocos recursos, baterías limitadas y comunicaciones constantes.

En esta charla vamos a desarmar ASCON por dentro. Veremos su construcción basada en esponja, la permutación que lo sostiene y cómo resuelve en una sola primitiva el cifrado autenticado y el hashing. También veremos qué pasa con la criptografía simétrica frente a una computadora cuántica: por qué Shor rompe RSA y ECC pero no a ASCON, y qué implica Grover para el tamaño de clave.

Cerramos con una demo en vivo: una red IoT con ESP8266 y Raspberry Pi comunicándose por MQTT. Primero interceptamos el tráfico en texto plano y después vemos el mismo flujo protegido con ASCON, con métricas reales de rendimiento sobre hardware restringido.
