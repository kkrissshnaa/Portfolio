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

interface SocialShortcutItem {
  label: string;
  href: string;
  iconSrc: string;
  external: boolean;
}

const RIGHT_SOCIAL_SHORTCUTS: SocialShortcutItem[] = [
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/kkrissshnaa",
    iconSrc: "/assets/icons/apps/linkedin.png",
    external: true,
  },
  {
    label: "X / Twitter",
    href: "https://twitter.com/kkrissshnaa",
    iconSrc: "/assets/icons/apps/twitter.png",
    external: true,
  },
  {
    label: "Email",
    href: "mailto:krishnabhardwaj.dev@gmail.com",
    iconSrc: "/assets/icons/apps/gmail.png",
    external: false,
  },
];

/**
 * Crisp 16x16 pixel-art sprite icon for Start Menu items.
 */
function StartMenuSpriteIcon({ src }: { src: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt=""
      width={16}
      height={16}
      draggable={false}
      aria-hidden="true"
      className="h-4 w-4 shrink-0 pixelated object-contain"
    />
  );
}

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
            className="font-pixel-high truncate text-[20px] leading-none tracking-[0.02em] text-white"
            style={{ textShadow: "1px 1px 0 rgba(0, 0, 0, 0.75)" }}
          >
            {userName}
          </div>
          <div className="font-pixel-small mt-0.5 truncate text-[16px] leading-none tracking-[0.02em] text-[#CBE0FF]">
            Portfolio OS // XP Edition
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

          {RIGHT_SOCIAL_SHORTCUTS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              role="menuitem"
              onClick={onClose}
              className="group flex items-center gap-2 rounded-[3px] px-1.5 py-1.5 text-[11px] font-semibold hover:bg-[#316AC5] hover:text-white"
            >
              <StartMenuSpriteIcon src={link.iconSrc} />
              <span className="truncate">{link.label}</span>
            </a>
          ))}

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
            <StartMenuSpriteIcon src="/assets/icons/essential/Monitor.png" />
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
            <StartMenuSpriteIcon src="/assets/icons/essential/Restart.png" />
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
          className="flex items-center gap-1.5 rounded-[3px] px-2 py-1 hover:bg-white/15 active:bg-black/20 cursor-pointer"
        >
          <span
            className="flex h-5 w-5 items-center justify-center rounded-[3px] border border-white/80 shadow-sm"
            style={{
              background: "linear-gradient(180deg, #FFFDF5 0%, #DCEBFF 100%)",
            }}
          >
            <StartMenuSpriteIcon src="/assets/icons/essential/Monitor.png" />
          </span>
          <span
            className="font-pixel-small text-[16px] leading-none tracking-[0.02em]"
            style={{ textShadow: "1px 1px 0 rgba(0,0,0,0.45)" }}
          >
            Switch Wallpaper
          </span>
        </button>

        <button
          type="button"
          onClick={() => {
            onResetDesktop();
            onClose();
          }}
          className="flex items-center gap-1.5 rounded-[3px] px-2 py-1 hover:bg-white/15 active:bg-black/20 cursor-pointer"
        >
          <span
            className="flex h-5 w-5 items-center justify-center rounded-[3px] border border-white/80 shadow-sm"
            style={{
              background: "linear-gradient(180deg, #FFFDF5 0%, #FFE4C4 100%)",
            }}
          >
            <StartMenuSpriteIcon src="/assets/icons/essential/Restart.png" />
          </span>
          <span
            className="font-pixel-small text-[16px] leading-none tracking-[0.02em]"
            style={{ textShadow: "1px 1px 0 rgba(0,0,0,0.45)" }}
          >
            Reset Desktop
          </span>
        </button>
      </div>
    </div>
  );
}

export default XpStartMenu;
