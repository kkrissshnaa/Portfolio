"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";

export interface MinesweeperAppProps {
  onPlaySound?: (kind: "click" | "flag" | "win" | "lose") => void;
  className?: string;
}

const GRID_ROWS = 9;
const GRID_COLS = 9;
const MINE_COUNT = 10;

type GameStatus = "idle" | "playing" | "won" | "lost";

interface CellState {
  isMine: boolean;
  isRevealed: boolean;
  isFlagged: boolean;
  isExploded: boolean;
  adjacentMines: number;
}

const NUMBER_COLORS: Record<number, string> = {
  1: "#0000FF",
  2: "#008000",
  3: "#FF0000",
  4: "#000080",
  5: "#800000",
  6: "#008080",
  7: "#000000",
  8: "#808080",
};

// Segment map [a, b, c, d, e, f, g]
const DIGIT_SEGMENTS: Record<string, [boolean, boolean, boolean, boolean, boolean, boolean, boolean]> = {
  "0": [true, true, true, true, true, true, false],
  "1": [false, true, true, false, false, false, false],
  "2": [true, true, false, true, true, false, true],
  "3": [true, true, true, true, false, false, true],
  "4": [false, true, true, false, false, true, true],
  "5": [true, false, true, true, false, true, true],
  "6": [true, false, true, true, true, true, true],
  "7": [true, true, true, false, false, false, false],
  "8": [true, true, true, true, true, true, true],
  "9": [true, true, true, true, false, true, true],
  "-": [false, false, false, false, false, false, true],
};

function SevenSegmentDigit({ char }: { char: string }) {
  const segs = DIGIT_SEGMENTS[char] ?? DIGIT_SEGMENTS["0"];
  const on = "#FF1E1E";
  const off = "#3A0000";

  return (
    <svg width="13" height="22" viewBox="0 0 13 22" aria-hidden="true">
      {/* a (top) */}
      <polygon points="2,1 11,1 9.5,3 3.5,3" fill={segs[0] ? on : off} />
      {/* b (top-right) */}
      <polygon points="11.5,1.5 11.5,10.5 9.5,9 9.5,3.2" fill={segs[1] ? on : off} />
      {/* c (bottom-right) */}
      <polygon points="11.5,11.5 11.5,20.5 9.5,18.8 9.5,13" fill={segs[2] ? on : off} />
      {/* d (bottom) */}
      <polygon points="3.5,19 9.5,19 11,21 2,21" fill={segs[3] ? on : off} />
      {/* e (bottom-left) */}
      <polygon points="1.5,11.5 3.5,13 3.5,18.8 1.5,20.5" fill={segs[4] ? on : off} />
      {/* f (top-left) */}
      <polygon points="1.5,1.5 3.5,3.2 3.5,9 1.5,10.5" fill={segs[5] ? on : off} />
      {/* g (middle) */}
      <polygon points="2.5,11 4,9.7 9,9.7 10.5,11 9,12.3 4,12.3" fill={segs[6] ? on : off} />
    </svg>
  );
}

function SevenSegmentCounter({ value, label }: { value: number; label: string }) {
  const clamped = Math.max(-99, Math.min(999, value));
  const formatted =
    clamped < 0
      ? `-${String(Math.abs(clamped)).padStart(2, "0")}`
      : String(clamped).padStart(3, "0");

  return (
    <div
      aria-label={`${label}: ${clamped}`}
      className="flex items-center gap-[2px] border-t border-l border-[#808080] border-r border-b border-r-white border-b-white bg-black px-1.5 py-1"
    >
      {formatted.split("").map((ch, idx) => (
        <SevenSegmentDigit key={idx} char={ch} />
      ))}
    </div>
  );
}

function createEmptyBoard(): CellState[][] {
  return Array.from({ length: GRID_ROWS }, () =>
    Array.from({ length: GRID_COLS }, () => ({
      isMine: false,
      isRevealed: false,
      isFlagged: false,
      isExploded: false,
      adjacentMines: 0,
    }))
  );
}

function cloneBoard(board: CellState[][]): CellState[][] {
  return board.map((row) => row.map((cell) => ({ ...cell })));
}

function getNeighbors(r: number, c: number): Array<[number, number]> {
  const neighbors: Array<[number, number]> = [];
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      if (dr === 0 && dc === 0) continue;
      const nr = r + dr;
      const nc = c + dc;
      if (nr >= 0 && nr < GRID_ROWS && nc >= 0 && nc < GRID_COLS) {
        neighbors.push([nr, nc]);
      }
    }
  }
  return neighbors;
}

function populateMines(
  board: CellState[][],
  safeRow: number,
  safeCol: number
): CellState[][] {
  const next = cloneBoard(board);
  const candidates: Array<[number, number]> = [];

  for (let r = 0; r < GRID_ROWS; r++) {
    for (let c = 0; c < GRID_COLS; c++) {
      // Keep the 3x3 zone around the first click mine-free for a clean opening cascade.
      if (Math.abs(r - safeRow) <= 1 && Math.abs(c - safeCol) <= 1) continue;
      candidates.push([r, c]);
    }
  }

  for (let i = candidates.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [candidates[i], candidates[j]] = [candidates[j], candidates[i]];
  }

  for (let i = 0; i < MINE_COUNT; i++) {
    const [mr, mc] = candidates[i];
    next[mr][mc].isMine = true;
  }

  for (let r = 0; r < GRID_ROWS; r++) {
    for (let c = 0; c < GRID_COLS; c++) {
      if (next[r][c].isMine) continue;
      let count = 0;
      for (const [nr, nc] of getNeighbors(r, c)) {
        if (next[nr][nc].isMine) count++;
      }
      next[r][c].adjacentMines = count;
    }
  }

  return next;
}

function floodReveal(
  board: CellState[][],
  startRow: number,
  startCol: number
): CellState[][] {
  const next = cloneBoard(board);
  const queue: Array<[number, number]> = [[startRow, startCol]];

  while (queue.length > 0) {
    const [r, c] = queue.shift()!;
    const cell = next[r][c];
    if (cell.isRevealed || cell.isFlagged || cell.isMine) continue;

    cell.isRevealed = true;
    if (cell.adjacentMines === 0) {
      for (const [nr, nc] of getNeighbors(r, c)) {
        if (!next[nr][nc].isRevealed && !next[nr][nc].isFlagged) {
          queue.push([nr, nc]);
        }
      }
    }
  }

  return next;
}

function checkWin(board: CellState[][]): boolean {
  let revealedSafe = 0;
  for (let r = 0; r < GRID_ROWS; r++) {
    for (let c = 0; c < GRID_COLS; c++) {
      if (!board[r][c].isMine && board[r][c].isRevealed) {
        revealedSafe++;
      }
    }
  }
  return revealedSafe === GRID_ROWS * GRID_COLS - MINE_COUNT;
}

/**
 * Classic Windows XP 9x9 (10 mines) Minesweeper mini-app.
 */
export function MinesweeperApp({
  onPlaySound,
  className = "",
}: MinesweeperAppProps) {
  const [board, setBoard] = useState<CellState[][]>(() => createEmptyBoard());
  const [status, setStatus] = useState<GameStatus>("idle");
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [flagMode, setFlagMode] = useState(false);
  const [isPressingTile, setIsPressingTile] = useState(false);

  useEffect(() => {
    if (status !== "playing") return;
    const intervalId = window.setInterval(() => {
      setElapsedSeconds((prev) => (prev < 999 ? prev + 1 : 999));
    }, 1000);
    return () => window.clearInterval(intervalId);
  }, [status]);

  useEffect(() => {
    const releasePress = () => setIsPressingTile(false);
    window.addEventListener("pointerup", releasePress);
    window.addEventListener("pointercancel", releasePress);
    return () => {
      window.removeEventListener("pointerup", releasePress);
      window.removeEventListener("pointercancel", releasePress);
    };
  }, []);

  const flagCount = board.reduce(
    (sum, row) => sum + row.filter((c) => c.isFlagged).length,
    0
  );
  const remainingMines = MINE_COUNT - flagCount;

  const resetGame = () => {
    setBoard(createEmptyBoard());
    setStatus("idle");
    setElapsedSeconds(0);
    setIsPressingTile(false);
    onPlaySound?.("click");
  };

  const toggleFlagAt = (r: number, c: number) => {
    if (status === "won" || status === "lost") return;
    const target = board[r][c];
    if (target.isRevealed) return;

    const next = cloneBoard(board);
    next[r][c].isFlagged = !next[r][c].isFlagged;
    setBoard(next);
    onPlaySound?.("flag");
  };

  const triggerLoss = (workingBoard: CellState[][], hitRow: number, hitCol: number) => {
    const lostBoard = cloneBoard(workingBoard);
    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        if (lostBoard[r][c].isMine && !lostBoard[r][c].isFlagged) {
          lostBoard[r][c].isRevealed = true;
        }
      }
    }
    lostBoard[hitRow][hitCol].isExploded = true;
    setBoard(lostBoard);
    setStatus("lost");
    onPlaySound?.("lose");
  };

  const triggerWin = (workingBoard: CellState[][]) => {
    const wonBoard = cloneBoard(workingBoard);
    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        if (wonBoard[r][c].isMine) {
          wonBoard[r][c].isFlagged = true;
        }
      }
    }
    setBoard(wonBoard);
    setStatus("won");
    onPlaySound?.("win");
  };

  const revealAt = (r: number, c: number) => {
    if (status === "won" || status === "lost") return;

    let workingBoard = board;
    if (status === "idle") {
      workingBoard = populateMines(board, r, c);
      setStatus("playing");
    }

    const cell = workingBoard[r][c];
    if (cell.isRevealed || cell.isFlagged) return;

    if (cell.isMine) {
      triggerLoss(workingBoard, r, c);
      return;
    }

    const revealedBoard = floodReveal(workingBoard, r, c);
    if (checkWin(revealedBoard)) {
      triggerWin(revealedBoard);
    } else {
      setBoard(revealedBoard);
      onPlaySound?.("click");
    }
  };

  const handleTileClick = (r: number, c: number) => {
    if (status === "won" || status === "lost") return;
    if (flagMode) {
      toggleFlagAt(r, c);
    } else {
      revealAt(r, c);
    }
  };

  // Classic XP chord reveal when double-clicking a satisfied numbered tile.
  const handleTileDoubleClick = (r: number, c: number) => {
    if (status !== "playing") return;
    const cell = board[r][c];
    if (!cell.isRevealed || cell.adjacentMines === 0) return;

    const neighbors = getNeighbors(r, c);
    const adjFlags = neighbors.filter(([nr, nc]) => board[nr][nc].isFlagged).length;
    if (adjFlags !== cell.adjacentMines) return;

    let working = cloneBoard(board);
    for (const [nr, nc] of neighbors) {
      const nCell = working[nr][nc];
      if (nCell.isRevealed || nCell.isFlagged) continue;
      if (nCell.isMine) {
        triggerLoss(working, nr, nc);
        return;
      }
      working = floodReveal(working, nr, nc);
    }

    if (checkWin(working)) {
      triggerWin(working);
    } else {
      setBoard(working);
      onPlaySound?.("click");
    }
  };

  const smileyFace =
    status === "won"
      ? "😎"
      : status === "lost"
      ? "😵"
      : isPressingTile
      ? "😮"
      : "🙂";

  return (
    <div
      style={{ fontFamily: "Tahoma, 'Segoe UI', sans-serif" }}
      className={`flex h-full w-full flex-col items-center justify-center overflow-auto bg-[#ECE9D8] p-2.5 select-none ${className}`.trim()}
    >
      {/* Classic Raised Silver Outer Frame */}
      <div className="border-t-2 border-l-2 border-white border-r-2 border-b-2 border-r-[#808080] border-b-[#808080] bg-[#C0C0C0] p-2 shadow-sm">
        {/* Top Recessed Header: Mine Counter | Smiley | Timer */}
        <div className="mb-2 flex items-center justify-between border-t-2 border-l-2 border-[#808080] border-r-2 border-b-2 border-r-white border-b-white bg-[#C0C0C0] px-2 py-1.5">
          <SevenSegmentCounter value={remainingMines} label="Remaining mines" />

          <button
            type="button"
            onClick={resetGame}
            title="New Game"
            aria-label="Reset Minesweeper"
            className="flex h-8 w-8 items-center justify-center border-t-2 border-l-2 border-white border-r-2 border-b-2 border-r-[#808080] border-b-[#808080] bg-[#C0C0C0] text-[18px] leading-none active:border-t-[#808080] active:border-l-[#808080] active:border-r-white active:border-b-white cursor-pointer"
          >
            {smileyFace}
          </button>

          <SevenSegmentCounter value={elapsedSeconds} label="Elapsed seconds" />
        </div>

        {/* Mode & Status Strip */}
        <div className="mb-2 flex items-center justify-between gap-2 text-[11px] text-[#222222]">
          <div className="flex items-center gap-1.5">
            <Image
              src="/assets/icons/essential/Gamepad.png"
              alt=""
              width={16}
              height={16}
              unoptimized
              draggable={false}
              className="pixelated h-4 w-4 shrink-0 object-contain"
            />
            <button
              type="button"
              onClick={() => setFlagMode((prev) => !prev)}
              aria-pressed={flagMode}
              className={`flex items-center gap-1 rounded-[2px] border px-2 py-0.5 text-[10.5px] font-semibold cursor-pointer ${
                flagMode
                  ? "border-[#808080] bg-[#DFDFDF] shadow-[inset_1px_1px_2px_rgba(0,0,0,0.2)]"
                  : "border-t-white border-l-white border-r-[#808080] border-b-[#808080] bg-[#D4D0C8] hover:bg-[#DFDCD5]"
              }`}
            >
              <span>🚩</span>
              <span>{flagMode ? "Flag Mode: ON" : "Flag Mode: OFF"}</span>
            </button>
          </div>

          {status === "won" ? (
            <div
              role="status"
              className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#2D8A3E] bg-[#E3F8E7] px-1.5 py-0.5 text-[#165C1C]"
            >
              <Image
                src="/assets/icons/essential/Trophy.png"
                alt=""
                width={16}
                height={16}
                unoptimized
                draggable={false}
                className="pixelated h-4 w-4 shrink-0 object-contain"
              />
              <span className="font-pixel-high text-[16px] leading-none font-bold">
                Cleared in {elapsedSeconds}s!
              </span>
            </div>
          ) : status === "lost" ? (
            <div
              role="status"
              className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#C9302C] bg-[#FFE8E8] px-1.5 py-0.5 text-[#9E1414]"
            >
              <Image
                src="/assets/icons/essential/Skull.png"
                alt=""
                width={16}
                height={16}
                unoptimized
                draggable={false}
                className="pixelated h-4 w-4 shrink-0 object-contain"
              />
              <span className="font-pixel-high text-[16px] leading-none font-bold">
                Game Over
              </span>
            </div>
          ) : (
            <span className="font-semibold text-[#333333]">
              9×9 · 10 Mines
            </span>
          )}
        </div>

        {/* 9x9 Recessed Grid */}
        <div
          role="grid"
          aria-label="Minesweeper 9 by 9 grid"
          className="grid grid-cols-9 border-t-[3px] border-l-[3px] border-[#808080] border-r-[3px] border-b-[3px] border-r-white border-b-white bg-[#C0C0C0]"
        >
          {board.map((row, r) =>
            row.map((cell, c) => {
              const wrongFlag =
                status === "lost" && cell.isFlagged && !cell.isMine;

              if (!cell.isRevealed && !wrongFlag) {
                return (
                  <button
                    key={`${r}-${c}`}
                    type="button"
                    aria-label={`Row ${r + 1} Column ${c + 1}${
                      cell.isFlagged ? ", flagged" : ""
                    }`}
                    onPointerDown={(e) => {
                      if (e.button === 0 && !cell.isFlagged && status !== "won" && status !== "lost") {
                        setIsPressingTile(true);
                      }
                    }}
                    onClick={() => handleTileClick(r, c)}
                    onContextMenu={(e) => {
                      e.preventDefault();
                      toggleFlagAt(r, c);
                    }}
                    className="flex h-[26px] w-[26px] items-center justify-center border-t-2 border-l-2 border-white border-r-2 border-b-2 border-r-[#7B7B7B] border-b-[#7B7B7B] bg-[#C0C0C0] p-0 hover:bg-[#CACACA] active:border-[#808080] cursor-pointer"
                  >
                    {cell.isFlagged && (
                      <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
                        <rect x="7.5" y="3" width="1.5" height="9.5" fill="#111111" />
                        <rect x="4.5" y="12" width="7.5" height="1.8" fill="#111111" />
                        <path d="M8.5 3L3 5.4L8.5 7.8V3Z" fill="#E52521" />
                      </svg>
                    )}
                  </button>
                );
              }

              return (
                <div
                  key={`${r}-${c}`}
                  onDoubleClick={() => handleTileDoubleClick(r, c)}
                  className={`flex h-[26px] w-[26px] items-center justify-center border-t border-l border-[#808080] text-[13px] font-extrabold leading-none ${
                    cell.isExploded ? "bg-[#FF0000]" : "bg-[#C0C0C0]"
                  }`}
                >
                  {wrongFlag ? (
                    <svg width="15" height="15" viewBox="0 0 16 16" aria-label="Wrong flag">
                      <circle cx="8" cy="8" r="3.4" fill="#1B1B1B" />
                      <path
                        d="M3 3L13 13M13 3L3 13"
                        stroke="#FF0000"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                  ) : cell.isMine ? (
                    <svg width="15" height="15" viewBox="0 0 16 16" aria-label="Mine">
                      <circle cx="8" cy="8" r="3.6" fill="#111111" />
                      <path
                        d="M8 2V14M2 8H14M3.8 3.8L12.2 12.2M12.2 3.8L3.8 12.2"
                        stroke="#111111"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                      />
                      <circle cx="6.7" cy="6.7" r="1" fill="#FFFFFF" />
                    </svg>
                  ) : cell.adjacentMines > 0 ? (
                    <span
                      style={{
                        color: NUMBER_COLORS[cell.adjacentMines] ?? "#000000",
                      }}
                    >
                      {cell.adjacentMines}
                    </span>
                  ) : null}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

export default MinesweeperApp;
