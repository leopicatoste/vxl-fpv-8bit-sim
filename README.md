# VXL-FPV 2207 — Simulador 3D & Montaje FPV 8-Bit

**Demo online (GitHub Pages):** https://leopicatoste.github.io/vxl-fpv-8bit-sim/

Simulador de dron FPV de 5" en **Three.js + TypeScript + Vite** con estética **8-Bit Hi-Res**, secuencia de montaje 3D cinemática (+220 piezas), física aerodinámica BEMT a **600 Hz** calibrada para **ACRO puro y drift**, sintetizador de audio 8-bit y un **Megapark urbano vivo de 600 m × 600 m**.

## Características principales

- **Pantalla de carga cinemática de montaje 3D**: Ensamblaje acelerado en 11 etapas (chasis True-X, motores 2207, soldadura láser de ESC 55A, FC F722, FPV HD, LiPo 6S, hélices y flasheo Betaflight 4.5 / BLHeli_32) que transiciona automáticamente al vuelo.
- **Física aerodinámica BEMT a 600 Hz**: Inercia real de 665 g, empuje linealizado, *AirMode* con *hang-time* balístico, efecto suelo (IGE), sustentación traslacional, propwash/VRS y caída de voltaje LiPo 6S/4S.
- **Vuelo ACRO Puro y Drift**: Sin giro automático por defecto (`[M]` opcional), con soporte para **Ratón Pro** (stick analógico virtual centrado) y **Teclado (`W + Q/E + Flechas`)**.
- **Megapark Urbano Vivo (600 m × 600 m)**: 9 sectores GPS sin solapamientos con tren de mercancías en movimiento, tráfico rodado en doble sentido en viaducto de 280 m, barcos en canal turquesa, dirigible patrullando, bandadas de pájaros, aerogeneradores giratorios, cascadas animadas y circuito de 16 *gates*.
- **Post-procesado 8-Bit Hi-Res y Audio WebAudio**: Modos `8-Bit: Hi-Res`, `8-Bit: Clásico` y `8-Bit: Nativo HD`, más sintetizador de 4 motores y efectos retro 8-bit.

## Controles rápidos

| Acción | Ratón Pro (`[G]`) | Teclado (`[G]`) |
| --- | --- | --- |
| Armar / Empuje progresivo | `Espacio` / `W` / `Click Izq` | `Espacio` / `W` |
| 100% Punch-Out 6S | `Shift` / `Click Der` | `Shift + W` |
| Pitch / Roll | Ratón analógico | `↑ / ↓` y `← / →` |
| Guiñada pura (Yaw Drift) | `Q / E` (o `← / →`) | `Q / E` |
| Cámara / Giro Auto / Reset | `C` / `M` / `R` | `C` / `M` / `R` |

## Ejecución local

```bash
npm install
npm run dev
```

Compilación de producción:

```bash
npm run build
```
