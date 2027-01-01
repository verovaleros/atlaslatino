---
title: "Parecia un proyecto sencillo"
date: "2026-10-07"
people:
  - cl-lucia-pinilla
  - cl-patricio-san-martin
event: ekoparty-buenos-aires-2026
field: other
type: talk
links:
  - label: View official schedule
    url: https://ekoparty.org/agenda-2026/
---
SISTEMA DE CONTEO BIDIRECCIONAL DE PERSONAS CON ESP32-CAM

Es un sistema  distribuido para contar personas que entran y salen de un local,  a traves de multiples puertas, combinando camaras economicas, y un  gateway intermedio de bajo consumo y un servidor central .

El proyecto se divide en tres niveles que se comunican en cadena.

Camaras (ESP32-CAM), que capturan video y la transmiten por UDP, incluyendo metadata en cada paquete para poder reensamblar los frames del lado del receptor.

Gateway (SBC AML-S905X-CC) una placa de bajo costo por puerta, recibe los streams UDP, de las camaras, aplica deteccion de movimietno para descartar frames vacios, reenvia eventos relevantes.

Servidor Central de procesamiento, recibe los eventos filtrados y ejecuta el modelo yolo v8, para detectar personas con precision, ussando una linea de cruce virtual, para determinar si una persona entro o salio.

Los resultados se guardan en una base de datos.

el Frontend, es una aplicacion de react hecha a medida  para mostrar los feeds en vivo y las metricas historicas permitiendo comparar trafico.
