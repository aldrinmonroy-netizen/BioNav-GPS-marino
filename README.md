# BioNav GPS Marino

Aplicación web progresiva (PWA) orientada al registro, visualización, navegación (GoTo) y exportación de waypoints y tracks durante actividades de campo, evaluaciones y monitoreo marino-costero. Desarrollada por **Aldrin Monroy Rospigliosi** (**Ilo – Perú**).

## Características principales
- **Telemetría y coordenadas en campo:** visualización de señal/precisión, rumbo (`COG`), velocidad (`kn` o `km/h`), hora local y `UTC`, y coordenadas en `DD° MM.mmm'`, `DD.ddddd°` y `UTM (WGS84)` con copia rápida.
- **Perfiles de trabajo y etiquetas múltiples:** soporte para los perfiles *Costero*, *Marino / Pesca*, *Evaluaciones / Monitoreos*, *Cuenca / Fauna* y *General* (`profiles.js`), con selección múltiple de etiquetas, observaciones rápidas y comentarios por punto.
- **Grabación de tracks y perfil de profundidad/playa:** registro continuo de trayectos con distancia (`km` y `mn`), duración, velocidades promedio/máxima, historial de salidas y gráfica de perfil con exportación a **PNG** y **CSV**.
- **Importación y exportación:** lectura y descarga de datos en **GPX**, **GeoJSON** y **CSV** (incluyendo campos de perfil, etiquetas y comentarios).
- **Modos Día / Noche, Simulación y Offline:** interfaz adaptable a luz solar o visión nocturna, simulador de ruta en Bahía de Ilo y Punta Coles, y caché mediante Service Worker (`sw.js`).

## Estructura del repositorio
- `index.html` — Interfaz principal, mapa, HUD de track, modales y lógica de exportación/importación.
- `profiles.js` — Definición de perfiles de muestreo, etiquetas rápidas y enriquecimiento de waypoints.
- `sw.js` — Service Worker para caché offline de recursos y cartas.
- `manifest.webmanifest` — Configuración PWA e íconos.
- `icon.svg`, `icon-192.png`, `icon-512.png` — Íconos de la aplicación.

## Consideraciones operativas
- En zonas costeras o embarcaciones, la precisión del GPS (`±m`) y la cobertura de red pueden variar. Se recomienda verificar permisos de ubicación en HTTPS o utilizar el modo **Simulación** y **Carta Offline** para pruebas.
