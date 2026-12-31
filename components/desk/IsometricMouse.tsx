"use client";

import React, { useEffect, useId, useRef, useState } from "react";

export interface IsometricMouseProps {
  onMouseSound?: (button: number) => void;
  className?: string;
}

const PAD_TL = { x: 52, y: 40 };
const PAD_TR = { x: 218, y: 40 };
const PAD_BR = { x: 274, y: 204 };
const PAD_BL = { x: 68, y: 204 };

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

/** Projects normalized mousepad coordinates (u, v) in [0..1] onto the isometric mousepad plane. */
function projectMousepad(u: number, v: number): { x: number; y: number; scale: number } {
  const topX = lerp(PAD_TL.x, PAD_TR.x, u);
  const botX = lerp(PAD_BL.x, PAD_BR.x, u);
  return {
    x: lerp(topX, botX, v),
    y: lerp(PAD_TL.y, PAD_BL.y, v),
    scale: lerp(0.9, 1.07, v),
  };
}

function buildCordPath(mx: number, my: number, scale: number): string {
  const noseX = mx - 2 * scale;
  const noseY = my - 37 * scale;
  const anchorX = 134;
  const anchorY = 12;
  const cp1x = noseX - 8;
  const cp1y = noseY - 18;
  const cp2x = anchorX - 10;
  const cp2y = anchorY + 18;
  return `M ${noseX.toFixed(1)} ${noseY.toFixed(1)} C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${anchorX} ${anchorY} L ${anchorX + 6} -18`;
}

/**
 * Isometric 2D mousepad and 3D-extruded mouse that tracks real-time cursor
 * movement across the viewport, button depressions, and scroll wheel ticks.
 */
export function IsometricMouse({
  onMouseSound,
  className = "",
}: IsometricMouseProps) {
  const [pressedButtons, setPressedButtons] = useState<{
    left: boolean;
    middle: boolean;
    right: boolean;
  }>({ left: false, middle: false, right: false });
  const [wheelDir, setWheelDir] = useState<"up" | "down" | null>(null);
  const [wheelStep, setWheelStep] = useState(0);
  const uid = useId().replace(/:/g, "");
  const padSurfId = `mousePadSurf-${uid}`;
  const palmGradId = `mousePalm-${uid}`;
  const leftBtnId = `mouseLeftBtn-${uid}`;
  const rightBtnId = `mouseRightBtn-${uid}`;

  const mouseGroupRef = useRef<SVGGElement | null>(null);
  const reticleGroupRef = useRef<SVGGElement | null>(null);
  const cordOuterRef = useRef<SVGPathElement | null>(null);
  const cordInnerRef = useRef<SVGPathElement | null>(null);
  const coordTextRef = useRef<SVGTextElement | null>(null);

  const targetNormRef = useRef({ x: 0.5, y: 0.5 });
  const currentNormRef = useRef({ x: 0.5, y: 0.5 });
  const rafRef = useRef<number | null>(null);
  const wheelTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const applyMouseVisuals = (nx: number, ny: number) => {
      // Keep mouse body nicely within stitched mousepad bounds and clear of bottom coordinate badge
      const padU = lerp(0.28, 0.74, nx);
      const padV = lerp(0.34, 0.66, ny);
      const pos = projectMousepad(padU, padV);

      if (mouseGroupRef.current) {
        mouseGroupRef.current.setAttribute(
          "transform",
          `translate(${pos.x.toFixed(2)}, ${pos.y.toFixed(2)}) scale(${pos.scale.toFixed(3)})`
        );
      }

      const reticlePos = projectMousepad(
        lerp(0.14, 0.86, targetNormRef.current.x),
        lerp(0.16, 0.84, targetNormRef.current.y)
      );
      if (reticleGroupRef.current) {
        reticleGroupRef.current.setAttribute(
          "transform",
          `translate(${reticlePos.x.toFixed(2)}, ${reticlePos.y.toFixed(2)})`
        );
      }

      const d = buildCordPath(pos.x, pos.y, pos.scale);
      if (cordOuterRef.current) cordOuterRef.current.setAttribute("d", d);
      if (cordInnerRef.current) cordInnerRef.current.setAttribute("d", d);

      if (coordTextRef.current) {
        const px = String(Math.round(targetNormRef.current.x * 100)).padStart(3, "0");
        const py = String(Math.round(targetNormRef.current.y * 100)).padStart(3, "0");
        coordTextRef.current.textContent = `X:${px} Y:${py}`;
      }
    };

    const tick = () => {
      const cur = currentNormRef.current;
      const tgt = targetNormRef.current;
      const dx = tgt.x - cur.x;
      const dy = tgt.y - cur.y;

      if (Math.abs(dx) < 0.0008 && Math.abs(dy) < 0.0008) {
        cur.x = tgt.x;
        cur.y = tgt.y;
        applyMouseVisuals(cur.x, cur.y);
        rafRef.current = null;
        return;
      }

      cur.x += dx * 0.24;
      cur.y += dy * 0.24;
      applyMouseVisuals(cur.x, cur.y);
      rafRef.current = window.requestAnimationFrame(tick);
    };

    const scheduleTick = () => {
      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(tick);
      }
    };

    const handleMove = (e: MouseEvent | PointerEvent) => {
      const vw = Math.max(1, window.innerWidth);
      const vh = Math.max(1, window.innerHeight);
      targetNormRef.current = {
        x: clamp(e.clientX / vw, 0, 1),
        y: clamp(e.clientY / vh, 0, 1),
      };
      scheduleTick();
    };

    const handleMouseDown = (e: MouseEvent) => {
      onMouseSound?.(e.button);
      setPressedButtons((prev) => ({
        left: e.button === 0 ? true : prev.left,
        middle: e.button === 1 ? true : prev.middle,
        right: e.button === 2 ? true : prev.right,
      }));
    };

    const handleMouseUp = (e: MouseEvent) => {
      setPressedButtons((prev) => ({
        left: e.button === 0 ? false : prev.left,
        middle: e.button === 1 ? false : prev.middle,
        right: e.button === 2 ? false : prev.right,
      }));
    };

    const handleWheel = (e: WheelEvent) => {
      if (e.deltaY === 0) return;
      const dir = e.deltaY < 0 ? "up" : "down";
      setWheelDir(dir);
      setWheelStep((prev) => (prev + (dir === "up" ? -1 : 1) + 12) % 12);

      if (wheelTimerRef.current !== null) {
        window.clearTimeout(wheelTimerRef.current);
      }
      wheelTimerRef.current = window.setTimeout(() => {
        setWheelDir(null);
        wheelTimerRef.current = null;
      }, 200);
    };

    const clearButtons = () => {
      setPressedButtons({ left: false, middle: false, right: false });
      setWheelDir(null);
    };

    const handleVisibility = () => {
      if (document.hidden) clearButtons();
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("mousemove", handleMove, { passive: true });
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    window.addEventListener("wheel", handleWheel, { passive: true });
    window.addEventListener("blur", clearButtons);
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("blur", clearButtons);
      document.removeEventListener("visibilitychange", handleVisibility);
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
      if (wheelTimerRef.current !== null) window.clearTimeout(wheelTimerRef.current);
    };
  }, [onMouseSound]);

  // Initial static coordinates for SSR hydration match (center of mousepad)
  const initialPos = projectMousepad(0.51, 0.5);
  const initialCord = buildCordPath(initialPos.x, initialPos.y, initialPos.scale);

  const gridLinesV = [0.25, 0.5, 0.75].map((u) => ({
    top: projectMousepad(u, 0),
    bot: projectMousepad(u, 1),
  }));
  const gridLinesH = [0.25, 0.5, 0.75].map((v) => ({
    left: projectMousepad(0, v),
    right: projectMousepad(1, v),
  }));

  const anyClick = pressedButtons.left || pressedButtons.right || pressedButtons.middle;
  const treadShift = (wheelStep % 3) * 2.2;

  return (
    <div
      className={`relative select-none ${className}`}
      aria-label="Interactive isometric 2D mouse and mousepad"
    >
      <svg
        viewBox="0 0 295 245"
        className="w-full h-auto overflow-visible drop-shadow-[0_12px_16px_rgba(7,5,14,0.6)]"
      >
        <defs>
          <linearGradient id={padSurfId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#262b38" />
            <stop offset="100%" stopColor="#181b25" />
          </linearGradient>
          <linearGradient id={palmGradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f0e8d7" />
            <stop offset="65%" stopColor="#ddd2be" />
            <stop offset="100%" stopColor="#bfb29a" />
          </linearGradient>
          <linearGradient id={leftBtnId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={pressedButtons.left ? "#ff9861" : "#f6efe1"} />
            <stop offset="100%" stopColor={pressedButtons.left ? "#e86838" : "#dcd0bc"} />
          </linearGradient>
          <linearGradient id={rightBtnId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={pressedButtons.right ? "#5eead4" : "#ebe2d1"} />
            <stop offset="100%" stopColor={pressedButtons.right ? "#1d9f96" : "#ccc0aa"} />
          </linearGradient>
        </defs>

        {/* Mousepad Desk Contact Shadow */}
        <polygon
          points={`${PAD_TL.x - 4},${PAD_TL.y + 8} ${PAD_TR.x + 8},${PAD_TR.y + 8} ${PAD_BR.x + 10},${PAD_BR.y + 12} ${PAD_BL.x - 4},${PAD_BL.y + 12}`}
          fill="#07050c"
          opacity="0.58"
        />

        {/* Mousepad Extruded Rubber Base */}
        <polygon
          points={`${PAD_BL.x},${PAD_BL.y} ${PAD_BR.x},${PAD_BR.y} ${PAD_BR.x},${PAD_BR.y + 6} ${PAD_BL.x},${PAD_BL.y + 6}`}
          fill="#12141c"
          stroke="#0a0910"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <polygon
          points={`${PAD_TR.x},${PAD_TR.y} ${PAD_BR.x},${PAD_BR.y} ${PAD_BR.x},${PAD_BR.y + 6} ${PAD_TR.x},${PAD_TR.y + 6}`}
          fill="#0e1017"
          stroke="#0a0910"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />

        {/* Mousepad Top Surface */}
        <polygon
          points={`${PAD_TL.x},${PAD_TL.y} ${PAD_TR.x},${PAD_TR.y} ${PAD_BR.x},${PAD_BR.y} ${PAD_BL.x},${PAD_BL.y}`}
          fill={`url(#${padSurfId})`}
          stroke="#0e1018"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />

        {/* Inner Stitched Trim */}
        <polygon
          points={`${PAD_TL.x + 6},${PAD_TL.y + 5} ${PAD_TR.x - 6},${PAD_TR.y + 5} ${PAD_BR.x - 7},${PAD_BR.y - 5} ${PAD_BL.x + 6},${PAD_BL.y - 5}`}
          fill="none"
          stroke="#e86838"
          strokeOpacity="0.42"
          strokeWidth="1.1"
          strokeDasharray="3.5 3"
        />

        {/* Subtle Perspective Coordinate Grid */}
        {gridLinesV.map((line, i) => (
          <line
            key={`v-${i}`}
            x1={line.top.x}
            y1={line.top.y + 4}
            x2={line.bot.x}
            y2={line.bot.y - 4}
            stroke="#5eead4"
            strokeOpacity="0.09"
            strokeWidth="0.9"
          />
        ))}
        {gridLinesH.map((line, i) => (
          <line
            key={`h-${i}`}
            x1={line.left.x + 5}
            y1={line.left.y}
            x2={line.right.x - 5}
            y2={line.right.y}
            stroke="#5eead4"
            strokeOpacity="0.09"
            strokeWidth="0.9"
          />
        ))}

        {/* Corner Coordinate Readout on Mousepad */}
        <g transform={`translate(${PAD_BL.x + 12}, ${PAD_BL.y - 16})`}>
          <rect
            x="0"
            y="0"
            width="86"
            height="13"
            rx="2.5"
            fill="#0d111a"
            fillOpacity="0.88"
            stroke="#2f394d"
            strokeWidth="0.9"
          />
          <text
            ref={coordTextRef}
            x="7"
            y="9.2"
            fill="#5eead4"
            fontSize="7.4"
            fontWeight="700"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            letterSpacing="0.5"
          >
            X:050 Y:050
          </text>
        </g>

        {/* Trailing Target Reticle on Mousepad Surface */}
        <g
          ref={reticleGroupRef}
          transform={`translate(${initialPos.x.toFixed(2)}, ${initialPos.y.toFixed(2)})`}
          opacity="0.72"
        >
          <ellipse
            cx="0"
            cy="0"
            rx="16"
            ry="10"
            fill="none"
            stroke={anyClick ? "#fb923c" : "#2dd4bf"}
            strokeWidth="1"
            strokeDasharray="3 2.5"
          />
          <line x1="-22" y1="0" x2="-10" y2="0" stroke="#2dd4bf" strokeWidth="1" strokeOpacity="0.7" />
          <line x1="10" y1="0" x2="22" y2="0" stroke="#2dd4bf" strokeWidth="1" strokeOpacity="0.7" />
          <line x1="0" y1="-14" x2="0" y2="-6" stroke="#2dd4bf" strokeWidth="1" strokeOpacity="0.7" />
          <line x1="0" y1="6" x2="0" y2="14" stroke="#2dd4bf" strokeWidth="1" strokeOpacity="0.7" />
        </g>

        {/* Dynamic Flexing Mouse Cord */}
        <path
          ref={cordOuterRef}
          d={initialCord}
          fill="none"
          stroke="#13101b"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          ref={cordInnerRef}
          d={initialCord}
          fill="none"
          stroke="#5c5174"
          strokeWidth="2.2"
          strokeDasharray="3 3.5"
          strokeLinecap="round"
        />

        {/* 3D-Extruded Isometric Mouse */}
        <g
          ref={mouseGroupRef}
          transform={`translate(${initialPos.x.toFixed(2)}, ${initialPos.y.toFixed(2)}) scale(${initialPos.scale.toFixed(3)})`}
        >
          {/* Mouse contact shadow */}
          <ellipse cx="4" cy="10" rx="28" ry="37" fill="#06050b" opacity="0.6" />

          {/* Lower extruded base skirt */}
          <path
            d="M -25 -8 C -27 16, -21 38, 0 40 C 21 40, 27 20, 26 -8 C 25 -28, 16 -38, 0 -38 C -16 -38, -24 -28, -25 -8 Z"
            fill="#1a1624"
            stroke="#0b0912"
            strokeWidth="1.5"
          />

          {/* Left side thumb wall + glowing LED accent strip */}
          <path
            d="M -25 -10 C -28 11, -24 31, -8 37 L -5 30 C -18 25, -21 8, -20 -10 Z"
            fill="#2b2439"
            stroke="#0e0b16"
            strokeWidth="1"
          />
          <path
            d="M -23 -2 C -24 12, -21 24, -12 31"
            fill="none"
            stroke={anyClick ? "#fb923c" : "#2dd4bf"}
            strokeWidth="2.2"
            strokeLinecap="round"
          />

          {/* Two isometric thumb side buttons */}
          <polygon
            points="-24,-10 -20,-13 -19,-4 -23,-1"
            fill="#e59a2d"
            stroke="#130f1c"
            strokeWidth="0.9"
          />
          <polygon
            points="-23,2 -19,-1 -18,8 -22,11"
            fill="#4d4460"
            stroke="#130f1c"
            strokeWidth="0.9"
          />

          {/* Rear Contoured Palm Shell */}
          <path
            d="M -21 -6 C -21 -2, -20 27, 0 29 C 20 29, 22 2, 22 -6 Z"
            fill={`url(#${palmGradId})`}
            stroke="#191423"
            strokeWidth="1.3"
          />
          {/* Subtle indie retro emblem on palm rest */}
          <polygon
            points="0,12 5,16 0,20 -5,16"
            fill="#e86838"
            opacity="0.78"
          />

          {/* Left Click Plate (depresses on left mouse button) */}
          <g transform={pressedButtons.left ? "translate(0, 2.8)" : "translate(0, 0)"}>
            <path
              d="M -21 -7 C -21 -25, -14 -37, -3 -38 L -3 -11 L -21 -7 Z"
              fill={pressedButtons.left ? "#b4431a" : "#b8ab95"}
              stroke="#14101c"
              strokeWidth="1.1"
            />
            <path
              d="M -21 -10 C -21 -28, -14 -40, -3 -41 L -3 -14 L -21 -10 Z"
              fill={`url(#${leftBtnId})`}
              stroke={pressedButtons.left ? "#fb923c" : "#181322"}
              strokeWidth={pressedButtons.left ? "1.4" : "1.2"}
              strokeLinejoin="round"
            />
          </g>

          {/* Right Click Plate (depresses on right mouse button) */}
          <g transform={pressedButtons.right ? "translate(0, 2.8)" : "translate(0, 0)"}>
            <path
              d="M 3 -38 C 14 -37, 22 -25, 22 -7 L 3 -11 Z"
              fill={pressedButtons.right ? "#166e69" : "#a39680"}
              stroke="#14101c"
              strokeWidth="1.1"
            />
            <path
              d="M 3 -41 C 14 -40, 22 -28, 22 -10 L 3 -14 Z"
              fill={`url(#${rightBtnId})`}
              stroke={pressedButtons.right ? "#2dd4bf" : "#181322"}
              strokeWidth={pressedButtons.right ? "1.4" : "1.2"}
              strokeLinejoin="round"
            />
          </g>

          {/* Center Scroll Wheel Well */}
          <rect
            x="-4.2"
            y="-36"
            width="8.4"
            height="21"
            rx="3.2"
            fill="#120f1a"
            stroke="#0b0910"
            strokeWidth="1"
          />

          {/* 3D Scroll Wheel (animates tread & depresses on middle click) */}
          <g transform={pressedButtons.middle ? "translate(0, 2.2)" : "translate(0, 0)"}>
            <rect
              x="-3"
              y="-34"
              width="6"
              height="16.5"
              rx="2.6"
              fill={wheelDir ? "#475569" : "#383147"}
              stroke={wheelDir === "up" ? "#38bdf8" : wheelDir === "down" ? "#fbbf24" : "#14101c"}
              strokeWidth="1.1"
            />
            {/* Animated scroll notches */}
            {[-31, -26.5, -22].map((baseY, idx) => (
              <line
                key={idx}
                x1="-2.2"
                y1={baseY + treadShift * 0.65}
                x2="2.2"
                y2={baseY + treadShift * 0.65}
                stroke={wheelDir ? "#e2e8f0" : "#8b819e"}
                strokeWidth="1.1"
                strokeLinecap="round"
              />
            ))}
          </g>

          {/* Scroll Direction Pulse Indicator */}
          {wheelDir === "up" && (
            <polygon
              points="0,-43 -4,-38 4,-38"
              fill="#38bdf8"
            />
          )}
          {wheelDir === "down" && (
            <polygon
              points="0,-11 -4,-16 4,-16"
              fill="#fbbf24"
            />
          )}
        </g>
      </svg>
    </div>
  );
}

export default IsometricMouse;
