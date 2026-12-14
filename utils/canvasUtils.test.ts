import { describe, it, expect } from 'vitest';
import { getConnectionSide, getEdgeConnectionPoint, getPointForSide, wrapText } from './canvasUtils';

describe('getConnectionSide', () => {
  const from = { x: 100, y: 100, width: 100, height: 100 }; // center (150, 150)

  it('picks right when the target is directly to the right', () => {
    expect(getConnectionSide(from, { x: 300, y: 100, width: 100, height: 100 })).toBe('right');
  });

  it('picks left when the target is directly to the left', () => {
    expect(getConnectionSide(from, { x: -200, y: 100, width: 100, height: 100 })).toBe('left');
  });

  it('picks bottom when the target is directly below', () => {
    expect(getConnectionSide(from, { x: 100, y: 300, width: 100, height: 100 })).toBe('bottom');
  });

  it('picks top when the target is directly above', () => {
    expect(getConnectionSide(from, { x: 100, y: -200, width: 100, height: 100 })).toBe('top');
  });

  it('favors left/right over top/bottom for a wide box even on a diagonal', () => {
    const wideFrom = { x: 0, y: 0, width: 400, height: 50 }; // center (200, 25)
    // Target is only slightly below but far to the right: aspect-ratio-aware
    // split should still pick right, not bottom.
    const to = { x: 1000, y: 60, width: 10, height: 10 };
    expect(getConnectionSide(wideFrom, to)).toBe('right');
  });

  it('favors top/bottom over left/right for a tall box on a diagonal', () => {
    const tallFrom = { x: 0, y: 0, width: 50, height: 400 }; // center (25, 200)
    const to = { x: 60, y: 1000, width: 10, height: 10 };
    expect(getConnectionSide(tallFrom, to)).toBe('bottom');
  });
});

describe('getPointForSide', () => {
  const rect = { x: 100, y: 200, width: 40, height: 60 }; // center (120, 230)

  it('returns the left-edge midpoint', () => {
    expect(getPointForSide(rect, 'left')).toEqual({ x: 100, y: 230 });
  });

  it('returns the right-edge midpoint', () => {
    expect(getPointForSide(rect, 'right')).toEqual({ x: 140, y: 230 });
  });

  it('returns the top-edge midpoint', () => {
    expect(getPointForSide(rect, 'top')).toEqual({ x: 120, y: 200 });
  });

  it('returns the bottom-edge midpoint', () => {
    expect(getPointForSide(rect, 'bottom')).toEqual({ x: 120, y: 260 });
  });
});

describe('getEdgeConnectionPoint', () => {
  it('matches getPointForSide for the side getConnectionSide would pick', () => {
    const from = { x: 0, y: 0, width: 100, height: 100 };
    const to = { x: 300, y: 0, width: 100, height: 100 };
    expect(getEdgeConnectionPoint(from, to)).toEqual(getPointForSide(from, 'right'));
  });

  it('falls back to the shared center when both rects are perfectly concentric', () => {
    const from = { x: 0, y: 0, width: 100, height: 100 };
    const to = { x: 0, y: 0, width: 100, height: 100 };
    expect(getEdgeConnectionPoint(from, to)).toEqual({ x: 50, y: 50 });
  });
});

describe('wrapText', () => {
  // Fake 2D context: every character is 10px wide, matching measureText's
  // contract (`width` of the joined string) without needing a real canvas.
  const fakeCtx = {
    measureText: (text: string) => ({ width: text.length * 10 }),
  } as unknown as CanvasRenderingContext2D;

  it('keeps short text on a single line', () => {
    expect(wrapText(fakeCtx, 'hi there', 1000)).toEqual(['hi there']);
  });

  it('wraps onto multiple lines once a line would exceed maxWidth', () => {
    // "one two three four" -- each added word pushes width past 90 at "three".
    const lines = wrapText(fakeCtx, 'one two three four', 90);
    expect(lines.join(' ')).toBe('one two three four');
    expect(lines.length).toBeGreaterThan(1);
    for (const line of lines.slice(0, -1)) {
      // Every wrapped line but (possibly) the last must respect maxWidth itself,
      // i.e. no line should have been allowed to grow past the limit before wrapping.
      expect(line.length * 10).toBeLessThan(90 + 10);
    }
  });

  it('returns an empty array for empty text (split yields one empty word, still pushed)', () => {
    // Note: `''.split(' ')` is `['']`, so wrapText always pushes at least one
    // (possibly empty) line for non-empty-words input; only a truly empty
    // words array would short-circuit to [].
    expect(wrapText(fakeCtx, '', 100)).toEqual(['']);
  });

  it('puts each individual long word on its own line when none fit together', () => {
    expect(wrapText(fakeCtx, 'aaaaaaaaaa bbbbbbbbbb', 50)).toEqual(['aaaaaaaaaa', 'bbbbbbbbbb']);
  });
});
