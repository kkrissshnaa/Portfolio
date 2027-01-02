"use client";

import React, { useId, useState } from "react";

export interface IsometricMonitorProps {
  children: React.ReactNode;
  isZoomed?: boolean;
  isFullscreen?: boolean;
  onToggleZoom?: () => void;
  powerOn?: boolean;
  onTogglePower?: () => void;
}

/**
 * 2.5D isometric-framed ultrawide monitor housing the interactive XP desktop
 * inside an aspect-[21/10] viewport, complete with sculpted stand, chin
 * power LED, scanline/gloss toggle, zoom-to-screen control, and seamless
 * bezel-free fullscreen showcase mode.
 */
export function IsometricMonitor({
  children,
  isZoomed = false,
  isFullscreen = false,
  onToggleZoom,
  powerOn = true,
  onTogglePower,
}: IsometricMonitorProps) {
  const [scanlinesOn, setScanlinesOn] = useState(true);
  const uid = useId().replace(/:/g, "");
  const neckGradId = `standNeck-${uid}`;
  const baseGradId = `standBase-${uid}`;

  return (
    <div
      className={
        isFullscreen
          ? "relative flex flex-col flex-1 min-h-0 w-full h-full select-none"
          : "relative flex flex-col items-center w-full select-none"
      }
    >
      {/* Ambient screen backlight halo */}
      {!isFullscreen && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -inset-4 rounded-2xl transition-opacity duration-500 ${
            powerOn ? "opacity-100" : "opacity-0"
          }`}
          style={{
            background:
              "radial-gradient(ellipse at 50% 45%, rgba(56, 189, 248, 0.24) 0%, rgba(251, 146, 60, 0.08) 45%, rgba(15, 23, 42, 0) 75%)",
          }}
        />
      )}

      {/* 2.5D Isometric Monitor Top Roof Bevel */}
      {!isFullscreen && (
        <div className="relative w-[96.5%] h-2 sm:h-2.5 pointer-events-none z-10">
          <svg
            viewBox="0 0 800 16"
            preserveAspectRatio="none"
            className="w-full h-full block"
          >
            <polygon
              points="14,0 786,0 800,16 0,16"
              fill="#362f46"
              stroke="#0d0a14"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <line
              x1="16"
              y1="3"
              x2="784"
              y2="3"
              stroke="#5a4f73"
              strokeWidth="1.5"
              strokeOpacity="0.65"
            />
          </svg>
        </div>
      )}

      {/* Main Monitor Bezel Frame */}
      <div
        className={
          isFullscreen
            ? "relative z-10 w-full h-full flex flex-col flex-1 min-h-0"
            : "relative z-10 w-full rounded-b-lg rounded-t-[3px] bg-[#221d2d] p-[5px] sm:p-[7px] pb-0 border-2 border-[#0d0a14]"
        }
        style={
          isFullscreen
            ? undefined
            : {
                boxShadow:
                  "inset 1px 1px 0 rgba(255, 224, 178, 0.14), inset -2px -2px 0 rgba(8, 6, 12, 0.65), 0 18px 34px rgba(6, 4, 12, 0.72)",
              }
        }
      >
        {/* Inner Recessed Screen Bezel */}
        <div
          className={
            isFullscreen
              ? "relative w-full h-full flex flex-col flex-1 min-h-0"
              : "relative w-full rounded-[4px] bg-[#0c0a12] p-[3px] sm:p-[4px] border border-[#14101d] shadow-[inset_0_2px_6px_rgba(0,0,0,0.9)]"
          }
        >
          {/* Interactive Screen Viewport (21:10 on Desk, Unconstrained in Fullscreen) */}
          <div
            className={
              isFullscreen
                ? "relative w-full h-full flex flex-col flex-1 min-h-0 overflow-hidden rounded-[4px] border border-[#2f2844] bg-[#091529] shadow-[0_12px_40px_rgba(0,0,0,0.75)]"
                : "relative w-full aspect-[21/10] overflow-hidden rounded-[2px] bg-[#091529]"
            }
          >
            {/* Hosted OS Content — stays mounted so app state persists across standby & view modes */}
            <div
              inert={!powerOn}
              className={`relative w-full h-full flex-1 min-h-0 transition-opacity duration-300 ${
                powerOn ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
            >
              {children}
            </div>

            {/* Powered-off Standby Overlay */}
            {!powerOn && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#07090f] text-slate-400">
                <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80 shadow-[0_0_12px_rgba(245,158,11,0.75)] animate-pulse mb-3" />
                <p className="font-mono text-[11px] sm:text-xs tracking-[0.22em] text-amber-200/80">
                  DISPLAY STANDBY
                </p>
                {onTogglePower && (
                  <button
                    type="button"
                    onClick={onTogglePower}
                    className="mt-3 px-3 py-1 rounded border border-amber-500/35 bg-amber-500/10 text-[10px] font-mono tracking-wider text-amber-200 hover:bg-amber-500/20 transition-colors cursor-pointer"
                  >
                    POWER ON
                  </button>
                )}
              </div>
            )}

            {/* Subtle Scanline + Glass Specular Gloss Overlay (Desk Monitor Only) */}
            {!isFullscreen && powerOn && scanlinesOn && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-40"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(0deg, rgba(0, 0, 0, 0.12) 0px, rgba(0, 0, 0, 0.12) 1px, transparent 1px, transparent 3px)",
                  opacity: 0.32,
                }}
              />
            )}
            {!isFullscreen && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-40"
                style={{
                  background:
                    "linear-gradient(118deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.015) 28%, transparent 48%, rgba(0,0,0,0.16) 100%)",
                }}
              />
            )}
          </div>
        </div>

        {/* Monitor Chin with Brand Badge, Scanline Toggle, Zoom & Power LED */}
        {!isFullscreen && (
          <div className="relative flex items-center justify-between px-2 sm:px-3 py-1 sm:py-1.5 bg-gradient-to-b from-[#272134] to-[#1c1726]">
          {/* Left: Model Label + Acoustic Grille */}
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[9px] sm:text-[10px] font-bold tracking-[0.16em] text-[#a79cc0]">
              <span className="w-1.5 h-1.5 rounded-[1px] bg-[#e86838]" />
              K-TRON 34UW
            </span>
            <div className="hidden sm:flex items-center gap-1 opacity-45" aria-hidden="true">
              <span className="w-0.5 h-2 rounded-full bg-[#0c0a12]" />
              <span className="w-0.5 h-2 rounded-full bg-[#0c0a12]" />
              <span className="w-0.5 h-2 rounded-full bg-[#0c0a12]" />
              <span className="w-0.5 h-2 rounded-full bg-[#0c0a12]" />
            </div>
          </div>

          {/* Right: Scanline Toggle + Zoom-to-Screen + Power LED */}
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <button
              type="button"
              onClick={() => setScanlinesOn((prev) => !prev)}
              title="Toggle subtle screen scanlines"
              aria-pressed={scanlinesOn}
              className={`px-1.5 py-0.5 rounded-[3px] border font-mono text-[8px] sm:text-[9px] font-semibold tracking-wider transition-colors cursor-pointer ${
                scanlinesOn
                  ? "border-[#4b4161] bg-[#161220] text-teal-300/90 hover:border-teal-400/50"
                  : "border-[#342d44] bg-[#171320] text-slate-400 hover:text-slate-200"
              }`}
            >
              CRT
            </button>

            <button
              type="button"
              onClick={onToggleZoom}
              disabled={!onToggleZoom}
              title={isZoomed ? "Back to Room" : "Fullscreen OS"}
              aria-pressed={isZoomed}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[3px] border border-[#4a405e] bg-[#15111d] hover:border-amber-400/60 hover:bg-[#1e1829] text-[8px] sm:text-[9px] font-mono font-bold tracking-wider text-amber-200/95 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-default"
            >
              <svg
                viewBox="0 0 14 14"
                className="w-2.5 h-2.5 shrink-0"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {isZoomed ? (
                  <>
                    <polyline points="5,2 5,5 2,5" />
                    <polyline points="9,12 9,9 12,9" />
                    <polyline points="12,5 9,5 9,2" />
                    <polyline points="2,9 5,9 5,12" />
                  </>
                ) : (
                  <>
                    <polyline points="2,5 2,2 5,2" />
                    <polyline points="9,2 12,2 12,5" />
                    <polyline points="12,9 12,12 9,12" />
                    <polyline points="5,12 2,12 2,9" />
                  </>
                )}
              </svg>
              <span>{isZoomed ? "ROOM VIEW" : "FULLSCREEN"}</span>
            </button>

            <button
              type="button"
              onClick={onTogglePower}
              disabled={!onTogglePower}
              title={powerOn ? "Turn display off" : "Turn display on"}
              aria-label={powerOn ? "Power off monitor" : "Power on monitor"}
              aria-pressed={powerOn}
              className="inline-flex items-center gap-1.5 px-1.5 py-0.5 rounded-[3px] border border-[#3d354f] bg-[#130f1a] hover:border-[#5b4f73] transition-colors cursor-pointer disabled:cursor-default"
            >
              <span
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  powerOn
                    ? "bg-emerald-400 shadow-[0_0_8px_#34d399]"
                    : "bg-amber-600/80 shadow-[0_0_4px_rgba(217,119,6,0.5)]"
                }`}
              />
              <span className="font-mono text-[8px] font-bold tracking-wider text-slate-300/85">
                PWR
              </span>
            </button>
          </div>
          </div>
        )}
      </div>

      {/* Sculpted Metallic / Matte Isometric Stand Neck & Base */}
      {!isFullscreen && (
        <div
          aria-hidden="true"
          className={`relative w-[36%] pointer-events-none transition-all duration-500 overflow-visible ${
            isZoomed ? "opacity-0 max-h-0 -mt-2" : "opacity-100 max-h-24"
          }`}
        >
        <svg viewBox="0 0 300 66" className="w-full h-auto block overflow-visible">
          <defs>
            <linearGradient id={neckGradId} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#3e374e" />
              <stop offset="45%" stopColor="#2a2436" />
              <stop offset="100%" stopColor="#191522" />
            </linearGradient>
            <linearGradient id={baseGradId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#3d364d" />
              <stop offset="100%" stopColor="#241f30" />
            </linearGradient>
          </defs>

          {/* Cast Shadow on Desk */}
          <polygon
            points="44,54 258,54 276,65 28,65"
            fill="#08060e"
            opacity="0.62"
          />

          {/* Stand Neck Column */}
          <polygon
            points="126,0 174,0 178,40 122,40"
            fill={`url(#${neckGradId})`}
            stroke="#0e0b15"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          {/* Cable management slot cutout */}
          <rect
            x="144"
            y="9"
            width="12"
            height="17"
            rx="5"
            fill="#120f1a"
            stroke="#4c4361"
            strokeWidth="0.9"
          />
          {/* Left neck specular rim */}
          <line
            x1="128"
            y1="2"
            x2="125"
            y2="38"
            stroke="#6f628c"
            strokeWidth="1.4"
            strokeOpacity="0.6"
          />

          {/* Isometric Stand Base Extruded Front & Side Skirts */}
          <polygon
            points="54,50 246,50 246,59 54,59"
            fill="#1b1725"
            stroke="#0c0912"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <polygon
            points="246,50 222,34 222,42 246,59"
            fill="#13101b"
            stroke="#0c0912"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />

          {/* Isometric Stand Base Top Plate */}
          <polygon
            points="78,34 222,34 246,50 54,50"
            fill={`url(#${baseGradId})`}
            stroke="#0e0b15"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Warm orange accent bevel stripe on base */}
          <line
            x1="68"
            y1="47"
            x2="232"
            y2="47"
            stroke="#e86838"
            strokeOpacity="0.52"
            strokeWidth="1.4"
          />
          {/* Neck-to-base collar shadow */}
          <ellipse cx="150" cy="40" rx="30" ry="4" fill="#130f1b" />
        </svg>
        </div>
      )}
    </div>
  );
}

export default IsometricMonitor;
