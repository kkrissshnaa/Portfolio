"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ROOM_PROPS, type RoomPropId, type RoomSpriteMeta } from "@/lib/roomAssets";
import styles from "./RoomScene.module.css";
import {
  computeGroundedLayout,
  MANSION_PROP_LAYOUT,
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
  spriteWrapperClassName?: string;
  onSpriteAnimationEnd?: () => void;
  glowRingClassName?: string;
  hitboxOverride?: StageRect;
  onHoverItem: (item: HoveredPropInfo | null) => void;
  onClick: () => void;
  children?: React.ReactNode;
}

function PixelReticleOverlay({ insetClass = "-inset-[5px]" }: { insetClass?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute ${insetClass} opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100 ${styles.pixelReticle}`}
    />
  );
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
  spriteWrapperClassName = "",
  onSpriteAnimationEnd,
  glowRingClassName = "group-hover:bg-amber-200/8",
  hitboxOverride,
  onHoverItem,
  onClick,
  children,
}: PlacedPropProps) {
  const layout = computeGroundedLayout(meta, anchorX, anchorY, scale);
  const hitbox = hitboxOverride ?? layout.hitboxRect;
  const displayName = label ?? meta.label;

  return (
    <>
      {/* Shadow Layer (shares identical 64x64 alignment with parent prop) */}
      {meta.shadow && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute"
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
        onAnimationEnd={onSpriteAnimationEnd}
        className={`pointer-events-none absolute ${spriteWrapperClassName}`}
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

      {/* Accessible Hitbox Tightly Fitted to Opaque Pixels + Pixel Corner Reticle */}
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
        className={`group pointer-events-auto absolute cursor-pointer rounded-[2px] transition-all duration-200 focus-visible:outline-none ${glowRingClassName}`}
        style={{
          ...rectToPctStyle(hitbox),
          zIndex: zIndex + 1,
        }}
      >
        <PixelReticleOverlay />
      </button>
    </>
  );
}

/**
 * Renders every grounded room prop from `ROOM_PROPS` with exact `opaqueBox` & `bottomPad`
 * alignment, 12-frame `steps(12)` animated fireplace, pixel steam, hero Workstation PC
 * CRT highlight, and crisp pixel hover tooltips.
 */
function useTransientAnimation() {
  const [active, setActive] = useState(false);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const trigger = () => {
    setActive(false);
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
    }
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null;
      setActive(true);
    });
  };

  const reset = () => setActive(false);

  return { active, trigger, reset };
}

export function RoomPropsLayer({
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
  const chairBounce = useTransientAnimation();
  const globeSpin = useTransientAnimation();
  // Rug: hero centerpiece on the honey-plank floor
  const rugMeta = ROOM_PROPS.rug_star_purple;
  const rugPos = { x: 620, y: 608, scale: 7.5 };

  // Wall props positioned cleanly along starry SE/SW walls below fairy lights
  const clockPos = { x: 320, y: 298, scale: 2.4 };
  const landscapePos = { x: 432, y: 258, scale: 2.3 };
  const hillsPos = { x: 902, y: 256, scale: 3.0 };

  // Floor furniture gathered cozily around the starry back corner
  const lampPos = { x: 544, y: 312, scale: 3.5 };
  const lampHitbox: StageRect = { left: 523, top: 196, width: 42, height: 64 };

  const chestPos = { x: 430, y: 386, scale: 3.2 };
  const chestHitbox: StageRect = { left: 388, top: 344, width: 84, height: 42 };

  const bookcasePos = { x: 904, y: 406, scale: 2.5 };
  const bookcaseHitbox: StageRect = { left: 862, top: 354, width: 84, height: 52 };

  // Workstation PC sits flush on the flat walnut top plank of bookcase_low_walnut_SW
  const pcMeta = ROOM_PROPS["desktop-computer-with-monitor_sw"];
  const pcPos = { x: 902, y: 352, scale: 1.9 };
  const pcLayout = computeGroundedLayout(pcMeta, pcPos.x, pcPos.y, pcPos.scale);

  // Animated 12-frame Fireplace uses an exact 64x64 sprite box scaled 3x (192x192 in stage space)
  const fireplaceMeta = ROOM_PROPS.fireplace_lit_SW_64x64_12f;
  const fireplaceLayout = computeGroundedLayout(fireplaceMeta, 744, 334, 3);
  const fireplaceHitbox: StageRect = { left: 682, top: 180, width: 124, height: 154 };

  const monsteraPos = { x: 316, y: 428, scale: 2.8 };
  const katanaPos = { x: 996, y: 476, scale: 1.0 };

  // Cozy tabletop & corner props (bonsai beside lamp/hearth, ramen & coffee flush on chest lid)
  const bonsaiPos = { x: 626, y: 336, scale: 1.25 };
  const ramenPos = { x: 412, y: 331, scale: 1.45 };
  const coffeePos = { x: 446, y: 342, scale: 1.9 };

  return (
    <>
      {/* 1. Starlight Woven Rug */}
      <GroundedInteractiveProp
        meta={rugMeta}
        anchorX={rugPos.x}
        anchorY={rugPos.y}
        scale={rugPos.scale}
        zIndex={34}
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
        label="Studio Wall Clock"
        hint={`Local time ${clockTimeLabel} — Click → Ready Terminal (tap PC)`}
        ariaLabel={`Studio Wall Clock showing ${clockTimeLabel} — click to ready Terminal`}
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
        label="Meadow Landscape Frame"
        hint="Click → Ready About Me (tap PC)"
        ariaLabel="Meadow Landscape Frame — click to ready About Me"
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

      {/* 6. Walnut Storage Chest (supports Ramen & Coffee atop lid) */}
      <GroundedInteractiveProp
        meta={ROOM_PROPS.chest_walnut_SW}
        anchorX={chestPos.x}
        anchorY={chestPos.y}
        scale={chestPos.scale}
        zIndex={38}
        hitboxOverride={chestHitbox}
        hint="Click → Ready Archive / Recycle Bin (tap PC)"
        ariaLabel="Walnut Storage Chest — click to ready Recycle Bin"
        onHoverItem={onHoverItem}
        onClick={() => onTriggerProp("chest_walnut_SW")}
      />

      {/* 7. Low Walnut Bookcase (back-right SW wall) */}
      <GroundedInteractiveProp
        meta={ROOM_PROPS.bookcase_low_walnut_SW}
        anchorX={bookcasePos.x}
        anchorY={bookcasePos.y}
        scale={bookcasePos.scale}
        zIndex={38}
        hint="Click → Ready Skills Matrix (tap PC)"
        ariaLabel="Walnut Bookshelf — click to ready Skills Matrix"
        hitboxOverride={bookcaseHitbox}
        onHoverItem={onHoverItem}
        onClick={() => onTriggerProp("bookcase_low_walnut_SW")}
      />

      {/* 8. Hero Workstation Desktop PC Grounded Flush on Walnut Bookcase Top */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute z-[40]"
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
        className="group pointer-events-auto absolute z-[41] cursor-pointer rounded-md ring-1 ring-cyan-300/45 shadow-[0_0_12px_rgba(56,189,248,0.22)] transition-all duration-200 hover:bg-cyan-300/10 hover:shadow-[0_0_22px_rgba(56,189,248,0.6)] focus-visible:outline-none"
        style={rectToPctStyle(pcLayout.hitboxRect)}
      >
        <PixelReticleOverlay insetClass="-inset-[6px]" />
      </button>

      {/* 9. Animated 12-Frame Cozy Stone Fireplace (10fps steps(12) on 3x 64x64 sprite box) */}
      {fireplaceMeta.shadow && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-[40]"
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
        className="pointer-events-none absolute z-[41] overflow-hidden transition-[filter] duration-300"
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
        className="group pointer-events-auto absolute z-[42] cursor-pointer rounded-md border border-transparent transition-all duration-200 hover:bg-orange-400/8 focus-visible:outline-none"
        style={rectToPctStyle(fireplaceHitbox)}
      >
        <PixelReticleOverlay insetClass="-inset-[6px]" />
      </button>

      {/* 10. Monstera Plant */}
      <GroundedInteractiveProp
        meta={ROOM_PROPS.monstera_terracotta}
        anchorX={monsteraPos.x}
        anchorY={monsteraPos.y}
        scale={monsteraPos.scale}
        zIndex={42}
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

      {/* 12. Pine Bonsai (cozy corner beside Lamp & Hearth) */}
      <GroundedInteractiveProp
        meta={ROOM_PROPS.jp4_03_bonsai_pine_pot_2x}
        anchorX={bonsaiPos.x}
        anchorY={bonsaiPos.y}
        scale={bonsaiPos.scale}
        zIndex={42}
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

      {/* 13. Midnight Ramen Bowl + Animated Pixel Steam (flush on Chest lid) */}
      <GroundedInteractiveProp
        meta={ROOM_PROPS.jp3_02_bowl_ramen_2x}
        anchorX={ramenPos.x}
        anchorY={ramenPos.y}
        scale={ramenPos.scale}
        zIndex={43}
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

      {/* 14. Coffee Mug & Thermos + Animated Pixel Steam (flush on Chest lid) */}
      <GroundedInteractiveProp
        meta={ROOM_PROPS["coffee-mug-and-thermos_sw"]}
        anchorX={coffeePos.x}
        anchorY={coffeePos.y}
        scale={coffeePos.scale}
        zIndex={43}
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

      {/* 15. Study Armchair (Mansion Study — front-right beside Starlight Rug) */}
      <GroundedInteractiveProp
        meta={ROOM_PROPS.mansion_armchair}
        anchorX={MANSION_PROP_LAYOUT.mansion_armchair.anchorX}
        anchorY={MANSION_PROP_LAYOUT.mansion_armchair.anchorY}
        scale={MANSION_PROP_LAYOUT.mansion_armchair.scale}
        zIndex={MANSION_PROP_LAYOUT.mansion_armchair.zIndex}
        spriteFilter="brightness(0.84) saturate(0.95)"
        spriteWrapperClassName={chairBounce.active ? styles.chairSettleBounce : ""}
        onSpriteAnimationEnd={chairBounce.reset}
        hint="Fireside reading spot — Click to settle in"
        ariaLabel="Study Armchair — fireside reading chair beside the starlight rug"
        onHoverItem={onHoverItem}
        onClick={() => {
          chairBounce.trigger();
          onTriggerProp("mansion_armchair");
        }}
      />

      {/* 16. Antique Study Globe (Mansion Study — right floor corner beside Katana & Bookcase) */}
      <GroundedInteractiveProp
        meta={ROOM_PROPS.mansion_globe}
        anchorX={MANSION_PROP_LAYOUT.mansion_globe.anchorX}
        anchorY={MANSION_PROP_LAYOUT.mansion_globe.anchorY}
        scale={MANSION_PROP_LAYOUT.mansion_globe.scale}
        zIndex={MANSION_PROP_LAYOUT.mansion_globe.zIndex}
        spriteFilter="brightness(0.86) saturate(0.95)"
        spriteWrapperClassName={globeSpin.active ? styles.globeSpinBounce : ""}
        onSpriteAnimationEnd={globeSpin.reset}
        hint="New Delhi · 28.6139° N, 77.2090° E — Click to spin"
        ariaLabel="Antique Study Globe — click to inspect studio coordinates"
        onHoverItem={onHoverItem}
        onClick={() => {
          globeSpin.trigger();
          onTriggerProp("mansion_globe");
        }}
      />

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
          <div className="whitespace-nowrap rounded-[2px] border-2 border-amber-300/75 bg-[#120e1e]/95 px-2.5 py-1.5 shadow-[0_6px_18px_rgba(4,2,10,0.88)] backdrop-blur-sm">
            <div className="font-pixel-high text-[20px] leading-none tracking-[0.04em] text-amber-200">
              {hoveredItem.label}
            </div>
            <div className="mt-0.5 font-m3x6 text-[16px] leading-none tracking-[0.02em] text-slate-200/95">
              {hoveredItem.hint}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
