import { describe, it, expect, vi, afterEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useHistory } from './useHistory';
import type { Board } from '../types';

const mkBoards = (tag: string): Board[] => [
  { id: `board_${tag}`, items: [], backgroundUrl: tag },
];

// undo()/redo() debounce re-entrancy with a 50ms setTimeout; advance past it
// between operations so consecutive calls in a test don't get swallowed.
const releaseOperationLock = () => act(() => { vi.advanceTimersByTime(60); });

describe('useHistory', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('starts with nothing to undo or redo', () => {
    const { result } = renderHook(() => useHistory());
    expect(result.current.canUndo()).toBe(false);
    expect(result.current.canRedo()).toBe(false);
  });

  it('undo returns the snapshot pushed before the most recent edit', () => {
    vi.useFakeTimers();
    const { result } = renderHook(() => useHistory());
    const v1 = mkBoards('v1');
    const v2 = mkBoards('v2');

    act(() => { result.current.pushHistory(v1); });
    expect(result.current.canUndo()).toBe(true);
    expect(result.current.canRedo()).toBe(false);

    let undone: Board[] | null = null;
    act(() => { undone = result.current.undo(v2); });
    expect(undone).toEqual(v1);
    expect(result.current.canUndo()).toBe(false);
    expect(result.current.canRedo()).toBe(true);
  });

  it('redo replays the state that was undone away from', () => {
    vi.useFakeTimers();
    const { result } = renderHook(() => useHistory());
    const v1 = mkBoards('v1');
    const v2 = mkBoards('v2');

    act(() => { result.current.pushHistory(v1); });
    act(() => { result.current.undo(v2); });
    releaseOperationLock();

    let redone: Board[] | null = null;
    act(() => { redone = result.current.redo(); });
    expect(redone).toEqual(v2);
    expect(result.current.canRedo()).toBe(false);
    expect(result.current.canUndo()).toBe(true);
  });

  it('supports multiple undo steps back to the earliest snapshot', () => {
    vi.useFakeTimers();
    const { result } = renderHook(() => useHistory());
    const v1 = mkBoards('v1');
    const v2 = mkBoards('v2');
    const v3 = mkBoards('v3');

    act(() => { result.current.pushHistory(v1); });
    act(() => { result.current.pushHistory(v2); });

    let firstUndo: Board[] | null = null;
    act(() => { firstUndo = result.current.undo(v3); });
    expect(firstUndo).toEqual(v2);
    releaseOperationLock();

    let secondUndo: Board[] | null = null;
    act(() => { secondUndo = result.current.undo(firstUndo!); });
    expect(secondUndo).toEqual(v1);
    expect(result.current.canUndo()).toBe(false);
  });

  it('a fresh edit after undoing truncates the redo branch', () => {
    vi.useFakeTimers();
    const { result } = renderHook(() => useHistory());
    const v1 = mkBoards('v1');
    const v2 = mkBoards('v2');
    const vBranch = mkBoards('branch');

    act(() => { result.current.pushHistory(v1); });
    act(() => { result.current.undo(v2); });
    expect(result.current.canRedo()).toBe(true);
    releaseOperationLock();

    // A new edit is made instead of redoing: the abandoned "v2" future must
    // no longer be reachable via redo.
    act(() => { result.current.pushHistory(vBranch); });
    expect(result.current.canRedo()).toBe(false);
  });

  it('ignores a redo call with nothing to redo', () => {
    vi.useFakeTimers();
    const { result } = renderHook(() => useHistory());
    let redone: Board[] | null = 'sentinel' as unknown as Board[] | null;
    act(() => { redone = result.current.redo(); });
    expect(redone).toBeNull();
  });

  it('ignores an undo call while another operation is still locked', () => {
    vi.useFakeTimers();
    const { result } = renderHook(() => useHistory());
    const v1 = mkBoards('v1');
    const v2 = mkBoards('v2');

    act(() => { result.current.pushHistory(v1); });
    act(() => { result.current.undo(v2); });

    // Immediately calling undo again, before the 50ms re-entrancy lock
    // releases, must be a no-op rather than skipping past v1.
    let secondUndo: Board[] | null = 'sentinel' as unknown as Board[] | null;
    act(() => { secondUndo = result.current.undo(v1); });
    expect(secondUndo).toBeNull();
  });
});
