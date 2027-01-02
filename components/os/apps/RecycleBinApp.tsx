"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { RECYCLE_BIN_ITEMS, type RecycleBinItem } from "@/lib/portfolioData";

export interface RecycleBinAppProps {
  onItemCountChange?: (count: number) => void;
  className?: string;
}

function FileTypeIcon({ type, name }: { type: string; name: string }) {
  const lowerType = type.toLowerCase();
  const lowerName = name.toLowerCase();

  let iconSrc = "/assets/icons/essential/Document.png";
  if (
    lowerName.endsWith(".zip") ||
    lowerName.endsWith(".tar") ||
    lowerType.includes("zip") ||
    lowerType.includes("tar") ||
    lowerType.includes("archive")
  ) {
    iconSrc = "/assets/icons/apps/winrar.png";
  } else if (
    lowerName.endsWith(".doc") ||
    lowerName.endsWith(".docx") ||
    lowerType.includes("word")
  ) {
    iconSrc = "/assets/icons/apps/word.png";
  }

  return (
    <Image
      src={iconSrc}
      alt=""
      width={16}
      height={16}
      unoptimized
      draggable={false}
      className="pixelated h-4 w-4 shrink-0 object-contain"
    />
  );
}

/**
 * Windows XP Recycle Bin Explorer displaying retired engineering artifacts
 * with size/date/note inspection, per-item Restore, and Empty Recycle Bin.
 */
export function RecycleBinApp({
  onItemCountChange,
  className = "",
}: RecycleBinAppProps) {
  const [items, setItems] = useState<RecycleBinItem[]>(() => [...RECYCLE_BIN_ITEMS]);
  const [selectedId, setSelectedId] = useState<string | null>(
    RECYCLE_BIN_ITEMS[0]?.id ?? null
  );
  const [statusMessage, setStatusMessage] = useState<string>(
    "Inspect retired artifacts or restore them to their original paths."
  );

  useEffect(() => {
    onItemCountChange?.(items.length);
  }, [items.length, onItemCountChange]);

  const selectedItem =
    items.find((item) => item.id === selectedId) ?? items[0] ?? null;

  const handleRestoreSelected = () => {
    if (!selectedItem) return;
    const remaining = items.filter((item) => item.id !== selectedItem.id);
    setItems(remaining);
    setSelectedId(remaining[0]?.id ?? null);
    setStatusMessage(
      `Restored "${selectedItem.name}" to ${selectedItem.originalLocation} (virtual restore — Portfolio OS kept clean!).`
    );
  };

  const handleEmptyBin = () => {
    if (items.length === 0) return;
    const clearedCount = items.length;
    setItems([]);
    setSelectedId(null);
    setStatusMessage(
      `Permanently vaporized ${clearedCount} legacy artifacts. SSD breathing room restored!`
    );
  };

  const handleRestoreAll = () => {
    setItems([...RECYCLE_BIN_ITEMS]);
    setSelectedId(RECYCLE_BIN_ITEMS[0]?.id ?? null);
    setStatusMessage(
      `Recovered all ${RECYCLE_BIN_ITEMS.length} archived artifacts back into Recycle Bin.`
    );
  };

  return (
    <div
      style={{ fontFamily: "Tahoma, 'Segoe UI', sans-serif" }}
      className={`flex h-full w-full flex-col overflow-hidden bg-[#ECE9D8] text-[#111111] ${className}`.trim()}
    >
      {/* XP Explorer Action Toolbar */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-[#ACA899] bg-[#ECE9D8] px-2.5 py-1.5 text-[11px]">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            disabled={!selectedItem}
            onClick={handleRestoreSelected}
            className="inline-flex items-center gap-1 rounded-[2px] border border-t-white border-l-white border-r-[#7A776D] border-b-[#7A776D] bg-[#E3DFD0] px-2 py-0.5 text-[10.5px] font-semibold hover:bg-[#EEECE2] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
          >
            <Image
              src="/assets/icons/essential/Restart.png"
              alt=""
              width={14}
              height={14}
              unoptimized
              draggable={false}
              className="pixelated h-3.5 w-3.5 shrink-0 object-contain"
            />
            <span>Restore Selected</span>
          </button>

          <button
            type="button"
            disabled={items.length === 0}
            onClick={handleEmptyBin}
            className="inline-flex items-center gap-1 rounded-[2px] border border-t-white border-l-white border-r-[#7A776D] border-b-[#7A776D] bg-[#E3DFD0] px-2 py-0.5 text-[10.5px] font-semibold text-[#9E1C0B] hover:bg-[#F9E7E4] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
          >
            <Image
              src="/assets/icons/essential/Trashbin.png"
              alt=""
              width={14}
              height={14}
              unoptimized
              draggable={false}
              className="pixelated h-3.5 w-3.5 shrink-0 object-contain"
            />
            <span>Empty Recycle Bin</span>
          </button>

          {items.length < RECYCLE_BIN_ITEMS.length && (
            <button
              type="button"
              onClick={handleRestoreAll}
              className="inline-flex items-center gap-1 rounded-[2px] border border-[#245EDC] bg-[#EAF2FF] px-2 py-0.5 text-[10.5px] font-semibold text-[#103D9E] hover:bg-[#D8E7FF] cursor-pointer"
            >
              <Image
                src="/assets/icons/essential/Restart.png"
                alt=""
                width={14}
                height={14}
                unoptimized
                draggable={false}
                className="pixelated h-3.5 w-3.5 shrink-0 object-contain"
              />
              <span>Restore All</span>
            </button>
          )}
        </div>

        <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-[#4E4B42]">
          <Image
            src="/assets/icons/essential/Trashbin.png"
            alt=""
            width={14}
            height={14}
            unoptimized
            draggable={false}
            className="pixelated h-3.5 w-3.5 shrink-0 object-contain"
          />
          <span>
            {items.length} {items.length === 1 ? "object" : "objects"}
          </span>
        </span>
      </div>

      {/* Main Details Table */}
      <div className="min-h-0 flex-1 overflow-auto border-b border-[#ACA899] bg-white">
        {items.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center p-4 text-center">
            <Image
              src="/assets/icons/essential/Trashbin.png"
              alt=""
              width={32}
              height={32}
              unoptimized
              draggable={false}
              className="pixelated h-8 w-8 shrink-0 object-contain"
            />
            <p className="mt-2 text-[12px] font-bold text-[#14306B]">
              Recycle Bin is empty
            </p>
            <p className="mt-0.5 max-w-[280px] text-[10.5px] text-[#5B574D]">
              All placeholder text, bloated bundles, and spaghetti CSS have been cleared.
            </p>
            <button
              type="button"
              onClick={handleRestoreAll}
              className="mt-2.5 inline-flex items-center gap-1.5 rounded-[3px] border border-[#1E4EA8] bg-[#245EDC] px-3 py-1 text-[11px] font-bold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] hover:bg-[#1D50C2] cursor-pointer"
            >
              <Image
                src="/assets/icons/essential/Restart.png"
                alt=""
                width={14}
                height={14}
                unoptimized
                draggable={false}
                className="pixelated h-3.5 w-3.5 shrink-0 object-contain"
              />
              <span>Restore Archive Artifacts</span>
            </button>
          </div>
        ) : (
          <table className="w-full border-collapse text-left text-[11px]">
            <thead className="sticky top-0 z-10 border-b border-[#ACA899] bg-[#ECE9D8] text-[10.5px] text-[#333333]">
              <tr>
                <th className="border-r border-[#D0CCC0] px-2 py-1 font-semibold">
                  Name
                </th>
                <th className="border-r border-[#D0CCC0] px-2 py-1 font-semibold">
                  Size
                </th>
                <th className="border-r border-[#D0CCC0] px-2 py-1 font-semibold">
                  Date Deleted
                </th>
                <th className="px-2 py-1 font-semibold">Type</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => {
                const isSelected = selectedItem?.id === item.id;
                return (
                  <tr
                    key={item.id}
                    onClick={() => setSelectedId(item.id)}
                    className={`cursor-pointer border-b border-[#F1EFE7] ${
                      isSelected
                        ? "bg-[#316AC5] text-white"
                        : "hover:bg-[#EEF4FE]"
                    }`}
                  >
                    <td className="px-2 py-1.5 font-medium">
                      <div className="flex items-center gap-1.5">
                        <FileTypeIcon type={item.type} name={item.name} />
                        <span className="truncate">{item.name}</span>
                      </div>
                    </td>
                    <td className="px-2 py-1.5 font-mono text-[10px] whitespace-nowrap">
                      {item.size}
                    </td>
                    <td className="px-2 py-1.5 font-mono text-[10px] whitespace-nowrap">
                      {item.deletedAt}
                    </td>
                    <td className="px-2 py-1.5 truncate text-[10.5px]">
                      {item.type}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>

      {/* Bottom Inspector & Status Strip */}
      <div className="shrink-0 space-y-1.5 bg-[#ECE9D8] p-2.5 text-[10.5px]">
        {selectedItem ? (
          <div className="rounded-[3px] border border-[#C5C0B2] bg-[#FAF9F5] p-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-bold text-[#0A246A]">
                {selectedItem.name}
              </span>
              <span className="font-mono text-[10px] text-[#555248]">
                {selectedItem.originalLocation}
              </span>
            </div>
            <p className="mt-1 text-[11px] leading-[1.4] text-[#2B2B2B]">
              {selectedItem.note}
            </p>
          </div>
        ) : null}

        <div className="truncate rounded-[2px] border border-[#C6C2B6] bg-[#F5F3EC] px-2 py-1 text-[10px] text-[#4E4B42]">
          {statusMessage}
        </div>
      </div>
    </div>
  );
}

export default RecycleBinApp;
