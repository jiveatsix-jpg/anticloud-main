import React from 'react';
import { ChordDiagramData } from '../types';

interface ChordDiagramProps {
  data: ChordDiagramData;
  color?: string;
  bgColor?: string;
  className?: string;
}

const STRING_COUNT = 6;
const NUT_THRESHOLD = 4;
const STRING_GAP = 24;
const FRET_HEIGHT = 34;
const PAD_LEFT = 22;
const PAD_RIGHT = 14;
const PAD_BOTTOM = 14;
const DOT_SIZE = 12;

// Fixed LCARS accent palette. This component is a deliberately distinct,
// special-purpose look (Star Trek LCARS) used only for the chord feature -
// independent from the rest of the app's pixel-art theme.
const LCARS_GOLD = '#FFCC66';
const LCARS_PERIWINKLE = '#9999CC';
const LCARS_LAVENDER = '#CC99CC';
const LCARS_AMBER = '#CC6666';

const ChordDiagram: React.FC<ChordDiagramProps> = ({ data, color = '#FF9966', bgColor = '#000000', className }) => {
  const { frets, fingers, barre } = data;

  const numericFrets = frets.filter((f): f is number => typeof f === 'number' && f > 0);
  const maxFret = numericFrets.length ? Math.max(...numericFrets) : 0;
  const minFret = numericFrets.length ? Math.min(...numericFrets) : 0;

  const showNut = maxFret <= NUT_THRESHOLD;
  const startFret = showNut ? 0 : minFret;
  const fretRows = showNut ? 4 : Math.min(5, Math.max(4, maxFret - minFret + 1));

  const padTop = showNut ? 34 : 44;
  const width = PAD_LEFT + PAD_RIGHT + STRING_GAP * (STRING_COUNT - 1);
  const height = padTop + FRET_HEIGHT * fretRows + PAD_BOTTOM;

  const stringX = (i: number) => PAD_LEFT + i * STRING_GAP;
  const fretY = (row: number) => padTop + row * FRET_HEIGHT;
  const fretToRow = (f: number) => (showNut ? f - 1 : f - startFret);

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={className}
      style={{
        width: '100%',
        height: 'auto',
        display: 'block',
        overflow: 'visible',
        fontFamily: "'Antonio', 'Arial Narrow', 'Helvetica Neue Condensed', sans-serif",
      }}
    >
      {/* LCARS accent frame */}
      <rect x={0} y={0} width={width} height={height} rx={8} fill={bgColor} />
      <rect x={1} y={1} width={width - 2} height={height - 2} rx={7} fill="none" stroke={color} strokeWidth={1.5} opacity={0.5} />

      {!showNut && (
        <text x={PAD_LEFT - 14} y={padTop + 12} fontSize={13} fill={LCARS_GOLD} fontWeight="bold" letterSpacing={0.5} textAnchor="middle">
          {startFret}
        </text>
      )}

      {showNut && (
        <rect x={PAD_LEFT} y={padTop - 6} width={STRING_GAP * (STRING_COUNT - 1)} height={6} rx={3} fill={LCARS_GOLD} />
      )}

      {Array.from({ length: fretRows + 1 }).map((_, row) => (
        (showNut && row === 0) ? null : (
          <rect
            key={`fretline-${row}`}
            x={PAD_LEFT}
            y={fretY(row) - 1}
            width={STRING_GAP * (STRING_COUNT - 1)}
            height={2}
            fill={LCARS_GOLD}
            opacity={0.75}
          />
        )
      ))}

      {Array.from({ length: STRING_COUNT }).map((_, i) => (
        <rect key={`string-${i}`} x={stringX(i) - 1} y={padTop} width={2} height={FRET_HEIGHT * fretRows} fill={LCARS_PERIWINKLE} />
      ))}

      {frets.map((f, i) => {
        if (f === 'x') {
          return (
            <text key={`x-${i}`} x={stringX(i)} y={padTop - 14} fontSize={14} fill={LCARS_AMBER} fontWeight="bold" textAnchor="middle">
              X
            </text>
          );
        }
        if (f === 0) {
          return (
            <circle key={`o-${i}`} cx={stringX(i)} cy={padTop - 19} r={5} fill="none" stroke={LCARS_GOLD} strokeWidth={2} />
          );
        }
        return null;
      })}

      {barre && (() => {
        const row = fretToRow(barre.fret);
        if (row < 0 || row >= fretRows) return null;
        const y = fretY(row) + FRET_HEIGHT / 2 - DOT_SIZE / 2;
        const x1 = stringX(barre.fromString);
        const x2 = stringX(barre.toString);
        return (
          <rect
            x={Math.min(x1, x2) - DOT_SIZE / 2}
            y={y}
            width={Math.abs(x2 - x1) + DOT_SIZE}
            height={DOT_SIZE}
            rx={DOT_SIZE / 2}
            fill={LCARS_LAVENDER}
          />
        );
      })()}

      {frets.map((f, i) => {
        if (typeof f !== 'number' || f <= 0) return null;
        const row = fretToRow(f);
        if (row < 0 || row >= fretRows) return null;
        const y = fretY(row) + FRET_HEIGHT / 2;
        const x = stringX(i);
        return (
          <rect
            key={`dot-${i}`}
            x={x - DOT_SIZE / 2}
            y={y - DOT_SIZE / 2}
            width={DOT_SIZE}
            height={DOT_SIZE}
            rx={DOT_SIZE / 2}
            fill={color}
          />
        );
      })}

      {fingers && frets.map((f, i) => {
        const fingerNum = fingers[i];
        if (!fingerNum || typeof f !== 'number' || f <= 0) return null;
        const row = fretToRow(f);
        if (row < 0 || row >= fretRows) return null;
        const y = fretY(row) + FRET_HEIGHT / 2;
        const x = stringX(i);
        return (
          <text key={`finger-${i}`} x={x} y={y + 4} fontSize={10} fill={bgColor} fontWeight="bold" textAnchor="middle">
            {fingerNum}
          </text>
        );
      })}
    </svg>
  );
};

export default ChordDiagram;
