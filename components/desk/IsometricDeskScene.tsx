"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { AppId } from "@/components/os/types";
import { IsometricBackdrop } from "./IsometricBackdrop";
import { IsometricKeyboard } from "./IsometricKeyboard";
import { IsometricMonitor } from "./IsometricMonitor";
import { IsometricMouse } from "./IsometricMouse";

export type SceneViewMode = "desk" | "room" | "fullscreen";
export type RoomSoundKind = "click" | "open" | "key";

export interface DeskRoomActions {
  viewMode: SceneViewMode;
  setViewMode: (mode: SceneViewMode) => void;
  launchDesktopShowcase: (appId?: AppId) => void;
  openApp: (appId: AppId) => void;
  switchWallpaper: () => void;
  playRoomSound: (kind?: RoomSoundKind) => void;
}

export const DeskRoomContext = createContext<DeskRoomActions | null>(null);

/**
 * Returns desk/room orchestration actions for interactive room props
 * rendered inside IsometricBackdrop, or null when outside IsometricDeskScene.
 */
export function useDeskRoomActions(): DeskRoomActions | null {
  return useContext(DeskRoomContext);
}

const VALID_APP_IDS = new Set<AppId>([
  "about",
  "projects",
  "skills",
  "terminal",
  "contact",
  "minesweeper",
  "notepad",
  "recycle",
]);

function extractAppId(detail: unknown): AppId | undefined {
  if (typeof detail === "string" && VALID_APP_IDS.has(detail as AppId)) {
    return detail as AppId;
  }
  if (
    detail &&
    typeof detail === "object" &&
    "appId" in detail &&
    typeof (detail as { appId?: unknown }).appId === "string"
  ) {
    const candidate = (detail as { appId: string }).appId;
    if (VALID_APP_IDS.has(candidate as AppId)) {
      return candidate as AppId;
    }
  }
  return undefined;
}

function extractSoundKind(detail: unknown): RoomSoundKind {
  if (detail === "click" || detail === "open" || detail === "key") {
    return detail;
  }
  if (detail && typeof detail === "object" && "kind" in detail) {
    const candidate = (detail as { kind?: unknown }).kind;
    if (candidate === "click" || candidate === "open" || candidate === "key") {
      return candidate;
    }
  }
  return "click";
}

export interface IsometricDeskSceneProps {
  children: React.ReactNode;
  onKeySound?: (code: string) => void;
  onMouseSound?: (button: number) => void;
  onVirtualKey?: (key: string, code: string) => void;
  isZoomed?: boolean;
  onToggleZoom?: () => void;
  viewMode?: SceneViewMode;
  onChangeViewMode?: (mode: SceneViewMode) => void;
  onOpenApp?: (appId: AppId) => void;
  onSwitchWallpaper?: () => void;
  onRoomSound?: (kind: RoomSoundKind) => void;
}

/**
 * Full-viewport indie-game isometric desk diorama composing the room backdrop,
 * ultrawide monitor housing the XP desktop, real-time 65% isometric keyboard,
 * and real-time isometric mouse with seamless desk, room, and fullscreen modes.
 */
export function IsometricDeskScene({
  children,
  onKeySound,
  onMouseSound,
  onVirtualKey,
  isZoomed,
  onToggleZoom,
  viewMode,
  onChangeViewMode,
  onOpenApp,
  onSwitchWallpaper,
  onRoomSound,
}: IsometricDeskSceneProps) {
  const [internalMode, setInternalMode] = useState<SceneViewMode>("desk");
  const [powerOn, setPowerOn] = useState(true);

  const effectiveMode: SceneViewMode =
    viewMode !== undefined
      ? viewMode
      : isZoomed !== undefined
      ? isZoomed
        ? "fullscreen"
        : "desk"
      : internalMode;

  const previousModeRef = useRef<Exclude<SceneViewMode, "fullscreen">>("desk");
  const effectiveModeRef = useRef<SceneViewMode>(effectiveMode);

  useEffect(() => {
    effectiveModeRef.current = effectiveMode;
    if (effectiveMode !== "fullscreen") {
      previousModeRef.current = effectiveMode;
    }
  }, [effectiveMode]);

  const setMode = useCallback(
    (nextMode: SceneViewMode) => {
      const current = effectiveModeRef.current;
      if (current !== "fullscreen" && nextMode === "fullscreen") {
        previousModeRef.current = current;
      }
      if (nextMode === "fullscreen") {
        setPowerOn(true);
      }
      if (onChangeViewMode) {
        onChangeViewMode(nextMode);
      } else if (onToggleZoom) {
        const isCurrentlyFull = current === "fullscreen";
        const willBeFull = nextMode === "fullscreen";
        if (isCurrentlyFull !== willBeFull) {
          onToggleZoom();
        }
      }
      if (viewMode === undefined && isZoomed === undefined) {
        setInternalMode(nextMode);
      }
    },
    [isZoomed, onChangeViewMode, onToggleZoom, viewMode]
  );

  const exitFullscreen = useCallback(() => {
    onRoomSound?.("click");
    const target = previousModeRef.current;
    if (onChangeViewMode) {
      onChangeViewMode(target);
      return;
    }
    if (onToggleZoom && effectiveModeRef.current === "fullscreen") {
      onToggleZoom();
      return;
    }
    setMode(target);
  }, [onChangeViewMode, onRoomSound, onToggleZoom, setMode]);

  const handleToggleMonitorZoom = useCallback(() => {
    if (onToggleZoom) {
      onToggleZoom();
      return;
    }
    setMode(effectiveModeRef.current === "fullscreen" ? "desk" : "fullscreen");
  }, [onToggleZoom, setMode]);

  const handleTogglePower = useCallback(() => {
    setPowerOn((prev) => !prev);
  }, []);

  const launchDesktopShowcase = useCallback(
    (appId?: AppId) => {
      if (!appId) {
        onRoomSound?.("open");
      }
      setPowerOn(true);
      setMode("fullscreen");
      if (appId) {
        onOpenApp?.(appId);
      }
    },
    [onOpenApp, onRoomSound, setMode]
  );

  const openApp = useCallback(
    (appId: AppId) => {
      setPowerOn(true);
      onOpenApp?.(appId);
    },
    [onOpenApp]
  );

  const switchWallpaper = useCallback(() => {
    onSwitchWallpaper?.();
  }, [onSwitchWallpaper]);

  const playRoomSound = useCallback(
    (kind: RoomSoundKind = "click") => {
      onRoomSound?.(kind);
    },
    [onRoomSound]
  );

  useEffect(() => {
    if (effectiveMode !== "fullscreen") return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || e.defaultPrevented || e.repeat) return;
      if (document.querySelector('[aria-label="Windows XP Start Menu"]')) {
        return;
      }
      exitFullscreen();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [effectiveMode, exitFullscreen]);

  useEffect(() => {
    const handleLaunchDesktop = (e: Event) => {
      const appId = extractAppId((e as CustomEvent<unknown>).detail);
      launchDesktopShowcase(appId);
    };

    const handleOpenAppEvent = (e: Event) => {
      const appId = extractAppId((e as CustomEvent<unknown>).detail);
      if (appId) {
        openApp(appId);
      }
    };

    const handleSwitchWallpaperEvent = () => {
      switchWallpaper();
    };

    const handleRoomSoundEvent = (e: Event) => {
      const kind = extractSoundKind((e as CustomEvent<unknown>).detail);
      playRoomSound(kind);
    };

    window.addEventListener("portfolio:launch-desktop", handleLaunchDesktop);
    window.addEventListener("portfolio:open-app", handleOpenAppEvent);
    window.addEventListener(
      "portfolio:switch-wallpaper",
      handleSwitchWallpaperEvent
    );
    window.addEventListener("portfolio:room-sound", handleRoomSoundEvent);

    return () => {
      window.removeEventListener(
        "portfolio:launch-desktop",
        handleLaunchDesktop
      );
      window.removeEventListener("portfolio:open-app", handleOpenAppEvent);
      window.removeEventListener(
        "portfolio:switch-wallpaper",
        handleSwitchWallpaperEvent
      );
      window.removeEventListener("portfolio:room-sound", handleRoomSoundEvent);
    };
  }, [launchDesktopShowcase, openApp, playRoomSound, switchWallpaper]);

  const roomActions = useMemo<DeskRoomActions>(
    () => ({
      viewMode: effectiveMode,
      setViewMode: setMode,
      launchDesktopShowcase,
      openApp,
      switchWallpaper,
      playRoomSound,
    }),
    [
      effectiveMode,
      launchDesktopShowcase,
      openApp,
      playRoomSound,
      setMode,
      switchWallpaper,
    ]
  );

  const isDesk = effectiveMode === "desk";
  const isRoom = effectiveMode === "room";
  const isFullscreen = effectiveMode === "fullscreen";

  return (
    <DeskRoomContext.Provider value={roomActions}>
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

        {/* Unified 31:20 (1240:800) Isometric Diorama Stage */}
        <div
          className="relative aspect-[31/20] shrink-0"
          style={{
            width: "min(98vw, calc(96dvh * 1.55), 1380px)",
          }}
        >
          {/* Cozy 2.5D Room & Desk Backdrop */}
          <div
            aria-hidden={isFullscreen}
            className={`absolute inset-0 z-10 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isFullscreen
                ? "opacity-15 scale-[0.96] pointer-events-none invisible"
                : "opacity-100 scale-100"
            }`}
          >
            <IsometricBackdrop className="w-full h-full" />
          </div>

          {/* Centered Ultrawide Monitor (Desk) / True Fullscreen Showcase */}
          <div
            aria-hidden={isRoom}
            className={
              isFullscreen
                ? "fixed inset-0 z-50 w-screen h-dvh bg-[#0e0b16] p-1 sm:p-2 flex flex-col"
                : `absolute left-1/2 -translate-x-1/2 top-[2.2%] z-20 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isRoom
                      ? "opacity-0 scale-95 translate-y-3 pointer-events-none invisible"
                      : "opacity-100 scale-100 translate-y-0"
                  }`
            }
            style={isFullscreen ? undefined : { width: "56.5%" }}
          >
            <IsometricMonitor
              isZoomed={isFullscreen}
              isFullscreen={isFullscreen}
              onToggleZoom={handleToggleMonitorZoom}
              powerOn={powerOn}
              onTogglePower={handleTogglePower}
            >
              {children}
            </IsometricMonitor>

            {/* Subtle Floating Exit Controls in Fullscreen Showcase */}
            {isFullscreen && (
              <div
                role="toolbar"
                aria-label="Fullscreen showcase controls"
                className="pointer-events-auto fixed bottom-10 right-3 z-[60] flex items-center gap-1 rounded-full border border-[#4a4063]/90 bg-[#141020]/90 px-2 py-1 shadow-[0_8px_24px_rgba(4,3,10,0.75)] backdrop-blur-md"
              >
                <button
                  type="button"
                  onClick={exitFullscreen}
                  className="inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider text-amber-200 hover:bg-white/10 hover:text-amber-100 transition-colors cursor-pointer"
                >
                  <span aria-hidden="true">←</span>
                  <span>Exit Fullscreen (Esc)</span>
                </button>
                <span aria-hidden="true" className="h-3 w-px bg-[#4a4063]" />
                <button
                  type="button"
                  onClick={() => {
                    onRoomSound?.("click");
                    setMode("desk");
                  }}
                  className="rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-slate-200/90 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
                >
                  Desk Setup
                </button>
                <span aria-hidden="true" className="h-3 w-px bg-[#4a4063]" />
                <button
                  type="button"
                  onClick={() => {
                    onRoomSound?.("click");
                    setMode("room");
                  }}
                  className="rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-teal-200/90 hover:bg-white/10 hover:text-teal-100 transition-colors cursor-pointer"
                >
                  Back to Room
                </button>
              </div>
            )}
          </div>

          {/* Centered 65% Isometric Keyboard on Table */}
          <div
            aria-hidden={!isDesk}
            className={`absolute left-[25.5%] top-[60.5%] w-[47.2%] z-20 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isDesk
                ? "opacity-100 translate-y-0 scale-100"
                : "opacity-0 translate-y-6 scale-95 pointer-events-none invisible"
            }`}
          >
            <IsometricKeyboard
              onVirtualKey={onVirtualKey}
              onKeySound={onKeySound}
            />
          </div>

          {/* Isometric Mouse & Mousepad on Right Side of Table */}
          <div
            aria-hidden={!isDesk}
            className={`absolute left-[72.8%] top-[59.6%] w-[20.6%] z-20 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isDesk
                ? "opacity-100 translate-y-0 scale-100"
                : "opacity-0 translate-y-6 scale-95 pointer-events-none invisible"
            }`}
          >
            <IsometricMouse onMouseSound={onMouseSound} />
          </div>
        </div>
      </div>
    </DeskRoomContext.Provider>
  );
}

export default IsometricDeskScene;
