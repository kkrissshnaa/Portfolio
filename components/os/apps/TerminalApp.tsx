"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ABOUT_DATA, PROJECTS, XP_README_TEXT } from "@/lib/portfolioData";
import { soundFx } from "@/lib/soundFx";
import type { AppId } from "../types";

export interface VirtualKeySignal {
  key: string;
  code: string;
  seq: number;
}

export interface TerminalAppProps {
  onOpenApp?: (id: AppId) => void;
  virtualKeySignal?: VirtualKeySignal | null;
  isActive?: boolean;
  className?: string;
}

interface TerminalLine {
  id: number;
  tone: "system" | "command" | "output" | "accent" | "error" | "muted";
  text: string;
}

const PROMPT_PREFIX = "C:\\Users\\Krishna>";

const QUICK_COMMANDS = [
  "help",
  "whoami",
  "ls",
  "projects",
  "skills",
  "contact",
  "neofetch",
  "cat readme.txt",
  "open minesweeper",
  "clear",
];

const APP_ALIASES: Record<string, AppId> = {
  about: "about",
  me: "about",
  bio: "about",
  projects: "projects",
  project: "projects",
  explorer: "projects",
  skills: "skills",
  skill: "skills",
  stack: "skills",
  terminal: "terminal",
  cmd: "terminal",
  prompt: "terminal",
  contact: "contact",
  mail: "contact",
  email: "contact",
  minesweeper: "minesweeper",
  mine: "minesweeper",
  notepad: "notepad",
  readme: "notepad",
  "readme.txt": "notepad",
  recycle: "recycle",
  recyclebin: "recycle",
  bin: "recycle",
  trash: "recycle",
};

const CODE_TO_CHAR: Record<string, string> = {
  Minus: "-",
  Equal: "=",
  BracketLeft: "[",
  BracketRight: "]",
  Backslash: "\\",
  Semicolon: ";",
  Quote: "'",
  Comma: ",",
  Period: ".",
  Slash: "/",
  Space: " ",
};

const INITIAL_BANNER_LINES: TerminalLine[] = [
  {
    id: 1,
    tone: "system",
    text: "Microsoft Windows XP [Version 5.1.2600] — Portfolio Edition",
  },
  {
    id: 2,
    tone: "muted",
    text: `(C) Krishna Bhardwaj (${ABOUT_DATA.handle}). Type "help" or click a chip below.`,
  },
];

function formatDirListing(): string[] {
  return [
    " Volume in drive C is PORTFOLIO_OS",
    " Directory of C:\\Users\\Krishna",
    "",
    "2026-02-01  10:15    <DIR>          projects",
    "2026-02-01  10:15             1,420 readme.txt",
    "2026-02-01  10:15            42,600 about.exe",
    "2026-02-01  10:15            18,940 skills.sys",
    "2026-02-01  10:15            24,110 contact.eml",
    "2026-02-01  10:15            96,000 minesweeper.exe",
    "2026-02-01  10:15             8,192 recycle.bin",
    "               6 File(s)      191,262 bytes",
  ];
}

function formatNeofetch(): string[] {
  return [
    "  +------------------+   krishna@portfolio-xp",
    "  |  [XP]  PORTFOLIO |   -----------------------------------------",
    "  |   C:\\KRISHNA> _  |   OS       : Windows XP Portfolio (2026)",
    "  +------------------+   Host     : K-TRON 34UW Ultrawide Desk",
    `   \\___[________]___/    Location : ${ABOUT_DATA.location} (${ABOUT_DATA.coordinates})`,
    "                         Role     : Full-Stack & Creative Tech",
    "                         Stack    : TypeScript, Next.js 16, React 19, Rust",
    "                         Domains  : Solana Web3, Realtime, GenAI",
    "                         Theme    : Bliss Classic (XP Luna)",
    "                         Fonts    : m3x6 + SRA Pixel Fonts",
    "                         Icons    : Icons Essential + ReffPixels Icons",
    "                         UI       : Complete UI Flat + UI Pack 2",
    "                         Room     : Isometric Rooms + Mansion Study",
    "                         Shell    : cmd.exe (Interactive Desk Input)",
  ];
}

/**
 * Interactive Windows XP Command Prompt supporting real keyboard input,
 * command history, quick-command chips, app launching, and virtual desk keys.
 */
export function TerminalApp({
  onOpenApp,
  virtualKeySignal = null,
  isActive = true,
  className = "",
}: TerminalAppProps) {
  const nextLineIdRef = useRef(10);
  const [lines, setLines] = useState<TerminalLine[]>(INITIAL_BANNER_LINES);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const draftBeforeHistoryRef = useRef<string>("");

  const scrollEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const inputValueRef = useRef<string>(input);
  useEffect(() => {
    inputValueRef.current = input;
  }, [input]);

  const lastSignalSeqRef = useRef<number | null>(
    virtualKeySignal ? virtualKeySignal.seq : null
  );

  const appendLines = useCallback(
    (entries: Array<{ tone: TerminalLine["tone"]; text: string }>) => {
      const created = entries.map((entry) => ({
        id: nextLineIdRef.current++,
        tone: entry.tone,
        text: entry.text,
      }));
      setLines((prev) => [...prev, ...created]);
    },
    []
  );

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ block: "end" });
  }, [lines]);

  const navigateHistory = useCallback(
    (direction: "up" | "down") => {
      if (history.length === 0) return;

      if (direction === "up") {
        if (historyIndex === -1) {
          draftBeforeHistoryRef.current = input;
          const nextIdx = history.length - 1;
          setHistoryIndex(nextIdx);
          setInput(history[nextIdx]);
        } else if (historyIndex > 0) {
          const nextIdx = historyIndex - 1;
          setHistoryIndex(nextIdx);
          setInput(history[nextIdx]);
        }
        return;
      }

      if (historyIndex === -1) return;
      if (historyIndex < history.length - 1) {
        const nextIdx = historyIndex + 1;
        setHistoryIndex(nextIdx);
        setInput(history[nextIdx]);
      } else {
        setHistoryIndex(-1);
        setInput(draftBeforeHistoryRef.current);
      }
    },
    [history, historyIndex, input]
  );

  const executeCommand = useCallback(
    (rawCommand: string) => {
      const trimmed = rawCommand.trim();
      const commandEcho: TerminalLine["tone"] = "command";

      if (!trimmed) {
        appendLines([{ tone: commandEcho, text: PROMPT_PREFIX }]);
        return;
      }

      setHistory((prev) =>
        prev[prev.length - 1] === trimmed ? prev : [...prev, trimmed]
      );
      setHistoryIndex(-1);
      draftBeforeHistoryRef.current = "";

      const parts = trimmed.split(/\s+/);
      const cmd = parts[0].toLowerCase();
      const rest = parts.slice(1).join(" ");
      const restLower = rest.toLowerCase();

      if (cmd === "clear" || cmd === "cls") {
        setLines([]);
        return;
      }

      const entries: Array<{ tone: TerminalLine["tone"]; text: string }> = [
        { tone: commandEcho, text: `${PROMPT_PREFIX} ${trimmed}` },
      ];

      if (cmd === "help" || cmd === "?") {
        entries.push(
          { tone: "accent", text: "Available Commands:" },
          { tone: "output", text: "  help              Show this command directory" },
          { tone: "output", text: "  whoami            Display Krishna Bhardwaj's profile" },
          { tone: "output", text: "  ls | dir          List virtual C:\\Users\\Krishna directory" },
          { tone: "output", text: "  projects          Summarize shipped & active projects" },
          { tone: "output", text: "  skills            List engineering stack categories" },
          { tone: "output", text: "  contact           Show GitHub, LinkedIn, X, and Email" },
          {
            tone: "output",
            text: "  open <app>        Launch window (about, projects, skills, contact, minesweeper, notepad, recycle)",
          },
          { tone: "output", text: "  neofetch          Display system & workstation specs" },
          { tone: "output", text: "  cat readme.txt    Print XP_README_TEXT in terminal" },
          { tone: "output", text: "  date              Print current local date & time" },
          { tone: "output", text: "  clear             Clear terminal buffer" }
        );
      } else if (cmd === "whoami") {
        entries.push(
          {
            tone: "accent",
            text: `${ABOUT_DATA.name} (${ABOUT_DATA.handle})`,
          },
          { tone: "output", text: ABOUT_DATA.title },
          {
            tone: "output",
            text: `Location: ${ABOUT_DATA.location} (${ABOUT_DATA.coordinates})`,
          },
          { tone: "muted", text: ABOUT_DATA.bio }
        );
      } else if (cmd === "ls" || cmd === "dir") {
        for (const line of formatDirListing()) {
          entries.push({ tone: "output", text: line });
        }
      } else if (cmd === "projects") {
        entries.push({
          tone: "accent",
          text: `Featured Builds (${PROJECTS.length}):`,
        });
        for (const p of PROJECTS) {
          entries.push({
            tone: "output",
            text: `  [${p.status}] ${p.title} (${p.year}) — ${p.tagline}`,
          });
          entries.push({
            tone: "muted",
            text: `           ${p.liveUrl ?? p.githubUrl}`,
          });
        }
        entries.push({
          tone: "accent",
          text: 'Tip: run "open projects" to launch the Windows Explorer browser.',
        });
      } else if (cmd === "skills") {
        entries.push({ tone: "accent", text: "Installed Skill Subsystems:" });
        for (const cat of ABOUT_DATA.skills) {
          entries.push({
            tone: "output",
            text: `  * ${cat.category}: ${cat.items.join(", ")}`,
          });
        }
      } else if (cmd === "contact") {
        entries.push({ tone: "accent", text: "Reach Krishna Bhardwaj:" });
        for (const social of ABOUT_DATA.socials) {
          entries.push({
            tone: "output",
            text: `  ${social.label.padEnd(11, " ")}: ${social.handle} -> ${social.href}`,
          });
        }
      } else if (cmd === "open") {
        if (!restLower) {
          entries.push({
            tone: "error",
            text: "Usage: open <app>. Valid targets: about, projects, skills, terminal, contact, minesweeper, notepad, recycle",
          });
          soundFx.playErrorChime();
        } else {
          const targetId = APP_ALIASES[restLower];
          if (!targetId) {
            entries.push({
              tone: "error",
              text: `App "${rest}" not found. Try: about, projects, skills, contact, minesweeper, notepad, recycle`,
            });
            soundFx.playErrorChime();
          } else {
            onOpenApp?.(targetId);
            entries.push({
              tone: "accent",
              text: `[Launched ${targetId}.exe inside Windows XP Desktop]`,
            });
          }
        }
      } else if (cmd === "neofetch") {
        for (const line of formatNeofetch()) {
          entries.push({ tone: "accent", text: line });
        }
      } else if (
        (cmd === "cat" || cmd === "type") &&
        (restLower === "readme.txt" || restLower === "readme")
      ) {
        for (const line of XP_README_TEXT.trimEnd().split("\n")) {
          entries.push({ tone: "output", text: line });
        }
      } else if (cmd === "cat" || cmd === "type") {
        entries.push({
          tone: "error",
          text: rest
            ? `File not found: ${rest}. Try "cat readme.txt".`
            : 'Usage: cat readme.txt',
        });
        soundFx.playErrorChime();
      } else if (cmd === "date" || cmd === "time") {
        entries.push({
          tone: "output",
          text: `Current system date/time: ${new Date().toLocaleString("en-US", {
            weekday: "short",
            year: "numeric",
            month: "short",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
          })}`,
        });
      } else if (cmd === "echo") {
        entries.push({ tone: "output", text: rest });
      } else {
        entries.push({
          tone: "error",
          text: `'${cmd}' is not recognized as an internal or external command. Type "help" for available commands.`,
        });
        soundFx.playErrorChime();
      }

      appendLines(entries);
    },
    [appendLines, onOpenApp]
  );

  const executeCommandRef = useRef(executeCommand);
  const navigateHistoryRef = useRef(navigateHistory);
  useEffect(() => {
    executeCommandRef.current = executeCommand;
    navigateHistoryRef.current = navigateHistory;
  }, [executeCommand, navigateHistory]);

  // Sync clicks from the isometric 2D desk keyboard when Terminal is active.
  useEffect(() => {
    if (!virtualKeySignal) return;
    if (lastSignalSeqRef.current === virtualKeySignal.seq) return;
    lastSignalSeqRef.current = virtualKeySignal.seq;

    if (!isActive) return;

    const { key, code } = virtualKeySignal;

    if (code === "Enter" || code === "NumpadEnter") {
      const timerId = window.setTimeout(() => {
        executeCommandRef.current(inputValueRef.current);
        setInput("");
      }, 0);
      return () => window.clearTimeout(timerId);
    }

    if (code === "Backspace") {
      const timerId = window.setTimeout(() => {
        setInput((prev) => prev.slice(0, -1));
      }, 0);
      return () => window.clearTimeout(timerId);
    }

    if (code === "Escape" || code === "Delete") {
      const timerId = window.setTimeout(() => {
        setInput("");
      }, 0);
      return () => window.clearTimeout(timerId);
    }

    if (code === "ArrowUp") {
      const timerId = window.setTimeout(() => {
        navigateHistoryRef.current("up");
      }, 0);
      return () => window.clearTimeout(timerId);
    }

    if (code === "ArrowDown") {
      const timerId = window.setTimeout(() => {
        navigateHistoryRef.current("down");
      }, 0);
      return () => window.clearTimeout(timerId);
    }

    let char = "";
    if (code.startsWith("Key") && code.length === 4) {
      char = code.slice(3).toLowerCase();
    } else if (code.startsWith("Digit") && code.length === 6) {
      char = code.slice(5);
    } else if (code in CODE_TO_CHAR) {
      char = CODE_TO_CHAR[code];
    } else if (key.length === 1) {
      char = key.toLowerCase();
    }

    if (char) {
      const timerId = window.setTimeout(() => {
        setInput((prev) => prev + char);
      }, 0);
      return () => window.clearTimeout(timerId);
    }
  }, [virtualKeySignal, isActive]);

  const handleChipClick = (command: string) => {
    soundFx.playMouseClick(0);
    executeCommand(command);
    setInput("");
    inputRef.current?.focus();
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      navigateHistory("up");
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      navigateHistory("down");
    } else if (e.key === "Tab") {
      e.preventDefault();
      const lower = input.trim().toLowerCase();
      if (!lower) return;
      const match = QUICK_COMMANDS.find((c) => c.startsWith(lower));
      if (match) setInput(match);
    }
  };

  return (
    <div
      style={{
        fontFamily: "'Lucida Console', 'Consolas', 'Courier New', monospace",
      }}
      onClick={() => inputRef.current?.focus()}
      className={`flex h-full w-full flex-col overflow-hidden bg-[#0C0C0C] text-[#D8D8D8] ${className}`.trim()}
    >
      {/* Quick-Command Chips Bar */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex shrink-0 items-center gap-1 overflow-x-auto border-b border-[#2A2A2A] bg-[#16181D] px-2 py-1 select-none"
      >
        <span className="inline-flex shrink-0 items-center gap-1 text-[9.5px] font-bold uppercase tracking-wider text-[#7A8AA6]">
          <Image
            src="/assets/icons/essential/Keyboard.png"
            alt=""
            width={14}
            height={14}
            unoptimized
            draggable={false}
            className="pixelated h-3.5 w-3.5 shrink-0 object-contain"
          />
          <span>Quick:</span>
        </span>
        {QUICK_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => handleChipClick(cmd)}
            className="shrink-0 rounded-[2px] border border-[#343A46] bg-[#22262F] px-1.5 py-0.5 text-[10px] text-[#B8D4FF] hover:border-[#4B89FF] hover:bg-[#2A3140] hover:text-white cursor-pointer"
          >
            {cmd}
          </button>
        ))}
      </div>

      {/* Scrollable Output Buffer */}
      <div className="min-h-0 flex-1 overflow-y-auto px-2.5 py-2 text-[11px] leading-[1.45] select-text">
        {lines.map((line) => {
          const colorClass =
            line.tone === "system"
              ? "text-[#FFFFFF] font-semibold"
              : line.tone === "command"
              ? "text-[#7BFF8C]"
              : line.tone === "accent"
              ? "text-[#6CC4FF]"
              : line.tone === "error"
              ? "text-[#FF6B6B]"
              : line.tone === "muted"
              ? "text-[#9CA3AF]"
              : "text-[#E2E2E2]";

          return (
            <pre
              key={line.id}
              className={`m-0 whitespace-pre-wrap break-words [font-family:inherit] ${colorClass}`}
            >
              {line.text}
            </pre>
          );
        })}

        {/* Active Prompt Input Line */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            executeCommand(input);
            setInput("");
          }}
          className="mt-1 flex items-center gap-1.5"
        >
          <span className="shrink-0 font-semibold text-[#7BFF8C]">
            {PROMPT_PREFIX}
          </span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleInputKeyDown}
            aria-label="Command Prompt Input"
            spellCheck={false}
            autoComplete="off"
            autoCapitalize="off"
            placeholder="type command..."
            className="min-w-0 flex-1 bg-transparent text-[11px] text-white placeholder-[#555B66] caret-[#7BFF8C] outline-none"
          />
        </form>

        <div ref={scrollEndRef} />
      </div>
    </div>
  );
}

export default TerminalApp;
