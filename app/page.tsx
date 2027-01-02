"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  IsometricDeskScene,
  type RoomSoundKind,
  type SceneViewMode,
} from "@/components/desk/IsometricDeskScene";
import { XpDesktop, type LaunchAppSignal } from "@/components/os/XpDesktop";
import type { AppId } from "@/components/os/types";
import { soundFx } from "@/lib/soundFx";

const WEATHER_CYCLE = ["clear", "cloudy", "rain", "storm"] as const;
type WeatherMood = (typeof WEATHER_CYCLE)[number];

type TimePhase =
  | "predawn"
  | "sunrise"
  | "noon"
  | "afternoon"
  | "dusk"
  | "midnight";

interface TimeSnapshot {
  readonly phase: TimePhase;
  readonly label: string;
  readonly clock: string;
}

const WEATHER_META: Record<
  WeatherMood,
  {
    readonly label: string;
    readonly sprite: string | null;
    readonly badgeClass: string;
    readonly subTextClass: string;
  }
> = {
  clear: {
    label: "Clear",
    sprite: null,
    badgeClass: "border-[#4a3f66] hover:border-amber-300/75",
    subTextClass: "text-amber-200/90",
  },
  cloudy: {
    label: "Cloudy",
    sprite: "/assets/ui/pack2/weather_cloudy_night.png",
    badgeClass: "border-slate-400/60 hover:border-slate-300",
    subTextClass: "text-slate-300",
  },
  rain: {
    label: "Rain",
    sprite: "/assets/ui/pack2/weather_rain_night.png",
    badgeClass: "border-sky-400/65 hover:border-sky-300",
    subTextClass: "text-sky-200",
  },
  storm: {
    label: "Storm",
    sprite: "/assets/ui/pack2/weather_storm_night.png",
    badgeClass: "border-indigo-400/75 hover:border-amber-300",
    subTextClass: "text-indigo-200",
  },
};

function getLocalTimeSnapshot(now = new Date()): TimeSnapshot {
  const h = now.getHours();
  const m = now.getMinutes();
  const clock = `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;

  if (h >= 5 && h <= 7) {
    return { phase: "sunrise", label: "Sunrise", clock };
  }
  if (h >= 8 && h <= 13) {
    return { phase: "noon", label: "Daylight", clock };
  }
  if (h >= 14 && h <= 16) {
    return { phase: "afternoon", label: "Afternoon", clock };
  }
  if (h >= 17 && h <= 19) {
    return { phase: "dusk", label: "Dusk", clock };
  }
  if (h >= 20 || h === 0) {
    return { phase: "midnight", label: "Midnight", clock };
  }
  return { phase: "predawn", label: "Pre-Dawn", clock };
}

export default function HomePage() {
  const [viewMode, setViewMode] = useState<SceneViewMode>("room");
  const [isMuted, setIsMuted] = useState(false);
  const [weatherMood, setWeatherMood] = useState<WeatherMood>("clear");
  const [timeSnapshot, setTimeSnapshot] = useState<TimeSnapshot>({
    phase: "midnight",
    label: "Midnight",
    clock: "--:--",
  });
  const headerRef = useRef<HTMLElement | null>(null);
  const [launchAppSignal, setLaunchAppSignal] =
    useState<LaunchAppSignal | null>(null);
  const launchAppSeqRef = useRef(0);
  const [switchWallpaperSignal, setSwitchWallpaperSignal] = useState(0);

  useEffect(() => {
    soundFx.setMuted(isMuted);
  }, [isMuted]);

  useEffect(() => {
    const syncTime = () => setTimeSnapshot(getLocalTimeSnapshot());
    syncTime();
    const intervalId = window.setInterval(syncTime, 30_000);
    return () => window.clearInterval(intervalId);
  }, []);

  useEffect(() => {
    if (viewMode !== "fullscreen") return;
    const headerEl = headerRef.current;
    const active = document.activeElement;
    if (headerEl && active instanceof HTMLElement && headerEl.contains(active)) {
      active.blur();
    }
  }, [viewMode]);

  const handleSelectViewMode = useCallback((mode: SceneViewMode) => {
    soundFx.playMouseClick(0);
    setViewMode(mode);
  }, []);

  const handleChangeViewMode = useCallback((mode: SceneViewMode) => {
    setViewMode(mode);
  }, []);

  const handleToggleZoom = useCallback(() => {
    soundFx.playMouseClick(0);
    setViewMode((prev) => (prev === "fullscreen" ? "room" : "fullscreen"));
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

  const handleCycleWeather = useCallback(() => {
    const currentIdx = WEATHER_CYCLE.indexOf(weatherMood);
    const nextMood = WEATHER_CYCLE[(currentIdx + 1) % WEATHER_CYCLE.length];
    setWeatherMood(nextMood);
    soundFx.playMouseClick(0);
    window.dispatchEvent(
      new CustomEvent<WeatherMood>("portfolio:weather-mood", {
        detail: nextMood,
      }),
    );
  }, [weatherMood]);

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

  const isFullscreen = viewMode === "fullscreen";
  const isRoom = viewMode === "room";
  const weatherMeta = WEATHER_META[weatherMood];
  const weatherBadgeSrc =
    weatherMeta.sprite ?? `/assets/ui/pack2/time_${timeSnapshot.phase}.png`;
  const nextMood =
    WEATHER_CYCLE[
      (WEATHER_CYCLE.indexOf(weatherMood) + 1) % WEATHER_CYCLE.length
    ];

  return (
    <main className="pixel-ui-cursor relative flex-1 w-full min-h-dvh bg-[#0e0b16] overflow-hidden">
      {/* Minimal Indie HUD Corner Bar */}
      <header
        ref={headerRef}
        inert={isFullscreen}
        aria-label="Room HUD controls"
        className="pointer-events-none fixed inset-x-0 top-0 z-40 flex flex-wrap items-start justify-between gap-2 px-2.5 pt-2.5 sm:px-3.5 sm:pt-3"
      >
        {/* Top-Left Pixel-Framed Brand Badge */}
        <div className="pixel-panel-dark pointer-events-auto relative inline-flex min-h-[34px] items-center gap-2 px-3 py-1 backdrop-blur-sm">
          {/* Crisp UI_Flat_Frame01a/Banner corner pixel rivets */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-0.5 top-0.5 h-[3px] w-[3px] bg-amber-300/75"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-0.5 top-0.5 h-[3px] w-[3px] bg-amber-300/75"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0.5 left-0.5 h-[3px] w-[3px] bg-slate-400/55"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0.5 right-0.5 h-[3px] w-[3px] bg-slate-400/55"
          />

          <span
            aria-hidden="true"
            className="animate-hud-pulse h-2 w-2 shrink-0 bg-emerald-400 shadow-[0_0_8px_#34d399]"
          />
          <span className="font-pixel-high text-[16px] sm:text-[18px] leading-none tracking-[0.06em] text-slate-100 whitespace-nowrap">
            KRISHNA // ISOMETRIC PORTFOLIO OS
          </span>
        </div>

        {/* Top-Right Time & Weather Jewel + View Mode Pills + Sound Control */}
        <div className="flex flex-col items-end gap-1">
          <div className="pointer-events-auto flex flex-wrap items-center justify-end gap-1.5">
            {/* Interactive Time & Weather Pixel Widget */}
            <button
              type="button"
              onClick={handleCycleWeather}
              aria-label={`Studio time ${timeSnapshot.clock} (${timeSnapshot.label}), weather ${weatherMeta.label}. Click to switch to ${WEATHER_META[nextMood].label}.`}
              title={`Sky: ${timeSnapshot.label} (${timeSnapshot.clock}) - Weather: ${weatherMeta.label}. Click to cycle weather (${WEATHER_META[nextMood].label}).`}
              className={`pixel-panel-dark inline-flex min-h-[34px] items-center gap-1.5 px-2 py-0.5 backdrop-blur-sm transition-colors cursor-pointer ${weatherMeta.badgeClass}`}
            >
              <Image
                src={weatherBadgeSrc}
                alt=""
                width={48}
                height={48}
                unoptimized
                loading="eager"
                className="h-7 w-7 shrink-0 object-contain pixelated"
              />
              <span className="flex flex-col items-start text-left">
                <span className="font-pixel-mid text-[16px] leading-[0.85] tracking-[0.04em] text-slate-100 whitespace-nowrap">
                  {timeSnapshot.clock}
                </span>
                <span
                  className={`font-pixel-small text-[16px] leading-[0.85] tracking-[0.04em] whitespace-nowrap ${weatherMeta.subTextClass}`}
                >
                  {weatherMeta.label}
                </span>
              </span>
            </button>

            <div
              role="group"
              aria-label="Scene view modes"
              className="pixel-panel-dark inline-flex min-h-[34px] items-center gap-1 p-0.5 backdrop-blur-sm"
            >
              <button
                type="button"
                onClick={() => handleSelectViewMode("room")}
                aria-pressed={isRoom}
                title="Explore the interactive 2.5D isometric studio room"
                className={`inline-flex items-center gap-1.5 border px-2 py-1 font-pixel-mid text-[16px] leading-none tracking-[0.04em] transition-colors cursor-pointer ${
                  isRoom
                    ? "border-teal-400/75 bg-teal-500/22 text-teal-100 shadow-[inset_0_1px_0_rgba(153,246,228,0.28)]"
                    : "border-transparent text-slate-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                <Image
                  src="/assets/icons/essential/Home.png"
                  alt=""
                  width={16}
                  height={16}
                  unoptimized
                  loading="eager"
                  className="h-4 w-4 shrink-0 pixelated"
                />
                <span>Room View</span>
              </button>

              <button
                type="button"
                onClick={() => handleSelectViewMode("fullscreen")}
                aria-pressed={isFullscreen}
                title="Open full-viewport Windows XP Portfolio OS showcase"
                className={`inline-flex items-center gap-1.5 border px-2 py-1 font-pixel-mid text-[16px] leading-none tracking-[0.04em] transition-colors cursor-pointer ${
                  isFullscreen
                    ? "border-sky-400/75 bg-sky-500/25 text-sky-100 shadow-[inset_0_1px_0_rgba(186,230,253,0.28)]"
                    : "border-transparent text-amber-200/95 hover:bg-white/5 hover:text-amber-100"
                }`}
              >
                <Image
                  src="/assets/icons/essential/Monitor.png"
                  alt=""
                  width={16}
                  height={16}
                  unoptimized
                  loading="eager"
                  className="h-4 w-4 shrink-0 pixelated"
                />
                <span>Fullscreen OS</span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleToggleMute}
              aria-pressed={isMuted}
              title={
                isMuted
                  ? "Unmute room & OS audio"
                  : "Mute room & OS audio"
              }
              className={`pixel-panel-dark inline-flex min-h-[34px] items-center gap-1.5 px-2.5 py-1 font-pixel-mid text-[16px] leading-none tracking-[0.04em] backdrop-blur-sm transition-colors cursor-pointer ${
                isMuted
                  ? "border-[#3c344f] text-slate-400 hover:border-slate-500/60 hover:text-slate-200"
                  : "border-[#3d5b66] text-teal-200 hover:border-teal-400/65 hover:bg-[#1a1829]"
              }`}
            >
              <Image
                src={
                  isMuted
                    ? "/assets/icons/essential/SpeakerMute.png"
                    : "/assets/icons/essential/SpeakerOn.png"
                }
                alt=""
                width={16}
                height={16}
                unoptimized
                loading="eager"
                className="h-4 w-4 shrink-0 pixelated"
              />
              <span>{isMuted ? "Muted" : "Sound On"}</span>
            </button>
          </div>

          <p
            className={`hidden sm:block px-1.5 py-0.5 font-pixel-small text-[16px] leading-none tracking-[0.03em] text-slate-300/80 transition-opacity duration-300 ${
              isFullscreen ? "opacity-0" : "opacity-100"
            }`}
          >
            Click interactive room props - tap Workstation PC for Fullscreen OS
          </p>
        </div>
      </header>

      {/* Interactive 2.5D Isometric Room + Hosted Windows XP Portfolio OS */}
      <IsometricDeskScene
        viewMode={viewMode}
        onChangeViewMode={handleChangeViewMode}
        onOpenApp={handleOpenApp}
        onSwitchWallpaper={handleSwitchWallpaper}
        onRoomSound={handleRoomSound}
        isZoomed={isFullscreen}
        onToggleZoom={handleToggleZoom}
      >
        <XpDesktop
          isZoomed={isFullscreen}
          onToggleZoom={handleToggleZoom}
          isMuted={isMuted}
          onToggleMute={handleToggleMute}
          launchAppSignal={launchAppSignal}
          switchWallpaperSignal={switchWallpaperSignal}
          className="xp-desktop-scope"
        />
      </IsometricDeskScene>
    </main>
  );
}
