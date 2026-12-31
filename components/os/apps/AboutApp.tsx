"use client";

import React from "react";
import { ABOUT_DATA } from "@/lib/portfolioData";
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

function PillarIcon({ index }: { index: number }) {
  if (index === 0) {
    return (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0">
        <rect x="2" y="2.5" width="12" height="11" rx="1.5" fill="#DCEBFF" stroke="#1E52B5" strokeWidth="1.2" />
        <path d="M4.5 6H11.5M4.5 8.5H9.5M4.5 11H8" stroke="#1E52B5" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0">
        <circle cx="8" cy="8" r="5.5" fill="#FFF0D4" stroke="#C97414" strokeWidth="1.2" />
        <path d="M5.5 8.2L7.3 10L10.8 6.2" stroke="#C97414" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0">
      <polygon points="8,2 13.5,5.5 13.5,11.5 8,14.5 2.5,11.5 2.5,5.5" fill="#E1F7E3" stroke="#257D2D" strokeWidth="1.2" />
      <circle cx="8" cy="8.2" r="2" fill="#257D2D" />
    </svg>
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
                  className="text-[15px] font-bold leading-tight tracking-[0.01em]"
                  style={{ textShadow: "1px 1px 2px rgba(0,0,0,0.6)" }}
                >
                  {ABOUT_DATA.name}
                </h1>
                <span className="rounded-[3px] border border-white/40 bg-black/20 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#D6EAFF]">
                  {ABOUT_DATA.handle}
                </span>
              </div>
              <p className="mt-0.5 text-[11.5px] font-medium text-[#E5F0FF]">
                {ABOUT_DATA.title}
              </p>
              <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[10.5px] text-[#C8E0FF]">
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
                <span className="font-mono text-[10px] text-[#B8D5FF]">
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
            <span className="text-[11px] font-bold uppercase tracking-[0.04em] text-[#0A246A]">
              System Dossier // Overview
            </span>
            <span className="rounded-[2px] border border-[#BBD4F7] bg-[#EAF3FF] px-1.5 py-0.5 font-mono text-[9.5px] font-semibold text-[#1848A0]">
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
                  <span className="h-1.5 w-1.5 rounded-full bg-[#245EDC]" />
                  <span className="font-bold">{social.label}:</span>
                  <span className="font-mono text-[10.5px] text-[#3B5998]">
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
