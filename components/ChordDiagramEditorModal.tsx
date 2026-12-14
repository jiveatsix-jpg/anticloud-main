import React, { useRef, useState } from 'react';
import { BoardItem, ChordDiagramData } from '../types';
import ChordDiagram from './ChordDiagram';
import { getItemAccentColor } from './TextEditModal';

interface ChordDiagramEditorModalProps {
  item: BoardItem;
  onSave: (diagram: ChordDiagramData) => void;
  onClose: () => void;
}

const STRING_LABELS = ['E', 'A', 'D', 'G', 'B', 'e'];
const GRID_ROWS = 5;

// Scoped condensed/wide-tracking type treatment for the LCARS look. Kept local
// to this file (inline style) so it never touches the app's global fonts.
const LCARS_FONT: React.CSSProperties = {
  fontFamily: "'Antonio', 'Arial Narrow', 'Helvetica Neue Condensed', sans-serif",
};

const SectionLabel: React.FC<{ color: string; children: React.ReactNode }> = ({ color, children }) => (
  <span
    className="inline-block rounded-full px-4 py-1.5 text-[10px] sm:text-xs font-bold uppercase tracking-[0.15em] text-black shrink-0"
    style={{ backgroundColor: color }}
  >
    {children}
  </span>
);

const ChordDiagramEditorModal: React.FC<ChordDiagramEditorModalProps> = ({ item, onSave, onClose }) => {
  const accent = getItemAccentColor(item);
  const existing = item.chordDiagram;

  const [frets, setFrets] = useState<(number | 'x')[]>(existing?.frets ? [...existing.frets] : ['x', 'x', 'x', 'x', 'x', 'x']);
  const [barre, setBarre] = useState<ChordDiagramData['barre'] | undefined>(existing?.barre);
  const [startFret, setStartFret] = useState(1);
  const [barreMode, setBarreMode] = useState(false);
  const [barreAnchor, setBarreAnchor] = useState<{ row: number; stringIndex: number } | null>(null);

  // Same backdrop-click-to-close pattern as the shared Modal (components/Modal.tsx):
  // only close when the press *started* on the backdrop, so a drag-release from
  // inside the panel doesn't dismiss it.
  const pressStartedOnBackdrop = useRef(false);

  const setStringFret = (stringIndex: number, fret: number) => {
    setFrets(prev => {
      const next = [...prev];
      next[stringIndex] = next[stringIndex] === fret ? 'x' : fret;
      return next;
    });
  };

  const cycleStringHeader = (stringIndex: number) => {
    const current = frets[stringIndex];
    if (typeof current === 'number' && current > 0) return; // ya tiene un traste marcado
    setFrets(prev => {
      const next = [...prev];
      next[stringIndex] = current === 0 ? 'x' : 0;
      return next;
    });
  };

  const handleCellClick = (stringIndex: number, row: number) => {
    const fret = startFret + row;
    if (barreMode) {
      if (!barreAnchor || barreAnchor.row !== row) {
        setBarreAnchor({ row, stringIndex });
        return;
      }
      const fromString = Math.min(barreAnchor.stringIndex, stringIndex);
      const toString = Math.max(barreAnchor.stringIndex, stringIndex);
      setBarre({ fret, fromString, toString });
      setBarreAnchor(null);
      setBarreMode(false);
      return;
    }
    setStringFret(stringIndex, fret);
  };

  const clearBarre = () => {
    setBarre(undefined);
    setBarreAnchor(null);
    setBarreMode(false);
  };

  const previewData: ChordDiagramData = { frets, barre };

  return (
    <div
      className="fixed inset-0 bg-black/90 flex items-center justify-center z-[var(--z-modal)] p-4"
      onMouseDown={(e) => { pressStartedOnBackdrop.current = e.target === e.currentTarget; }}
      onClick={(e) => { if (pressStartedOnBackdrop.current && e.target === e.currentTarget) onClose(); }}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] bg-black text-[#FFCC99] flex flex-col overflow-hidden rounded-[10px]"
        style={LCARS_FONT}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Elbow header */}
        <div className="flex h-16 sm:h-20 shrink-0">
          <div className="w-14 sm:w-20 bg-[#CC99CC] rounded-tl-[48px] shrink-0" />
          <div className="flex-1 bg-[#FF9966] flex items-center justify-between gap-3 px-4 sm:px-6">
            <div className="flex items-center gap-2 overflow-hidden">
              <h2 className="text-black font-extrabold uppercase tracking-[0.15em] text-sm sm:text-xl truncate">
                Diagrama De Acorde
              </h2>
              <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: accent }} />
            </div>
            <button
              onClick={onClose}
              className="rounded-full bg-black text-[#FF9966] font-bold uppercase tracking-widest text-[10px] sm:text-xs px-4 sm:px-6 py-2 hover:bg-[#1a1a1a] transition-colors shrink-0"
            >
              Cerrar
            </button>
          </div>
        </div>

        {/* thin black circuit-trace gap */}
        <div className="h-1.5 bg-black shrink-0" />

        {/* body: sidebar + scrollable content */}
        <div className="flex-1 flex min-h-0 overflow-hidden">
          <div className="w-10 sm:w-14 shrink-0 bg-[#9999CC]" />
          <div className="w-1.5 bg-black shrink-0" />
          <div className="flex-1 overflow-y-auto min-h-0 flex flex-col gap-5 p-4 sm:p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <SectionLabel color="#FF9966">Traste Inicial</SectionLabel>
                  <input
                    type="number"
                    min={1}
                    max={15}
                    value={startFret}
                    onChange={(e) => setStartFret(Math.max(1, Math.min(15, Number(e.target.value) || 1)))}
                    className="bg-black border-2 border-[#FFCC66] text-[#FFCC66] rounded-full w-20 text-center py-1 font-bold tracking-wide focus:outline-none focus:border-[#FF9966]"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <SectionLabel color="#FFCC66">Cuerdas</SectionLabel>
                  <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(6, minmax(0, 1fr))` }}>
                    {STRING_LABELS.map((label, i) => {
                      const current = frets[i];
                      const canCycle = !(typeof current === 'number' && current > 0);
                      return (
                        <button
                          key={`header-${i}`}
                          onClick={() => cycleStringHeader(i)}
                          className={`rounded-full py-1.5 text-[10px] font-bold uppercase tracking-wide flex flex-col items-center border-2 transition-colors ${canCycle ? 'bg-black border-[#FFCC66]/50 text-[#FFCC66] hover:border-[#FFCC66]' : 'bg-black/60 border-[#9999CC]/20 text-[#9999CC]/40 cursor-not-allowed'}`}
                          title={canCycle ? 'Alternar abierta / silenciada' : 'Esta cuerda ya tiene un traste marcado'}
                        >
                          <span className="opacity-70 text-[9px]">{label}</span>
                          <span className="font-extrabold">{current === 'x' ? 'X' : current === 0 ? 'O' : current}</span>
                        </button>
                      );
                    })}
                  </div>

                  <SectionLabel color="#9999CC">Trastes</SectionLabel>
                  <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(6, minmax(0, 1fr))` }}>
                    {Array.from({ length: GRID_ROWS }).map((_, row) => (
                      STRING_LABELS.map((_, stringIndex) => {
                        const fret = startFret + row;
                        const isActive = frets[stringIndex] === fret;
                        const isBarreAnchor = barreMode && barreAnchor?.row === row && barreAnchor.stringIndex === stringIndex;
                        return (
                          <button
                            key={`cell-${row}-${stringIndex}`}
                            onClick={() => handleCellClick(stringIndex, row)}
                            className={`relative aspect-square rounded-full flex items-center justify-center text-base font-bold border-2 transition-colors ${isActive ? 'bg-[#FF9966] border-[#FF9966] text-black' : barreMode ? 'bg-[#CC99CC]/20 border-[#9999CC]/40 text-[#9999CC]' : 'bg-black border-[#9999CC]/30 text-[#9999CC]/70 hover:border-[#FFCC66]'} ${isBarreAnchor ? 'ring-2 ring-[#CC6666] ring-offset-1 ring-offset-black' : ''}`}
                            title={`Cuerda ${STRING_LABELS[stringIndex]}, traste ${fret}`}
                          >
                            {fret}
                          </button>
                        );
                      })
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <SectionLabel color="#CC99CC">Cejilla</SectionLabel>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => { setBarreMode(v => !v); setBarreAnchor(null); }}
                      className={`rounded-full px-4 py-2 text-[10px] sm:text-xs font-bold uppercase tracking-wider flex-1 border-2 transition-colors ${barreMode ? 'bg-[#CC99CC] border-[#CC99CC] text-black' : 'bg-black border-[#CC99CC]/50 text-[#CC99CC] hover:border-[#CC99CC]'}`}
                    >
                      {barreMode ? 'Clic En Cuerda Inicial Y Final...' : 'Marcar Cejilla'}
                    </button>
                    {barre && (
                      <button
                        onClick={clearBarre}
                        className="rounded-full px-4 py-2 text-[10px] sm:text-xs font-bold uppercase tracking-wider bg-[#CC6666] text-black hover:brightness-110 transition-[filter]"
                      >
                        Quitar
                      </button>
                    )}
                  </div>
                  {barre && (
                    <p className="text-[10px] text-[#9999CC] uppercase tracking-wide">
                      Cejilla en el traste {barre.fret}, de cuerda {STRING_LABELS[barre.fromString]} a {STRING_LABELS[barre.toString]}.
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-col items-center gap-2">
                <SectionLabel color="#FFCC99">Vista Previa</SectionLabel>
                <div className="bg-black border-2 border-[#FF9966] rounded-[16px] p-5 w-56 shadow-[0_0_14px_rgba(255,153,102,0.25)]">
                  <ChordDiagram data={previewData} color="#FF9966" bgColor="#000000" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* thin black circuit-trace gap */}
        <div className="h-1.5 bg-black shrink-0" />

        {/* Elbow footer */}
        <div className="flex h-16 sm:h-20 shrink-0">
          <div className="w-14 sm:w-20 bg-[#9999CC] rounded-bl-[48px] shrink-0" />
          <div className="flex-1 bg-black flex items-center justify-end gap-3 px-4 sm:px-6">
            <button
              onClick={onClose}
              className="rounded-full px-6 py-2 text-[10px] sm:text-xs font-bold uppercase tracking-widest bg-[#CC6666] text-black hover:brightness-110 transition-[filter]"
            >
              Cancelar
            </button>
            <button
              onClick={() => onSave(previewData)}
              className="rounded-full px-6 py-2 text-[10px] sm:text-xs font-bold uppercase tracking-widest bg-[#FFCC66] text-black hover:brightness-110 transition-[filter]"
            >
              Guardar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChordDiagramEditorModal;
