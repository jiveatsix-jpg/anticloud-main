import { ChordDiagramData } from '../types';
import guitarChordsDbJson from '@tombatossals/chords-db/lib/guitar.json';

interface ChordsDbPosition {
  frets: number[]; // -1 = silenciada, 0 = cuerda al aire, N>0 = relativo a baseFret
  fingers: number[]; // 0 = sin dedo
  baseFret: number;
  barres: number[]; // traste(s) de cejilla, también relativos a baseFret
}
interface ChordsDbEntry {
  suffix: string;
  positions: ChordsDbPosition[];
}
const guitarChordsDb = guitarChordsDbJson as unknown as { chords: Record<string, ChordsDbEntry[]> };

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

// Semitonos desde la tónica para cada sufijo que ofrece AddChordModal. Cubre
// todo lo seleccionable en el picker; cualquier sufijo fuera de esta lista cae
// en undefined (no debería ocurrir, el picker solo construye nombres con estos).
const SUFFIX_INTERVALS: Record<string, number[]> = {
  '': [0, 4, 7],
  'm': [0, 3, 7],
  '7': [0, 4, 7, 10],
  'm7': [0, 3, 7, 10],
  'maj7': [0, 4, 7, 11],
  'sus4': [0, 5, 7],
  'sus2': [0, 2, 7],
  'dim': [0, 3, 6],
  'aug': [0, 4, 8],
  '6': [0, 4, 7, 9],
  'm6': [0, 3, 7, 9],
  '9': [0, 2, 4, 7, 10],
  'm9': [0, 2, 3, 7, 10],
  'maj9': [0, 2, 4, 7, 11],
  'add9': [0, 2, 4, 7],
  'madd9': [0, 2, 3, 7],
  'add11': [0, 4, 5, 7],
  'madd11': [0, 3, 5, 7],
};

const PITCH_CLASS: Record<string, number> = {
  'C': 0, 'C#': 1, 'D': 2, 'D#': 3, 'E': 4, 'F': 5,
  'F#': 6, 'G': 7, 'G#': 8, 'A': 9, 'A#': 10, 'B': 11,
};

// Afinación estándar, cuerda grave a aguda (índice 0 = Mi grave ... 5 = Mi agudo).
const STRING_OPEN_PC = [4, 9, 2, 7, 11, 4];

function fretOptions(stringIndex: number, allowedPcs: Set<number>, lo: number, hi: number): { fret: number; pc: number }[] {
  const options: { fret: number; pc: number }[] = [];
  for (let f = lo; f <= hi; f++) {
    const pc = (STRING_OPEN_PC[stringIndex] + f) % 12;
    if (allowedPcs.has(pc)) options.push({ fret: f, pc });
  }
  return options;
}

// Genera una digitación razonable para cualquier tónica/sufijo que no esté en
// CHORD_SHAPES (todo lo que no sea mayor/menor/7ma dominante). Usa la misma
// lógica que ya siguen a mano las 36 formas verificadas: ancla el acorde en la
// cuerda grave (Mi) o en La, la que llegue a la tónica en menos trastes, y lo
// toca en posición abierta si esa ancla cae en el traste 0, o como un acorde
// movible con cejilla desde ahí si no. Es un punto de partida: siempre se puede
// corregir a mano en el editor.
function generateChordShape(root: string, suffix: string): ChordDiagramData | undefined {
  const rootPc = PITCH_CLASS[root];
  const intervals = SUFFIX_INTERVALS[suffix];
  if (rootPc === undefined || !intervals) return undefined;

  const allowed = new Set(intervals.map(i => (rootPc + i) % 12));

  const anchorE = (rootPc - STRING_OPEN_PC[0] + 12) % 12; // traste en Mi grave que da la tónica
  const anchorA = (rootPc - STRING_OPEN_PC[1] + 12) % 12; // traste en La que da la tónica
  const useAShape = anchorA < anchorE;
  const anchor = useAShape ? anchorA : anchorE;
  const firstString = useAShape ? 1 : 0;
  const searchHi = anchor + 6;

  const frets: (number | 'x')[] = new Array(6).fill('x');
  const fingers: (number | null)[] = new Array(6).fill(null);

  // Todas las digitaciones válidas por cuerda dentro de la ventana, ordenadas
  // por traste ascendente (la primera es la más cómoda/baja).
  const options: Record<number, { fret: number; pc: number }[]> = {};
  for (let s = firstString; s < 6; s++) {
    options[s] = fretOptions(s, allowed, anchor, searchHi);
  }

  // Arranca tocando, en cada cuerda, la nota válida más cómoda (traste más bajo).
  const chosen: (number | undefined)[] = new Array(6).fill(undefined);
  for (let s = firstString; s < 6; s++) {
    chosen[s] = options[s][0]?.fret;
  }

  const pcOf = (s: number, f: number | undefined) => (f === undefined ? undefined : (STRING_OPEN_PC[s] + f) % 12);
  const coveredPcs = () => new Set(
    chosen.map((f, s) => pcOf(s, f)).filter((pc): pc is number => pc !== undefined)
  );

  // Eso puede dejar afuera justo la nota "de color" del sufijo (la 9na de un
  // add9, la 6ta de un 6, etc.) si cada cuerda cayó en una nota de la tríada.
  // Busca, de aguda a grave, una cuerda que pueda tocar cada nota que falte sin
  // dejar de sonar ninguna otra que ya estuviera cubierta.
  for (const pc of allowed) {
    if (coveredPcs().has(pc)) continue;
    for (let s = 5; s >= firstString; s--) {
      const alt = options[s].find(o => o.pc === pc);
      if (!alt) continue;
      const currentPc = pcOf(s, chosen[s]);
      const stillCovered = currentPc === undefined
        || chosen.some((f, s2) => s2 !== s && pcOf(s2, f) === currentPc);
      if (stillCovered) {
        chosen[s] = alt.fret;
        break;
      }
    }
  }

  for (let s = firstString; s < 6; s++) {
    frets[s] = chosen[s] === undefined ? 'x' : chosen[s]!;
  }

  const pressed = frets
    .map((f, s) => ({ f, s }))
    .filter((e): e is { f: number; s: number } => typeof e.f === 'number' && e.f > (anchor > 0 ? anchor : 0))
    .sort((a, b) => (a.f - b.f) || (a.s - b.s));

  let nextFinger = anchor > 0 ? 2 : 1;
  for (const { s } of pressed) {
    fingers[s] = Math.min(nextFinger, 4);
    nextFinger++;
  }

  if (anchor > 0) {
    for (let s = firstString; s < 6; s++) {
      if (frets[s] === anchor) fingers[s] = 1;
    }
    return {
      frets,
      fingers,
      barre: { fret: anchor, fromString: firstString, toString: 5 },
    };
  }

  return { frets, fingers };
}

// A qué clave indexa chords-db la tónica (usa una sola grafía por nota, mezclando
// sostenidos y bemoles; no coincide 1 a 1 con nuestra convención "todo sostenido").
const ROOT_TO_CHORDSDB_KEY: Record<string, string> = {
  'C': 'C', 'C#': 'Csharp', 'D': 'D', 'D#': 'Eb', 'E': 'E', 'F': 'F',
  'F#': 'Fsharp', 'G': 'G', 'G#': 'Ab', 'A': 'A', 'A#': 'Bb', 'B': 'B',
};

// A qué sufijo lo indexa chords-db. add11/madd11 no están en su base (son poco
// comunes); para esos dos seguimos usando generateChordShape.
const SUFFIX_TO_CHORDSDB: Record<string, string> = {
  '': 'major', 'm': 'minor', '7': '7', 'm7': 'm7', 'maj7': 'maj7',
  'sus4': 'sus4', 'sus2': 'sus2', 'dim': 'dim', 'aug': 'aug',
  '6': '6', 'm6': 'm6', '9': '9', 'm9': 'm9', 'maj9': 'maj9',
  'add9': 'add9', 'madd9': 'madd9',
};

function fromChordsDbPosition(position: ChordsDbPosition): ChordDiagramData {
  const { baseFret, frets: relFrets, fingers: rawFingers, barres } = position;
  const frets: (number | 'x')[] = relFrets.map(f => (f === -1 ? 'x' : f === 0 ? 0 : f + baseFret - 1));
  const fingers: (number | null)[] = rawFingers.map(f => (f === 0 ? null : f));

  if (barres && barres.length > 0) {
    const barreFret = barres[0] + baseFret - 1;
    const strings = frets
      .map((f, s) => (f === barreFret ? s : undefined))
      .filter((s): s is number => s !== undefined);
    if (strings.length > 0) {
      return { frets, fingers, barre: { fret: barreFret, fromString: Math.min(...strings), toString: Math.max(...strings) } };
    }
  }
  return { frets, fingers };
}

// Digitación real (curada a mano por la comunidad, como las que muestran sitios
// de tabs/acordes) desde chords-db, en vez de calculada. Entre las variantes que
// trae para un mismo acorde, elige la de traste más bajo/cómodo.
function getLibraryShape(root: string, suffix: string): ChordDiagramData | undefined {
  const dbKey = ROOT_TO_CHORDSDB_KEY[root];
  const dbSuffix = SUFFIX_TO_CHORDSDB[suffix];
  if (!dbKey || dbSuffix === undefined) return undefined;

  const entry = guitarChordsDb.chords[dbKey]?.find(e => e.suffix === dbSuffix);
  if (!entry || entry.positions.length === 0) return undefined;

  const best = entry.positions.reduce((lowest, p) => {
    const maxFret = (f: ChordsDbPosition) => Math.max(0, ...f.frets.filter(v => v > 0).map(v => v + f.baseFret - 1));
    return maxFret(p) < maxFret(lowest) ? p : lowest;
  });

  return fromChordsDbPosition(best);
}

export function getChordShape(chordName: string): ChordDiagramData | undefined {
  const match = chordName.match(/^([A-G][#b]?)(.*)$/);
  if (!match) return undefined;

  const [, rawRoot, suffix] = match;
  const root = FLAT_TO_SHARP[rawRoot] || rawRoot;

  if (suffix === '' || suffix === 'm' || suffix === '7') {
    const shape = CHORD_SHAPES[`${root}${suffix}`];
    if (shape) return shape;
  }

  return getLibraryShape(root, suffix) || generateChordShape(root, suffix);
}
