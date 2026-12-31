"use client";

import React, { useId } from "react";
import Image from "next/image";
import type { SceneViewMode } from "../IsometricDeskScene";
import styles from "./RoomScene.module.css";
import {
  buildRoomTiles,
  COSMOS_STARS,
  FAIRY_LIGHTS_DATA,
  rectToPctStyle,
  STAGE_H,
  STAGE_W,
} from "./roomLayout";

export type FairyLightsMode = "twinkle" | "steady" | "off";

export interface RoomArchitectureProps {
  viewMode: SceneViewMode;
  lightsMode: FairyLightsMode;
  lampOn: boolean;
  fireplaceLit: boolean;
  onToggleLights: () => void;
  onHoverItem: (item: {
    id: string;
    label: string;
    hint: string;
    anchorX: number;
    anchorY: number;
  } | null) => void;
}

const ROOM_TILES = buildRoomTiles();

/**
 * Renders the floating 2.5D diamond room shell in deep cosmic indigo:
 * twinkling pixel stars outside the walls, cutaway wooden floor slab edge,
 * 6x6 honey plank floor tiles, starry SE/SW walls joined by starry_corner,
 * interactive fairy string lights, ambient warm lighting, and the foreground
 * studio desk bridge visible during "desk" mode.
 */
export function RoomArchitecture({
  viewMode,
  lightsMode,
  lampOn,
  fireplaceLit,
  onToggleLights,
  onHoverItem,
}: RoomArchitectureProps) {
  const isDesk = viewMode === "desk";
  const lightsActive = lightsMode !== "off";
  const uid = useId().replace(/:/g, "");
  const floatShadowId = `roomFloatShadow-${uid}`;
  const brassConeId = `brassLampCone-${uid}`;
  const hearthGlowId = `hearthFireGlow-${uid}`;
  const deskTopId = `studioDeskTop-${uid}`;
  const deskApronId = `studioDeskApron-${uid}`;
  const deskPoolId = `deskWarmCenterPool-${uid}`;

  return (
    <>
      {/* Deep Cosmic Indigo Nebula & Twinkling Pixel Stars (no rectangular outer box) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 56% 52% at 50% 52%, rgba(44, 34, 82, 0.42) 0%, rgba(22, 17, 42, 0.24) 52%, rgba(14, 11, 22, 0) 78%)",
          }}
        />

        {COSMOS_STARS.map((star) => (
          <span
            key={star.id}
            className="animate-star-twinkle absolute block"
            style={{
              left: `${(star.x / STAGE_W) * 100}%`,
              top: `${(star.y / STAGE_H) * 100}%`,
              width: `${(star.size / STAGE_W) * 100}%`,
              height: `${(star.size / STAGE_H) * 100}%`,
              backgroundColor: star.color,
              boxShadow: star.cross
                ? `0 0 6px ${star.color}, -3px 0 0 -0.5px ${star.color}, 3px 0 0 -0.5px ${star.color}, 0 -3px 0 -0.5px ${star.color}, 0 3px 0 -0.5px ${star.color}`
                : `0 0 5px ${star.color}`,
              animationDelay: star.delay,
              animationDuration: star.duration,
            }}
          />
        ))}
      </div>

      {/* Cutaway 2.5D Wooden Floor Slab Edge & Floating Room Drop Shadow */}
      <svg
        aria-hidden="true"
        viewBox={`0 0 ${STAGE_W} ${STAGE_H}`}
        preserveAspectRatio="xMidYMid meet"
        className="pointer-events-none absolute inset-0 z-[1] h-full w-full block overflow-visible"
      >
        <defs>
          <radialGradient id={floatShadowId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#05030b" stopOpacity="0.88" />
            <stop offset="68%" stopColor="#070510" stopOpacity="0.46" />
            <stop offset="100%" stopColor="#0e0b16" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Soft Cosmic Drop Shadow Beneath Floating 2.5D Cutaway */}
        <ellipse
          cx="620"
          cy="558"
          rx="552"
          ry="258"
          fill={`url(#${floatShadowId})`}
        />

        {/* Cutaway 2.5D Wooden Slab — Left Exposed Edge (#5b3a29) */}
        <polygon
          points="92,504 620,768 620,794 92,530"
          fill="#5b3a29"
          stroke="#190e09"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Cutaway 2.5D Wooden Slab — Right Shaded Edge (#3e261b) */}
        <polygon
          points="620,768 1148,504 1148,530 620,794"
          fill="#3e261b"
          stroke="#140b07"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Subtle Warm Top Chamfer & Plank Grain Seams on Cutaway Edge */}
        <polyline
          points="92,506 620,770 1148,506"
          fill="none"
          stroke="#8a5a3f"
          strokeOpacity="0.55"
          strokeWidth="2"
        />
        <line
          x1="620"
          y1="768"
          x2="620"
          y2="794"
          stroke="#22130c"
          strokeWidth="2"
        />
      </svg>

      {/* Back-Left Wall (starry_SE_1..4), Back-Right Wall (starry_SW_1..4), & Corner Cap */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {ROOM_TILES.seWalls.map((tile) => (
          <div
            key={tile.key}
            className="absolute"
            style={{ ...rectToPctStyle(tile.rect), zIndex: tile.zIndex }}
          >
            <Image
              src={tile.variant.src}
              alt=""
              width={tile.variant.width}
              height={tile.variant.height}
              unoptimized
              loading="eager"
              draggable={false}
              className={`h-full w-full block select-none ${styles.pixelSprite}`}
            />
          </div>
        ))}

        {ROOM_TILES.swWalls.map((tile) => (
          <div
            key={tile.key}
            className="absolute"
            style={{ ...rectToPctStyle(tile.rect), zIndex: tile.zIndex }}
          >
            <Image
              src={tile.variant.src}
              alt=""
              width={tile.variant.width}
              height={tile.variant.height}
              unoptimized
              loading="eager"
              draggable={false}
              className={`h-full w-full block select-none ${styles.pixelSprite}`}
            />
          </div>
        ))}

        <div
          className="absolute"
          style={{
            ...rectToPctStyle(ROOM_TILES.cornerWall.rect),
            zIndex: ROOM_TILES.cornerWall.zIndex,
          }}
        >
          <Image
            src={ROOM_TILES.cornerWall.variant.src}
            alt=""
            width={ROOM_TILES.cornerWall.variant.width}
            height={ROOM_TILES.cornerWall.variant.height}
            unoptimized
            loading="eager"
            draggable={false}
            className={`h-full w-full block select-none ${styles.pixelSprite}`}
          />
        </div>
      </div>

      {/* 6x6 Honey Wood Plank Isometric Floor */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {ROOM_TILES.floorTiles.map((tile) => (
          <div
            key={tile.key}
            className="absolute"
            style={{ ...rectToPctStyle(tile.rect), zIndex: tile.zIndex }}
          >
            <Image
              src={tile.variant.src}
              alt=""
              width={tile.variant.width}
              height={tile.variant.height}
              unoptimized
              loading="eager"
              draggable={false}
              className={`h-full w-full block select-none ${styles.pixelSprite}`}
            />
          </div>
        ))}
      </div>

      {/* Ambient Brass Lamp & Fireplace Radial Light Pools Inside the Room */}
      <svg
        aria-hidden="true"
        viewBox={`0 0 ${STAGE_W} ${STAGE_H}`}
        preserveAspectRatio="xMidYMid meet"
        className="pointer-events-none absolute inset-0 z-[33] h-full w-full block overflow-visible"
      >
        <defs>
          <radialGradient id={brassConeId} cx="50%" cy="32%" r="60%">
            <stop offset="0%" stopColor="#fde68a" stopOpacity="0.46" />
            <stop offset="42%" stopColor="#f59e0b" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
          </radialGradient>

          <radialGradient id={hearthGlowId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fb923c" stopOpacity="0.42" />
            <stop offset="45%" stopColor="#ea580c" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#ea580c" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Brass Lamp Golden Light Cone (tracks lamp position between desk & room modes) */}
        <g
          className="transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            opacity: lampOn ? 1 : 0,
            transform: isDesk ? "translate(0px, 0px)" : "translate(424px, -160px)",
          }}
        >
          <ellipse cx="148" cy="452" rx="145" ry="96" fill={`url(#${brassConeId})`} />
          <polygon
            points="116,374 138,374 205,498 86,498"
            fill="#fbbf24"
            opacity="0.09"
          />
        </g>

        {/* Fireplace Flickering Warm Glow (tracks hearth position between desk & room modes) */}
        <g
          className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            transform: isDesk ? "translate(0px, 0px)" : "translate(-352px, -122px)",
          }}
        >
          <ellipse
            cx="1096"
            cy="456"
            rx="148"
            ry="92"
            fill={`url(#${hearthGlowId})`}
            className={fireplaceLit ? styles.fireLightCone : "transition-opacity duration-500"}
            style={{ opacity: fireplaceLit ? undefined : 0.24 }}
          />
        </g>
      </svg>

      {/* Draped Fairy String Lights Along Top Wall Crown */}
      <svg
        aria-hidden="true"
        viewBox={`0 0 ${STAGE_W} ${STAGE_H}`}
        preserveAspectRatio="xMidYMid meet"
        className="pointer-events-none absolute inset-0 z-[34] h-full w-full block overflow-visible"
      >
        <path
          d={FAIRY_LIGHTS_DATA.leftPath}
          fill="none"
          stroke="#1c162b"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d={FAIRY_LIGHTS_DATA.rightPath}
          fill="none"
          stroke="#1c162b"
          strokeWidth="2.4"
          strokeLinecap="round"
        />

        {FAIRY_LIGHTS_DATA.bulbs.map((bulb, idx) => (
          <g
            key={`bulb-${idx}`}
            className={lightsMode === "twinkle" ? styles.fairyBulbTwinkle : undefined}
            style={
              lightsMode === "twinkle"
                ? { animationDelay: bulb.delay, transformOrigin: `${bulb.x}px ${bulb.y}px` }
                : undefined
            }
          >
            {lightsActive && (
              <circle
                cx={bulb.x}
                cy={bulb.y}
                r="7.5"
                fill={bulb.color}
                opacity="0.24"
              />
            )}
            <rect
              x={bulb.x - 2.5}
              y={bulb.y - 2.5}
              width="5"
              height="5"
              fill={lightsActive ? bulb.color : "#474059"}
              stroke="#191326"
              strokeWidth="1"
            />
          </g>
        ))}
      </svg>

      {/* Clickable Fairy Light Hit Zones Positioned Cleanly Along String Crown (Zero Overlap with Wall Art/Clock) */}
      {isDesk ? (
        <>
          <button
            type="button"
            onClick={onToggleLights}
            onMouseEnter={() =>
              onHoverItem({
                id: "fairy-lights-left-outer",
                label: "Fairy String Lights",
                hint: `Mode: ${lightsMode.toUpperCase()} — Click to cycle`,
                anchorX: 132,
                anchorY: 254,
              })
            }
            onMouseLeave={() => onHoverItem(null)}
            onFocus={() =>
              onHoverItem({
                id: "fairy-lights-left-outer",
                label: "Fairy String Lights",
                hint: `Mode: ${lightsMode.toUpperCase()} — Click to cycle`,
                anchorX: 132,
                anchorY: 254,
              })
            }
            onBlur={() => onHoverItem(null)}
            aria-label={`Toggle fairy string lights (currently ${lightsMode})`}
            aria-pressed={lightsActive}
            className="pointer-events-auto absolute z-[35] cursor-pointer rounded-md border border-transparent transition-colors hover:border-amber-300/50 hover:bg-amber-300/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            style={rectToPctStyle({ left: 96, top: 254, width: 70, height: 42 })}
          />

          <button
            type="button"
            onClick={onToggleLights}
            onMouseEnter={() =>
              onHoverItem({
                id: "fairy-lights-left",
                label: "Fairy String Lights",
                hint: `Mode: ${lightsMode.toUpperCase()} — Click to cycle`,
                anchorX: 219,
                anchorY: 210,
              })
            }
            onMouseLeave={() => onHoverItem(null)}
            onFocus={() =>
              onHoverItem({
                id: "fairy-lights-left",
                label: "Fairy String Lights",
                hint: `Mode: ${lightsMode.toUpperCase()} — Click to cycle`,
                anchorX: 219,
                anchorY: 210,
              })
            }
            onBlur={() => onHoverItem(null)}
            aria-label={`Toggle fairy string lights along left wall (currently ${lightsMode})`}
            aria-pressed={lightsActive}
            className="pointer-events-auto absolute z-[35] cursor-pointer rounded-md border border-transparent transition-colors hover:border-amber-300/50 hover:bg-amber-300/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            style={rectToPctStyle({ left: 174, top: 210, width: 90, height: 46 })}
          />

          <button
            type="button"
            onClick={onToggleLights}
            onMouseEnter={() =>
              onHoverItem({
                id: "fairy-lights-right",
                label: "Fairy String Lights",
                hint: `Mode: ${lightsMode.toUpperCase()} — Click to cycle`,
                anchorX: 1095,
                anchorY: 218,
              })
            }
            onMouseLeave={() => onHoverItem(null)}
            onFocus={() =>
              onHoverItem({
                id: "fairy-lights-right",
                label: "Fairy String Lights",
                hint: `Mode: ${lightsMode.toUpperCase()} — Click to cycle`,
                anchorX: 1095,
                anchorY: 218,
              })
            }
            onBlur={() => onHoverItem(null)}
            aria-label={`Toggle fairy string lights on right wall (currently ${lightsMode})`}
            aria-pressed={lightsActive}
            className="pointer-events-auto absolute z-[35] cursor-pointer rounded-md border border-transparent transition-colors hover:border-amber-300/50 hover:bg-amber-300/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            style={rectToPctStyle({ left: 1046, top: 218, width: 98, height: 74 })}
          />
        </>
      ) : (
        <>
          <button
            type="button"
            onClick={onToggleLights}
            onMouseEnter={() =>
              onHoverItem({
                id: "fairy-lights-room-left-lower",
                label: "Fairy String Lights",
                hint: `Mode: ${lightsMode.toUpperCase()} — Click to cycle`,
                anchorX: 200,
                anchorY: 174,
              })
            }
            onMouseLeave={() => onHoverItem(null)}
            onFocus={() =>
              onHoverItem({
                id: "fairy-lights-room-left-lower",
                label: "Fairy String Lights",
                hint: `Mode: ${lightsMode.toUpperCase()} — Click to cycle`,
                anchorX: 200,
                anchorY: 174,
              })
            }
            onBlur={() => onHoverItem(null)}
            aria-label={`Toggle left fairy string lights (currently ${lightsMode})`}
            aria-pressed={lightsActive}
            className="pointer-events-auto absolute z-[35] cursor-pointer rounded-md border border-transparent transition-colors hover:border-amber-300/50 hover:bg-amber-300/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            style={rectToPctStyle({ left: 100, top: 174, width: 192, height: 96 })}
          />

          <button
            type="button"
            onClick={onToggleLights}
            onMouseEnter={() =>
              onHoverItem({
                id: "fairy-lights-room-apex",
                label: "Fairy String Lights",
                hint: `Mode: ${lightsMode.toUpperCase()} — Click to cycle`,
                anchorX: 620,
                anchorY: 86,
              })
            }
            onMouseLeave={() => onHoverItem(null)}
            onFocus={() =>
              onHoverItem({
                id: "fairy-lights-room-apex",
                label: "Fairy String Lights",
                hint: `Mode: ${lightsMode.toUpperCase()} — Click to cycle`,
                anchorX: 620,
                anchorY: 86,
              })
            }
            onBlur={() => onHoverItem(null)}
            aria-label={`Toggle upper corner fairy string lights (currently ${lightsMode})`}
            aria-pressed={lightsActive}
            className="pointer-events-auto absolute z-[35] cursor-pointer rounded-md border border-transparent transition-colors hover:border-amber-300/50 hover:bg-amber-300/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            style={rectToPctStyle({ left: 320, top: 36, width: 556, height: 128 })}
          />

          <button
            type="button"
            onClick={onToggleLights}
            onMouseEnter={() =>
              onHoverItem({
                id: "fairy-lights-room-right",
                label: "Fairy String Lights",
                hint: `Mode: ${lightsMode.toUpperCase()} — Click to cycle`,
                anchorX: 1042,
                anchorY: 174,
              })
            }
            onMouseLeave={() => onHoverItem(null)}
            onFocus={() =>
              onHoverItem({
                id: "fairy-lights-room-right",
                label: "Fairy String Lights",
                hint: `Mode: ${lightsMode.toUpperCase()} — Click to cycle`,
                anchorX: 1042,
                anchorY: 174,
              })
            }
            onBlur={() => onHoverItem(null)}
            aria-label={`Toggle right fairy string lights (currently ${lightsMode})`}
            aria-pressed={lightsActive}
            className="pointer-events-auto absolute z-[35] cursor-pointer rounded-md border border-transparent transition-colors hover:border-amber-300/50 hover:bg-amber-300/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            style={rectToPctStyle({ left: 940, top: 168, width: 204, height: 102 })}
          />
        </>
      )}

      {/* Grounded Foreground Studio Desk Bridge ("desk" mode only — hides smoothly in "room" mode) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-[45] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isDesk
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-4"
        }`}
      >
        <svg
          viewBox={`0 0 ${STAGE_W} ${STAGE_H}`}
          preserveAspectRatio="xMidYMid meet"
          className="h-full w-full block overflow-visible"
        >
          <defs>
            <linearGradient id={deskTopId} x1="0.1" y1="0" x2="0.92" y2="1">
              <stop offset="0%" stopColor="#94613f" />
              <stop offset="42%" stopColor="#774a2f" />
              <stop offset="82%" stopColor="#5c3722" />
              <stop offset="100%" stopColor="#482918" />
            </linearGradient>
            <linearGradient id={deskApronId} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#4e2e1d" />
              <stop offset="50%" stopColor="#3c2215" />
              <stop offset="100%" stopColor="#2a170e" />
            </linearGradient>
            <radialGradient id={deskPoolId} cx="50%" cy="46%" r="48%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.12" />
              <stop offset="55%" stopColor="#fbbf24" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Slender Dark Walnut Desk Legs Grounded onto the Honey-Plank Floor */}
          <g>
            {/* Floor contact shadows under inset front trestle legs */}
            <ellipse cx="496" cy="713" rx="22" ry="7" fill="#170d08" opacity="0.58" />
            <ellipse cx="744" cy="713" rx="22" ry="7" fill="#170d08" opacity="0.58" />

            {/* Left inset trestle leg */}
            <polygon
              points="485,686 502,686 505,713 488,713"
              fill="#3c2215"
              stroke="#140b07"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <polygon
              points="502,686 509,682 511,708 505,713"
              fill="#26150c"
              stroke="#140b07"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />

            {/* Right inset trestle leg */}
            <polygon
              points="738,686 755,686 752,713 735,713"
              fill="#3c2215"
              stroke="#140b07"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <polygon
              points="738,686 731,682 729,708 735,713"
              fill="#26150c"
              stroke="#140b07"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />

            {/* Cross-brace stretcher beam tucked high beneath the desk apron */}
            <rect
              x="501"
              y="689"
              width="238"
              height="6"
              fill="#2c1910"
              stroke="#140b07"
              strokeWidth="1.2"
            />
          </g>

          {/* Desk Front Extruded Walnut Bevel & Underside Shadow */}
          <polygon
            points="210,674 1152,674 1152,690 210,690"
            fill={`url(#${deskApronId})`}
            stroke="#160d09"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <polygon
            points="210,690 1152,690 1140,696 222,696"
            fill="#24140c"
            stroke="#120905"
            strokeWidth="1.4"
          />

          {/* Main Studio Walnut Tabletop Surface (chamfered back-right corner leaves hearth & PC open) */}
          <polygon
            points="254,436 972,436 1096,482 1152,674 210,674"
            fill={`url(#${deskTopId})`}
            stroke="#170f0b"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />

          {/* Subtle Wood Plank Grain Lines */}
          <g stroke="#3b2215" strokeOpacity="0.28" strokeWidth="1.2">
            <line x1="246" y1="480" x2="1095" y2="480" />
            <line x1="234" y1="538" x2="1112" y2="538" />
            <line x1="222" y1="604" x2="1132" y2="604" />
          </g>

          {/* Ambient Monitor/Lamp Tint Wash on Tabletop */}
          <polygon
            points="254,436 972,436 1096,482 1152,674 210,674"
            fill={`url(#${deskPoolId})`}
          />

          {/* Warm Front Chamfer Edge Highlight */}
          <line
            x1="212"
            y1="674"
            x2="1150"
            y2="674"
            stroke="#bc8258"
            strokeOpacity="0.48"
            strokeWidth="2"
          />

          {/* Subtle Cohesive Desk Edge Detail (Front-Left Indie Sticky Note & Cable Grommet) */}
          <g transform="translate(302, 650)" opacity="0.86">
            <polygon
              points="-18,-8 18,-8 22,8 -16,8"
              fill="#f7d774"
              stroke="#2a2012"
              strokeWidth="1.2"
            />
            <line x1="-11" y1="-2" x2="10" y2="-2" stroke="#8c6d1f" strokeWidth="1.2" />
            <line x1="-11" y1="3" x2="5" y2="3" stroke="#8c6d1f" strokeWidth="1.2" />
          </g>
        </svg>
      </div>
    </>
  );
}
