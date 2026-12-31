"use client";

import React, { useEffect, useRef, useState } from "react";
import type { AppId, WindowState } from "./types";

export interface XpAppIconProps {
  appId: AppId;
  size?: number;
  className?: string;
}

/**
 * Crisp retro Windows XP-inspired SVG mini-icons for each portfolio app.
 */
export function XpAppIcon({ appId, size = 16, className = "" }: XpAppIconProps) {
  const props = {
    width: size,
    height: size,
    viewBox: "0 0 16 16",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    className: `shrink-0 ${className}`.trim(),
    "aria-hidden": true as const,
  };

  switch (appId) {
    case "about":
      return (
        <svg {...props}>
          <rect x="2" y="2" width="12" height="12" rx="2" fill="#245EDC" stroke="#0B2E7A" />
          <circle cx="8" cy="6.2" r="2.1" fill="#FFE2B8" />
          <path d="M4.2 12.6C4.6 10.3 6.1 9.2 8 9.2C9.9 9.2 11.4 10.3 11.8 12.6" fill="#6CC067" />
          <rect x="3" y="3" width="10" height="1" fill="#7AB3FF" opacity="0.65" />
        </svg>
      );
    case "projects":
      return (
        <svg {...props}>
          <path d="M1.5 4C1.5 3.2 2.1 2.5 3 2.5H6.2L7.5 4H13.5C14.1 4 14.5 4.4 14.5 5V12.5C14.5 13.1 14.1 13.5 13.5 13.5H2.5C1.9 13.5 1.5 13.1 1.5 12.5V4Z" fill="#F8C74C" stroke="#B67A10" />
          <path d="M2 5.5H14V12.5H2V5.5Z" fill="#FFE07D" />
          <rect x="3" y="6.5" width="10" height="1.2" fill="#FFF4C2" />
        </svg>
      );
    case "skills":
      return (
        <svg {...props}>
          <rect x="3.5" y="3.5" width="9" height="9" rx="1.5" fill="#2E7D32" stroke="#134216" />
          <rect x="5.5" y="5.5" width="5" height="5" fill="#FFD54F" stroke="#8C6D1F" strokeWidth="0.8" />
          <path d="M5.5 1.5V3.5M8 1.5V3.5M10.5 1.5V3.5M5.5 12.5V14.5M8 12.5V14.5M10.5 12.5V14.5M1.5 5.5H3.5M1.5 8H3.5M1.5 10.5H3.5M12.5 5.5H14.5M12.5 8H14.5M12.5 10.5H14.5" stroke="#D4D0C8" strokeWidth="1.2" strokeLinecap="square" />
        </svg>
      );
    case "terminal":
      return (
        <svg {...props}>
          <rect x="1.5" y="2" width="13" height="12" rx="1.2" fill="#141414" stroke="#5A7CC7" />
          <rect x="2" y="2.5" width="12" height="2.2" fill="#1E5CD8" />
          <path d="M4 7L6.5 8.8L4 10.6" stroke="#6BFF78" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M8 10.8H11.5" stroke="#6BFF78" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case "contact":
      return (
        <svg {...props}>
          <rect x="1.5" y="3" width="13" height="10" rx="1.2" fill="#FFFDF5" stroke="#2D5DA8" />
          <path d="M2 3.5L8 8.6L14 3.5" fill="#DCEBFF" />
          <path d="M2 3.5L8 8.6L14 3.5" stroke="#2D5DA8" strokeWidth="1.1" strokeLinejoin="round" />
          <path d="M2 12.5L5.8 8.4M14 12.5L10.2 8.4" stroke="#89A7D6" strokeWidth="0.9" />
        </svg>
      );
    case "minesweeper":
      return (
        <svg {...props}>
          <rect x="1.5" y="1.5" width="13" height="13" fill="#C0C0C0" stroke="#6E6E6E" />
          <circle cx="8" cy="8.5" r="3.2" fill="#1B1B1B" />
          <path d="M8 3.5V13.5M3 8.5H13M4.5 5L11.5 12M11.5 5L4.5 12" stroke="#1B1B1B" strokeWidth="1.2" strokeLinecap="round" />
          <circle cx="6.8" cy="7.3" r="0.9" fill="#FFFFFF" />
          <path d="M10.5 2.5L13.5 3.8L10.5 5.1V2.5Z" fill="#E52521" />
        </svg>
      );
    case "notepad":
      return (
        <svg {...props}>
          <rect x="2.5" y="2" width="11" height="12.5" rx="1" fill="#FFFFFF" stroke="#2A5899" />
          <rect x="2.5" y="2" width="11" height="3" rx="0.8" fill="#5294E2" stroke="#2A5899" />
          <path d="M4.5 7.2H11.5M4.5 9.5H11.5M4.5 11.8H9.5" stroke="#7A96C2" strokeWidth="1.1" strokeLinecap="round" />
          <path d="M4.5 1.2V3M8 1.2V3M11.5 1.2V3" stroke="#1B3D70" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
    case "recycle":
      return (
        <svg {...props}>
          <path d="M4 4.5H12L11.2 13.5C11.1 14 10.7 14.3 10.2 14.3H5.8C5.3 14.3 4.9 14 4.8 13.5L4 4.5Z" fill="#E8F3FF" stroke="#2C66B8" />
          <path d="M3 4.5H13M6.2 4.5V3.1C6.2 2.7 6.5 2.4 6.9 2.4H9.1C9.5 2.4 9.8 2.7 9.8 3.1V4.5" stroke="#2C66B8" strokeWidth="1.1" />
          <path d="M6.4 7.5L8 6.2L9.6 7.5M9.5 9.8L8 11.4L6.5 9.8" stroke="#389E34" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

export interface XpWindowProps {
  windowState: WindowState;
  isActive: boolean;
  children: React.ReactNode;
  onFocus: (id: AppId) => void;
  onClose: (id: AppId) => void;
  onMinimize: (id: AppId) => void;
  onToggleMaximize: (id: AppId) => void;
  onMove: (id: AppId, x: number, y: number) => void;
  containerRef?:
    | React.RefObject<HTMLElement | null>
    | { width: number; height: number };
  containerBounds?: { width: number; height: number };
  taskbarHeight?: number;
  icon?: React.ReactNode;
  className?: string;
}

interface DragState {
  startPointerX: number;
  startPointerY: number;
  originX: number;
  originY: number;
  scaleX: number;
  scaleY: number;
  maxX: number;
  maxY: number;
}

/**
 * Classic Windows XP Luna Blue draggable window frame.
 */
export function XpWindow({
  windowState,
  isActive,
  children,
  onFocus,
  onClose,
  onMinimize,
  onToggleMaximize,
  onMove,
  containerRef,
  containerBounds,
  taskbarHeight = 0,
  icon,
  className = "",
}: XpWindowProps) {
  const windowRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<DragState | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  // Keep latest callbacks in refs so active drag listeners never go stale.
  const onMoveRef = useRef(onMove);
  const windowIdRef = useRef(windowState.id);
  useEffect(() => {
    onMoveRef.current = onMove;
    windowIdRef.current = windowState.id;
  }, [onMove, windowState.id]);

  useEffect(() => {
    if (!isDragging) return;

    const handlePointerMove = (moveEvent: PointerEvent) => {
      const drag = dragRef.current;
      if (!drag) return;

      const deltaX = (moveEvent.clientX - drag.startPointerX) / drag.scaleX;
      const deltaY = (moveEvent.clientY - drag.startPointerY) / drag.scaleY;

      const clampedX = Math.round(
        Math.min(Math.max(0, drag.originX + deltaX), drag.maxX)
      );
      const clampedY = Math.round(
        Math.min(Math.max(0, drag.originY + deltaY), drag.maxY)
      );

      onMoveRef.current(windowIdRef.current, clampedX, clampedY);
    };

    const stopDragging = () => {
      dragRef.current = null;
      setIsDragging(false);
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", stopDragging);
    window.addEventListener("pointercancel", stopDragging);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", stopDragging);
      window.removeEventListener("pointercancel", stopDragging);
    };
  }, [isDragging]);

  if (!windowState.isOpen) {
    return null;
  }

  const handleTitlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    if ((e.target as HTMLElement).closest("button")) return;

    onFocus(windowState.id);
    if (windowState.isMaximized) return;

    e.preventDefault();

    const refEl =
      containerRef && "current" in containerRef ? containerRef.current : null;
    const containerEl = refEl ?? windowRef.current?.parentElement ?? null;
    const rect = containerEl ? containerEl.getBoundingClientRect() : null;

    // Compensate when the monitor scene is CSS-scaled inside the desk view.
    const scaleX =
      containerEl && containerEl.clientWidth > 0 && rect && rect.width > 0
        ? rect.width / containerEl.clientWidth
        : 1;
    const scaleY =
      containerEl && containerEl.clientHeight > 0 && rect && rect.height > 0
        ? rect.height / containerEl.clientHeight
        : 1;

    const explicitBounds =
      containerBounds ??
      (containerRef && !("current" in containerRef) ? containerRef : undefined);

    const rawWidth =
      explicitBounds?.width ?? (containerEl ? containerEl.clientWidth : 800);
    const rawHeight =
      explicitBounds?.height ??
      (containerEl ? containerEl.clientHeight : 420);
    const usableHeight = Math.max(0, rawHeight - taskbarHeight);

    const effectiveWinWidth = Math.min(windowState.width, rawWidth);
    const effectiveWinHeight = Math.min(windowState.height, usableHeight);

    dragRef.current = {
      startPointerX: e.clientX,
      startPointerY: e.clientY,
      originX: windowState.x,
      originY: windowState.y,
      scaleX,
      scaleY,
      maxX: Math.max(0, rawWidth - effectiveWinWidth),
      maxY: Math.max(0, usableHeight - effectiveWinHeight),
    };
    setIsDragging(true);
  };

  const titleBarGradient = isActive
    ? "linear-gradient(180deg, #3A93FF 0%, #1F72F7 14%, #0058EE 52%, #0046C7 86%, #0A246A 100%)"
    : "linear-gradient(180deg, #A6BFF0 0%, #8CA7E6 22%, #7A96DF 70%, #6A87D4 100%)";

  const positionStyle: React.CSSProperties = windowState.isMaximized
    ? {
        display: windowState.isMinimized ? "none" : "flex",
        left: 0,
        top: 0,
        width: "100%",
        height: taskbarHeight > 0 ? `calc(100% - ${taskbarHeight}px)` : "100%",
        zIndex: windowState.zIndex,
      }
    : {
        display: windowState.isMinimized ? "none" : "flex",
        left: `${windowState.x}px`,
        top: `${windowState.y}px`,
        width: `${windowState.width}px`,
        height: `${windowState.height}px`,
        maxWidth: "100%",
        maxHeight:
          taskbarHeight > 0 ? `calc(100% - ${taskbarHeight}px)` : "100%",
        zIndex: windowState.zIndex,
      };

  return (
    <section
      ref={windowRef}
      aria-label={windowState.title}
      aria-hidden={windowState.isMinimized}
      onPointerDown={() => onFocus(windowState.id)}
      style={{
        ...positionStyle,
        boxShadow: isActive
          ? "0 0 0 1px #0831D9, 0 8px 24px rgba(0, 0, 0, 0.48)"
          : "0 0 0 1px #5D78BD, 0 4px 14px rgba(0, 0, 0, 0.3)",
      }}
      className={`absolute flex-col overflow-hidden select-none font-sans ${
        windowState.isMaximized
          ? "rounded-none border-[2px]"
          : "rounded-t-[7px] rounded-b-[2px] border-[3px]"
      } ${
        isActive ? "border-[#0054E3]" : "border-[#7A96DF]"
      } bg-[#ECE9D8] ${className}`.trim()}
    >
      {/* Luna Blue Title Bar */}
      <div
        onPointerDown={handleTitlePointerDown}
        onDoubleClick={(e) => {
          if ((e.target as HTMLElement).closest("button")) return;
          onToggleMaximize(windowState.id);
        }}
        style={{
          background: titleBarGradient,
          boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.55)",
        }}
        className={`flex h-[28px] shrink-0 items-center justify-between px-1.5 ${
          windowState.isMaximized
            ? "cursor-default"
            : isDragging
            ? "cursor-grabbing"
            : "cursor-grab"
        }`}
      >
        <div className="flex min-w-0 items-center gap-1.5 pr-2">
          {icon ?? <XpAppIcon appId={windowState.id} size={16} />}
          <span
            className={`truncate text-[12px] font-bold tracking-[0.01em] ${
              isActive ? "text-white" : "text-[#E1EBFF]"
            }`}
            style={{
              textShadow: isActive
                ? "1px 1px 1px rgba(0, 0, 0, 0.75)"
                : "1px 1px 0 rgba(36, 59, 118, 0.7)",
              fontFamily: "Tahoma, 'Segoe UI', sans-serif",
            }}
          >
            {windowState.title}
          </span>
        </div>

        {/* Classic XP Window Control Buttons */}
        <div
          className={`flex shrink-0 items-center gap-[2px] ${
            isActive ? "opacity-100" : "opacity-80 hover:opacity-100"
          }`}
        >
          <button
            type="button"
            title="Minimize"
            aria-label={`Minimize ${windowState.title}`}
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => {
              e.stopPropagation();
              onMinimize(windowState.id);
            }}
            style={{
              background:
                "linear-gradient(180deg, #529BFF 0%, #246CEB 45%, #0D4BC7 100%)",
              boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.65)",
            }}
            className="flex h-[20px] w-[20px] items-center justify-center rounded-[3px] border border-white/85 text-white hover:brightness-110 active:brightness-90 cursor-pointer"
          >
            <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
              <rect x="2" y="7" width="6" height="1.8" fill="#FFFFFF" />
            </svg>
          </button>

          <button
            type="button"
            title={windowState.isMaximized ? "Restore" : "Maximize"}
            aria-label={
              windowState.isMaximized
                ? `Restore ${windowState.title}`
                : `Maximize ${windowState.title}`
            }
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => {
              e.stopPropagation();
              onFocus(windowState.id);
              onToggleMaximize(windowState.id);
            }}
            style={{
              background:
                "linear-gradient(180deg, #529BFF 0%, #246CEB 45%, #0D4BC7 100%)",
              boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.65)",
            }}
            className="flex h-[20px] w-[20px] items-center justify-center rounded-[3px] border border-white/85 text-white hover:brightness-110 active:brightness-90 cursor-pointer"
          >
            {windowState.isMaximized ? (
              <svg width="11" height="11" viewBox="0 0 11 11" aria-hidden="true">
                <path
                  d="M3.5 1.5H9.5V7.5H8V3H3.5V1.5Z"
                  fill="#FFFFFF"
                />
                <rect
                  x="1.5"
                  y="3.5"
                  width="6"
                  height="6"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="1.2"
                />
                <rect x="1.5" y="3.5" width="6" height="1.6" fill="#FFFFFF" />
              </svg>
            ) : (
              <svg width="11" height="11" viewBox="0 0 11 11" aria-hidden="true">
                <rect
                  x="1.5"
                  y="1.8"
                  width="8"
                  height="7.5"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="1.2"
                />
                <rect x="1.5" y="1.8" width="8" height="2" fill="#FFFFFF" />
              </svg>
            )}
          </button>

          <button
            type="button"
            title="Close"
            aria-label={`Close ${windowState.title}`}
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => {
              e.stopPropagation();
              onClose(windowState.id);
            }}
            style={{
              background:
                "linear-gradient(180deg, #F0826B 0%, #DF4527 45%, #AB1E08 100%)",
              boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.65)",
            }}
            className="flex h-[20px] w-[20px] items-center justify-center rounded-[3px] border border-white/85 text-white hover:brightness-110 active:brightness-90 cursor-pointer"
          >
            <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
              <path
                d="M2.2 2.2L7.8 7.8M7.8 2.2L2.2 7.8"
                stroke="#FFFFFF"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Classic XP Beige Body with 3D Beveled Inner Border */}
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden border-t border-l border-[#FFFFFF]/80 border-r border-b border-r-[#ACA899] border-b-[#ACA899] bg-[#ECE9D8] text-[#111111] select-text">
        {children}
      </div>
    </section>
  );
}

export default XpWindow;
