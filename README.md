# AntiCloud

Pizarra digital interactiva con estética pixel art, parte del ecosistema Ma'hai.
Lienzo infinito para arrastrar, personalizar y organizar elementos: notas,
ilustraciones, sprites, contadores, temporizadores, reloj, checklists y
acordes de guitarra con diagrama de digitación.

Guía completa de todas las funciones: [docs/AntiCloud-Guia.pdf](docs/AntiCloud-Guia.pdf)
(generada desde `docs/generate_guide_pdf.py` — volver a correrlo si cambian
las funciones de la app, para que la guía no quede desactualizada).

## Desarrollo

Requisitos: Node.js, Rust + Tauri CLI (para compilar el ejecutable de escritorio).

```bash
npm install
npm run dev        # servidor de desarrollo (navegador)
npm run test       # tests unitarios (vitest)
npm run lint       # chequeo de tipos (tsc --noEmit)
npm run build      # build de producción del frontend
npm run pack:tauri  # compila el ejecutable de escritorio (Tauri)
```

## Estructura

- `App.tsx` — estado y orquestación principal.
- `components/` — UI: pizarra, barra de herramientas, modales, elemento arrastrable.
- `hooks/` — lógica de estado (pizarras, assets, historial de deshacer, eventos de canvas, etc.).
- `utils/` — funciones puras (geometría, serialización de archivos, storage).
- `data/chordShapes.ts` — digitaciones de acordes de guitarra: formas verificadas
  a mano, base de datos `@tombatossals/chords-db`, y generador algorítmico de respaldo.
- `src-tauri/` — lado nativo (Rust) de la app de escritorio.
