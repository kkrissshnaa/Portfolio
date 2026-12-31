"use client";

import React, { useEffect, useState } from "react";
import type { AppId, WindowState } from "./types";
import { XpAppIcon } from "./XpWindow";

export interface XpTaskbarProps {
  windows: WindowState[];
  activeWindowId: AppId | null;
  startMenuOpen: boolean;
  onToggleStartMenu: () => void;
  onWindowTabClick: (id: AppId) => void;
  isMuted?: boolean;
  onToggleMute?: () => void;
  isZoomed?: boolean;
  onToggleZoom?: () => void;
  className?: string;
}

function formatXpTime(date: Date): string {
  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

/**
 * Classic Windows XP Luna Blue bottom taskbar with Start button, open window tabs,
 * audio/zoom controls, and live HH:MM AM/PM tray clock.
 */
export function XpTaskbar({
  windows,
  activeWindowId,
  startMenuOpen,
  onToggleStartMenu,
  onWindowTabClick,
  isMuted = false,
  onToggleMute,
  isZoomed = false,
  onToggleZoom,
  className = "",
}: XpTaskbarProps) {
  const [clockText, setClockText] = useState<string>("");

  useEffect(() => {
    const syncClock = () => {
      setClockText(formatXpTime(new Date()));
    };
    const initTimer = window.setTimeout(syncClock, 0);
    const intervalId = window.setInterval(syncClock, 10000);
    return () => {
      window.clearTimeout(initTimer);
      window.clearInterval(intervalId);
    };
  }, []);

  const openWindows = windows.filter((w) => w.isOpen);

  return (
    <div
      role="toolbar"
      aria-label="Windows XP Taskbar"
      style={{
        background:
          "linear-gradient(180deg, #4993E6 0%, #245EDC 12%, #225AD7 50%, #1F57D0 85%, #1941A5 100%)",
        boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.35)",
        fontFamily: "Tahoma, 'Segoe UI', sans-serif",
      }}
      className={`relative z-[9000] flex h-8 w-full shrink-0 items-center justify-between border-t border-[#1240A4] select-none ${className}`.trim()}
    >
      {/* Green Glossy Start Button */}
      <button
        type="button"
        data-xp-start-trigger="true"
        aria-expanded={startMenuOpen}
        aria-haspopup="menu"
        onClick={onToggleStartMenu}
        style={{
          background: startMenuOpen
            ? "linear-gradient(180deg, #276B25 0%, #2F802C 25%, #3B9838 88%, #256123 100%)"
            : "linear-gradient(180deg, #6CC067 0%, #44A841 14%, #379434 78%, #236B20 100%)",
          boxShadow: startMenuOpen
            ? "inset 1px 2px 4px rgba(0, 0, 0, 0.5), 1px 0 3px rgba(0, 0, 0, 0.35)"
            : "inset 0 1px 0 rgba(255, 255, 255, 0.55), 1px 0 4px rgba(0, 0, 0, 0.35)",
        }}
        className="flex h-full shrink-0 items-center gap-1.5 rounded-r-[11px] border-r border-[#184B15] pl-2.5 pr-3.5 text-white hover:brightness-105 cursor-pointer"
      >
        {/* 4-Color Retro Windows Flag */}
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          aria-hidden="true"
          className="drop-shadow-[1px_1px_1px_rgba(0,0,0,0.5)]"
        >
          <path d="M1.5 3.1C3.8 2.2 5.7 2.4 7.5 3.1V7.3C5.7 6.6 3.8 6.4 1.5 7.3V3.1Z" fill="#F25022" />
          <path d="M8.5 3.4C10.4 4.1 12.2 4.3 14.5 3.4V7.6C12.2 8.5 10.4 8.3 8.5 7.6V3.4Z" fill="#7FBA00" />
          <path d="M1.5 8.4C3.8 7.5 5.7 7.7 7.5 8.4V12.6C5.7 11.9 3.8 11.7 1.5 12.6V8.4Z" fill="#00A4EF" />
          <path d="M8.5 8.7C10.4 9.4 12.2 9.6 14.5 8.7V12.9C12.2 13.8 10.4 13.6 8.5 12.9V8.7Z" fill="#FFB900" />
        </svg>
        <span
          className="text-[13px] font-bold italic tracking-[0.02em] leading-none"
          style={{ textShadow: "1px 1px 2px rgba(0, 0, 0, 0.75)" }}
        >
          start
        </span>
      </button>

      {/* Open Window Tabs */}
      <div className="flex h-full min-w-0 flex-1 items-center gap-1 overflow-x-auto px-1.5 py-[3px]">
        {openWindows.map((win) => {
          const isFocusedTab = activeWindowId === win.id && !win.isMinimized;
          return (
            <button
              key={win.id}
              type="button"
              onClick={() => onWindowTabClick(win.id)}
              title={win.title}
              style={{
                background: isFocusedTab
                  ? "linear-gradient(180deg, #163E99 0%, #1C4CB6 35%, #245BD1 100%)"
                  : "linear-gradient(180deg, #4C8EF0 0%, #387AE4 24%, #2B6AD5 86%, #245CC1 100%)",
                boxShadow: isFocusedTab
                  ? "inset 1px 1px 3px rgba(0, 0, 0, 0.55)"
                  : "inset 0 1px 0 rgba(255, 255, 255, 0.35)",
              }}
              className={`flex h-full min-w-[54px] max-w-[164px] flex-1 items-center gap-1.5 rounded-[3px] border px-2 text-left text-[11px] text-white transition-all cursor-pointer ${
                isFocusedTab
                  ? "border-[#0F2C73] font-semibold"
                  : "border-[#1C4CA8] hover:brightness-110"
              }`}
            >
              <XpAppIcon appId={win.id} size={14} />
              <span
                className="truncate"
                style={{ textShadow: "1px 1px 0 rgba(0, 0, 0, 0.45)" }}
              >
                {win.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* System Tray (#0E8AEF lighter blue tray) */}
      <div
        style={{
          background:
            "linear-gradient(180deg, #179AF7 0%, #0E8AEF 22%, #0C7BD8 86%, #0964B8 100%)",
          boxShadow:
            "inset 1px 0 0 rgba(255, 255, 255, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.25)",
        }}
        className="flex h-full shrink-0 items-center gap-1.5 border-l border-[#0B3C8E] px-2.5 text-white"
      >
        {onToggleMute && (
          <button
            type="button"
            onClick={onToggleMute}
            title={isMuted ? "Unmute sound effects" : "Mute sound effects"}
            aria-label={isMuted ? "Unmute sound effects" : "Mute sound effects"}
            aria-pressed={isMuted}
            className="flex h-5 w-5 items-center justify-center rounded-[2px] hover:bg-white/15 active:bg-black/20 cursor-pointer"
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M2.5 6H5.2L8.8 3V13L5.2 10H2.5V6Z"
                fill="#FFFFFF"
                stroke="#0A3A7A"
                strokeWidth="0.7"
              />
              {isMuted ? (
                <path
                  d="M11 5.5L14.2 10.5M14.2 5.5L11 10.5"
                  stroke="#FF5252"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              ) : (
                <>
                  <path
                    d="M10.8 5.8C11.7 6.8 11.7 9.2 10.8 10.2"
                    stroke="#D8F3FF"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M12.6 4.2C14.1 6 14.1 10 12.6 11.8"
                    stroke="#D8F3FF"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />
                </>
              )}
            </svg>
          </button>
        )}

        {onToggleZoom && (
          <button
            type="button"
            onClick={onToggleZoom}
            title={isZoomed ? "Zoom out to full desk" : "Zoom into monitor"}
            aria-label={isZoomed ? "Zoom out to full desk" : "Zoom into monitor"}
            aria-pressed={isZoomed}
            className={`flex h-5 w-5 items-center justify-center rounded-[2px] cursor-pointer ${
              isZoomed
                ? "bg-white/25 ring-1 ring-white/50"
                : "hover:bg-white/15 active:bg-black/20"
            }`}
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <rect
                x="1.5"
                y="2.5"
                width="13"
                height="9"
                rx="1"
                fill="#DCEBFF"
                stroke="#0B3A7A"
                strokeWidth="1.1"
              />
              <rect x="3" y="4" width="10" height="6" fill="#2A74DE" />
              <path d="M6.5 11.5V13.5M9.5 11.5V13.5M5 13.5H11" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />
              {isZoomed ? (
                <path d="M6 7H10" stroke="#FFFFFF" strokeWidth="1.3" strokeLinecap="round" />
              ) : (
                <path d="M8 5.2V8.8M6.2 7H9.8" stroke="#FFFFFF" strokeWidth="1.3" strokeLinecap="round" />
              )}
            </svg>
          </button>
        )}

        <span
          className="min-w-[54px] text-right text-[11px] font-medium tabular-nums tracking-tight"
          style={{ textShadow: "1px 1px 0 rgba(0, 0, 0, 0.35)" }}
        >
          {clockText || "--:-- --"}
        </span>
      </div>
    </div>
  );
}

export default XpTaskbar;
