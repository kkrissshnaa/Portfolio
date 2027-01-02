"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { PROJECTS, type ProjectItem } from "@/lib/portfolioData";

export interface ProjectsAppProps {
  initialProjectId?: string;
  className?: string;
}

const ALL_CATEGORY = "All";

function FolderGlyph({ active }: { active: boolean }) {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0">
      <path
        d="M1.5 4C1.5 3.3 2.1 2.8 2.8 2.8H6L7.2 4.2H13.2C13.9 4.2 14.5 4.7 14.5 5.4V12.2C14.5 12.9 13.9 13.5 13.2 13.5H2.8C2.1 13.5 1.5 12.9 1.5 12.2V4Z"
        fill={active ? "#FFE07D" : "#F5C445"}
        stroke={active ? "#9E6608" : "#A67318"}
        strokeWidth="1"
      />
      <rect x="2.2" y="5.5" width="11.6" height="1.2" fill="#FFF4C2" opacity="0.8" />
    </svg>
  );
}

function StatusBadge({ status }: { status: ProjectItem["status"] }) {
  const isShipped = status === "SHIPPED";
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-[2px] border px-1.5 py-0.5 font-pixel-mid text-[15px] leading-none font-bold tracking-wider ${
        isShipped
          ? "border-[#2D8A3E] bg-[#E3F8E7] text-[#185D25]"
          : "border-[#245EDC] bg-[#E4EEFF] text-[#103D9E]"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          isShipped ? "bg-[#2DA44E]" : "bg-[#245EDC]"
        }`}
      />
      {status}
    </span>
  );
}

/**
 * Windows XP Explorer-inspired project browser displaying Krishna's shipped
 * systems, metrics, tech stacks, highlights, and live/repository links.
 */
export function ProjectsApp({
  initialProjectId,
  className = "",
}: ProjectsAppProps) {
  const categories = useMemo(
    () => [ALL_CATEGORY, ...Array.from(new Set(PROJECTS.map((p) => p.category)))],
    []
  );

  const [selectedCategory, setSelectedCategory] = useState<string>(ALL_CATEGORY);
  const [selectedId, setSelectedId] = useState<string>(
    initialProjectId && PROJECTS.some((p) => p.id === initialProjectId)
      ? initialProjectId
      : PROJECTS[0]?.id ?? ""
  );

  const filteredProjects = useMemo(() => {
    if (selectedCategory === ALL_CATEGORY) return PROJECTS;
    return PROJECTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const activeProject = useMemo(() => {
    return (
      filteredProjects.find((p) => p.id === selectedId) ??
      filteredProjects[0] ??
      PROJECTS[0]
    );
  }, [filteredProjects, selectedId]);

  const handleSelectCategory = (category: string) => {
    setSelectedCategory(category);
    const nextList =
      category === ALL_CATEGORY
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === category);
    if (!nextList.some((p) => p.id === selectedId) && nextList[0]) {
      setSelectedId(nextList[0].id);
    }
  };

  return (
    <div
      style={{ fontFamily: "Tahoma, 'Segoe UI', sans-serif" }}
      className={`flex h-full w-full flex-col overflow-hidden bg-[#ECE9D8] text-[#111111] ${className}`.trim()}
    >
      {/* Explorer Address Bar */}
      <div className="flex shrink-0 items-center gap-2 border-b border-[#ACA899] bg-[#ECE9D8] px-2 py-1 text-[11px]">
        <span className="shrink-0 font-semibold text-[#5B574D]">Address</span>
        <div className="flex min-w-0 flex-1 items-center gap-1.5 rounded-[2px] border border-[#7F9DB9] bg-white px-2 py-0.5 font-mono text-[10.5px] text-[#1B1B1B]">
          <Image
            src="/assets/icons/apps/files.png"
            alt=""
            width={14}
            height={14}
            unoptimized
            draggable={false}
            className="pixelated h-3.5 w-3.5 shrink-0 object-contain"
          />
          <span className="truncate">
            C:\Users\Krishna\Projects\{activeProject ? activeProject.title : ""}
          </span>
        </div>
        <span className="shrink-0 text-[10px] font-medium text-[#524E44]">
          {filteredProjects.length} {filteredProjects.length === 1 ? "item" : "items"}
        </span>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex shrink-0 items-center gap-1 overflow-x-auto border-b border-[#ACA899] bg-[#E3DFD0] px-2 py-1">
        {categories.map((cat) => {
          const isCurrent = selectedCategory === cat;
          const shortLabel = cat === ALL_CATEGORY ? "All Projects" : cat.split(" / ")[0];
          return (
            <button
              key={cat}
              type="button"
              onClick={() => handleSelectCategory(cat)}
              title={cat}
              className={`shrink-0 rounded-[2px] border px-2 py-0.5 text-[10.5px] font-semibold transition-colors cursor-pointer ${
                isCurrent
                  ? "border-[#1443A0] bg-[#316AC5] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]"
                  : "border-[#ACA899] bg-[#F5F3EC] text-[#262626] hover:bg-white"
              }`}
            >
              {shortLabel}
            </button>
          );
        })}
      </div>

      {/* Explorer Split View: File-List Sidebar + Rich Inspector Pane */}
      <div className="flex min-h-0 flex-1 overflow-hidden">
        {/* Left Sidebar */}
        <aside
          aria-label="Project list"
          className="flex w-[36%] max-w-[200px] min-w-[132px] shrink-0 flex-col overflow-y-auto border-r border-[#ACA899] bg-[#F7F6F0] p-1.5"
        >
          <div className="mb-1 flex items-center gap-1.5 px-1 text-[10px] font-bold uppercase tracking-[0.04em] text-[#5D594E]">
            <Image
              src="/assets/icons/essential/Briefcase.png"
              alt=""
              width={14}
              height={14}
              unoptimized
              draggable={false}
              className="pixelated h-3.5 w-3.5 shrink-0 object-contain"
            />
            <span>Explorer Items</span>
          </div>
          <div className="space-y-1">
            {filteredProjects.map((project) => {
              const isSelected = activeProject?.id === project.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setSelectedId(project.id)}
                  className={`flex w-full items-start gap-1.5 rounded-[3px] border px-1.5 py-1.5 text-left cursor-pointer ${
                    isSelected
                      ? "border-[#245EDC] bg-[#316AC5] text-white"
                      : "border-transparent bg-transparent text-[#1C1C1C] hover:border-[#C5D6F2] hover:bg-[#EAF1FD]"
                  }`}
                >
                  <div className="mt-0.5">
                    <FolderGlyph active={isSelected} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[11px] font-bold leading-tight">
                      {project.title}
                    </div>
                    <div
                      className={`mt-0.5 flex items-center justify-between gap-1 text-[9.5px] ${
                        isSelected ? "text-[#DCEAFF]" : "text-[#5D594E]"
                      }`}
                    >
                      <span className="truncate">{project.year}</span>
                      <span className="shrink-0 font-pixel-mid text-[13px] leading-none font-semibold">
                        {project.status}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Right Inspector Pane */}
        <main className="min-w-0 flex-1 overflow-y-auto bg-white p-3">
          {activeProject ? (
            <div className="space-y-3">
              {/* Header */}
              <div className="border-b border-[#E3DFD3] pb-2.5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <Image
                        src="/assets/icons/essential/CD.png"
                        alt=""
                        width={16}
                        height={16}
                        unoptimized
                        draggable={false}
                        className="pixelated h-4 w-4 shrink-0 object-contain"
                      />
                      <h2 className="font-pixel-high text-[20px] leading-none font-bold text-[#0A246A]">
                        {activeProject.title}
                      </h2>
                      <StatusBadge status={activeProject.status} />
                    </div>
                    <p className="mt-0.5 text-[11.5px] font-semibold text-[#2E4F8F]">
                      {activeProject.tagline}
                    </p>
                  </div>

                  {/* External Repo / Live Links */}
                  <div className="flex shrink-0 flex-wrap items-center gap-1.5">
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-[3px] border border-[#1E3B78] bg-[#ECE9D8] px-2 py-1 text-[10.5px] font-bold text-[#142D63] shadow-[inset_0_1px_0_#FFFFFF] hover:bg-[#DFE8FA]"
                    >
                      <span>GitHub ↗</span>
                    </a>
                    {activeProject.liveUrl && (
                      <a
                        href={activeProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-[3px] border border-[#184EA8] bg-[#245EDC] px-2 py-1 text-[10.5px] font-bold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] hover:bg-[#1E50C4]"
                      >
                        <Image
                          src="/assets/icons/apps/chrome.png"
                          alt=""
                          width={14}
                          height={14}
                          unoptimized
                          draggable={false}
                          className="pixelated h-3.5 w-3.5 shrink-0 object-contain"
                        />
                        <span>Live Demo ↗</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* Year / Role / Category Metadata */}
                <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10.5px] text-[#555248]">
                  <span>
                    <strong className="text-[#262626]">Year:</strong>{" "}
                    {activeProject.year}
                  </span>
                  <span>
                    <strong className="text-[#262626]">Role:</strong>{" "}
                    {activeProject.role}
                  </span>
                  <span>
                    <strong className="text-[#262626]">Category:</strong>{" "}
                    {activeProject.category}
                  </span>
                </div>
              </div>

              {/* Summary */}
              <p className="text-[11.5px] leading-[1.55] text-[#222222]">
                {activeProject.summary}
              </p>

              {/* Metrics Grid */}
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {activeProject.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-[3px] border border-[#C6D5EE] bg-[#F3F7FE] px-2.5 py-1.5"
                  >
                    <div className="text-[9.5px] font-bold uppercase tracking-[0.04em] text-[#4C6BA3]">
                      {metric.label}
                    </div>
                    <div className="mt-0.5 text-[11px] font-bold text-[#0F2C6B]">
                      {metric.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Tech Stack Chips */}
              <div>
                <div className="mb-1 text-[10.5px] font-bold uppercase tracking-[0.04em] text-[#4E4B42]">
                  Tech Stack
                </div>
                <div className="flex flex-wrap gap-1">
                  {activeProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-[2px] border border-[#C4C0B3] bg-[#F4F2EA] px-1.5 py-0.5 font-mono text-[10px] text-[#222222]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Key Engineering Highlights */}
              <div className="rounded-[3px] border border-[#DCD8CB] bg-[#FAF9F5] p-2.5">
                <div className="mb-1 text-[10.5px] font-bold uppercase tracking-[0.04em] text-[#0A246A]">
                  Architecture Highlights
                </div>
                <ul className="space-y-1 text-[11px] leading-[1.45] text-[#2A2A2A]">
                  {activeProject.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-1.5">
                      <span className="mt-[4px] h-1.5 w-1.5 shrink-0 rounded-[1px] bg-[#245EDC]" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : null}
        </main>
      </div>
    </div>
  );
}

export default ProjectsApp;
