"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";

export interface NotepadAppProps {
  initialText?: string;
  onTextChange?: (text: string) => void;
  fileName?: string;
  className?: string;
}

type MenuKey = "file" | "edit" | "format" | "help";

const DEFAULT_README_TEXT = `========================================================
  KRISHNA BHARDWAJ — PORTFOLIO OS (WINDOWS XP EDITION)
========================================================

Welcome to README.txt!

Quick Tips:
  1. Type right here in Notepad and watch the isometric
     mechanical keyboard below animate in real time.
  2. Click the Taskbar zoom icon to toggle between the
     full isometric desk diorama and focused screen mode.
  3. Try Command Prompt (Start -> Command Prompt) or play
     a round of Minesweeper!

Built with Next.js 16, React 19, TypeScript & Tailwind CSS.
`;

/**
 * Classic Windows XP Notepad with interactive menus, editable monospace buffer,
 * live line/character status bar, and clear/reset controls.
 */
export function NotepadApp({
  initialText,
  onTextChange,
  fileName = "README.txt",
  className = "",
}: NotepadAppProps) {
  const seedText = initialText ?? DEFAULT_README_TEXT;
  const [text, setText] = useState<string>(seedText);
  const [wordWrap, setWordWrap] = useState<boolean>(true);
  const [largeFont, setLargeFont] = useState<boolean>(false);
  const [pixelFont, setPixelFont] = useState<boolean>(false);
  const [savedNotice, setSavedNotice] = useState<boolean>(false);
  const [openMenu, setOpenMenu] = useState<MenuKey | null>(null);
  const [showAbout, setShowAbout] = useState<boolean>(false);
  const [cursorPos, setCursorPos] = useState<{ line: number; col: number }>({
    line: 1,
    col: 1,
  });

  const menuBarRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const saveTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (saveTimerRef.current !== null) {
        window.clearTimeout(saveTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!openMenu) return;
    const handleOutside = (e: PointerEvent) => {
      if (
        menuBarRef.current &&
        !menuBarRef.current.contains(e.target as Node)
      ) {
        setOpenMenu(null);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
      }
    };
    document.addEventListener("pointerdown", handleOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("pointerdown", handleOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [openMenu]);

  const updateCursorFromElement = (el: HTMLTextAreaElement) => {
    const pos = el.selectionStart ?? 0;
    const before = el.value.slice(0, pos);
    const parts = before.split("\n");
    setCursorPos({
      line: parts.length,
      col: parts[parts.length - 1].length + 1,
    });
  };

  const commitText = (next: string) => {
    setText(next);
    setSavedNotice(false);
    onTextChange?.(next);
  };

  const handleSaveSnapshot = () => {
    onTextChange?.(text);
    setSavedNotice(true);
    setOpenMenu(null);
    if (saveTimerRef.current !== null) {
      window.clearTimeout(saveTimerRef.current);
    }
    saveTimerRef.current = window.setTimeout(() => {
      setSavedNotice(false);
    }, 1800);
    textareaRef.current?.focus();
  };

  const handleClear = () => {
    commitText("");
    setCursorPos({ line: 1, col: 1 });
    setOpenMenu(null);
    textareaRef.current?.focus();
  };

  const handleReset = () => {
    commitText(seedText);
    setCursorPos({ line: 1, col: 1 });
    setOpenMenu(null);
    textareaRef.current?.focus();
  };

  const handleDownload = () => {
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = fileName;
    anchor.click();
    URL.revokeObjectURL(url);
    setOpenMenu(null);
  };

  const handleSelectAll = () => {
    setOpenMenu(null);
    if (textareaRef.current) {
      textareaRef.current.focus();
      textareaRef.current.select();
      updateCursorFromElement(textareaRef.current);
    }
  };

  const handleInsertTimestamp = () => {
    const stamp = new Date().toLocaleString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
      month: "numeric",
      day: "numeric",
      year: "numeric",
    });
    const el = textareaRef.current;
    if (!el) {
      commitText(`${text}${text.endsWith("\n") || text.length === 0 ? "" : "\n"}${stamp}`);
      setOpenMenu(null);
      return;
    }
    const start = el.selectionStart ?? text.length;
    const end = el.selectionEnd ?? text.length;
    const next = `${text.slice(0, start)}${stamp}${text.slice(end)}`;
    commitText(next);
    setOpenMenu(null);
    window.requestAnimationFrame(() => {
      if (textareaRef.current) {
        const caret = start + stamp.length;
        textareaRef.current.focus();
        textareaRef.current.setSelectionRange(caret, caret);
        updateCursorFromElement(textareaRef.current);
      }
    });
  };

  const charCount = text.length;
  const lineCount = text.length === 0 ? 1 : text.split("\n").length;

  const fileActions = [
    {
      label: "New",
      menuLabel: "New (Clear)",
      title: "New (Clear Buffer)",
      icon: "/assets/icons/essential/Document.png",
      onClick: handleClear,
    },
    {
      label: savedNotice ? "Saved!" : "Save",
      menuLabel: "Save Buffer",
      title: "Save Buffer",
      icon: "/assets/icons/essential/FloppyDisk.png",
      onClick: handleSaveSnapshot,
    },
    {
      label: "Export",
      menuLabel: `Save As ${fileName}`,
      title: `Export ${fileName}`,
      icon: "/assets/icons/essential/Download.png",
      onClick: handleDownload,
    },
    {
      label: "Reset",
      menuLabel: "Reset README",
      title: `Reset ${fileName}`,
      icon: "/assets/icons/essential/Restart.png",
      onClick: handleReset,
    },
  ];

  return (
    <div
      style={{ fontFamily: "Tahoma, 'Segoe UI', sans-serif" }}
      className={`relative flex h-full w-full flex-col bg-[#ECE9D8] text-[#111111] ${className}`.trim()}
    >
      {/* Classic XP Menu Bar */}
      <div
        ref={menuBarRef}
        className="relative flex h-[22px] shrink-0 items-center justify-between border-b border-[#ACA899] bg-[#ECE9D8] px-1 text-[11px] select-none"
      >
        <div className="flex items-center gap-0.5">
          {(["file", "edit", "format", "help"] as MenuKey[]).map((key) => {
            const label = key.charAt(0).toUpperCase() + key.slice(1);
            const active = openMenu === key;
            return (
              <div key={key} className="relative">
                <button
                  type="button"
                  onClick={() => setOpenMenu(active ? null : key)}
                  className={`px-2 py-0.5 leading-none cursor-pointer ${
                    active
                      ? "bg-[#316AC5] text-white"
                      : "text-[#111111] hover:bg-[#316AC5] hover:text-white"
                  }`}
                >
                  {label}
                </button>

                {active && (
                  <div className="absolute top-full left-0 z-50 min-w-[152px] border border-[#8A867A] bg-white py-0.5 text-[11px] text-[#111111] shadow-[2px_2px_6px_rgba(0,0,0,0.28)]">
                    {key === "file" &&
                      fileActions.map((action, idx) => (
                        <React.Fragment key={action.title}>
                          {idx === 2 && (
                            <div className="my-0.5 border-t border-[#DCDCDC]" />
                          )}
                          <button
                            type="button"
                            onClick={action.onClick}
                            className="flex w-full items-center gap-2 px-3 py-1 text-left hover:bg-[#316AC5] hover:text-white cursor-pointer"
                          >
                            <Image
                              src={action.icon}
                              alt=""
                              width={14}
                              height={14}
                              unoptimized
                              draggable={false}
                              className="pixelated h-3.5 w-3.5 shrink-0 object-contain"
                            />
                            <span>{action.menuLabel}</span>
                          </button>
                        </React.Fragment>
                      ))}

                    {key === "edit" && (
                      <>
                        <button
                          type="button"
                          onClick={handleSelectAll}
                          className="flex w-full items-center justify-between px-3 py-1 text-left hover:bg-[#316AC5] hover:text-white cursor-pointer"
                        >
                          <span>Select All</span>
                          <span className="text-[10px] opacity-70">Ctrl+A</span>
                        </button>
                        <button
                          type="button"
                          onClick={handleInsertTimestamp}
                          className="flex w-full items-center justify-between px-3 py-1 text-left hover:bg-[#316AC5] hover:text-white cursor-pointer"
                        >
                          <span>Time/Date</span>
                        </button>
                        <div className="my-0.5 border-t border-[#DCDCDC]" />
                        <button
                          type="button"
                          onClick={handleClear}
                          className="flex w-full items-center justify-between px-3 py-1 text-left hover:bg-[#316AC5] hover:text-white cursor-pointer"
                        >
                          <span>Clear Buffer</span>
                        </button>
                      </>
                    )}

                    {key === "format" && (
                      <>
                        <button
                          type="button"
                          onClick={() => {
                            setWordWrap((prev) => !prev);
                            setOpenMenu(null);
                          }}
                          className="flex w-full items-center gap-2 px-3 py-1 text-left hover:bg-[#316AC5] hover:text-white cursor-pointer"
                        >
                          <span className="w-3 font-bold">
                            {wordWrap ? "✓" : ""}
                          </span>
                          <span>Word Wrap</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setLargeFont((prev) => !prev);
                            setOpenMenu(null);
                          }}
                          className="flex w-full items-center gap-2 px-3 py-1 text-left hover:bg-[#316AC5] hover:text-white cursor-pointer"
                        >
                          <span className="w-3 font-bold">
                            {largeFont ? "✓" : ""}
                          </span>
                          <span>Larger Font</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setPixelFont((prev) => !prev);
                            setOpenMenu(null);
                          }}
                          className="flex w-full items-center gap-2 px-3 py-1 text-left hover:bg-[#316AC5] hover:text-white cursor-pointer"
                        >
                          <span className="w-3 font-bold">
                            {pixelFont ? "✓" : ""}
                          </span>
                          <span>Pixel Font</span>
                        </button>
                      </>
                    )}

                    {key === "help" && (
                      <button
                        type="button"
                        onClick={() => {
                          setShowAbout(true);
                          setOpenMenu(null);
                        }}
                        className="flex w-full items-center px-3 py-1 text-left hover:bg-[#316AC5] hover:text-white cursor-pointer"
                      >
                        <span>About Notepad</span>
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <span className="flex items-center gap-1 pr-1.5 text-[10px] text-[#615E54]">
          <Image
            src="/assets/icons/essential/Document.png"
            alt=""
            width={12}
            height={12}
            unoptimized
            draggable={false}
            className="pixelated h-3 w-3 shrink-0 object-contain"
          />
          <span>{fileName}</span>
        </span>
      </div>

      {/* Quick Pixel Icon Toolbar */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-1.5 border-b border-[#ACA899] bg-[#E3DFD0] px-1.5 py-0.5 text-[10.5px] select-none">
        <div className="flex flex-wrap items-center gap-1">
          {fileActions.map((action) => (
            <button
              key={action.title}
              type="button"
              onClick={action.onClick}
              title={action.title}
              className="inline-flex items-center gap-1 rounded-[2px] border border-t-white border-l-white border-r-[#7A776D] border-b-[#7A776D] bg-[#ECE9D8] px-1.5 py-0.5 font-medium hover:bg-[#F5F3EC] cursor-pointer"
            >
              <Image
                src={action.icon}
                alt=""
                width={14}
                height={14}
                unoptimized
                draggable={false}
                className="pixelated h-3.5 w-3.5 shrink-0 object-contain"
              />
              <span>{action.label}</span>
            </button>
          ))}
        </div>

        {pixelFont && (
          <span className="rounded-[2px] border border-[#8EACE0] bg-[#EAF2FF] px-1.5 py-0.5 font-pixel-small text-[14px] leading-none font-bold text-[#14306B]">
            PIXEL FONT
          </span>
        )}
      </div>

      {/* Editable Textarea (bubbles keyboard events cleanly to desk visualizer) */}
      <div className="relative flex min-h-0 flex-1 border-t border-l border-[#7F9DB9] bg-white">
        <textarea
          ref={textareaRef}
          value={text}
          onChange={(e) => {
            commitText(e.target.value);
            updateCursorFromElement(e.target);
          }}
          onClick={(e) => updateCursorFromElement(e.currentTarget)}
          onKeyUp={(e) => updateCursorFromElement(e.currentTarget)}
          spellCheck={false}
          wrap={wordWrap ? "soft" : "off"}
          aria-label="Notepad text editor"
          placeholder="Start typing here..."
          style={
            pixelFont
              ? undefined
              : {
                  fontFamily:
                    "'Lucida Console', 'Consolas', 'Courier New', monospace",
                }
          }
          className={`h-full w-full flex-1 resize-none bg-white p-2.5 text-[#111111] outline-none selection:bg-[#316AC5] selection:text-white ${
            pixelFont
              ? largeFont
                ? "font-pixel-mid text-[20px] leading-[1.3]"
                : "font-m3x6 text-[22px] leading-[1.15]"
              : largeFont
              ? "text-[13.5px] leading-[1.45]"
              : "text-[11.5px] leading-[1.45]"
          } ${wordWrap ? "whitespace-pre-wrap" : "whitespace-pre overflow-x-auto"}`}
        />

        {showAbout && (
          <div className="absolute inset-0 z-40 flex items-center justify-center bg-black/20 p-3">
            <div className="w-full max-w-[260px] rounded-t-[4px] border-2 border-[#0054E3] bg-[#ECE9D8] shadow-lg">
              <div
                style={{
                  background:
                    "linear-gradient(180deg, #3A93FF 0%, #0058EE 60%, #0A246A 100%)",
                }}
                className="flex items-center justify-between px-2 py-1 text-[11px] font-bold text-white"
              >
                <span>About Notepad</span>
                <button
                  type="button"
                  onClick={() => setShowAbout(false)}
                  className="px-1 text-white hover:opacity-80 cursor-pointer"
                >
                  ×
                </button>
              </div>
              <div className="space-y-2 p-3 text-[11px] text-[#1E1E1E]">
                <p className="font-semibold">
                  Windows XP Notepad — Portfolio OS
                </p>
                <p className="text-[#444444]">
                  Live scratchpad connected to the desk keyboard visualizer.
                  Try typing or editing {fileName}.
                </p>
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => setShowAbout(false)}
                    className="rounded-[2px] border border-[#003C74] bg-[#ECE9D8] px-4 py-0.5 text-[11px] shadow-[inset_0_1px_0_#fff] hover:bg-[#E1DDD0] cursor-pointer"
                  >
                    OK
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Live Status Bar + Clear / Reset Controls */}
      <div className="flex shrink-0 items-center justify-between gap-2 border-t border-[#ACA899] bg-[#ECE9D8] px-2 py-1 text-[10.5px] text-[#222222] select-none">
        <div className="flex min-w-0 items-center gap-2 truncate tabular-nums">
          <span className="border-r border-[#ACA899] pr-2">
            Ln {cursorPos.line}, Col {cursorPos.col}
          </span>
          <span className="truncate text-[#444444]">
            {lineCount} {lineCount === 1 ? "line" : "lines"} · {charCount}{" "}
            {charCount === 1 ? "char" : "chars"}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={handleClear}
            className="inline-flex items-center gap-1 rounded-[2px] border border-t-white border-l-white border-r-[#7A776D] border-b-[#7A776D] bg-[#E3DFD0] px-2 py-0.5 text-[10.5px] font-medium hover:bg-[#EAE6D8] active:border-[#7A776D] cursor-pointer"
          >
            <Image
              src="/assets/icons/essential/Document.png"
              alt=""
              width={12}
              height={12}
              unoptimized
              draggable={false}
              className="pixelated h-3 w-3 shrink-0 object-contain"
            />
            <span>Clear</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 rounded-[2px] border border-t-white border-l-white border-r-[#7A776D] border-b-[#7A776D] bg-[#E3DFD0] px-2 py-0.5 text-[10.5px] font-medium hover:bg-[#EAE6D8] active:border-[#7A776D] cursor-pointer"
          >
            <Image
              src="/assets/icons/essential/Restart.png"
              alt=""
              width={12}
              height={12}
              unoptimized
              draggable={false}
              className="pixelated h-3 w-3 shrink-0 object-contain"
            />
            <span>Reset README</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default NotepadApp;
