"use client";

import React, { useId } from "react";
import Image from "next/image";
import styles from "./RoomScene.module.css";
import {
  buildRoomTiles,
  COSMOS_STARS,
  FAIRY_LIGHTS_DATA,
  PIXEL_RAIN_STREAKS,
  rectToPctStyle,
  type RoomWeatherMood,
  STAGE_H,
  STAGE_W,
  type StageRect,
} from "./roomLayout";

export type FairyLightsMode = "twinkle" | "steady" | "off";

export interface RoomArchitectureProps {
  lightsMode: FairyLightsMode;
  lampOn: boolean;
  fireplaceLit: boolean;
  weatherMood?: RoomWeatherMood;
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

interface FairyLightZone {
  readonly id: string;
  readonly ariaLabel: string;
  readonly anchorX: number;
  readonly anchorY: number;
  readonly rect: StageRect;
}

const FAIRY_LIGHT_ZONES: readonly FairyLightZone[] = [
  {
    id: "fairy-lights-room-left-lower",
    ariaLabel: "Toggle left fairy string lights",
    anchorX: 200,
    anchorY: 174,
    rect: { left: 100, top: 174, width: 192, height: 96 },
  },
  {
    id: "fairy-lights-room-apex",
    ariaLabel: "Toggle upper corner fairy string lights",
    anchorX: 620,
    anchorY: 86,
    rect: { left: 320, top: 36, width: 556, height: 128 },
  },
  {
    id: "fairy-lights-room-right",
    ariaLabel: "Toggle right fairy string lights",
    anchorX: 1042,
    anchorY: 174,
    rect: { left: 940, top: 168, width: 204, height: 102 },
  },
];

/**
 * Renders the floating 2.5D diamond room shell in deep cosmic indigo:
 * twinkling pixel stars outside the walls, cutaway wooden floor slab edge,
 * 6x6 honey plank floor tiles, starry SE/SW walls joined by starry_corner,
 * interactive fairy string lights, and ambient warm lighting.
 */
export function RoomArchitecture({
  lightsMode,
  lampOn,
  fireplaceLit,
  weatherMood = "clear",
  onToggleLights,
  onHoverItem,
}: RoomArchitectureProps) {
  const lightsActive = lightsMode !== "off";
  const isCloudy = weatherMood === "cloudy";
  const isRaining = weatherMood === "rain" || weatherMood === "storm";
  const isStorm = weatherMood === "storm";
  const starOpacity =
    weatherMood === "storm"
      ? 0.16
      : weatherMood === "rain"
        ? 0.26
        : isCloudy
          ? 0.34
          : 1;
  const activeRainStreaks = isStorm
    ? PIXEL_RAIN_STREAKS
    : PIXEL_RAIN_STREAKS.filter((streak) => !streak.stormOnly);

  const uid = useId().replace(/:/g, "");
  const floatShadowId = `roomFloatShadow-${uid}`;
  const brassConeId = `brassLampCone-${uid}`;
  const hearthGlowId = `hearthFireGlow-${uid}`;

  return (
    <>
      {/* Deep Cosmic Indigo Nebula, Twinkling Pixel Stars & Exterior Weather (behind room shell) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 56% 52% at 50% 52%, rgba(44, 34, 82, 0.42) 0%, rgba(22, 17, 42, 0.24) 52%, rgba(14, 11, 22, 0) 78%)",
          }}
        />

        {/* Twinkling Exterior Starfield (softly dimmed during cloudy/rain/storm) */}
        <div
          className="absolute inset-0 transition-opacity duration-700"
          style={{ opacity: starOpacity }}
        >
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

        {/* Cool Overcast / Rain Sky Veil */}
        {weatherMood !== "clear" && (
          <div
            className="absolute inset-0 transition-opacity duration-700"
            style={{
              background: isStorm
                ? "radial-gradient(ellipse 90% 80% at 50% 40%, rgba(15, 23, 42, 0.45) 0%, rgba(8, 12, 24, 0.62) 100%)"
                : isRaining
                  ? "radial-gradient(ellipse 90% 80% at 50% 40%, rgba(18, 28, 52, 0.34) 0%, rgba(10, 14, 28, 0.46) 100%)"
                  : "radial-gradient(ellipse 88% 76% at 50% 42%, rgba(30, 34, 58, 0.32) 0%, rgba(14, 15, 28, 0.42) 100%)",
            }}
          />
        )}

        {/* Crisp Pixel Rain Streaks Over Exterior Starry Sky */}
        {isRaining && (
          <div className="absolute inset-0">
            {activeRainStreaks.map((streak) => (
              <span
                key={streak.id}
                className={`absolute top-0 block ${styles.pixelRainStreak}`}
                style={{
                  left: `${(streak.x / STAGE_W) * 100}%`,
                  width: `${streak.width}px`,
                  height: `${streak.height}px`,
                  background: isStorm
                    ? "linear-gradient(180deg, rgba(147, 197, 253, 0) 0%, rgba(186, 230, 253, 0.85) 100%)"
                    : "linear-gradient(180deg, rgba(125, 211, 252, 0) 0%, rgba(186, 230, 253, 0.72) 100%)",
                  opacity: isStorm ? Math.min(streak.opacity + 0.14, 0.68) : streak.opacity,
                  animationDelay: streak.delay,
                  animationDuration: streak.duration,
                }}
              />
            ))}
          </div>
        )}

        {/* Occasional Gentle Storm Sky Flash */}
        {isStorm && (
          <div
            className={`absolute inset-0 ${styles.stormSkyFlash}`}
            style={{
              background:
                "radial-gradient(ellipse 75% 65% at 50% 30%, rgba(224, 231, 255, 0.7) 0%, rgba(129, 140, 248, 0.25) 55%, rgba(14, 11, 22, 0) 100%)",
            }}
          />
        )}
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

        {/* Brass Lamp Golden Light Cone */}
        <g
          className="transition-opacity duration-300"
          style={{ opacity: lampOn ? 1 : 0 }}
        >
          <ellipse cx="572" cy="292" rx="145" ry="96" fill={`url(#${brassConeId})`} />
          <polygon
            points="540,214 562,214 629,338 510,338"
            fill="#fbbf24"
            opacity="0.09"
          />
        </g>

        {/* Fireplace Flickering Warm Glow */}
        <ellipse
          cx="744"
          cy="334"
          rx="148"
          ry="92"
          fill={`url(#${hearthGlowId})`}
          className={fireplaceLit ? styles.fireLightCone : "transition-opacity duration-500"}
          style={{ opacity: fireplaceLit ? undefined : 0.24 }}
        />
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
      {FAIRY_LIGHT_ZONES.map((zone) => {
        const hoverPayload = {
          id: zone.id,
          label: "Fairy String Lights",
          hint: `Mode: ${lightsMode.toUpperCase()} — Click to cycle`,
          anchorX: zone.anchorX,
          anchorY: zone.anchorY,
        };
        return (
          <button
            key={zone.id}
            type="button"
            onClick={onToggleLights}
            onMouseEnter={() => onHoverItem(hoverPayload)}
            onMouseLeave={() => onHoverItem(null)}
            onFocus={() => onHoverItem(hoverPayload)}
            onBlur={() => onHoverItem(null)}
            aria-label={`${zone.ariaLabel} (currently ${lightsMode})`}
            aria-pressed={lightsActive}
            className="pointer-events-auto absolute z-[35] cursor-pointer rounded-md border border-transparent transition-colors hover:border-amber-300/50 hover:bg-amber-300/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            style={rectToPctStyle(zone.rect)}
          />
        );
      })}
    </>
  );
}
