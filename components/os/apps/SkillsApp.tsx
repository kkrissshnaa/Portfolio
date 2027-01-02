"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ABOUT_DATA } from "@/lib/portfolioData";

export interface SkillsAppProps {
  initialCategoryId?: string;
  className?: string;
}

const SKILL_PROFICIENCY: Record<string, number> = {
  TypeScript: 96,
  JavaScript: 95,
  Rust: 85,
  Python: 88,
  SQL: 90,
  "HTML5/CSS3": 95,
  "Next.js": 95,
  "React 19": 96,
  "React Native": 88,
  Expo: 86,
  "Tailwind CSS": 96,
  "Node.js": 94,
  Express: 91,
  PostgreSQL: 90,
  Supabase: 92,
  WebSockets: 90,
  Redis: 87,
  "REST & GraphQL": 91,
  Solana: 86,
  "Anchor Framework": 84,
  "OpenAI API": 92,
  "Diffusion Models FLUX/SDXL": 88,
  "Fal.ai": 89,
  Bun: 90,
  Docker: 87,
  "Git/GitHub": 95,
  Vercel: 94,
  EAS: 84,
  Linux: 88,
};

const CATEGORY_ICONS: Record<string, string> = {
  "core-languages": "/assets/icons/essential/Book.png",
  "frontend-mobile": "/assets/icons/essential/Wrench.png",
  "backend-systems": "/assets/icons/essential/Gear.png",
  "web3-genai": "/assets/icons/essential/Locked.png",
  "devops-tooling": "/assets/icons/essential/Cloud.png",
};

function getCategoryIcon(id: string): string {
  return CATEGORY_ICONS[id] ?? "/assets/icons/essential/Gear.png";
}

function getProficiency(skill: string): number {
  return SKILL_PROFICIENCY[skill] ?? 85;
}

function XpSegmentedBar({
  percent,
  label,
}: {
  percent: number;
  label: string;
}) {
  const clamped = Math.max(0, Math.min(100, percent));

  return (
    <div
      role="progressbar"
      aria-label={`${label} proficiency`}
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      className="relative h-[20px] w-full select-none"
    >
      {/* Recessed inner slot track filled with UI_Flat_BarFill01a */}
      <div className="absolute inset-x-[5px] inset-y-[5px] overflow-hidden bg-[#E5E3D5]">
        <div
          className="relative h-full overflow-hidden transition-[width] duration-300"
          style={{ width: `${clamped}%` }}
        >
          <Image
            src="/assets/ui/flat/UI_Flat_BarFill01a.png"
            alt=""
            fill
            unoptimized
            draggable={false}
            className="pixelated object-fill"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.3) 0%, rgba(0,0,0,0) 48%, rgba(0,0,0,0.16) 100%)",
            }}
          />
        </div>
      </div>

      {/* 8-pip Luna-blue pixel frame overlay from UI_Flat_Bar09a */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          borderStyle: "solid",
          borderWidth: "6px",
          borderImageSource: "url('/assets/ui/flat/UI_Flat_Bar09a.png')",
          borderImageSlice: "5 4 5 4 fill",
          borderImageRepeat: "stretch",
          imageRendering: "pixelated",
        }}
      />
    </div>
  );
}

/**
 * Classic Windows XP System Properties / Device Manager multi-tab view
 * inspecting Krishna Bhardwaj's 5 technical skill categories.
 */
export function SkillsApp({
  initialCategoryId,
  className = "",
}: SkillsAppProps) {
  const categories = ABOUT_DATA.skills;
  const defaultId =
    initialCategoryId && categories.some((c) => c.id === initialCategoryId)
      ? initialCategoryId
      : categories[0]?.id ?? "";

  const [activeTabId, setActiveTabId] = useState<string>(defaultId);

  const activeCategory =
    categories.find((c) => c.id === activeTabId) ?? categories[0];

  const totalSkillsCount = categories.reduce(
    (sum, cat) => sum + cat.items.length,
    0
  );

  return (
    <div
      style={{ fontFamily: "Tahoma, 'Segoe UI', sans-serif" }}
      className={`flex h-full w-full flex-col overflow-hidden bg-[#ECE9D8] p-2.5 text-[#111111] ${className}`.trim()}
    >
      {/* Classic XP Property Sheet Multi-Tab Strip */}
      <div
        role="tablist"
        aria-label="Skill categories"
        className="flex shrink-0 items-end gap-[2px] overflow-x-auto px-0.5"
      >
        {categories.map((cat) => {
          const isActive = cat.id === activeCategory?.id;
          const shortTabName = cat.category.replace(" & ", " / ");
          const iconSrc = getCategoryIcon(cat.id);
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTabId(cat.id)}
              className={`relative inline-flex shrink-0 items-center gap-1 rounded-t-[3px] border border-b-0 px-2 py-1 text-[10.5px] transition-colors cursor-pointer ${
                isActive
                  ? "z-10 -mb-[1px] border-[#919B9C] bg-[#F7F6F0] pb-[6px] font-bold text-[#0A246A] shadow-[inset_0_2px_0_#E58325]"
                  : "border-[#A6A297] bg-[#E3DFD0] text-[#333333] hover:bg-[#EEECE2]"
              }`}
            >
              <Image
                src={iconSrc}
                alt=""
                width={12}
                height={12}
                unoptimized
                draggable={false}
                className="pixelated h-3 w-3 shrink-0 object-contain"
              />
              <span>{shortTabName}</span>
            </button>
          );
        })}
      </div>

      {/* Main Property Page Body */}
      <div className="flex min-h-0 flex-1 flex-col justify-between gap-2.5 overflow-y-auto rounded-b-[3px] rounded-tr-[3px] border border-[#919B9C] bg-[#F7F6F0] p-2.5 shadow-[1px_1px_0_#FFFFFF]">
        {activeCategory && (
          <div className="space-y-2.5">
            {/* Device Manager Header Strip */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-[3px] border border-[#C6D5EE] bg-white px-2.5 py-2">
              <div className="flex min-w-0 items-center gap-2">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[3px] border border-[#1E4B99] bg-[#EAF2FF]">
                  <Image
                    src={getCategoryIcon(activeCategory.id)}
                    alt=""
                    width={16}
                    height={16}
                    unoptimized
                    draggable={false}
                    className="pixelated h-4 w-4 shrink-0 object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <h2 className="truncate font-pixel-mid text-[18px] leading-none font-bold text-[#0A246A]">
                    {activeCategory.category}
                  </h2>
                  <p className="text-[10.5px] text-[#4C493F]">
                    {activeCategory.summary}
                  </p>
                </div>
              </div>

              <span className="shrink-0 rounded-[2px] border border-[#3B9A36] bg-[#E6F8E5] px-1.5 py-0.5 font-pixel-small text-[15px] leading-none font-bold text-[#1B6B17]">
                STATUS: WORKING
              </span>
            </div>

            {/* Crisp XP Proficiency Progress Bars */}
            <div className="space-y-1.5 rounded-[3px] border border-[#D4D0C4] bg-white p-2.5">
              {activeCategory.items.map((item) => {
                const level = getProficiency(item);
                return (
                  <div
                    key={item}
                    className="grid grid-cols-[minmax(108px,36%)_1fr_38px] items-center gap-2"
                  >
                    <span className="truncate text-[11px] font-semibold text-[#1E1E1E]">
                      {item}
                    </span>
                    <XpSegmentedBar percent={level} label={item} />
                    <span className="text-right font-mono text-[10px] font-bold tabular-nums text-[#2A4A8A]">
                      {level}%
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Stack Chips */}
            <div>
              <div className="mb-1 text-[10px] font-bold uppercase tracking-[0.04em] text-[#585449]">
                Installed Modules ({activeCategory.items.length})
              </div>
              <div className="flex flex-wrap gap-1">
                {activeCategory.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-[2px] border border-[#8EACE0] bg-[#EAF2FF] px-2 py-0.5 font-mono text-[10px] font-medium text-[#103275]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* System Spec Summary Box */}
        <div className="rounded-[3px] border border-[#C6C2B6] bg-[#ECE9D8] px-2.5 py-2 text-[10.5px]">
          <div className="mb-1 flex items-center justify-between border-b border-[#D4D0C4] pb-1">
            <span className="font-bold uppercase tracking-[0.04em] text-[#0A246A]">
              System Spec Summary
            </span>
            <span className="font-mono text-[9.5px] font-semibold text-[#4E4A3E]">
              {categories.length} Subsystems · {totalSkillsCount} Modules
            </span>
          </div>
          <div className="grid grid-cols-1 gap-x-4 gap-y-0.5 text-[#222222] sm:grid-cols-2">
            <div>
              <strong>Engineer:</strong> {ABOUT_DATA.name} ({ABOUT_DATA.handle})
            </div>
            <div>
              <strong>Node:</strong> {ABOUT_DATA.location}
            </div>
            <div>
              <strong>Primary Kernel:</strong> TypeScript · Next.js · Node.js
            </div>
            <div>
              <strong>Specialties:</strong> Solana Web3 · Realtime · GenAI
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SkillsApp;
