import { ChordDiagramData } from '../types';

const CHORD_SHAPES: Record<string, ChordDiagramData> = {
  // Mayor
  'C': { frets: ['x', 3, 2, 0, 1, 0], fingers: [null, 3, 2, null, 1, null] },
  'C#': { frets: ['x', 4, 6, 6, 6, 4], fingers: [null, 1, 3, 3, 3, 1], barre: { fret: 4, fromString: 1, toString: 5 } },
  'D': { frets: ['x', 'x', 0, 2, 3, 2], fingers: [null, null, null, 1, 3, 2] },
  'D#': { frets: ['x', 6, 8, 8, 8, 6], fingers: [null, 1, 3, 3, 3, 1], barre: { fret: 6, fromString: 1, toString: 5 } },
  'E': { frets: [0, 2, 2, 1, 0, 0], fingers: [null, 2, 3, 1, null, null] },
  'F': { frets: [1, 3, 3, 2, 1, 1], fingers: [1, 3, 4, 2, 1, 1], barre: { fret: 1, fromString: 0, toString: 5 } },
  'F#': { frets: [2, 4, 4, 3, 2, 2], fingers: [1, 3, 4, 2, 1, 1], barre: { fret: 2, fromString: 0, toString: 5 } },
  'G': { frets: [3, 2, 0, 0, 0, 3], fingers: [2, 1, null, null, null, 3] },
  'G#': { frets: [4, 6, 6, 5, 4, 4], fingers: [1, 3, 4, 2, 1, 1], barre: { fret: 4, fromString: 0, toString: 5 } },
  'A': { frets: ['x', 0, 2, 2, 2, 0], fingers: [null, null, 1, 2, 3, null] },
  'A#': { frets: ['x', 1, 3, 3, 3, 1], fingers: [null, 1, 2, 3, 4, 1], barre: { fret: 1, fromString: 1, toString: 5 } },
  'B': { frets: ['x', 2, 4, 4, 4, 2], fingers: [null, 1, 2, 3, 4, 1], barre: { fret: 2, fromString: 1, toString: 5 } },

  // Menor
  'Cm': { frets: ['x', 3, 5, 5, 4, 3], fingers: [null, 1, 3, 4, 2, 1], barre: { fret: 3, fromString: 1, toString: 5 } },
  'C#m': { frets: ['x', 4, 6, 6, 5, 4], fingers: [null, 1, 3, 4, 2, 1], barre: { fret: 4, fromString: 1, toString: 5 } },
  'Dm': { frets: ['x', 'x', 0, 2, 3, 1], fingers: [null, null, null, 2, 3, 1] },
  'D#m': { frets: ['x', 6, 8, 8, 7, 6], fingers: [null, 1, 3, 4, 2, 1], barre: { fret: 6, fromString: 1, toString: 5 } },
  'Em': { frets: [0, 2, 2, 0, 0, 0], fingers: [null, 2, 3, null, null, null] },
  'Fm': { frets: [1, 3, 3, 1, 1, 1], fingers: [1, 3, 4, 1, 1, 1], barre: { fret: 1, fromString: 0, toString: 5 } },
  'F#m': { frets: [2, 4, 4, 2, 2, 2], fingers: [1, 3, 4, 1, 1, 1], barre: { fret: 2, fromString: 0, toString: 5 } },
  'Gm': { frets: [3, 5, 5, 3, 3, 3], fingers: [1, 3, 4, 1, 1, 1], barre: { fret: 3, fromString: 0, toString: 5 } },
  'G#m': { frets: [4, 6, 6, 4, 4, 4], fingers: [1, 3, 4, 1, 1, 1], barre: { fret: 4, fromString: 0, toString: 5 } },
  'Am': { frets: ['x', 0, 2, 2, 1, 0], fingers: [null, null, 2, 3, 1, null] },
  'A#m': { frets: ['x', 1, 3, 3, 2, 1], fingers: [null, 1, 3, 4, 2, 1], barre: { fret: 1, fromString: 1, toString: 5 } },
  'Bm': { frets: ['x', 2, 4, 4, 3, 2], fingers: [null, 1, 3, 4, 2, 1], barre: { fret: 2, fromString: 1, toString: 5 } },

  // Dominante 7ma
  'C7': { frets: ['x', 3, 2, 3, 1, 0], fingers: [null, 3, 2, 4, 1, null] },
  'C#7': { frets: ['x', 4, 6, 4, 6, 4], fingers: [null, 1, 3, 1, 4, 1], barre: { fret: 4, fromString: 1, toString: 5 } },
  'D7': { frets: ['x', 'x', 0, 2, 1, 2], fingers: [null, null, null, 2, 1, 3] },
  'D#7': { frets: ['x', 6, 8, 6, 8, 6], fingers: [null, 1, 3, 1, 4, 1], barre: { fret: 6, fromString: 1, toString: 5 } },
  'E7': { frets: [0, 2, 0, 1, 0, 0], fingers: [null, 2, null, 1, null, null] },
  'F7': { frets: [1, 3, 1, 2, 1, 1], fingers: [1, 3, 1, 2, 1, 1], barre: { fret: 1, fromString: 0, toString: 5 } },
  'F#7': { frets: [2, 4, 2, 3, 2, 2], fingers: [1, 3, 1, 2, 1, 1], barre: { fret: 2, fromString: 0, toString: 5 } },
  'G7': { frets: [3, 2, 0, 0, 0, 1], fingers: [3, 2, null, null, null, 1] },
  'G#7': { frets: [4, 6, 4, 5, 4, 4], fingers: [1, 3, 1, 2, 1, 1], barre: { fret: 4, fromString: 0, toString: 5 } },
  'A7': { frets: ['x', 0, 2, 0, 2, 0], fingers: [null, null, 2, null, 3, null] },
  'A#7': { frets: ['x', 1, 3, 1, 3, 1], fingers: [null, 1, 3, 1, 4, 1], barre: { fret: 1, fromString: 1, toString: 5 } },
  'B7': { frets: ['x', 2, 1, 2, 0, 2], fingers: [null, 2, 1, 3, null, 4] },
};

// Mapea cualquier bemol usado en la app (NOTES de AddChordModal/AddHarmonizationModal
// incluye ambas grafías) a la grafía sostenida con la que se indexa CHORD_SHAPES.
const FLAT_TO_SHARP: Record<string, string> = {
  'Db': 'C#',
  'Eb': 'D#',
  'Gb': 'F#',
  'Ab': 'G#',
  'Bb': 'A#',
};

export function getChordShape(chordName: string): ChordDiagramData | undefined {
  const match = chordName.match(/^([A-G][#b]?)(.*)$/);
  if (!match) return undefined;

  const [, rawRoot, suffix] = match;
  const root = FLAT_TO_SHARP[rawRoot] || rawRoot;

  // Solo reconocemos mayor (''), menor ('m') y dominante 7ma ('7'); cualquier otro
  // sufijo (sus4, maj7, dim, add9, acordes con bajo, etc.) no está en la librería.
  if (suffix !== '' && suffix !== 'm' && suffix !== '7') return undefined;

  return CHORD_SHAPES[`${root}${suffix}`];
}
