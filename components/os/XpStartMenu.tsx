"use client";

import React, { useEffect, useRef } from "react";
import type { AppId } from "./types";
import { XpAppIcon } from "./XpWindow";

export interface XpStartMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenApp: (id: AppId) => void;
  onSwitchWallpaper: () => void;
  onResetDesktop: () => void;
  wallpaperLabel?: string;
  userName?: string;
  className?: string;
}

interface StartAppItem {
  id: AppId;
  label: string;
  subtitle?: string;
}

const PRIMARY_APPS: StartAppItem[] = [
  { id: "projects", label: "Projects", subtitle: "Featured Builds" },
  { id: "about", label: "About Me", subtitle: "Krishna Bhardwaj" },
  { id: "skills", label: "Skills", subtitle: "Stack & Tooling" },
  { id: "terminal", label: "Command Prompt", subtitle: "C:\\KRISHNA>" },
  { id: "contact", label: "Contact", subtitle: "Links & Email" },
];

const MINI_APPS: StartAppItem[] = [
  { id: "minesweeper", label: "Minesweeper", subtitle: "Classic 9×9" },
  { id: "notepad", label: "Notepad", subtitle: "README.txt" },
];

/**
 * Classic two-column Windows XP Luna Blue Start Menu anchored above the Start button.
 */
export function XpStartMenu({
  isOpen,
  onClose,
  onOpenApp,
  onSwitchWallpaper,
  onResetDesktop,
  wallpaperLabel,
  userName = "Krishna Bhardwaj",
  className = "",
}: XpStartMenuProps) {
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest("[data-xp-start-trigger]")) return;
      if (menuRef.current && !menuRef.current.contains(target)) {
        onClose();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const launchApp = (id: AppId) => {
    onOpenApp(id);
    onClose();
  };

  return (
    <div
      ref={menuRef}
      role="menu"
      aria-label="Windows XP Start Menu"
      style={{
        boxShadow: "2px 4px 18px rgba(0, 0, 0, 0.52)",
        fontFamily: "Tahoma, 'Segoe UI', sans-serif",
      }}
      className={`absolute bottom-8 left-0 z-[9500] flex max-h-[calc(100%-36px)] w-[336px] max-w-[calc(100%-8px)] flex-col overflow-hidden rounded-t-[8px] border-2 border-[#0054E3] bg-[#0054E3] select-none ${className}`.trim()}
    >
      {/* Top Luna Blue User Banner */}
      <div
        style={{
          background:
            "linear-gradient(180deg, #1E64D8 0%, #2471E6 55%, #1652C0 100%)",
          boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.4)",
        }}
        className="flex shrink-0 items-center gap-2.5 px-3 py-2 text-white"
      >
        {/* Pixel Art Developer Avatar */}
        <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-[4px] border-2 border-white/85 bg-[#DCEBFF] shadow-sm">
          <svg
            width="34"
            height="34"
            viewBox="0 0 16 16"
            shapeRendering="crispEdges"
            aria-hidden="true"
          >
            <rect width="16" height="16" fill="#C4DCFF" />
            {/* Hair */}
            <rect x="4" y="2" width="8" height="2" fill="#231F20" />
            <rect x="3" y="3" width="2" height="3" fill="#231F20" />
            <rect x="11" y="3" width="2" height="3" fill="#231F20" />
            {/* Face */}
            <rect x="4" y="4" width="8" height="6" fill="#E9B88A" />
            {/* Glasses */}
            <rect x="4" y="6" width="3" height="2" fill="#183259" />
            <rect x="9" y="6" width="3" height="2" fill="#183259" />
            <rect x="7" y="6" width="2" height="1" fill="#183259" />
            <rect x="5" y="6" width="1" height="1" fill="#89C4FF" />
            <rect x="10" y="6" width="1" height="1" fill="#89C4FF" />
            {/* Smile */}
            <rect x="7" y="9" width="2" height="1" fill="#9E563B" />
            {/* Hoodie */}
            <rect x="3" y="11" width="10" height="5" fill="#1D5BD6" />
            <rect x="6" y="11" width="4" height="5" fill="#3276F0" />
            <rect x="6" y="10" width="4" height="1" fill="#D49E6E" />
          </svg>
        </div>

        <div className="min-w-0">
          <div
            className="truncate text-[13px] font-bold leading-tight"
            style={{ textShadow: "1px 1px 1px rgba(0, 0, 0, 0.75)" }}
          >
            {userName}
          </div>
          <div className="truncate text-[10px] text-[#CBE0FF]">
            Portfolio OS · XP Edition
          </div>
        </div>
      </div>

      {/* Classic XP Orange Accent Divider */}
      <div
        className="h-[2px] w-full shrink-0"
        style={{
          background:
            "linear-gradient(90deg, #E58325 0%, #F8AF54 55%, rgba(248,175,84,0.1) 100%)",
        }}
      />

      {/* Two-Column Body */}
      <div className="flex min-h-0 flex-1 overflow-y-auto bg-white">
        {/* Left White Column: Apps */}
        <div className="flex w-[53%] flex-col border-r border-[#9EBEE8] bg-white px-1.5 py-1.5">
          {PRIMARY_APPS.map((item) => (
            <button
              key={item.id}
              type="button"
              role="menuitem"
              onClick={() => launchApp(item.id)}
              className="group flex w-full items-center gap-2 rounded-[3px] px-1.5 py-1 text-left hover:bg-[#316AC5] hover:text-white cursor-pointer"
            >
              <XpAppIcon appId={item.id} size={20} />
              <div className="min-w-0 flex-1">
                <div className="truncate text-[11px] font-bold leading-tight text-[#1E1E1E] group-hover:text-white">
                  {item.label}
                </div>
                {item.subtitle && (
                  <div className="truncate text-[9.5px] leading-tight text-[#666666] group-hover:text-[#DCEAFF]">
                    {item.subtitle}
                  </div>
                )}
              </div>
            </button>
          ))}

          <div className="my-1 border-t border-[#DCDCDC]" />

          {MINI_APPS.map((item) => (
            <button
              key={item.id}
              type="button"
              role="menuitem"
              onClick={() => launchApp(item.id)}
              className="group flex w-full items-center gap-2 rounded-[3px] px-1.5 py-1 text-left hover:bg-[#316AC5] hover:text-white cursor-pointer"
            >
              <XpAppIcon appId={item.id} size={18} />
              <div className="min-w-0 flex-1">
                <div className="truncate text-[11px] font-bold leading-tight text-[#1E1E1E] group-hover:text-white">
                  {item.label}
                </div>
                {item.subtitle && (
                  <div className="truncate text-[9.5px] leading-tight text-[#666666] group-hover:text-[#DCEAFF]">
                    {item.subtitle}
                  </div>
                )}
              </div>
            </button>
          ))}
        </div>

        {/* Right Light-Blue Column (#D3E5FA): Quick Shortcuts */}
        <div className="flex w-[47%] flex-col bg-[#D3E5FA] px-1.5 py-1.5 text-[#0E2B61]">
          <a
            href="https://github.com/kkrissshnaa"
            target="_blank"
            rel="noopener noreferrer"
            role="menuitem"
            onClick={onClose}
            className="group flex items-center gap-2 rounded-[3px] px-1.5 py-1.5 text-[11px] font-semibold hover:bg-[#316AC5] hover:text-white"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0">
              <circle cx="8" cy="8" r="6.5" fill="#24292E" stroke="#FFFFFF" strokeWidth="0.8" />
              <path
                d="M5.5 11.8C5.5 11 5.8 10.4 6.2 10.1C4.7 9.9 3.8 9.1 3.8 7.6C3.8 7 4 6.5 4.4 6.1C4.3 5.9 4.3 5.3 4.5 4.8C4.5 4.8 5 4.7 6 5.4C6.5 5.2 7.5 5.2 8 5.2C8.5 5.2 9.5 5.2 10 5.4C11 4.7 11.5 4.8 11.5 4.8C11.7 5.3 11.7 5.9 11.6 6.1C12 6.5 12.2 7 12.2 7.6C12.2 9.1 11.3 9.9 9.8 10.1C10.2 10.4 10.5 11 10.5 11.8V13.4H5.5V11.8Z"
                fill="#FFFFFF"
              />
            </svg>
            <span className="truncate">GitHub</span>
          </a>

          <a
            href="https://linkedin.com/in/kkrissshnaa"
            target="_blank"
            rel="noopener noreferrer"
            role="menuitem"
            onClick={onClose}
            className="group flex items-center gap-2 rounded-[3px] px-1.5 py-1.5 text-[11px] font-semibold hover:bg-[#316AC5] hover:text-white"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0">
              <rect x="1.5" y="1.5" width="13" height="13" rx="2" fill="#0A66C2" stroke="#FFFFFF" strokeWidth="0.7" />
              <rect x="4" y="6.8" width="1.8" height="5.2" fill="#FFFFFF" />
              <circle cx="4.9" cy="4.7" r="1" fill="#FFFFFF" />
              <path d="M7.3 6.8H9V7.5C9.4 7 10 6.7 10.8 6.7C12 6.7 12.6 7.5 12.6 8.9V12H10.8V9.2C10.8 8.5 10.5 8.1 9.9 8.1C9.3 8.1 9 8.5 9 9.2V12H7.3V6.8Z" fill="#FFFFFF" />
            </svg>
            <span className="truncate">LinkedIn</span>
          </a>

          <a
            href="mailto:krishnabhardwaj.dev@gmail.com"
            role="menuitem"
            onClick={onClose}
            className="group flex items-center gap-2 rounded-[3px] px-1.5 py-1.5 text-[11px] font-semibold hover:bg-[#316AC5] hover:text-white"
          >
            <XpAppIcon appId="contact" size={16} />
            <span className="truncate">Email</span>
          </a>

          <div className="my-1 border-t border-[#A9C6EB]" />

          <button
            type="button"
            role="menuitem"
            onClick={() => launchApp("recycle")}
            className="group flex w-full items-center gap-2 rounded-[3px] px-1.5 py-1.5 text-left text-[11px] font-semibold hover:bg-[#316AC5] hover:text-white cursor-pointer"
          >
            <XpAppIcon appId="recycle" size={16} />
            <span className="truncate">Recycle Bin</span>
          </button>

          <button
            type="button"
            role="menuitem"
            onClick={() => {
              onSwitchWallpaper();
            }}
            className="group flex w-full items-center gap-2 rounded-[3px] px-1.5 py-1.5 text-left text-[11px] hover:bg-[#316AC5] hover:text-white cursor-pointer"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0">
              <rect x="1.5" y="2.5" width="13" height="9.5" rx="1" fill="#4BA3FF" stroke="#1E4B99" />
              <path d="M2 10.5C4.8 8.2 7.2 8.2 14 10.2V11.5H2V10.5Z" fill="#5CB85C" />
              <circle cx="5.2" cy="5.5" r="1.4" fill="#FFF2A6" />
              <path d="M6 12.2V14M10 12.2V14M4.5 14H11.5" stroke="#1E4B99" strokeWidth="1.1" strokeLinecap="round" />
            </svg>
            <div className="min-w-0 flex-1">
              <div className="truncate font-semibold leading-tight">Wallpaper</div>
              {wallpaperLabel && (
                <div className="truncate text-[9.5px] text-[#355A97] group-hover:text-[#DCEAFF]">
                  {wallpaperLabel}
                </div>
              )}
            </div>
          </button>

          <button
            type="button"
            role="menuitem"
            onClick={() => {
              onResetDesktop();
              onClose();
            }}
            className="group flex w-full items-center gap-2 rounded-[3px] px-1.5 py-1.5 text-left text-[11px] hover:bg-[#316AC5] hover:text-white cursor-pointer"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0">
              <rect x="2" y="3" width="8.5" height="7" rx="0.8" fill="#FFFFFF" stroke="#1F53B0" />
              <rect x="2" y="3" width="8.5" height="2" fill="#2A73E8" />
              <rect x="5.5" y="6" width="8.5" height="7" rx="0.8" fill="#ECE9D8" stroke="#1F53B0" />
              <rect x="5.5" y="6" width="8.5" height="2" fill="#2A73E8" />
            </svg>
            <span className="truncate font-semibold">Reset Windows</span>
          </button>
        </div>
      </div>

      {/* Bottom Footer Bar */}
      <div
        style={{
          background:
            "linear-gradient(180deg, #3D80DF 0%, #2463CD 50%, #1B50B4 100%)",
          boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.35)",
        }}
        className="flex shrink-0 items-center justify-end gap-2 border-t border-[#1443A0] px-2.5 py-1.5 text-white"
      >
        <button
          type="button"
          onClick={onSwitchWallpaper}
          className="flex items-center gap-1.5 rounded-[3px] px-2 py-1 text-[11px] font-medium hover:bg-white/15 active:bg-black/20 cursor-pointer"
        >
          <span
            className="flex h-5 w-5 items-center justify-center rounded-[3px] border border-white/75"
            style={{
              background: "linear-gradient(180deg, #F5B841 0%, #D98617 100%)",
            }}
          >
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <rect x="1.5" y="2" width="9" height="6.5" rx="0.8" fill="#77B9FF" stroke="#FFFFFF" strokeWidth="1" />
              <path d="M2 7.5C4.2 6 6.2 6 10 7.2V8H2V7.5Z" fill="#5CB85C" />
            </svg>
          </span>
          <span style={{ textShadow: "1px 1px 0 rgba(0,0,0,0.4)" }}>
            Switch Wallpaper
          </span>
        </button>

        <button
          type="button"
          onClick={() => {
            onResetDesktop();
            onClose();
          }}
          className="flex items-center gap-1.5 rounded-[3px] px-2 py-1 text-[11px] font-medium hover:bg-white/15 active:bg-black/20 cursor-pointer"
        >
          <span
            className="flex h-5 w-5 items-center justify-center rounded-[3px] border border-white/75"
            style={{
              background: "linear-gradient(180deg, #F0735C 0%, #C62814 100%)",
            }}
          >
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path
                d="M6 2V5.5M3.5 3.6C2.6 4.4 2.2 5.6 2.5 6.8C2.9 8.5 4.3 9.7 6 9.7C7.7 9.7 9.1 8.5 9.5 6.8C9.8 5.6 9.4 4.4 8.5 3.6"
                stroke="#FFFFFF"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span style={{ textShadow: "1px 1px 0 rgba(0,0,0,0.4)" }}>
            Reset Desktop
          </span>
        </button>
      </div>
    </div>
  );
}

export default XpStartMenu;
