"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { XP_README_TEXT } from "@/lib/portfolioData";
import { soundFx } from "@/lib/soundFx";
import type { AppId, DesktopIconDef, WindowState } from "./types";
import { XpStartMenu } from "./XpStartMenu";
import { XpTaskbar } from "./XpTaskbar";
import { XpAppIcon, XpWindow } from "./XpWindow";
import { AboutApp } from "./apps/AboutApp";
import { ContactApp } from "./apps/ContactApp";
import { MinesweeperApp } from "./apps/MinesweeperApp";
import { NotepadApp } from "./apps/NotepadApp";
import { ProjectsApp } from "./apps/ProjectsApp";
import { RecycleBinApp } from "./apps/RecycleBinApp";
import { SkillsApp } from "./apps/SkillsApp";
import { TerminalApp, type VirtualKeySignal } from "./apps/TerminalApp";

export interface LaunchAppSignal {
  appId: AppId;
  seq: number;
}

export interface XpDesktopProps {
  isZoomed?: boolean;
  onToggleZoom?: () => void;
  isMuted?: boolean;
  onToggleMute?: () => void;
  virtualKeySignal?: VirtualKeySignal | null;
  launchAppSignal?: LaunchAppSignal | null;
  switchWallpaperSignal?: number;
  className?: string;
}

type WallpaperId = "bliss" | "twilight" | "amber";

interface WallpaperDef {
  id: WallpaperId;
  label: string;
}

const WALLPAPERS: WallpaperDef[] = [
  { id: "bliss", label: "Bliss Pixel Hills" },
  { id: "twilight", label: "Twilight Archive" },
  { id: "amber", label: "Amber Mesa" },
];

const DESKTOP_ICONS: DesktopIconDef[] = [
  { id: "about", label: "About Me" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "terminal", label: "Command Prompt" },
  { id: "contact", label: "Contact" },
  { id: "minesweeper", label: "Minesweeper" },
  { id: "notepad", label: "README.txt" },
  { id: "recycle", label: "Recycle Bin" },
];

function createInitialWindows(): WindowState[] {
  return [
    {
      id: "about",
      title: "About Me — Krishna Bhardwaj",
      isOpen: true,
      isMinimized: false,
      isMaximized: false,
      zIndex: 10,
      x: 160,
      y: 12,
      width: 492,
      height: 274,
    },
    {
      id: "projects",
      title: "Projects Explorer — C:\\Users\\Krishna\\Projects",
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 9,
      x: 148,
      y: 10,
      width: 536,
      height: 292,
    },
    {
      id: "skills",
      title: "System Properties — Technical Skills",
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 8,
      x: 172,
      y: 14,
      width: 484,
      height: 288,
    },
    {
      id: "terminal",
      title: "C:\\WINDOWS\\system32\\cmd.exe",
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 7,
      x: 178,
      y: 18,
      width: 490,
      height: 268,
    },
    {
      id: "contact",
      title: "Outlook Express — Contact Krishna",
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 6,
      x: 168,
      y: 14,
      width: 500,
      height: 290,
    },
    {
      id: "minesweeper",
      title: "Minesweeper",
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 5,
      x: 230,
      y: 10,
      width: 308,
      height: 378,
    },
    {
      id: "notepad",
      title: "README.txt — Notepad",
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 4,
      x: 186,
      y: 16,
      width: 468,
      height: 268,
    },
    {
      id: "recycle",
      title: "Recycle Bin",
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 3,
      x: 166,
      y: 14,
      width: 496,
      height: 274,
    },
  ];
}

function DesktopWallpaper({ id }: { id: WallpaperId }) {
  if (id === "twilight") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, #101638 0%, #24245C 42%, #3D2E6F 74%, #1A1B3A 100%)",
        }}
      >
        <svg
          viewBox="0 0 840 400"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full block"
        >
          {/* Pixel Stars */}
          <g fill="#E6ECFF" opacity="0.85">
            <rect x="68" y="34" width="3" height="3" />
            <rect x="142" y="64" width="2" height="2" />
            <rect x="238" y="28" width="3" height="3" />
            <rect x="332" y="54" width="2" height="2" />
            <rect x="446" y="26" width="3" height="3" />
            <rect x="524" y="72" width="2" height="2" />
            <rect x="612" y="38" width="3" height="3" />
            <rect x="744" y="52" width="2" height="2" />
            <rect x="790" y="96" width="3" height="3" />
            <rect x="184" y="108" width="2" height="2" />
          </g>
          {/* Crescent Moon */}
          <circle cx="690" cy="76" r="24" fill="#FFF3C4" />
          <circle cx="700" cy="70" r="21" fill="#1E2052" />
          {/* Horizon Glow */}
          <ellipse cx="420" cy="280" rx="460" ry="70" fill="#7D4EA8" opacity="0.32" />
          {/* Layered Indie Night Hills */}
          <path
            d="M0 285 Q185 215 395 268 T840 248 L840 400 L0 400 Z"
            fill="#283566"
          />
          <path
            d="M0 322 Q245 256 490 308 T840 296 L840 400 L0 400 Z"
            fill="#192347"
          />
          <path
            d="M0 356 Q310 318 620 352 T840 342 L840 400 L0 400 Z"
            fill="#111730"
          />
        </svg>
      </div>
    );
  }

  if (id === "amber") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, #43213D 0%, #8E3B46 38%, #D97236 74%, #F2B252 100%)",
        }}
      >
        <svg
          viewBox="0 0 840 400"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full block"
        >
          {/* Setting Sun */}
          <circle cx="565" cy="186" r="54" fill="#FFE082" opacity="0.88" />
          <circle cx="565" cy="186" r="76" fill="#FFB347" opacity="0.22" />
          {/* Pixelated Dusk Clouds */}
          <g fill="#FFCF8C" opacity="0.35">
            <rect x="92" y="76" width="110" height="10" rx="4" />
            <rect x="116" y="68" width="68" height="10" rx="4" />
            <rect x="640" y="92" width="130" height="10" rx="4" />
          </g>
          {/* Layered Isometric Mesa Ridges */}
          <polygon
            points="0,288 128,242 254,242 326,282 518,282 608,236 738,236 840,276 840,400 0,400"
            fill="#8F3F2B"
          />
          <polygon
            points="0,318 190,284 352,326 558,288 712,324 840,302 840,400 0,400"
            fill="#5D2621"
          />
          <polygon
            points="0,356 290,334 590,360 840,340 840,400 0,400"
            fill="#341517"
          />
        </svg>
      </div>
    );
  }

  // Default: "Bliss Pixel Hills"
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #1E7BE0 0%, #52A8F5 46%, #99D4FF 78%, #CFEFFF 100%)",
      }}
    >
      <svg
        viewBox="0 0 840 400"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full block"
      >
        {/* Crisp Retro Indie Clouds */}
        <g fill="#FFFFFF" opacity="0.9">
          <rect x="95" y="54" width="96" height="16" rx="7" />
          <rect x="115" y="42" width="54" height="18" rx="8" />
          <rect x="330" y="38" width="120" height="18" rx="8" />
          <rect x="358" y="26" width="66" height="18" rx="8" />
          <rect x="618" y="68" width="112" height="16" rx="7" />
          <rect x="646" y="56" width="58" height="18" rx="8" />
        </g>

        {/* Distant Rolling Hill */}
        <path
          d="M0 264 Q240 198 510 250 T840 226 L840 400 L0 400 Z"
          fill="#6FD148"
        />
        {/* Sunlit Foreground Bliss Hill */}
        <path
          d="M0 296 Q220 228 470 286 T840 278 L840 400 L0 400 Z"
          fill="#49B42E"
        />
        {/* Deep Meadow Contour */}
        <path
          d="M0 342 Q320 302 640 344 T840 332 L840 400 L0 400 Z"
          fill="#359421"
        />
      </svg>
    </div>
  );
}

interface DesktopWindowsState {
  windows: WindowState[];
  activeWindowId: AppId | null;
  topZ: number;
}

function createInitialDesktopState(): DesktopWindowsState {
  return {
    windows: createInitialWindows(),
    activeWindowId: "about",
    topZ: 12,
  };
}

/**
 * Interactive Windows XP (Luna Blue) Desktop OS running inside the ultrawide monitor.
 */
export function XpDesktop({
  isZoomed = false,
  onToggleZoom,
  isMuted,
  onToggleMute,
  virtualKeySignal = null,
  launchAppSignal = null,
  switchWallpaperSignal,
  className = "",
}: XpDesktopProps) {
  const desktopRef = useRef<HTMLDivElement | null>(null);
  const [desktopSize, setDesktopSize] = useState<{
    width: number;
    height: number;
  }>({ width: 0, height: 0 });

  const [desktopState, setDesktopState] = useState<DesktopWindowsState>(() =>
    createInitialDesktopState()
  );
  const { windows, activeWindowId } = desktopState;
  const desktopStateRef = useRef<DesktopWindowsState>(desktopState);
  useEffect(() => {
    desktopStateRef.current = desktopState;
  }, [desktopState]);

  const [startMenuOpen, setStartMenuOpen] = useState<boolean>(false);
  const [selectedIconId, setSelectedIconId] = useState<AppId | null>(null);
  const [wallpaperIndex, setWallpaperIndex] = useState<number>(0);
  const [internalMuted, setInternalMuted] = useState<boolean>(() =>
    soundFx.isMuted()
  );
  const [recycleCount, setRecycleCount] = useState<number>(6);
  const lastIconPointerTypeRef = useRef<string>("mouse");
  const lastLaunchSeqRef = useRef<number | null>(null);
  const lastWallpaperSeqRef = useRef<number>(0);

  const effectiveMuted = isMuted !== undefined ? isMuted : internalMuted;

  useEffect(() => {
    soundFx.setMuted(effectiveMuted);
  }, [effectiveMuted]);

  useEffect(() => {
    const el = desktopRef.current;
    if (!el) return;

    const updateSize = () => {
      const width = el.clientWidth;
      const height = el.clientHeight;
      setDesktopSize((prev) =>
        prev.width === width && prev.height === height
          ? prev
          : { width, height }
      );
    };

    updateSize();
    if (typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver(() => {
      updateSize();
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleToggleMute = useCallback(() => {
    if (onToggleMute) {
      onToggleMute();
      return;
    }
    setInternalMuted((prev) => {
      const next = !prev;
      soundFx.setMuted(next);
      return next;
    });
  }, [onToggleMute]);

  const focusWindow = useCallback((id: AppId) => {
    setDesktopState((prev) => {
      const target = prev.windows.find((w) => w.id === id);
      if (!target || !target.isOpen) return prev;
      if (prev.activeWindowId === id && !target.isMinimized) return prev;
      const nextZ = prev.topZ + 1;
      return {
        windows: prev.windows.map((win) =>
          win.id === id ? { ...win, isMinimized: false, zIndex: nextZ } : win
        ),
        activeWindowId: id,
        topZ: nextZ,
      };
    });
  }, []);

  const openApp = useCallback((id: AppId) => {
    setStartMenuOpen(false);
    setSelectedIconId(null);

    const existing = desktopStateRef.current.windows.find((w) => w.id === id);
    if (existing && !existing.isOpen) {
      soundFx.playWindowOpen();
    } else {
      soundFx.playMouseClick(0);
    }

    setDesktopState((prev) => {
      const nextZ = prev.topZ + 1;
      return {
        windows: prev.windows.map((win) =>
          win.id === id
            ? { ...win, isOpen: true, isMinimized: false, zIndex: nextZ }
            : win
        ),
        activeWindowId: id,
        topZ: nextZ,
      };
    });
  }, []);

  const closeWindow = useCallback((id: AppId) => {
    soundFx.playWindowClose();
    setDesktopState((prev) => {
      const nextWindows = prev.windows.map((win) =>
        win.id === id
          ? { ...win, isOpen: false, isMinimized: false, isMaximized: false }
          : win
      );
      let nextActive = prev.activeWindowId;
      if (prev.activeWindowId === id) {
        const candidates = nextWindows
          .filter((w) => w.isOpen && !w.isMinimized)
          .sort((a, b) => b.zIndex - a.zIndex);
        nextActive = candidates[0]?.id ?? null;
      }
      return {
        ...prev,
        windows: nextWindows,
        activeWindowId: nextActive,
      };
    });
  }, []);

  const minimizeWindow = useCallback((id: AppId) => {
    soundFx.playMouseClick(0);
    setDesktopState((prev) => {
      const nextWindows = prev.windows.map((win) =>
        win.id === id ? { ...win, isMinimized: true } : win
      );
      let nextActive = prev.activeWindowId;
      if (prev.activeWindowId === id) {
        const candidates = nextWindows
          .filter((w) => w.isOpen && !w.isMinimized)
          .sort((a, b) => b.zIndex - a.zIndex);
        nextActive = candidates[0]?.id ?? null;
      }
      return {
        ...prev,
        windows: nextWindows,
        activeWindowId: nextActive,
      };
    });
  }, []);

  const toggleMaximizeWindow = useCallback((id: AppId) => {
    soundFx.playMouseClick(0);
    setDesktopState((prev) => {
      const nextZ = prev.topZ + 1;
      return {
        windows: prev.windows.map((win) =>
          win.id === id
            ? {
                ...win,
                isMaximized: !win.isMaximized,
                isMinimized: false,
                zIndex: nextZ,
              }
            : win
        ),
        activeWindowId: id,
        topZ: nextZ,
      };
    });
  }, []);

  const moveWindow = useCallback((id: AppId, x: number, y: number) => {
    setDesktopState((prev) => ({
      ...prev,
      windows: prev.windows.map((win) =>
        win.id === id ? { ...win, x, y } : win
      ),
    }));
  }, []);

  const handleTaskbarTabClick = useCallback(
    (id: AppId) => {
      const target = windows.find((w) => w.id === id);
      if (!target) return;
      setStartMenuOpen(false);
      if (activeWindowId === id && !target.isMinimized) {
        minimizeWindow(id);
      } else {
        soundFx.playMouseClick(0);
        focusWindow(id);
      }
    },
    [windows, activeWindowId, minimizeWindow, focusWindow]
  );

  const handleSwitchWallpaper = useCallback(() => {
    soundFx.playMouseClick(0);
    setWallpaperIndex((prev) => (prev + 1) % WALLPAPERS.length);
  }, []);

  useEffect(() => {
    if (!launchAppSignal) return;
    if (lastLaunchSeqRef.current === launchAppSignal.seq) return;

    const timerId = window.setTimeout(() => {
      if (lastLaunchSeqRef.current === launchAppSignal.seq) return;
      lastLaunchSeqRef.current = launchAppSignal.seq;
      openApp(launchAppSignal.appId);
    }, 0);
    return () => window.clearTimeout(timerId);
  }, [launchAppSignal, openApp]);

  useEffect(() => {
    if (
      switchWallpaperSignal === undefined ||
      switchWallpaperSignal <= 0 ||
      lastWallpaperSeqRef.current === switchWallpaperSignal
    ) {
      return;
    }

    const timerId = window.setTimeout(() => {
      if (lastWallpaperSeqRef.current === switchWallpaperSignal) return;
      lastWallpaperSeqRef.current = switchWallpaperSignal;
      handleSwitchWallpaper();
    }, 0);
    return () => window.clearTimeout(timerId);
  }, [switchWallpaperSignal, handleSwitchWallpaper]);

  const handleResetDesktop = useCallback(() => {
    soundFx.playXpStartup();
    setDesktopState(createInitialDesktopState());
    setWallpaperIndex(0);
    setSelectedIconId(null);
    setStartMenuOpen(false);
  }, []);

  const handleMinesweeperSound = useCallback(
    (kind: "click" | "flag" | "win" | "lose") => {
      if (kind === "win") {
        soundFx.playXpStartup();
      } else if (kind === "lose") {
        soundFx.playErrorChime();
      } else if (kind === "flag") {
        soundFx.playMouseClick(2);
      } else {
        soundFx.playMouseClick(0);
      }
    },
    []
  );

  const currentWallpaper = WALLPAPERS[wallpaperIndex] ?? WALLPAPERS[0];

  const clampedWindows = useMemo(() => {
    if (desktopSize.width <= 0 || desktopSize.height <= 0) {
      return windows;
    }
    return windows.map((win) => {
      if (win.isMaximized) return win;
      const clampedW = Math.min(win.width, desktopSize.width);
      const clampedH = Math.min(win.height, desktopSize.height);
      const maxX = Math.max(0, desktopSize.width - clampedW);
      const maxY = Math.max(0, desktopSize.height - clampedH);
      return {
        ...win,
        width: clampedW,
        height: clampedH,
        x: Math.min(Math.max(0, win.x), maxX),
        y: Math.min(Math.max(0, win.y), maxY),
      };
    });
  }, [windows, desktopSize]);

  const renderAppBody = (win: WindowState) => {
    switch (win.id) {
      case "about":
        return <AboutApp onOpenApp={openApp} />;
      case "projects":
        return <ProjectsApp />;
      case "skills":
        return <SkillsApp />;
      case "terminal":
        return (
          <TerminalApp
            onOpenApp={openApp}
            virtualKeySignal={virtualKeySignal}
            isActive={activeWindowId === "terminal" && !win.isMinimized}
          />
        );
      case "contact":
        return <ContactApp />;
      case "minesweeper":
        return <MinesweeperApp onPlaySound={handleMinesweeperSound} />;
      case "notepad":
        return <NotepadApp initialText={XP_README_TEXT} fileName="README.txt" />;
      case "recycle":
        return <RecycleBinApp onItemCountChange={setRecycleCount} />;
    }
  };

  return (
    <div
      style={{ fontFamily: "Tahoma, 'Segoe UI', sans-serif" }}
      className={`relative w-full h-full overflow-hidden select-none flex flex-col bg-[#1F65CE] ${className}`.trim()}
    >
      {/* Desktop Surface Above Taskbar */}
      <div
        ref={desktopRef}
        onPointerDown={(e) => {
          if (e.target === e.currentTarget) {
            setSelectedIconId(null);
            setStartMenuOpen(false);
          }
        }}
        className="relative flex-1 min-h-0 w-full overflow-hidden"
      >
        <DesktopWallpaper id={currentWallpaper.id} />

        {/* Left 2-Column Desktop Icon Grid (8 Apps) */}
        <div
          role="list"
          aria-label="Desktop icons"
          onPointerDown={(e) => {
            if (e.target === e.currentTarget) {
              setSelectedIconId(null);
              setStartMenuOpen(false);
            }
          }}
          className="relative z-10 inline-grid grid-flow-col grid-rows-4 gap-x-1.5 gap-y-1.5 p-2"
        >
          {DESKTOP_ICONS.map((icon) => {
            const isSelected = selectedIconId === icon.id;
            const label =
              icon.id === "recycle" && recycleCount === 0
                ? "Recycle Bin (Empty)"
                : icon.label;

            return (
              <div key={icon.id} role="listitem" className="relative flex flex-col items-center">
                <button
                  type="button"
                  onPointerDown={(e) => {
                    e.stopPropagation();
                    lastIconPointerTypeRef.current = e.pointerType;
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setStartMenuOpen(false);
                    if (lastIconPointerTypeRef.current === "touch") {
                      openApp(icon.id);
                      return;
                    }
                    soundFx.playMouseClick(0);
                    setSelectedIconId(icon.id);
                  }}
                  onDoubleClick={(e) => {
                    e.stopPropagation();
                    openApp(icon.id);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openApp(icon.id);
                    }
                  }}
                  className={`flex w-[66px] flex-col items-center gap-0.5 rounded-[3px] border px-1 py-1 text-center transition-colors cursor-pointer ${
                    isSelected
                      ? "border-[#72B4FF] bg-[#316AC5]/70"
                      : "border-transparent hover:bg-white/15"
                  }`}
                >
                  <XpAppIcon
                    appId={icon.id}
                    size={26}
                    className="drop-shadow-[1px_2px_2px_rgba(0,0,0,0.6)]"
                  />
                  <span
                    className="line-clamp-2 w-full text-[10px] font-medium leading-[1.15] text-white"
                    style={{
                      textShadow:
                        "0 1px 2px rgba(0, 0, 0, 0.95), 1px 1px 1px rgba(0, 0, 0, 0.85)",
                    }}
                  >
                    {label}
                  </span>
                </button>

                {/* Touch / Single-Click Friendly Launch Pill When Selected */}
                {isSelected && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      openApp(icon.id);
                    }}
                    className="absolute -bottom-2 left-1/2 z-20 -translate-x-1/2 rounded-[2px] border border-white/85 bg-[#0A246A] px-1.5 py-[1px] text-[9px] font-bold text-white shadow-sm hover:bg-[#245EDC] cursor-pointer"
                  >
                    Open
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Open XP Windows Layer */}
        {clampedWindows.map((win) => (
          <XpWindow
            key={win.id}
            windowState={win}
            isActive={activeWindowId === win.id && !win.isMinimized}
            onFocus={focusWindow}
            onClose={closeWindow}
            onMinimize={minimizeWindow}
            onToggleMaximize={toggleMaximizeWindow}
            onMove={moveWindow}
            containerRef={desktopRef}
            taskbarHeight={0}
          >
            {renderAppBody(win)}
          </XpWindow>
        ))}
      </div>

      {/* Start Menu (Anchored Above h-8 Taskbar) */}
      <XpStartMenu
        isOpen={startMenuOpen}
        onClose={() => setStartMenuOpen(false)}
        onOpenApp={openApp}
        onSwitchWallpaper={handleSwitchWallpaper}
        onResetDesktop={handleResetDesktop}
        wallpaperLabel={currentWallpaper.label}
      />

      {/* Bottom Luna Blue Taskbar */}
      <XpTaskbar
        windows={windows}
        activeWindowId={activeWindowId}
        startMenuOpen={startMenuOpen}
        onToggleStartMenu={() => {
          soundFx.playMouseClick(0);
          setStartMenuOpen((prev) => !prev);
        }}
        onWindowTabClick={handleTaskbarTabClick}
        isMuted={effectiveMuted}
        onToggleMute={handleToggleMute}
        isZoomed={isZoomed}
        onToggleZoom={onToggleZoom}
      />
    </div>
  );
}

export default XpDesktop;
