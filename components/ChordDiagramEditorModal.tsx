import React, { useState } from 'react';
import { BoardItem, ChordDiagramData } from '../types';
import Modal from './Modal';
import ChordDiagram from './ChordDiagram';
import { getItemAccentColor } from './TextEditModal';

interface ChordDiagramEditorModalProps {
  item: BoardItem;
  onSave: (diagram: ChordDiagramData) => void;
  onClose: () => void;
}

const STRING_LABELS = ['E', 'A', 'D', 'G', 'B', 'e'];
const GRID_ROWS = 5;

const ChordDiagramEditorModal: React.FC<ChordDiagramEditorModalProps> = ({ item, onSave, onClose }) => {
  const accent = getItemAccentColor(item);
  const existing = item.chordDiagram;

  const [frets, setFrets] = useState<(number | 'x')[]>(existing?.frets ? [...existing.frets] : ['x', 'x', 'x', 'x', 'x', 'x']);
  const [barre, setBarre] = useState<ChordDiagramData['barre'] | undefined>(existing?.barre);
  const [startFret, setStartFret] = useState(1);
  const [barreMode, setBarreMode] = useState(false);
  const [barreAnchor, setBarreAnchor] = useState<{ row: number; stringIndex: number } | null>(null);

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
    <Modal onClose={onClose} title="Diagrama de Acorde" className="max-w-2xl" icon={<div style={{ color: accent }}>♪</div>}>
      <div className="p-6 flex flex-col gap-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <label className="text-xs uppercase font-bold opacity-70 whitespace-nowrap">Traste Inicial</label>
              <input
                type="number"
                min={1}
                max={15}
                value={startFret}
                onChange={(e) => setStartFret(Math.max(1, Math.min(15, Number(e.target.value) || 1)))}
                className="pixel-input w-20 text-center"
              />
            </div>

            <div className="flex flex-col gap-1">
              <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(6, minmax(0, 1fr))` }}>
                {STRING_LABELS.map((label, i) => {
                  const current = frets[i];
                  const canCycle = !(typeof current === 'number' && current > 0);
                  return (
                    <button
                      key={`header-${i}`}
                      onClick={() => cycleStringHeader(i)}
                      className={`pixel-button py-1 text-xs flex flex-col items-center ${canCycle ? '' : 'opacity-40 cursor-not-allowed'}`}
                      title={canCycle ? 'Alternar abierta / silenciada' : 'Esta cuerda ya tiene un traste marcado'}
                    >
                      <span className="opacity-60">{label}</span>
                      <span className="font-bold">{current === 'x' ? 'X' : current === 0 ? 'O' : current}</span>
                    </button>
                  );
                })}
              </div>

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
                        className={`pixel-button aspect-square flex items-center justify-center text-[10px] ${isActive ? 'bg-green-600' : barreMode ? 'bg-orange-900/40' : ''} ${isBarreAnchor ? 'ring-2 ring-orange-400' : ''}`}
                        title={`Cuerda ${STRING_LABELS[stringIndex]}, traste ${fret}`}
                      >
                        {fret}
                      </button>
                    );
                  })
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => { setBarreMode(v => !v); setBarreAnchor(null); }}
                className={`pixel-button px-3 py-1 text-xs flex-1 ${barreMode ? 'pixel-button-active' : ''}`}
              >
                {barreMode ? 'Clic en cuerda inicial y final de la cejilla...' : 'Marcar Cejilla'}
              </button>
              {barre && (
                <button onClick={clearBarre} className="pixel-button px-3 py-1 text-xs bg-red-700 hover:bg-red-600">
                  Quitar
                </button>
              )}
            </div>
            {barre && (
              <p className="text-[10px] opacity-60">
                Cejilla en el traste {barre.fret}, de cuerda {STRING_LABELS[barre.fromString]} a {STRING_LABELS[barre.toString]}.
              </p>
            )}
          </div>

          <div className="flex flex-col items-center gap-2">
            <label className="text-xs uppercase font-bold opacity-70">Vista Previa</label>
            <div className="pixel-content-box bg-white p-4 w-40">
              <ChordDiagram data={previewData} color="#000000" bgColor="#FFFFFF" />
            </div>
          </div>
        </div>
      </div>
      <div className="p-4 border-t border-white/10 flex justify-end gap-3 bg-black/20">
        <button onClick={onClose} className="pixel-button px-6 py-2 bg-red-700 hover:bg-red-600">
          Cancelar
        </button>
        <button onClick={() => onSave(previewData)} className="pixel-button px-6 py-2 bg-green-700 hover:bg-green-600">
          Guardar
        </button>
      </div>
    </Modal>
  );
};

export default ChordDiagramEditorModal;
