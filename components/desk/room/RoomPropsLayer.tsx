"use client";

import React from "react";
import Image from "next/image";
import { ROOM_PROPS, type RoomPropId, type RoomSpriteMeta } from "@/lib/roomAssets";
import type { SceneViewMode } from "../IsometricDeskScene";
import styles from "./RoomScene.module.css";
import {
  computeGroundedLayout,
  rectToPctStyle,
  STAGE_H,
  STAGE_W,
  type StageRect,
} from "./roomLayout";

export interface HoveredPropInfo {
  readonly id: string;
  readonly label: string;
  readonly hint: string;
  readonly anchorX: number;
  readonly anchorY: number;
}

export interface RoomPropsLayerProps {
  viewMode: SceneViewMode;
  fireplaceLit: boolean;
  lampOn: boolean;
  ramenBoostKey: number;
  coffeeBoostKey: number;
  katanaGlintKey: number;
  rugSparkleKey: number;
  clockTimeLabel: string;
  hoveredItem: HoveredPropInfo | null;
  onHoverItem: (item: HoveredPropInfo | null) => void;
  onTriggerProp: (propId: RoomPropId) => void;
}

interface PlacedPropProps {
  meta: RoomSpriteMeta;
  anchorX: number;
  anchorY: number;
  scale: number;
  zIndex: number;
  label?: string;
  hint: string;
  ariaLabel: string;
  ariaPressed?: boolean;
  spriteClassName?: string;
  spriteFilter?: string;
  glowRingClassName?: string;
  smoothMove?: boolean;
  hitboxOverride?: StageRect;
  onHoverItem: (item: HoveredPropInfo | null) => void;
  onClick: () => void;
  children?: React.ReactNode;
}

function GroundedInteractiveProp({
  meta,
  anchorX,
  anchorY,
  scale,
  zIndex,
  label,
  hint,
  ariaLabel,
  ariaPressed,
  spriteClassName = "",
  spriteFilter,
  glowRingClassName = "group-hover:ring-2 group-hover:ring-amber-300/75 group-hover:bg-amber-200/5",
  smoothMove = false,
  hitboxOverride,
  onHoverItem,
  onClick,
  children,
}: PlacedPropProps) {
  const layout = computeGroundedLayout(meta, anchorX, anchorY, scale);
  const hitbox = hitboxOverride ?? layout.hitboxRect;
  const displayName = label ?? meta.label;
  const transitionClass = smoothMove
    ? "transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
    : "";

  return (
    <>
      {/* Shadow Layer (shares identical 64x64 alignment with parent prop) */}
      {meta.shadow && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute ${transitionClass}`}
          style={{
            ...rectToPctStyle(layout.spriteRect),
            zIndex,
          }}
        >
          <Image
            src={meta.shadow.src}
            alt=""
            width={meta.shadow.width}
            height={meta.shadow.height}
            unoptimized
            loading="eager"
            draggable={false}
            className={`h-full w-full block select-none opacity-80 ${styles.pixelSprite}`}
          />
        </div>
      )}

      {/* Sprite Layer */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute ${transitionClass}`}
        style={{
          ...rectToPctStyle(layout.spriteRect),
          zIndex,
          filter: spriteFilter,
        }}
      >
        <Image
          src={meta.src}
          alt=""
          width={meta.width}
          height={meta.height}
          unoptimized
          loading="eager"
          draggable={false}
          className={`h-full w-full block select-none ${styles.pixelSprite} ${spriteClassName}`}
        />
        {children}
      </div>

      {/* Accessible Hitbox Tightly Fitted to Opaque Pixels */}
      <button
        type="button"
        onClick={onClick}
        onMouseEnter={() =>
          onHoverItem({
            id: meta.id,
            label: displayName,
            hint,
            anchorX: hitbox.left + hitbox.width / 2,
            anchorY: hitbox.top,
          })
        }
        onMouseLeave={() => onHoverItem(null)}
        onFocus={() =>
          onHoverItem({
            id: meta.id,
            label: displayName,
            hint,
            anchorX: hitbox.left + hitbox.width / 2,
            anchorY: hitbox.top,
          })
        }
        onBlur={() => onHoverItem(null)}
        aria-label={ariaLabel}
        aria-pressed={ariaPressed}
        className={`group pointer-events-auto absolute cursor-pointer rounded-[4px] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 ${transitionClass} ${glowRingClassName}`}
        style={{
          ...rectToPctStyle(hitbox),
          zIndex: zIndex + 1,
        }}
      />
    </>
  );
}

/**
 * Renders every grounded room prop from `ROOM_PROPS` with exact `opaqueBox` & `bottomPad`
 * alignment, 12-frame `steps(12)` animated fireplace, pixel steam, hero Workstation PC
 * CRT highlight, and crisp pixel hover tooltips.
 */
export function RoomPropsLayer({
  viewMode,
  fireplaceLit,
  lampOn,
  ramenBoostKey,
  coffeeBoostKey,
  katanaGlintKey,
  rugSparkleKey,
  clockTimeLabel,
  hoveredItem,
  onHoverItem,
  onTriggerProp,
}: RoomPropsLayerProps) {
  const isDesk = viewMode === "desk";

  // Rug: hero centerpiece in "room" mode, peeks cleanly under desk front bridge in "desk" mode
  const rugMeta = ROOM_PROPS.rug_star_purple;
  const rugPos = isDesk ? { x: 620, y: 696, scale: 7.0 } : { x: 620, y: 608, scale: 7.5 };
  const rugHitboxOverride: StageRect | undefined = isDesk
    ? { left: 530, top: 674, width: 180, height: 26 }
    : undefined;

  // Wall props: placed in unobstructed wings in "desk" mode, cozy around back corner in "room" mode
  const clockPos = isDesk
    ? { x: 138, y: 354, scale: 2.4 }
    : { x: 320, y: 298, scale: 2.4 };
  const landscapePos = isDesk
    ? { x: 214, y: 358, scale: 2.2 }
    : { x: 432, y: 258, scale: 2.3 };
  const hillsPos = isDesk
    ? { x: 1004, y: 304, scale: 2.8 }
    : { x: 902, y: 256, scale: 3.0 };

  // Floor furniture: gathers cozily toward the starry back corner in "room" mode
  const lampPos = isDesk
    ? { x: 120, y: 472, scale: 3.5 }
    : { x: 544, y: 312, scale: 3.5 };
  const lampHitbox: StageRect = isDesk
    ? { left: 99, top: 356, width: 42, height: 64 }
    : { left: 523, top: 196, width: 42, height: 64 };

  const chestPos = isDesk
    ? { x: 215, y: 444, scale: 3.0 }
    : { x: 430, y: 386, scale: 3.2 };
  const chestHitbox: StageRect | undefined = isDesk
    ? undefined
    : { left: 388, top: 344, width: 84, height: 42 };

  const bookcasePos = isDesk
    ? { x: 1008, y: 442, scale: 2.3 }
    : { x: 904, y: 406, scale: 2.5 };
  const bookcaseHitbox: StageRect = isDesk
    ? { left: 972, top: 393, width: 70, height: 49 }
    : { left: 862, top: 354, width: 84, height: 52 };

  // Workstation PC sits flush on the flat walnut top plank of bookcase_low_walnut_SW in BOTH modes
  const pcMeta = ROOM_PROPS["desktop-computer-with-monitor_sw"];
  const pcPos = isDesk
    ? { x: 1004, y: 392, scale: 1.8 }
    : { x: 902, y: 352, scale: 1.9 };
  const pcLayout = computeGroundedLayout(pcMeta, pcPos.x, pcPos.y, pcPos.scale);

  // Animated 12-frame Fireplace uses an exact 64x64 sprite box scaled 3x (192x192 in stage space)
  const fireplaceMeta = ROOM_PROPS.fireplace_lit_SW_64x64_12f;
  const fireplacePos = isDesk ? { x: 1106, y: 478 } : { x: 744, y: 334 };
  const fireplaceLayout = computeGroundedLayout(
    fireplaceMeta,
    fireplacePos.x,
    fireplacePos.y,
    3,
  );
  const fireplaceHitbox: StageRect = isDesk
    ? { left: 1046, top: 326, width: 108, height: 146 }
    : { left: 682, top: 180, width: 124, height: 154 };

  const monsteraPos = isDesk
    ? { x: 122, y: 492, scale: 2.4 }
    : { x: 316, y: 428, scale: 2.8 };
  const katanaPos = isDesk
    ? { x: 196, y: 540, scale: 0.85 }
    : { x: 996, y: 476, scale: 1.0 };

  // Tabletop props rest on left walnut desk in "desk" mode, and flush on Chest lid / back corner in "room" mode
  const bonsaiPos = isDesk
    ? { x: 272, y: 534, scale: 1.2 }
    : { x: 626, y: 336, scale: 1.25 };
  const ramenPos = isDesk
    ? { x: 256, y: 584, scale: 1.85 }
    : { x: 412, y: 331, scale: 1.45 };
  const coffeePos = isDesk
    ? { x: 252, y: 644, scale: 2.35 }
    : { x: 446, y: 342, scale: 1.9 };

  return (
    <>
      {/* 1. Starlight Woven Rug (Hero center floor in room view, peeks under desk bridge in desk view) */}
      <GroundedInteractiveProp
        meta={rugMeta}
        anchorX={rugPos.x}
        anchorY={rugPos.y}
        scale={rugPos.scale}
        zIndex={isDesk ? 32 : 34}
        smoothMove
        hitboxOverride={rugHitboxOverride}
        hint="Click for starlight sparkle burst"
        ariaLabel="Starlight Woven Rug — click to trigger starlight sparkle"
        onHoverItem={onHoverItem}
        onClick={() => onTriggerProp("rug_star_purple")}
      >
        {rugSparkleKey > 0 && (
          <div
            key={rugSparkleKey}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
          >
            {[
              { x: "30%", y: "68%", c: "#fde68a", d: "0ms" },
              { x: "44%", y: "78%", c: "#bae6fd", d: "60ms" },
              { x: "52%", y: "62%", c: "#fef3c7", d: "120ms" },
              { x: "62%", y: "76%", c: "#f9a8d4", d: "90ms" },
              { x: "72%", y: "66%", c: "#fde68a", d: "150ms" },
            ].map((sp, i) => (
              <span
                key={i}
                className={`absolute block h-2 w-2 ${styles.rugSparkle}`}
                style={{
                  left: sp.x,
                  top: sp.y,
                  backgroundColor: sp.c,
                  boxShadow: `0 0 8px ${sp.c}`,
                  animationDelay: sp.d,
                }}
              />
            ))}
          </div>
        )}
      </GroundedInteractiveProp>

      {/* 2. Wall Clock (SE wall) */}
      <GroundedInteractiveProp
        meta={ROOM_PROPS["wall-clock_se"]}
        anchorX={clockPos.x}
        anchorY={clockPos.y}
        scale={clockPos.scale}
        zIndex={36}
        smoothMove
        label="Studio Wall Clock"
        hint={`Local time ${clockTimeLabel} — Click → Open Terminal`}
        ariaLabel={`Studio Wall Clock showing ${clockTimeLabel} — click to open Terminal`}
        onHoverItem={onHoverItem}
        onClick={() => onTriggerProp("wall-clock_se")}
      />

      {/* 3. Landscape Painting (SE wall, nudged cleanly clear below fairy lights) */}
      <GroundedInteractiveProp
        meta={ROOM_PROPS["wall-picture-landscape_se"]}
        anchorX={landscapePos.x}
        anchorY={landscapePos.y}
        scale={landscapePos.scale}
        zIndex={36}
        smoothMove
        label="Meadow Landscape Frame"
        hint="Click → Open About Me"
        ariaLabel="Meadow Landscape Frame — click to open About Me"
        onHoverItem={onHoverItem}
        onClick={() => onTriggerProp("wall-picture-landscape_se")}
      />

      {/* 4. Golden Hills Painting (SW wall, clear of both fairy lights & PC monitor top) */}
      <GroundedInteractiveProp
        meta={ROOM_PROPS.painting_hills_SW}
        anchorX={hillsPos.x}
        anchorY={hillsPos.y}
        scale={hillsPos.scale}
        zIndex={36}
        smoothMove
        hint="Click → Cycle XP Wallpaper"
        ariaLabel="Golden Hills Painting — click to cycle Windows XP desktop wallpaper"
        onHoverItem={onHoverItem}
        onClick={() => onTriggerProp("painting_hills_SW")}
      />

      {/* 5. Brass Floor Lamp */}
      <GroundedInteractiveProp
        meta={ROOM_PROPS.floor_lamp_on_brass}
        anchorX={lampPos.x}
        anchorY={lampPos.y}
        scale={lampPos.scale}
        zIndex={37}
        smoothMove
        hitboxOverride={lampHitbox}
        hint={lampOn ? "Lamp ON — Click to turn off" : "Lamp OFF — Click to light up"}
        ariaLabel={`Brass Floor Lamp (currently ${lampOn ? "on" : "off"})`}
        ariaPressed={lampOn}
        spriteFilter={
          lampOn
            ? "drop-shadow(0 0 10px rgba(251, 191, 36, 0.35))"
            : "brightness(0.56) saturate(0.72)"
        }
        onHoverItem={onHoverItem}
        onClick={() => onTriggerProp("floor_lamp_on_brass")}
      />

      {/* 6. Walnut Storage Chest (supports Ramen & Coffee atop lid in "room" mode) */}
      <GroundedInteractiveProp
        meta={ROOM_PROPS.chest_walnut_SW}
        anchorX={chestPos.x}
        anchorY={chestPos.y}
        scale={chestPos.scale}
        zIndex={38}
        smoothMove
        hitboxOverride={chestHitbox}
        hint="Click → Open Archive / Recycle Bin"
        ariaLabel="Walnut Storage Chest — click to open Recycle Bin"
        onHoverItem={onHoverItem}
        onClick={() => onTriggerProp("chest_walnut_SW")}
      />

      {/* 7. Low Walnut Bookcase (right wing in "desk", cozy back-right SW wall in "room") */}
      <GroundedInteractiveProp
        meta={ROOM_PROPS.bookcase_low_walnut_SW}
        anchorX={bookcasePos.x}
        anchorY={bookcasePos.y}
        scale={bookcasePos.scale}
        zIndex={38}
        smoothMove
        hint="Click → Open Skills Matrix"
        ariaLabel="Walnut Bookshelf — click to open Skills Matrix"
        hitboxOverride={bookcaseHitbox}
        onHoverItem={onHoverItem}
        onClick={() => onTriggerProp("bookcase_low_walnut_SW")}
      />

      {/* 8. Hero Workstation Desktop PC Grounded Flush on Walnut Bookcase Top */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute z-[40] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={rectToPctStyle(pcLayout.spriteRect)}
      >
        <div
          className="relative h-full w-full"
          style={{
            filter:
              "brightness(0.94) contrast(1.06) drop-shadow(0 0 10px rgba(56, 189, 248, 0.34))",
          }}
        >
          <Image
            src={pcMeta.src}
            alt=""
            width={pcMeta.width}
            height={pcMeta.height}
            unoptimized
            loading="eager"
            draggable={false}
            className={`h-full w-full block select-none ${styles.pixelSprite}`}
          />
          {/* Subtle Warm/Cyan CRT Screen Highlight Over Monitor Face */}
          <div
            className={`absolute rounded-[2px] ${styles.crtGlow}`}
            style={{
              left: "11%",
              top: "27%",
              width: "44%",
              height: "36%",
              transform: "skewY(-24deg)",
              background:
                "linear-gradient(135deg, rgba(56, 189, 248, 0.44) 0%, rgba(251, 191, 36, 0.24) 100%)",
              boxShadow: "0 0 12px rgba(56, 189, 248, 0.42)",
            }}
          />
        </div>
      </div>

      <button
        type="button"
        onClick={(e) => {
          e.currentTarget.blur();
          onHoverItem(null);
          onTriggerProp("desktop-computer-with-monitor_sw");
        }}
        onMouseEnter={() =>
          onHoverItem({
            id: pcMeta.id,
            label: "Workstation PC",
            hint: "Click PC → Fullscreen Desktop Showcase",
            anchorX: pcLayout.hitboxRect.left + pcLayout.hitboxRect.width / 2,
            anchorY: pcLayout.hitboxRect.top,
          })
        }
        onMouseLeave={() => onHoverItem(null)}
        onFocus={() =>
          onHoverItem({
            id: pcMeta.id,
            label: "Workstation PC",
            hint: "Click PC → Fullscreen Desktop Showcase",
            anchorX: pcLayout.hitboxRect.left + pcLayout.hitboxRect.width / 2,
            anchorY: pcLayout.hitboxRect.top,
          })
        }
        onBlur={() => onHoverItem(null)}
        aria-label="Workstation PC — click to launch Fullscreen Desktop Showcase"
        className="group pointer-events-auto absolute z-[41] cursor-pointer rounded-md ring-1 ring-cyan-300/45 shadow-[0_0_12px_rgba(56,189,248,0.22)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:ring-2 hover:ring-cyan-300 hover:bg-cyan-300/10 hover:shadow-[0_0_22px_rgba(56,189,248,0.6)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
        style={rectToPctStyle(pcLayout.hitboxRect)}
      />

      {/* 9. Animated 12-Frame Cozy Stone Fireplace (10fps steps(12) on 3x 64x64 sprite box) */}
      {fireplaceMeta.shadow && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-[40] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={rectToPctStyle(fireplaceLayout.spriteRect)}
        >
          <Image
            src={fireplaceMeta.shadow.src}
            alt=""
            width={fireplaceMeta.shadow.width}
            height={fireplaceMeta.shadow.height}
            unoptimized
            loading="eager"
            draggable={false}
            className={`h-full w-full block select-none opacity-80 ${styles.pixelSprite}`}
          />
        </div>
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute z-[41] overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          ...rectToPctStyle(fireplaceLayout.spriteRect),
          filter: fireplaceLit
            ? "drop-shadow(0 0 8px rgba(251, 146, 60, 0.22))"
            : "brightness(0.62) saturate(0.8) contrast(1.06)",
        }}
      >
        <Image
          src={fireplaceMeta.src}
          alt=""
          width={fireplaceMeta.width}
          height={fireplaceMeta.height}
          unoptimized
          loading="eager"
          draggable={false}
          className={`block select-none ${styles.pixelSprite} ${styles.fireplaceSheet} ${
            fireplaceLit ? "" : styles.fireplacePaused
          }`}
          style={{ width: "1200%", height: "100%", maxWidth: "none" }}
        />

        {/* Cozy Glowing Charcoal Embers Overlay When Toggled to Embers */}
        {!fireplaceLit && (
          <div
            className="animate-cozy-glow absolute rounded-sm"
            style={{
              left: "34%",
              top: "66%",
              width: "24%",
              height: "14%",
              background:
                "radial-gradient(ellipse at 50% 60%, #fb923c 0%, #c2410c 55%, rgba(28, 12, 6, 0.85) 100%)",
              boxShadow: "0 0 10px rgba(249, 115, 22, 0.65)",
            }}
          />
        )}
      </div>

      <button
        type="button"
        onClick={() => onTriggerProp("fireplace_lit_SW_64x64_12f")}
        onMouseEnter={() =>
          onHoverItem({
            id: fireplaceMeta.id,
            label: fireplaceMeta.label,
            hint: fireplaceLit
              ? "Lit fire — Click to bank embers"
              : "Warm embers — Click to stoke fire",
            anchorX: fireplaceHitbox.left + fireplaceHitbox.width / 2,
            anchorY: fireplaceHitbox.top,
          })
        }
        onMouseLeave={() => onHoverItem(null)}
        onFocus={() =>
          onHoverItem({
            id: fireplaceMeta.id,
            label: fireplaceMeta.label,
            hint: fireplaceLit
              ? "Lit fire — Click to bank embers"
              : "Warm embers — Click to stoke fire",
            anchorX: fireplaceHitbox.left + fireplaceHitbox.width / 2,
            anchorY: fireplaceHitbox.top,
          })
        }
        onBlur={() => onHoverItem(null)}
        aria-label={`Cozy Stone Fireplace (currently ${fireplaceLit ? "lit" : "embers"})`}
        aria-pressed={fireplaceLit}
        className="pointer-events-auto absolute z-[42] cursor-pointer rounded-md border border-transparent transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-orange-300/70 hover:bg-orange-400/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300"
        style={rectToPctStyle(fireplaceHitbox)}
      />

      {/* 10. Monstera Plant */}
      <GroundedInteractiveProp
        meta={ROOM_PROPS.monstera_terracotta}
        anchorX={monsteraPos.x}
        anchorY={monsteraPos.y}
        scale={monsteraPos.scale}
        zIndex={42}
        smoothMove
        hint="Click to mist Monstera"
        ariaLabel="Monstera Plant — click to mist leaves"
        onHoverItem={onHoverItem}
        onClick={() => onTriggerProp("monstera_terracotta")}
      />

      {/* 11. Katana Display Stand */}
      <GroundedInteractiveProp
        meta={ROOM_PROPS.jp1_07_katana_wooden_stand_2x}
        anchorX={katanaPos.x}
        anchorY={katanaPos.y}
        scale={katanaPos.scale}
        zIndex={43}
        smoothMove
        hint="Click for blade glint"
        ariaLabel="Katana Display Stand — click to inspect craftsmanship"
        onHoverItem={onHoverItem}
        onClick={() => onTriggerProp("jp1_07_katana_wooden_stand_2x")}
      >
        {katanaGlintKey > 0 && (
          <div
            key={katanaGlintKey}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            <div
              className={`absolute left-[18%] top-[18%] h-[18%] w-[18%] bg-gradient-to-r from-transparent via-cyan-100 to-transparent ${styles.katanaGlint}`}
              style={{ boxShadow: "0 0 12px #e0f2fe" }}
            />
          </div>
        )}
      </GroundedInteractiveProp>

      {/* 12. Pine Bonsai (left walnut desk in "desk" mode, cozy corner beside Lamp & Hearth in "room" mode) */}
      <GroundedInteractiveProp
        meta={ROOM_PROPS.jp4_03_bonsai_pine_pot_2x}
        anchorX={bonsaiPos.x}
        anchorY={bonsaiPos.y}
        scale={bonsaiPos.scale}
        zIndex={isDesk ? 47 : 42}
        smoothMove
        hint="Click for bonsai zen"
        ariaLabel="Pine Bonsai — click for zen moment"
        onHoverItem={onHoverItem}
        onClick={() => onTriggerProp("jp4_03_bonsai_pine_pot_2x")}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[18%] bottom-[16%] h-[14%] w-[64%] rounded-full bg-black/35 blur-[2px]"
        />
      </GroundedInteractiveProp>

      {/* 13. Midnight Ramen Bowl + Animated Pixel Steam (desk in "desk", flush on Chest lid in "room") */}
      <GroundedInteractiveProp
        meta={ROOM_PROPS.jp3_02_bowl_ramen_2x}
        anchorX={ramenPos.x}
        anchorY={ramenPos.y}
        scale={ramenPos.scale}
        zIndex={isDesk ? 47 : 43}
        smoothMove
        hint="Click to boost steam!"
        ariaLabel="Midnight Ramen Bowl — click to heat up steam"
        onHoverItem={onHoverItem}
        onClick={() => onTriggerProp("jp3_02_bowl_ramen_2x")}
      >
        <div
          key={ramenBoostKey}
          aria-hidden="true"
          className="pointer-events-none absolute left-[24%] -top-[18%] h-[36%] w-[52%]"
        >
          {[
            { left: "12%", delay: "0s", dur: ramenBoostKey > 0 ? "1.6s" : "2.4s" },
            { left: "44%", delay: "0.6s", dur: ramenBoostKey > 0 ? "1.5s" : "2.3s" },
            { left: "72%", delay: "1.1s", dur: ramenBoostKey > 0 ? "1.7s" : "2.5s" },
          ].map((wisp, i) => (
            <span
              key={i}
              className={`absolute bottom-0 block h-1 w-1 bg-amber-50/85 ${styles.steamWisp}`}
              style={{
                left: wisp.left,
                animationDelay: wisp.delay,
                animationDuration: wisp.dur,
              }}
            />
          ))}
        </div>
      </GroundedInteractiveProp>

      {/* 14. Coffee Mug & Thermos + Animated Pixel Steam (desk in "desk", flush on Chest lid in "room") */}
      <GroundedInteractiveProp
        meta={ROOM_PROPS["coffee-mug-and-thermos_sw"]}
        anchorX={coffeePos.x}
        anchorY={coffeePos.y}
        scale={coffeePos.scale}
        zIndex={isDesk ? 47 : 43}
        smoothMove
        hint="Click for espresso top-up"
        ariaLabel="Coffee Mug and Thermos — click to top up espresso"
        onHoverItem={onHoverItem}
        onClick={() => onTriggerProp("coffee-mug-and-thermos_sw")}
      >
        <div
          key={coffeeBoostKey}
          aria-hidden="true"
          className="pointer-events-none absolute left-[8%] -top-[42%] h-[46%] w-[46%]"
        >
          {[
            { left: "18%", delay: "0.2s", dur: coffeeBoostKey > 0 ? "1.5s" : "2.3s" },
            { left: "58%", delay: "0.9s", dur: coffeeBoostKey > 0 ? "1.6s" : "2.5s" },
          ].map((wisp, i) => (
            <span
              key={i}
              className={`absolute bottom-0 block h-1 w-1 bg-amber-100/80 ${styles.steamWisp}`}
              style={{
                left: wisp.left,
                animationDelay: wisp.delay,
                animationDuration: wisp.dur,
              }}
            />
          ))}
        </div>
      </GroundedInteractiveProp>

      {/* Crisp Pixel Hover / Focus Tooltip */}
      {hoveredItem && (
        <div
          role="status"
          aria-live="polite"
          className="pointer-events-none absolute z-[60] -translate-x-1/2 -translate-y-full pb-2"
          style={{
            left: `${(Math.min(Math.max(hoveredItem.anchorX, 130), STAGE_W - 130) / STAGE_W) * 100}%`,
            top: `${(Math.max(hoveredItem.anchorY, 92) / STAGE_H) * 100}%`,
          }}
        >
          <div className="whitespace-nowrap rounded-[4px] border border-amber-300/70 bg-[#120e1e]/95 px-2.5 py-1 shadow-[0_6px_18px_rgba(4,2,10,0.85)] backdrop-blur-sm">
            <div className="font-mono text-[10px] font-bold tracking-[0.06em] text-amber-200">
              {hoveredItem.label}
            </div>
            <div className="font-mono text-[9px] tracking-[0.03em] text-slate-200/90">
              {hoveredItem.hint}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
