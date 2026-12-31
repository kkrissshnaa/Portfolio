"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import type { RoomPropId } from "@/lib/roomAssets";
import { useDeskRoomActions } from "./IsometricDeskScene";
import {
  type FairyLightsMode,
  RoomArchitecture,
} from "./room/RoomArchitecture";
import { type HoveredPropInfo, RoomPropsLayer } from "./room/RoomPropsLayer";

export interface IsometricBackdropProps {
  className?: string;
}

interface RoomToast {
  readonly id: number;
  readonly message: string;
}

function formatLocalClock(): string {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  return `${hh}:${mm}`;
}

/**
 * Interactive 2.5D isometric pixel-art room diorama floating in a starry cosmos
 * built from staged room assets in `public/assets/room/`. Supports seamless
 * coexistence between "desk" mode (bridging foreground walnut studio desk
 * beneath the monitor/keyboard/mouse) and "room" mode (unobstructed room view),
 * plus direct Fullscreen Desktop Showcase launch via the Workstation PC prop.
 */
export function IsometricBackdrop({ className = "" }: IsometricBackdropProps) {
  const roomActions = useDeskRoomActions();
  const viewMode = roomActions?.viewMode ?? "desk";

  const [fireplaceLit, setFireplaceLit] = useState(true);
  const [lampOn, setLampOn] = useState(true);
  const [lightsMode, setLightsMode] = useState<FairyLightsMode>("twinkle");
  const [ramenBoostKey, setRamenBoostKey] = useState(0);
  const [coffeeBoostKey, setCoffeeBoostKey] = useState(0);
  const [katanaGlintKey, setKatanaGlintKey] = useState(0);
  const [rugSparkleKey, setRugSparkleKey] = useState(0);
  const [clockTimeLabel, setClockTimeLabel] = useState("--:--");
  const [hoveredItem, setHoveredItem] = useState<HoveredPropInfo | null>(null);
  const [toast, setToast] = useState<RoomToast | null>(null);

  const toastSeqRef = useRef(0);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const syncClock = () => setClockTimeLabel(formatLocalClock());
    syncClock();
    const intervalId = window.setInterval(syncClock, 15_000);
    return () => window.clearInterval(intervalId);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((message: string) => {
    toastSeqRef.current += 1;
    const nextId = toastSeqRef.current;
    setToast({ id: nextId, message });

    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast((current) => (current?.id === nextId ? null : current));
      toastTimerRef.current = null;
    }, 2600);
  }, []);

  const handleToggleLights = useCallback(() => {
    roomActions?.playRoomSound("click");
    setLightsMode((prev) => {
      const next: FairyLightsMode =
        prev === "twinkle" ? "steady" : prev === "steady" ? "off" : "twinkle";
      const label =
        next === "twinkle" ? "Twinkle" : next === "steady" ? "Steady" : "Off";
      showToast(`Fairy lights: ${label}`);
      return next;
    });
  }, [roomActions, showToast]);

  const handleTriggerProp = useCallback(
    (propId: RoomPropId) => {
      switch (propId) {
        case "desktop-computer-with-monitor_sw": {
          roomActions?.playRoomSound("open");
          roomActions?.launchDesktopShowcase("projects");
          showToast("Launching Fullscreen Desktop Showcase");
          break;
        }
        case "fireplace_lit_SW_64x64_12f": {
          roomActions?.playRoomSound("click");
          setFireplaceLit((prev) => {
            const next = !prev;
            showToast(next ? "Fireplace: Lit" : "Fireplace: Embers");
            return next;
          });
          break;
        }
        case "floor_lamp_on_brass": {
          roomActions?.playRoomSound("click");
          setLampOn((prev) => {
            const next = !prev;
            showToast(next ? "Brass lamp: On" : "Brass lamp: Off");
            return next;
          });
          break;
        }
        case "painting_hills_SW": {
          roomActions?.playRoomSound("click");
          roomActions?.switchWallpaper();
          showToast("Wallpaper cycled!");
          break;
        }
        case "wall-picture-landscape_se": {
          roomActions?.playRoomSound("open");
          roomActions?.openApp("about");
          showToast("Opened About Me");
          break;
        }
        case "wall-clock_se": {
          roomActions?.playRoomSound("open");
          roomActions?.openApp("terminal");
          showToast(`Studio time ${clockTimeLabel} — Terminal opened`);
          break;
        }
        case "bookcase_low_walnut_SW": {
          roomActions?.playRoomSound("open");
          roomActions?.openApp("skills");
          showToast("Opened Skills Matrix");
          break;
        }
        case "chest_walnut_SW": {
          roomActions?.playRoomSound("open");
          roomActions?.openApp("recycle");
          showToast("Opened Archive Chest");
          break;
        }
        case "monstera_terracotta": {
          roomActions?.playRoomSound("click");
          showToast("Monstera misted +1");
          break;
        }
        case "jp4_03_bonsai_pine_pot_2x": {
          roomActions?.playRoomSound("click");
          showToast("Bonsai zen +1");
          break;
        }
        case "jp3_02_bowl_ramen_2x": {
          roomActions?.playRoomSound("click");
          setRamenBoostKey((prev) => prev + 1);
          showToast("Ramen hot!");
          break;
        }
        case "coffee-mug-and-thermos_sw": {
          roomActions?.playRoomSound("click");
          setCoffeeBoostKey((prev) => prev + 1);
          showToast("Espresso topped up!");
          break;
        }
        case "jp1_07_katana_wooden_stand_2x": {
          roomActions?.playRoomSound("key");
          setKatanaGlintKey((prev) => prev + 1);
          showToast("Craftsmanship: 100%");
          break;
        }
        case "rug_star_purple": {
          roomActions?.playRoomSound("click");
          setRugSparkleKey((prev) => prev + 1);
          showToast("Starlight rug sparkles!");
          break;
        }
        default:
          break;
      }
    },
    [clockTimeLabel, roomActions, showToast],
  );

  return (
    <div
      className={`pointer-events-none relative select-none ${className}`}
      aria-label="Interactive 2.5D starry isometric studio room"
    >
      <RoomArchitecture
        viewMode={viewMode}
        lightsMode={lightsMode}
        lampOn={lampOn}
        fireplaceLit={fireplaceLit}
        onToggleLights={handleToggleLights}
        onHoverItem={setHoveredItem}
      />

      <RoomPropsLayer
        viewMode={viewMode}
        fireplaceLit={fireplaceLit}
        lampOn={lampOn}
        ramenBoostKey={ramenBoostKey}
        coffeeBoostKey={coffeeBoostKey}
        katanaGlintKey={katanaGlintKey}
        rugSparkleKey={rugSparkleKey}
        clockTimeLabel={clockTimeLabel}
        hoveredItem={hoveredItem}
        onHoverItem={setHoveredItem}
        onTriggerProp={handleTriggerProp}
      />

      {/* Non-blocking Auto-Dismissing Room Interaction Toast */}
      {toast && (
        <div
          key={toast.id}
          role="status"
          aria-live="polite"
          className="pointer-events-none absolute bottom-[2.2%] left-[1.8%] z-[70] inline-flex items-center gap-1.5 rounded-[5px] border border-amber-300/65 bg-[#120e1e]/92 px-2.5 py-1 shadow-[0_8px_20px_rgba(4,2,10,0.85)] backdrop-blur-sm"
        >
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-amber-300 shadow-[0_0_6px_#fcd34d]"
          />
          <span className="font-mono text-[10px] font-bold tracking-[0.04em] text-amber-100">
            {toast.message}
          </span>
        </div>
      )}
    </div>
  );
}

export default IsometricBackdrop;
