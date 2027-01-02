"use client";

import React from "react";
import Image from "next/image";
import { ABOUT_DATA, type SocialPlatform } from "@/lib/portfolioData";
import type { AppId } from "../types";

export interface AboutAppProps {
  onOpenApp?: (id: AppId) => void;
  className?: string;
}

function PixelAvatarBadge() {
  return (
    <div className="relative shrink-0">
      <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-[5px] border-2 border-white bg-[#DCEBFF] shadow-[0_2px_6px_rgba(0,0,0,0.35)]">
        <svg
          width="48"
          height="48"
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
      <span
        title="Online & Building"
        className="absolute -right-1 -bottom-1 h-3.5 w-3.5 rounded-full border-2 border-white bg-[#39B54A] shadow-sm"
      />
    </div>
  );
}

const PILLAR_ICONS = [
  "/assets/icons/essential/Hammer.png",
  "/assets/icons/essential/Lightbulb.png",
  "/assets/icons/essential/FlowerPot.png",
] as const;

function PillarIcon({ index }: { index: number }) {
  const src = PILLAR_ICONS[index] ?? PILLAR_ICONS[0];
  return (
    <Image
      src={src}
      alt=""
      width={16}
      height={16}
      unoptimized
      draggable={false}
      className="pixelated h-4 w-4 shrink-0 object-contain"
    />
  );
}

const SOCIAL_ICON_SRCS: Partial<Record<SocialPlatform, string>> = {
  linkedin: "/assets/icons/apps/linkedin.png",
  twitter: "/assets/icons/apps/twitter.png",
  email: "/assets/icons/apps/gmail.png",
};

function AboutSocialIcon({ id }: { id: SocialPlatform }) {
  if (id === "github") {
    return (
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0">
        <circle cx="8" cy="8" r="6.5" fill="#24292E" />
        <path
          d="M5.5 11.8C5.5 11 5.8 10.4 6.2 10.1C4.7 9.9 3.8 9.1 3.8 7.6C3.8 7 4 6.5 4.4 6.1C4.3 5.9 4.3 5.3 4.5 4.8C4.5 4.8 5 4.7 6 5.4C6.5 5.2 7.5 5.2 8 5.2C8.5 5.2 9.5 5.2 10 5.4C11 4.7 11.5 4.8 11.5 4.8C11.7 5.3 11.7 5.9 11.6 6.1C12 6.5 12.2 7 12.2 7.6C12.2 9.1 11.3 9.9 9.8 10.1C10.2 10.4 10.5 11 10.5 11.8V13.4H5.5V11.8Z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  const src = SOCIAL_ICON_SRCS[id] ?? "/assets/icons/apps/gmail.png";
  return (
    <Image
      src={src}
      alt=""
      width={14}
      height={14}
      unoptimized
      draggable={false}
      className="pixelated h-3.5 w-3.5 shrink-0 object-contain"
    />
  );
}

/**
 * Windows XP System / User Dossier view for Krishna Bhardwaj powered by ABOUT_DATA.
 */
export function AboutApp({ onOpenApp, className = "" }: AboutAppProps) {
  return (
    <div
      style={{ fontFamily: "Tahoma, 'Segoe UI', sans-serif" }}
      className={`flex h-full w-full flex-col overflow-y-auto bg-[#ECE9D8] text-[#111111] ${className}`.trim()}
    >
      {/* Classic XP Luna User Banner */}
      <div
        style={{
          background:
            "linear-gradient(135deg, #1E54C7 0%, #2C6EE0 55%, #5195F2 100%)",
          boxShadow: "inset 0 -1px 0 rgba(0, 0, 0, 0.25)",
        }}
        className="shrink-0 border-b-2 border-[#E58325] px-3.5 py-3 text-white"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <PixelAvatarBadge />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1
                  className="font-pixel-high text-[20px] font-bold leading-none tracking-[0.02em]"
                  style={{ textShadow: "1px 1px 2px rgba(0,0,0,0.6)" }}
                >
                  {ABOUT_DATA.name}
                </h1>
                <span className="rounded-[3px] border border-white/40 bg-black/20 px-1.5 py-0.5 font-m3x6 text-[18px] leading-none font-semibold text-[#D6EAFF]">
                  {ABOUT_DATA.handle}
                </span>
              </div>
              <p className="mt-0.5 text-[11.5px] font-medium text-[#E5F0FF]">
                {ABOUT_DATA.title}
              </p>
              <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[10.5px] text-[#C8E0FF]">
                <span className="inline-flex items-center gap-1">
                  <svg width="11" height="11" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path
                      d="M8 1.5C5.2 1.5 3 3.7 3 6.5C3 10.2 8 14.5 8 14.5C8 14.5 13 10.2 13 6.5C13 3.7 10.8 1.5 8 1.5Z"
                      fill="#FFE082"
                      stroke="#143A82"
                      strokeWidth="1"
                    />
                    <circle cx="8" cy="6.4" r="1.8" fill="#143A82" />
                  </svg>
                  {ABOUT_DATA.location}
                </span>
                <span className="rounded-[2px] border border-white/30 bg-black/20 px-1.5 py-0.5 font-m3x6 text-[18px] leading-none tracking-[0.03em] text-[#CFE4FF]">
                  {ABOUT_DATA.coordinates}
                </span>
              </div>
            </div>
          </div>

          {/* Quick Action Buttons */}
          {onOpenApp && (
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => onOpenApp("projects")}
                className="rounded-[3px] border border-[#0B2E7A] bg-[#ECE9D8] px-2.5 py-1 text-[11px] font-bold text-[#0E2B61] shadow-[inset_0_1px_0_#FFFFFF] hover:bg-[#FFF9E6] active:translate-y-[0.5px] cursor-pointer"
              >
                Projects
              </button>
              <button
                type="button"
                onClick={() => onOpenApp("terminal")}
                className="rounded-[3px] border border-[#0B2E7A] bg-[#16274B] px-2.5 py-1 font-mono text-[10.5px] font-semibold text-[#7CFF8E] shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] hover:bg-[#1E3566] active:translate-y-[0.5px] cursor-pointer"
              >
                Terminal
              </button>
              <button
                type="button"
                onClick={() => onOpenApp("contact")}
                className="rounded-[3px] border border-[#0B2E7A] bg-[#ECE9D8] px-2.5 py-1 text-[11px] font-bold text-[#0E2B61] shadow-[inset_0_1px_0_#FFFFFF] hover:bg-[#FFF9E6] active:translate-y-[0.5px] cursor-pointer"
              >
                Contact
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Main Dossier Content */}
      <div className="flex-1 space-y-3 p-3">
        {/* System Bio Panel */}
        <div className="rounded-[3px] border border-[#ACA899] bg-white p-2.5 shadow-[inset_1px_1px_0_#EFECE2]">
          <div className="mb-1.5 flex items-center justify-between border-b border-[#E3DFD3] pb-1">
            <div className="flex items-center gap-1.5">
              <Image
                src="/assets/ui/pack2/seal_medal_gold.png"
                alt=""
                width={16}
                height={32}
                unoptimized
                draggable={false}
                className="pixelated -my-1 h-7 w-3.5 shrink-0 object-contain"
              />
              <span className="font-pixel-small text-[16px] leading-none font-bold uppercase tracking-[0.04em] text-[#0A246A]">
                System Dossier // Overview
              </span>
            </div>
            <span className="rounded-[2px] border border-[#BBD4F7] bg-[#EAF3FF] px-1.5 py-0.5 font-m3x6 text-[16px] leading-none font-semibold text-[#1848A0]">
              XP BUILD 2026
            </span>
          </div>
          <p className="text-[11.5px] leading-[1.55] text-[#222222]">
            {ABOUT_DATA.bio}
          </p>
        </div>

        {/* 3 Engineering Philosophy Pillars */}
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.04em] text-[#0A246A]">
              Engineering Philosophy
            </h2>
            <span className="text-[10px] text-[#5C594F]">
              3 Core Principles
            </span>
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {ABOUT_DATA.philosophy.map((pillar, idx) => (
              <div
                key={pillar.id}
                className="flex flex-col rounded-[3px] border border-[#ACA899] bg-white p-2.5 shadow-[1px_1px_0_rgba(255,255,255,0.8)]"
              >
                <div className="mb-1 flex items-center gap-1.5">
                  <PillarIcon index={idx} />
                  <h3 className="text-[11.5px] font-bold leading-snug text-[#14306B]">
                    {pillar.title}
                  </h3>
                </div>
                <p className="text-[11px] leading-[1.45] text-[#3A3A3A]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Social Badges Footer */}
        <div className="rounded-[3px] border border-[#ACA899] bg-[#F7F5EE] p-2.5">
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-[10.5px] font-bold uppercase tracking-[0.04em] text-[#4C493F]">
              Network Connections
            </span>
            {onOpenApp && (
              <button
                type="button"
                onClick={() => onOpenApp("skills")}
                className="text-[10.5px] font-semibold text-[#1848A0] underline hover:text-[#0A246A] cursor-pointer"
              >
                Inspect System Skills →
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {ABOUT_DATA.socials.map((social) => {
              const isExternal = social.href.startsWith("http");
              return (
                <a
                  key={social.id}
                  href={social.href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  className="inline-flex items-center gap-1.5 rounded-[3px] border border-[#8EACE0] bg-white px-2 py-1 text-[11px] text-[#102E6B] shadow-[inset_0_1px_0_#FFFFFF] hover:border-[#245EDC] hover:bg-[#EAF3FF]"
                >
                  <AboutSocialIcon id={social.id} />
                  <span className="font-bold">{social.label}:</span>
                  <span className="font-m3x6 text-[18px] leading-none text-[#3B5998]">
                    {social.handle}
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutApp;
