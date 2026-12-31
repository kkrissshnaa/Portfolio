"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  IsometricDeskScene,
  type RoomSoundKind,
  type SceneViewMode,
} from "@/components/desk/IsometricDeskScene";
import { XpDesktop, type LaunchAppSignal } from "@/components/os/XpDesktop";
import type { AppId } from "@/components/os/types";
import type { VirtualKeySignal } from "@/components/os/apps/TerminalApp";
import { soundFx } from "@/lib/soundFx";

export default function HomePage() {
  const [viewMode, setViewMode] = useState<SceneViewMode>("desk");
  const [isMuted, setIsMuted] = useState(false);
  const [virtualKeySignal, setVirtualKeySignal] =
    useState<VirtualKeySignal | null>(null);
  const virtualKeySeqRef = useRef(0);
  const [launchAppSignal, setLaunchAppSignal] =
    useState<LaunchAppSignal | null>(null);
  const launchAppSeqRef = useRef(0);
  const [switchWallpaperSignal, setSwitchWallpaperSignal] = useState(0);

  useEffect(() => {
    soundFx.setMuted(isMuted);
  }, [isMuted]);

  const handleSelectViewMode = useCallback((mode: SceneViewMode) => {
    soundFx.playMouseClick(0);
    setViewMode(mode);
  }, []);

  const handleChangeViewMode = useCallback((mode: SceneViewMode) => {
    setViewMode(mode);
  }, []);

  const handleToggleZoom = useCallback(() => {
    soundFx.playMouseClick(0);
    setViewMode((prev) => (prev === "fullscreen" ? "desk" : "fullscreen"));
  }, []);

  const handleToggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      soundFx.setMuted(next);
      if (!next) {
        soundFx.playMouseClick(0);
      }
      return next;
    });
  }, []);

  const handleOpenApp = useCallback((appId: AppId) => {
    launchAppSeqRef.current += 1;
    setLaunchAppSignal({
      appId,
      seq: launchAppSeqRef.current,
    });
  }, []);

  const handleSwitchWallpaper = useCallback(() => {
    setSwitchWallpaperSignal((prev) => prev + 1);
  }, []);

  const handleRoomSound = useCallback((kind: RoomSoundKind) => {
    if (kind === "open") {
      soundFx.playWindowOpen();
    } else if (kind === "key") {
      soundFx.playKeyClick("Space");
    } else {
      soundFx.playMouseClick(0);
    }
  }, []);

  const handleKeySound = useCallback((code: string) => {
    soundFx.playKeyClick(code);
  }, []);

  const handleMouseSound = useCallback((button: number) => {
    soundFx.playMouseClick(button);
  }, []);

  const handleVirtualKey = useCallback((key: string, code: string) => {
    virtualKeySeqRef.current += 1;
    setVirtualKeySignal({
      key,
      code,
      seq: virtualKeySeqRef.current,
    });
  }, []);

  const isFullscreen = viewMode === "fullscreen";
  const isRoom = viewMode === "room";
  const isDesk = viewMode === "desk";

  return (
    <main className="relative flex-1 w-full min-h-dvh bg-[#0e0b16] overflow-hidden">
      {/* Minimal Indie HUD Corner Bar */}
      <header
        aria-label="Desk HUD controls"
        className="pointer-events-none fixed inset-x-0 top-0 z-40 flex flex-wrap items-start justify-between gap-2 px-2.5 pt-2.5 sm:px-3.5 sm:pt-3"
      >
        {/* Top-Left Compact Brand Pill */}
        <div className="pointer-events-auto inline-flex items-center gap-2 rounded-[5px] border border-[#3d3451] bg-[#161220]/90 px-2.5 py-1 shadow-[0_6px_18px_rgba(5,4,10,0.65)] backdrop-blur-sm">
          <span
            aria-hidden="true"
            className="animate-hud-pulse h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]"
          />
          <span className="font-mono text-[9.5px] sm:text-[10.5px] font-bold tracking-[0.12em] text-slate-100 whitespace-nowrap">
            KRISHNA // ISOMETRIC PORTFOLIO OS
          </span>
        </div>

        {/* Top-Right View Mode Pills & Sound Control + Live Hint */}
        <div className="flex flex-col items-end gap-1">
          <div className="pointer-events-auto flex flex-wrap items-center justify-end gap-1.5">
            <div
              role="group"
              aria-label="Scene view modes"
              className="inline-flex items-center gap-1 rounded-[6px] border border-[#3d3451] bg-[#161220]/90 p-0.5 shadow-[0_6px_18px_rgba(5,4,10,0.65)] backdrop-blur-sm"
            >
              <button
                type="button"
                onClick={() => handleSelectViewMode("desk")}
                aria-pressed={isDesk}
                title="Show desk setup with interactive keyboard, mouse, and XP monitor"
                className={`rounded-[4px] px-2 py-1 font-mono text-[10px] font-bold tracking-[0.06em] transition-colors cursor-pointer ${
                  isDesk
                    ? "bg-amber-500/22 text-amber-100 ring-1 ring-amber-400/60"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                Desk Setup
              </button>

              <button
                type="button"
                onClick={() => handleSelectViewMode("room")}
                aria-pressed={isRoom}
                title="Hide desk peripherals to explore the full 2.5D isometric room"
                className={`rounded-[4px] px-2 py-1 font-mono text-[10px] font-bold tracking-[0.06em] transition-colors cursor-pointer ${
                  isRoom
                    ? "bg-teal-500/22 text-teal-100 ring-1 ring-teal-400/60"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                Room View
              </button>

              <button
                type="button"
                onClick={() => handleSelectViewMode("fullscreen")}
                aria-pressed={isFullscreen}
                title="Open full-viewport Windows XP Portfolio OS showcase"
                className={`rounded-[4px] px-2 py-1 font-mono text-[10px] font-bold tracking-[0.06em] transition-colors cursor-pointer ${
                  isFullscreen
                    ? "bg-sky-500/25 text-sky-100 ring-1 ring-sky-400/65"
                    : "text-amber-200/95 hover:bg-white/5 hover:text-amber-100"
                }`}
              >
                Fullscreen OS
              </button>
            </div>

            <button
              type="button"
              onClick={handleToggleMute}
              aria-pressed={isMuted}
              title={
                isMuted
                  ? "Unmute tactile desk & OS audio"
                  : "Mute tactile desk & OS audio"
              }
              className={`inline-flex items-center gap-1.5 rounded-[5px] border px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.08em] shadow-[0_6px_18px_rgba(5,4,10,0.65)] backdrop-blur-sm transition-colors cursor-pointer ${
                isMuted
                  ? "border-[#3c344f] bg-[#161220]/90 text-slate-400 hover:border-slate-500/60 hover:text-slate-200"
                  : "border-[#3d4d58] bg-[#161220]/90 text-teal-200 hover:border-teal-400/60 hover:bg-[#1a1829]"
              }`}
            >
              <svg
                viewBox="0 0 16 16"
                className="h-3 w-3 shrink-0"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polygon
                  points="2.5,6 5.5,6 9,3 9,13 5.5,10 2.5,10"
                  fill="currentColor"
                />
                {isMuted ? (
                  <>
                    <line
                      x1="11.5"
                      y1="5.5"
                      x2="14.5"
                      y2="10.5"
                      className="text-rose-400"
                    />
                    <line
                      x1="14.5"
                      y1="5.5"
                      x2="11.5"
                      y2="10.5"
                      className="text-rose-400"
                    />
                  </>
                ) : (
                  <>
                    <path d="M11.2 5.6C12.2 6.8 12.2 9.2 11.2 10.4" />
                    <path d="M13 3.9C14.7 6 14.7 10 13 12.1" />
                  </>
                )}
              </svg>
              <span>{isMuted ? "Muted" : "Sound On"}</span>
            </button>
          </div>

          <p
            className={`hidden sm:block rounded px-1.5 py-0.5 font-mono text-[9.5px] tracking-[0.04em] text-slate-300/75 transition-opacity duration-300 ${
              isFullscreen ? "opacity-0" : "opacity-100"
            }`}
          >
            {isRoom
              ? "Click interactive room props (PC, bookcase, art, chest)"
              : "Press keys & move mouse — hardware tracks live"}
          </p>
        </div>
      </header>

      {/* Interactive 2.5D Isometric Desk + Room + Hosted Windows XP Portfolio OS */}
      <IsometricDeskScene
        viewMode={viewMode}
        onChangeViewMode={handleChangeViewMode}
        onOpenApp={handleOpenApp}
        onSwitchWallpaper={handleSwitchWallpaper}
        onRoomSound={handleRoomSound}
        onKeySound={handleKeySound}
        onMouseSound={handleMouseSound}
        onVirtualKey={handleVirtualKey}
        isZoomed={isFullscreen}
        onToggleZoom={handleToggleZoom}
      >
        <XpDesktop
          isZoomed={isFullscreen}
          onToggleZoom={handleToggleZoom}
          isMuted={isMuted}
          onToggleMute={handleToggleMute}
          virtualKeySignal={virtualKeySignal}
          launchAppSignal={launchAppSignal}
          switchWallpaperSignal={switchWallpaperSignal}
          className="xp-desktop-scope"
        />
      </IsometricDeskScene>
    </main>
  );
}
