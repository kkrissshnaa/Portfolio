"use client";

import React, { useCallback, useState } from "react";
import { IsometricBackdrop } from "./IsometricBackdrop";
import { IsometricKeyboard } from "./IsometricKeyboard";
import { IsometricMonitor } from "./IsometricMonitor";
import { IsometricMouse } from "./IsometricMouse";

export interface IsometricDeskSceneProps {
  children: React.ReactNode;
  onKeySound?: (code: string) => void;
  onMouseSound?: (button: number) => void;
  onVirtualKey?: (key: string, code: string) => void;
  isZoomed?: boolean;
  onToggleZoom?: () => void;
}

/**
 * Full-viewport indie-game isometric desk diorama composing the room backdrop,
 * ultrawide monitor housing the XP desktop, real-time 65% isometric keyboard,
 * and real-time isometric mouse with smooth desk-to-screen zoom transitions.
 */
export function IsometricDeskScene({
  children,
  onKeySound,
  onMouseSound,
  onVirtualKey,
  isZoomed,
  onToggleZoom,
}: IsometricDeskSceneProps) {
  const [internalZoomed, setInternalZoomed] = useState(false);
  const [powerOn, setPowerOn] = useState(true);

  const zoomed = isZoomed !== undefined ? isZoomed : internalZoomed;

  const handleToggleZoom = useCallback(() => {
    if (onToggleZoom) {
      onToggleZoom();
    } else {
      setInternalZoomed((prev) => !prev);
    }
  }, [onToggleZoom]);

  const handleTogglePower = useCallback(() => {
    setPowerOn((prev) => !prev);
  }, []);

  return (
    <div className="relative w-full min-h-dvh overflow-hidden bg-[#0e0b16] flex items-center justify-center">
      {/* Ambient Room Wall Grid & Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 20% 25%, rgba(245, 158, 11, 0.12) 0%, transparent 50%), radial-gradient(ellipse at 50% 42%, rgba(56, 189, 248, 0.08) 0%, transparent 55%), radial-gradient(circle at 50% 50%, transparent 55%, rgba(5, 4, 10, 0.85) 100%)",
        }}
      />

      {/* Click-outside scrim in zoomed mode to pull smoothly back to full desk */}
      {zoomed && (
        <button
          type="button"
          aria-label="Exit zoomed monitor view"
          onClick={handleToggleZoom}
          className="fixed inset-0 z-20 bg-black/55 backdrop-blur-[2px] transition-opacity duration-500 cursor-zoom-out"
        />
      )}

      {/* Unified 31:20 (1240:800) Isometric Diorama Stage */}
      <div
        className="relative aspect-[31/20] shrink-0"
        style={{
          width: "min(98vw, calc(96dvh * 1.55), 1380px)",
        }}
      >
        {/* Cozy Room & Trapezoidal Table Backdrop */}
        <div
          className={`absolute inset-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            zoomed
              ? "opacity-15 scale-[0.96] pointer-events-none"
              : "opacity-100 scale-100"
          }`}
        >
          <IsometricBackdrop className="w-full h-full" />
        </div>

        {/* Centered Ultrawide Monitor (zooms cleanly without scaling blur) */}
        <div
          className={`absolute left-1/2 -translate-x-1/2 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            zoomed
              ? "top-1/2 -translate-y-1/2 z-30"
              : "top-[2.2%] translate-y-0 z-20"
          }`}
          style={{
            width: zoomed
              ? "min(94vw, calc(84dvh * 2.1), 1260px)"
              : "56.5%",
          }}
        >
          <IsometricMonitor
            isZoomed={zoomed}
            onToggleZoom={handleToggleZoom}
            powerOn={powerOn}
            onTogglePower={handleTogglePower}
          >
            {children}
          </IsometricMonitor>
        </div>

        {/* Centered 65% Isometric Keyboard on Table */}
        <div
          className={`absolute left-[25.5%] top-[60.5%] w-[47.2%] z-20 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            zoomed
              ? "opacity-0 translate-y-6 pointer-events-none"
              : "opacity-100 translate-y-0"
          }`}
        >
          <IsometricKeyboard
            onVirtualKey={onVirtualKey}
            onKeySound={onKeySound}
          />
        </div>

        {/* Isometric Mouse & Mousepad on Right Side of Table */}
        <div
          className={`absolute left-[72.8%] top-[59.6%] w-[20.6%] z-20 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            zoomed
              ? "opacity-0 translate-y-6 pointer-events-none"
              : "opacity-100 translate-y-0"
          }`}
        >
          <IsometricMouse onMouseSound={onMouseSound} />
        </div>
      </div>
    </div>
  );
}

export default IsometricDeskScene;
