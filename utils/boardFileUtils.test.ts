import { describe, it, expect } from 'vitest';
import { serializeBoard, parseBoardFile, MAX_BOARD_NAME_LENGTH } from './boardFileUtils';
import type { Board } from '../types';

const sampleBoard: Board = {
  id: 'board_123',
  items: [],
  backgroundUrl: 'data:image/png;base64,abc',
};

describe('serializeBoard / parseBoardFile round trip', () => {
  it('round-trips a board through serialize then parse', () => {
    const json = serializeBoard(sampleBoard, 'My Board');
    const { name, board } = parseBoardFile(json);
    expect(name).toBe('My Board');
    expect(board).toEqual(sampleBoard);
  });

  it('trims and truncates an overly long name on serialize', () => {
    const longName = '  ' + 'x'.repeat(MAX_BOARD_NAME_LENGTH + 20) + '  ';
    const json = serializeBoard(sampleBoard, longName);
    const { name } = parseBoardFile(json);
    expect(name.length).toBe(MAX_BOARD_NAME_LENGTH);
    expect(name).toBe('x'.repeat(MAX_BOARD_NAME_LENGTH));
  });

  it('falls back to the default name when given a blank/whitespace-only name', () => {
    const json = serializeBoard(sampleBoard, '   ');
    const { name } = parseBoardFile(json);
    expect(name).toBe('Pizarra importada');
  });
});

describe('parseBoardFile error handling', () => {
  it('rejects text that is not valid JSON', () => {
    expect(() => parseBoardFile('not json at all')).toThrow('El archivo no es un JSON válido.');
  });

  it('rejects a JSON envelope with the wrong format tag', () => {
    const json = JSON.stringify({ format: 'something-else', version: 1, board: sampleBoard });
    expect(() => parseBoardFile(json)).toThrow('El archivo no es una pizarra de AntiCloud.');
  });

  it('rejects a JSON envelope with an incompatible version', () => {
    const json = JSON.stringify({ format: 'anticloud-board', version: 99, board: sampleBoard });
    expect(() => parseBoardFile(json)).toThrow('El archivo se creó con una versión incompatible de AntiCloud.');
  });

  it('rejects an envelope whose board payload is invalid', () => {
    const json = JSON.stringify({ format: 'anticloud-board', version: 1, board: { items: [] } });
    expect(() => parseBoardFile(json)).toThrow('La pizarra del archivo está dañada o incompleta.');
  });

  it('tolerates a bare Board JSON with no envelope', () => {
    const { name, board } = parseBoardFile(JSON.stringify(sampleBoard));
    expect(name).toBe('Pizarra importada');
    expect(board).toEqual(sampleBoard);
  });

  it('gives a specific error for a full .anticloud floppy-disk export', () => {
    const json = JSON.stringify({ boards: [sampleBoard] });
    expect(() => parseBoardFile(json)).toThrow(/disquete completo/);
  });

  it('rejects arbitrary unrelated JSON', () => {
    expect(() => parseBoardFile(JSON.stringify({ foo: 'bar' }))).toThrow('El archivo no es una pizarra de AntiCloud.');
  });

  it('rejects a JSON array', () => {
    expect(() => parseBoardFile(JSON.stringify([1, 2, 3]))).toThrow('El archivo no es una pizarra de AntiCloud.');
  });
});
