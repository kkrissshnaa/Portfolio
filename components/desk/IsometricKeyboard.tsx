"use client";

import React, { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";

export interface IsometricKeyboardProps {
  onVirtualKey?: (keyLabel: string, code: string) => void;
  onKeySound?: (code: string) => void;
  className?: string;
}

type KeyVariant =
  | "alpha"
  | "mod"
  | "accent-esc"
  | "accent-enter"
  | "accent-space"
  | "accent-nav";

interface KeyDef {
  code: string;
  label: string;
  subLabel?: string;
  width: number;
  variant: KeyVariant;
}

interface Palette {
  top: string;
  topPressed: string;
  topRim: string;
  front: string;
  left: string;
  right: string;
  text: string;
  textPressed: string;
  glow: string;
}

const PALETTES: Record<KeyVariant, Palette> = {
  alpha: {
    top: "#efe7d6",
    topPressed: "#fff6e5",
    topRim: "#faf4e8",
    front: "#c7bca5",
    left: "#dfd5c0",
    right: "#a59982",
    text: "#2a2334",
    textPressed: "#17121f",
    glow: "#fbbf24",
  },
  mod: {
    top: "#3f394d",
    topPressed: "#524a64",
    topRim: "#554d66",
    front: "#292434",
    left: "#4c445c",
    right: "#1b1724",
    text: "#ded7eb",
    textPressed: "#ffffff",
    glow: "#38bdf8",
  },
  "accent-esc": {
    top: "#e86838",
    topPressed: "#ff7e4d",
    topRim: "#f6875d",
    front: "#b5471f",
    left: "#eb784c",
    right: "#8c3212",
    text: "#fff7ed",
    textPressed: "#ffffff",
    glow: "#fb923c",
  },
  "accent-enter": {
    top: "#e59a2d",
    topPressed: "#f7b148",
    topRim: "#f2b455",
    front: "#b87416",
    left: "#ebaa46",
    right: "#8c540b",
    text: "#231706",
    textPressed: "#140c02",
    glow: "#fbbf24",
  },
  "accent-space": {
    top: "#2c7b79",
    topPressed: "#389996",
    topRim: "#3f9694",
    front: "#1d5756",
    left: "#348986",
    right: "#133d3c",
    text: "#d9faf8",
    textPressed: "#ffffff",
    glow: "#2dd4bf",
  },
  "accent-nav": {
    top: "#4e465f",
    topPressed: "#655b7a",
    topRim: "#655c7a",
    front: "#332d40",
    left: "#5b526e",
    right: "#221e2c",
    text: "#f7d49e",
    textPressed: "#ffe8c2",
    glow: "#fbbf24",
  },
};

const KEY_ROWS: KeyDef[][] = [
  [
    { code: "Escape", label: "ESC", width: 1, variant: "accent-esc" },
    { code: "Digit1", label: "1", subLabel: "!", width: 1, variant: "alpha" },
    { code: "Digit2", label: "2", subLabel: "@", width: 1, variant: "alpha" },
    { code: "Digit3", label: "3", subLabel: "#", width: 1, variant: "alpha" },
    { code: "Digit4", label: "4", subLabel: "$", width: 1, variant: "alpha" },
    { code: "Digit5", label: "5", subLabel: "%", width: 1, variant: "alpha" },
    { code: "Digit6", label: "6", subLabel: "^", width: 1, variant: "alpha" },
    { code: "Digit7", label: "7", subLabel: "&", width: 1, variant: "alpha" },
    { code: "Digit8", label: "8", subLabel: "*", width: 1, variant: "alpha" },
    { code: "Digit9", label: "9", subLabel: "(", width: 1, variant: "alpha" },
    { code: "Digit0", label: "0", subLabel: ")", width: 1, variant: "alpha" },
    { code: "Minus", label: "-", subLabel: "_", width: 1, variant: "alpha" },
    { code: "Equal", label: "=", subLabel: "+", width: 1, variant: "alpha" },
    { code: "Backspace", label: "BKSP", width: 2, variant: "mod" },
    { code: "Delete", label: "DEL", width: 1, variant: "accent-nav" },
  ],
  [
    { code: "Tab", label: "TAB", width: 1.5, variant: "mod" },
    { code: "KeyQ", label: "Q", width: 1, variant: "alpha" },
    { code: "KeyW", label: "W", width: 1, variant: "alpha" },
    { code: "KeyE", label: "E", width: 1, variant: "alpha" },
    { code: "KeyR", label: "R", width: 1, variant: "alpha" },
    { code: "KeyT", label: "T", width: 1, variant: "alpha" },
    { code: "KeyY", label: "Y", width: 1, variant: "alpha" },
    { code: "KeyU", label: "U", width: 1, variant: "alpha" },
    { code: "KeyI", label: "I", width: 1, variant: "alpha" },
    { code: "KeyO", label: "O", width: 1, variant: "alpha" },
    { code: "KeyP", label: "P", width: 1, variant: "alpha" },
    { code: "BracketLeft", label: "[", subLabel: "{", width: 1, variant: "alpha" },
    { code: "BracketRight", label: "]", subLabel: "}", width: 1, variant: "alpha" },
    { code: "Backslash", label: "\\", subLabel: "|", width: 1.5, variant: "mod" },
    { code: "PageUp", label: "PGUP", width: 1, variant: "accent-nav" },
  ],
  [
    { code: "CapsLock", label: "CAPS", width: 1.75, variant: "mod" },
    { code: "KeyA", label: "A", width: 1, variant: "alpha" },
    { code: "KeyS", label: "S", width: 1, variant: "alpha" },
    { code: "KeyD", label: "D", width: 1, variant: "alpha" },
    { code: "KeyF", label: "F", width: 1, variant: "alpha" },
    { code: "KeyG", label: "G", width: 1, variant: "alpha" },
    { code: "KeyH", label: "H", width: 1, variant: "alpha" },
    { code: "KeyJ", label: "J", width: 1, variant: "alpha" },
    { code: "KeyK", label: "K", width: 1, variant: "alpha" },
    { code: "KeyL", label: "L", width: 1, variant: "alpha" },
    { code: "Semicolon", label: ";", subLabel: ":", width: 1, variant: "alpha" },
    { code: "Quote", label: "'", subLabel: "\"", width: 1, variant: "alpha" },
    { code: "Enter", label: "ENTER", width: 2.25, variant: "accent-enter" },
    { code: "PageDown", label: "PGDN", width: 1, variant: "accent-nav" },
  ],
  [
    { code: "ShiftLeft", label: "LSHIFT", width: 2.25, variant: "mod" },
    { code: "KeyZ", label: "Z", width: 1, variant: "alpha" },
    { code: "KeyX", label: "X", width: 1, variant: "alpha" },
    { code: "KeyC", label: "C", width: 1, variant: "alpha" },
    { code: "KeyV", label: "V", width: 1, variant: "alpha" },
    { code: "KeyB", label: "B", width: 1, variant: "alpha" },
    { code: "KeyN", label: "N", width: 1, variant: "alpha" },
    { code: "KeyM", label: "M", width: 1, variant: "alpha" },
    { code: "Comma", label: ",", subLabel: "<", width: 1, variant: "alpha" },
    { code: "Period", label: ".", subLabel: ">", width: 1, variant: "alpha" },
    { code: "Slash", label: "/", subLabel: "?", width: 1, variant: "alpha" },
    { code: "ShiftRight", label: "RSHIFT", width: 1.75, variant: "mod" },
    { code: "ArrowUp", label: "↑", width: 1, variant: "accent-nav" },
    { code: "End", label: "END", width: 1, variant: "accent-nav" },
  ],
  [
    { code: "ControlLeft", label: "CTRL", width: 1.25, variant: "mod" },
    { code: "MetaLeft", label: "WIN", width: 1.25, variant: "mod" },
    { code: "AltLeft", label: "ALT", width: 1.25, variant: "mod" },
    { code: "Space", label: "SPACE", width: 6.25, variant: "accent-space" },
    { code: "AltRight", label: "ALT", width: 1, variant: "mod" },
    { code: "Fn", label: "FN", width: 1, variant: "accent-nav" },
    { code: "ControlRight", label: "CTRL", width: 1, variant: "mod" },
    { code: "ArrowLeft", label: "←", width: 1, variant: "accent-nav" },
    { code: "ArrowDown", label: "↓", width: 1, variant: "accent-nav" },
    { code: "ArrowRight", label: "→", width: 1, variant: "accent-nav" },
  ],
];

const CODE_ALIASES: Record<string, string> = {
  NumpadEnter: "Enter",
  MetaRight: "MetaLeft",
  OSLeft: "MetaLeft",
  OSRight: "MetaLeft",
  ContextMenu: "Fn",
};

const TOTAL_COLS = 16;
const TOTAL_ROWS = 5;
const CENTER_X = 340;

interface Pt {
  x: number;
  y: number;
}

/** Projects a normalized keyboard coordinate into trapezoidal 2.5D isometric space. */
function projectKb(colUnits: number, rowUnits: number, z: number): Pt {
  const t = rowUnits / TOTAL_ROWS;
  const halfWidth = 278 + 25 * t;
  const colNorm = colUnits / TOTAL_COLS - 0.5;
  return {
    x: CENTER_X + colNorm * 2 * halfWidth,
    y: 52 + t * 124 - z,
  };
}

function pts(points: Pt[]): string {
  return points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
}

function resolveCode(code: string): string {
  return CODE_ALIASES[code] ?? code;
}

interface PositionedKey {
  def: KeyDef;
  row: number;
  colStart: number;
  colEnd: number;
}

function buildKeyPositions(): PositionedKey[] {
  const items: PositionedKey[] = [];
  KEY_ROWS.forEach((rowKeys, rowIdx) => {
    let cursor = 0;
    for (const def of rowKeys) {
      items.push({
        def,
        row: rowIdx,
        colStart: cursor,
        colEnd: cursor + def.width,
      });
      cursor += def.width;
    }
  });
  return items;
}

/**
 * Interactive 65% QWERTY isometric 2D mechanical keyboard with 3D-extruded
 * keycaps, real-time physical key tracking, clickable virtual keys, and an
 * integrated indie LED key-status badge.
 */
export function IsometricKeyboard({
  onVirtualKey,
  onKeySound,
  className = "",
}: IsometricKeyboardProps) {
  const [physicalHeld, setPhysicalHeld] = useState<string[]>([]);
  const [virtualHeld, setVirtualHeld] = useState<string[]>([]);
  const [lastKeyLabel, setLastKeyLabel] = useState<string | null>(null);
  const [capsActive, setCapsActive] = useState(false);
  const uid = useId().replace(/:/g, "");
  const caseTopId = `kbCaseTop-${uid}`;
  const caseFrontId = `kbCaseFront-${uid}`;
  const plateId = `kbPlate-${uid}`;
  const glowId = `kbKeyGlow-${uid}`;

  const releaseTimersRef = useRef<Map<string, number>>(new Map());

  const positionedKeys = useMemo(() => buildKeyPositions(), []);
  const labelByCode = useMemo(() => {
    const map = new Map<string, string>();
    for (const item of positionedKeys) {
      map.set(item.def.code, item.def.label);
    }
    return map;
  }, [positionedKeys]);

  useEffect(() => {
    const timers = releaseTimersRef.current;

    const handleKeyDown = (e: KeyboardEvent) => {
      const mapped = resolveCode(e.code);
      if (e.getModifierState) {
        setCapsActive(e.getModifierState("CapsLock"));
      }
      if (!labelByCode.has(mapped)) return;

      const display = labelByCode.get(mapped) ?? mapped;
      setLastKeyLabel(display);

      if (!e.repeat) {
        onKeySound?.(mapped);
      }

      setPhysicalHeld((prev) => (prev.includes(mapped) ? prev : [...prev, mapped]));
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      const mapped = resolveCode(e.code);
      if (e.getModifierState) {
        setCapsActive(e.getModifierState("CapsLock"));
      }
      setPhysicalHeld((prev) => (prev.includes(mapped) ? prev.filter((c) => c !== mapped) : prev));
    };

    const clearHeld = () => {
      setPhysicalHeld([]);
      setVirtualHeld([]);
    };

    const handleVisibility = () => {
      if (document.hidden) clearHeld();
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    window.addEventListener("blur", clearHeld);
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      window.removeEventListener("blur", clearHeld);
      document.removeEventListener("visibilitychange", handleVisibility);
      timers.forEach((id) => window.clearTimeout(id));
      timers.clear();
    };
  }, [labelByCode, onKeySound]);

  const scheduleVirtualRelease = useCallback((code: string, delayMs: number) => {
    const existing = releaseTimersRef.current.get(code);
    if (existing !== undefined) window.clearTimeout(existing);

    const timerId = window.setTimeout(() => {
      releaseTimersRef.current.delete(code);
      setVirtualHeld((prev) => prev.filter((c) => c !== code));
    }, delayMs);

    releaseTimersRef.current.set(code, timerId);
  }, []);

  const handleKeyPointerDown = useCallback(
    (e: React.PointerEvent<SVGGElement>, def: KeyDef) => {
      e.preventDefault();
      e.stopPropagation();

      if (def.code === "CapsLock") {
        setCapsActive((prev) => !prev);
      }

      setLastKeyLabel(def.label);
      setVirtualHeld((prev) => (prev.includes(def.code) ? prev : [...prev, def.code]));
      onKeySound?.(def.code);
      onVirtualKey?.(def.label, def.code);
      scheduleVirtualRelease(def.code, 150);
    },
    [onKeySound, onVirtualKey, scheduleVirtualRelease]
  );

  const handleKeyPointerRelease = useCallback(
    (code: string) => {
      scheduleVirtualRelease(code, 95);
    },
    [scheduleVirtualRelease]
  );

  const activeSet = useMemo(() => {
    const set = new Set<string>(physicalHeld);
    for (const c of virtualHeld) set.add(c);
    return set;
  }, [physicalHeld, virtualHeld]);

  const activeLabels = useMemo(() => {
    return Array.from(activeSet).map((code) => labelByCode.get(code) ?? code);
  }, [activeSet, labelByCode]);

  const statusText = useMemo(() => {
    if (activeLabels.length > 0) {
      const joined = activeLabels.slice(0, 3).join(" + ");
      return activeLabels.length > 3 ? `${joined} +${activeLabels.length - 3}` : joined;
    }
    if (lastKeyLabel) return `LAST: ${lastKeyLabel}`;
    return "READY // 65%";
  }, [activeLabels, lastKeyLabel]);

  // Chassis geometry corners in 2.5D trapezoid space
  const caseTL = projectKb(-0.72, -1.02, 10);
  const caseTR = projectKb(16.72, -1.02, 10);
  const caseBR = projectKb(16.72, 5.34, 8);
  const caseBL = projectKb(-0.72, 5.34, 8);

  const frontLipBL = projectKb(-0.72, 5.34, -14);
  const frontLipBR = projectKb(16.72, 5.34, -14);
  const frontBaseBL = projectKb(-0.62, 5.38, -20);
  const frontBaseBR = projectKb(16.62, 5.38, -20);
  const backWallTL = projectKb(-0.65, -1.02, -8);
  const backWallTR = projectKb(16.65, -1.02, -8);

  const plateTL = projectKb(-0.18, -0.14, 1.5);
  const plateTR = projectKb(16.18, -0.14, 1.5);
  const plateBR = projectKb(16.18, 5.12, 1.5);
  const plateBL = projectKb(-0.18, 5.12, 1.5);

  const isAnyPressed = activeLabels.length > 0;

  return (
    <div
      className={`relative select-none ${className}`}
      role="group"
      aria-label="Interactive isometric 65% mechanical keyboard"
    >
      <svg
        viewBox="0 0 680 228"
        className="w-full h-auto overflow-visible drop-shadow-[0_14px_18px_rgba(7,5,14,0.65)]"
      >
        <defs>
          <linearGradient id={caseTopId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#383047" />
            <stop offset="55%" stopColor="#272133" />
            <stop offset="100%" stopColor="#1e1928" />
          </linearGradient>
          <linearGradient id={caseFrontId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2b2437" />
            <stop offset="100%" stopColor="#16121e" />
          </linearGradient>
          <linearGradient id={plateId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#110e18" />
            <stop offset="100%" stopColor="#171320" />
          </linearGradient>
          <filter id={glowId} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="2.6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Braided USB-C Cable */}
        <path
          d="M 190 14 C 182 -6, 198 -16, 218 -26"
          fill="none"
          stroke="#1b1625"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <path
          d="M 190 14 C 182 -6, 198 -16, 218 -26"
          fill="none"
          stroke="#594d70"
          strokeWidth="3"
          strokeDasharray="4 4"
          strokeLinecap="round"
        />
        <rect x="181" y="9" width="18" height="7" rx="2" fill="#2e273b" stroke="#110e18" strokeWidth="1.2" />

        {/* Desk Contact Shadow */}
        <polygon
          points={`${frontBaseBL.x - 10},${frontBaseBL.y + 8} ${frontBaseBR.x + 12},${frontBaseBR.y + 8} ${caseTR.x + 14},${caseTR.y + 20} ${caseTL.x - 12},${caseTL.y + 20}`}
          fill="#08060e"
          opacity="0.62"
        />

        {/* Extruded Left & Right Side Chassis Walls */}
        <polygon
          points={pts([caseTL, caseBL, frontLipBL, backWallTL])}
          fill="#2d263b"
          stroke="#110e18"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <polygon
          points={pts([caseTR, backWallTR, frontLipBR, caseBR])}
          fill="#181321"
          stroke="#110e18"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />

        {/* Extruded Front Chassis Lip + Lower Chamfer */}
        <polygon
          points={pts([caseBL, caseBR, frontLipBR, frontLipBL])}
          fill={`url(#${caseFrontId})`}
          stroke="#110e18"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <polygon
          points={pts([frontLipBL, frontLipBR, frontBaseBR, frontBaseBL])}
          fill="#100d17"
          stroke="#09070d"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />

        {/* Subtle warm front accent trim line */}
        <line
          x1={caseBL.x + 18}
          y1={caseBL.y + 3}
          x2={caseBR.x - 18}
          y2={caseBR.y + 3}
          stroke="#e86838"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />

        {/* Keyboard Top Case Bezel */}
        <polygon
          points={pts([caseTL, caseTR, caseBR, caseBL])}
          fill={`url(#${caseTopId})`}
          stroke="#120e1b"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        {/* Top bezel warm rim highlight on left/top edge */}
        <polyline
          points={`${caseBL.x + 2},${caseBL.y - 1} ${caseTL.x + 2},${caseTL.y + 2} ${caseTR.x - 2},${caseTR.y + 2}`}
          fill="none"
          stroke="#6d5f86"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />

        {/* Upper Bezel Left Badge + Status LEDs */}
        <g transform="translate(64, 19)">
          <rect
            x="0"
            y="0"
            width="126"
            height="17"
            rx="3"
            fill="#171321"
            stroke="#3a324a"
            strokeWidth="1"
          />
          <circle cx="11" cy="8.5" r="2.3" fill="#34d399" />
          <circle
            cx="21"
            cy="8.5"
            r="2.3"
            fill={capsActive ? "#fbbf24" : "#3b344a"}
          />
          <circle
            cx="31"
            cy="8.5"
            r="2.3"
            fill={activeSet.has("Fn") ? "#2dd4bf" : "#3b344a"}
          />
          <text
            x="43"
            y="11.5"
            fill="#a79dbe"
            fontSize="7.5"
            fontWeight="700"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            letterSpacing="0.9"
          >
            K-65 INDIE
          </text>
        </g>

        {/* Upper Bezel Right Indie LED Key-Status Badge */}
        <g transform="translate(426, 18)">
          <rect
            x="0"
            y="0"
            width="190"
            height="19"
            rx="3.5"
            fill="#0b0e15"
            stroke={isAnyPressed ? "#fbbf24" : "#3b334b"}
            strokeWidth="1.1"
          />
          <circle
            cx="11"
            cy="9.5"
            r="2.6"
            fill={isAnyPressed ? "#fbbf24" : "#2dd4bf"}
          />
          <text
            x="21"
            y="12.6"
            fill={isAnyPressed ? "#fde68a" : "#7ee7df"}
            fontSize="8.2"
            fontWeight="700"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            letterSpacing="0.6"
          >
            {statusText}
          </text>
        </g>

        {/* Recessed Switch Plate */}
        <polygon
          points={pts([plateTL, plateTR, plateBR, plateBL])}
          fill={`url(#${plateId})`}
          stroke="#09070e"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />

        {/* Keycaps (rendered back-to-front for natural overlap) */}
        {positionedKeys.map(({ def, row, colStart, colEnd }) => {
          const isPressed = activeSet.has(def.code);
          const palette = PALETTES[def.variant];

          const gapX = 0.055;
          const gapY = 0.085;
          const c0 = colStart + gapX;
          const c1 = colEnd - gapX;
          const r0 = row + gapY;
          const r1 = row + 1 - gapY;

          const baseTL = projectKb(c0, r0, 1.5);
          const baseTR = projectKb(c1, r0, 1.5);
          const baseBR = projectKb(c1, r1, 1.5);
          const baseBL = projectKb(c0, r1, 1.5);

          const elevation = isPressed ? 2.5 : 8.6;
          const rawTL = projectKb(c0, r0, elevation);
          const rawTR = projectKb(c1, r0, elevation);
          const rawBR = projectKb(c1, r1, elevation);
          const rawBL = projectKb(c0, r1, elevation);

          // Asymmetric frustum taper (left rim light, deeper right side skirt)
          const topTL: Pt = { x: rawTL.x + 2.6, y: rawTL.y + 2.2 };
          const topTR: Pt = { x: rawTR.x - 4.0, y: rawTR.y + 2.2 };
          const topBR: Pt = { x: rawBR.x - 4.2, y: rawBR.y - 1.4 };
          const topBL: Pt = { x: rawBL.x + 2.8, y: rawBL.y - 1.4 };

          const cx = (topTL.x + topTR.x + topBR.x + topBL.x) / 4;
          const cy = (topTL.y + topTR.y + topBR.y + topBL.y) / 4;

          const isCompactText = def.label.length >= 4;
          const fontSize =
            def.label.length >= 5 ? 6.6 : isCompactText ? 7.2 : 9.4;

          return (
            <g
              key={def.code}
              className="cursor-pointer"
              onPointerDown={(e) => handleKeyPointerDown(e, def)}
              onPointerUp={() => handleKeyPointerRelease(def.code)}
              onPointerLeave={() => handleKeyPointerRelease(def.code)}
              onPointerCancel={() => handleKeyPointerRelease(def.code)}
              role="button"
              aria-label={`Key ${def.label}`}
              aria-pressed={isPressed}
            >
              {/* Under-key shadow */}
              <polygon
                points={pts([
                  { x: baseTL.x - 0.5, y: baseTL.y + 1 },
                  { x: baseTR.x + 1, y: baseTR.y + 1 },
                  { x: baseBR.x + 1.5, y: baseBR.y + (isPressed ? 1.2 : 2.5) },
                  { x: baseBL.x - 0.5, y: baseBL.y + (isPressed ? 1.2 : 2.5) },
                ])}
                fill="#050408"
                opacity={isPressed ? 0.92 : 0.72}
              />

              {/* Active LED under-glow on press */}
              {isPressed && (
                <polygon
                  points={pts([
                    { x: baseTL.x - 1.2, y: baseTL.y - 1.2 },
                    { x: baseTR.x + 1.2, y: baseTR.y - 1.2 },
                    { x: baseBR.x + 1.5, y: baseBR.y + 1.6 },
                    { x: baseBL.x - 1.5, y: baseBL.y + 1.6 },
                  ])}
                  fill={palette.glow}
                  opacity="0.72"
                  filter={`url(#${glowId})`}
                />
              )}

              {/* Left side skirt */}
              <polygon
                points={pts([baseTL, topTL, topBL, baseBL])}
                fill={palette.left}
                stroke="#14101c"
                strokeWidth="0.9"
                strokeLinejoin="round"
              />

              {/* Right side skirt */}
              <polygon
                points={pts([topTR, baseTR, baseBR, topBR])}
                fill={palette.right}
                stroke="#14101c"
                strokeWidth="0.9"
                strokeLinejoin="round"
              />

              {/* Front skirt */}
              <polygon
                points={pts([topBL, topBR, baseBR, baseBL])}
                fill={palette.front}
                stroke="#14101c"
                strokeWidth="0.95"
                strokeLinejoin="round"
              />

              {/* Keycap top face */}
              <polygon
                points={pts([topTL, topTR, topBR, topBL])}
                fill={isPressed ? palette.topPressed : palette.top}
                stroke={isPressed ? palette.glow : "#191423"}
                strokeWidth={isPressed ? 1.3 : 1}
                strokeLinejoin="round"
              />

              {/* Top-left inner keycap bevel shine */}
              <polyline
                points={`${topBL.x + 1.4},${topBL.y - 1.2} ${topTL.x + 1.4},${topTL.y + 1.2} ${topTR.x - 1.4},${topTR.y + 1.2}`}
                fill="none"
                stroke={palette.topRim}
                strokeOpacity={isPressed ? 0.8 : 0.5}
                strokeWidth="0.9"
              />

              {/* Spacebar center indie accent bar */}
              {def.code === "Space" && (
                <line
                  x1={cx - 32}
                  y1={cy + 0.5}
                  x2={cx + 32}
                  y2={cy + 0.5}
                  stroke={isPressed ? "#fef08a" : "#7ee7df"}
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  opacity={isPressed ? 0.95 : 0.72}
                />
              )}

              {/* Optional secondary shifted symbol */}
              {def.subLabel && (
                <text
                  x={topTL.x + 3.4}
                  y={topTL.y + 6.4}
                  fill={isPressed ? palette.textPressed : palette.text}
                  opacity="0.58"
                  fontSize="5.4"
                  fontWeight="700"
                  fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                >
                  {def.subLabel}
                </text>
              )}

              {/* Primary keycap legend */}
              {def.code !== "Space" && (
                <text
                  x={cx}
                  y={def.subLabel ? cy + 3.6 : cy + 2.8}
                  textAnchor="middle"
                  fill={isPressed ? palette.textPressed : palette.text}
                  fontSize={fontSize}
                  fontWeight="800"
                  fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                >
                  {def.label}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export default IsometricKeyboard;
