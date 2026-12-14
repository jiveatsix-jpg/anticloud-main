import { describe, it, expect } from 'vitest';
import { padArray, generateBoardId, clampBoardSize, isValidBoard, createNewBoard } from './boardUtils';
import { BOARD_MIN_SIZE, BOARD_MAX_SIZE, DEFAULT_BOARD_WIDTH, DEFAULT_BOARD_HEIGHT } from '../constants';
import type { Board } from '../types';

describe('padArray', () => {
  it('pads a short array with nulls up to the requested length', () => {
    expect(padArray(['a', 'b'], 5)).toEqual(['a', 'b', null, null, null]);
  });

  it('truncates an array longer than the requested length', () => {
    expect(padArray(['a', 'b', 'c', 'd'], 2)).toEqual(['a', 'b']);
  });

  it('leaves an array already at the requested length untouched', () => {
    expect(padArray(['a', 'b', 'c'], 3)).toEqual(['a', 'b', 'c']);
  });

  it('treats a null/undefined input as empty', () => {
    expect(padArray(null as unknown as (string | null)[], 3)).toEqual([null, null, null]);
    expect(padArray(undefined as unknown as (string | null)[], 2)).toEqual([null, null]);
  });

  it('does not mutate the original array', () => {
    const original = ['a'];
    const result = padArray(original, 3);
    expect(original).toEqual(['a']);
    expect(result).not.toBe(original);
  });
});

describe('generateBoardId', () => {
  it('produces ids prefixed with "board_"', () => {
    expect(generateBoardId()).toMatch(/^board_\d+_[\d.]+$/);
  });

  it('produces unique ids across calls', () => {
    const ids = new Set(Array.from({ length: 50 }, () => generateBoardId()));
    expect(ids.size).toBe(50);
  });
});

describe('clampBoardSize', () => {
  it('clamps a value below the minimum up to BOARD_MIN_SIZE', () => {
    expect(clampBoardSize(10, DEFAULT_BOARD_WIDTH)).toBe(BOARD_MIN_SIZE);
  });

  it('clamps a value above the maximum down to BOARD_MAX_SIZE', () => {
    expect(clampBoardSize(999999, DEFAULT_BOARD_WIDTH)).toBe(BOARD_MAX_SIZE);
  });

  it('rounds a fractional in-range value', () => {
    expect(clampBoardSize(1234.6, DEFAULT_BOARD_WIDTH)).toBe(1235);
  });

  it('passes through an in-range integer unchanged', () => {
    expect(clampBoardSize(2000, DEFAULT_BOARD_WIDTH)).toBe(2000);
  });

  it('falls back when given NaN or Infinity', () => {
    expect(clampBoardSize(NaN, 1500)).toBe(1500);
    expect(clampBoardSize(Infinity, 1500)).toBe(1500);
    expect(clampBoardSize(-Infinity, 1500)).toBe(1500);
  });
});

describe('createNewBoard', () => {
  it('creates a board with default dimensions, empty items, and expand mode', () => {
    const board = createNewBoard();
    expect(board.items).toEqual([]);
    expect(board.width).toBe(DEFAULT_BOARD_WIDTH);
    expect(board.height).toBe(DEFAULT_BOARD_HEIGHT);
    expect(board.backgroundMode).toBe('expand');
    expect(typeof board.id).toBe('string');
  });

  it('clamps out-of-range requested dimensions', () => {
    const board = createNewBoard(1, 999999);
    expect(board.width).toBe(BOARD_MIN_SIZE);
    expect(board.height).toBe(BOARD_MAX_SIZE);
  });
});

describe('isValidBoard', () => {
  const validBoard: Board = {
    id: 'board_1',
    items: [],
    backgroundUrl: '',
  };

  it('accepts a minimal valid board', () => {
    expect(isValidBoard(validBoard)).toBe(true);
  });

  it('rejects null/undefined/primitives', () => {
    expect(isValidBoard(null)).toBe(false);
    expect(isValidBoard(undefined)).toBe(false);
    expect(isValidBoard('board')).toBe(false);
    expect(isValidBoard(42)).toBe(false);
  });

  it('rejects an object missing a string id', () => {
    expect(isValidBoard({ ...validBoard, id: 123 })).toBe(false);
    expect(isValidBoard({ items: [], backgroundUrl: '' })).toBe(false);
  });

  it('rejects an object missing a string backgroundUrl', () => {
    expect(isValidBoard({ ...validBoard, backgroundUrl: undefined })).toBe(false);
  });

  it('rejects an object whose items is not an array', () => {
    expect(isValidBoard({ ...validBoard, items: 'not-an-array' })).toBe(false);
    expect(isValidBoard({ ...validBoard, items: undefined })).toBe(false);
  });
});
