import {
  ROOM_FLOOR_TILES,
  ROOM_WALL_TILES,
  type RoomSpriteMeta,
  type RoomTileVariant,
} from "@/lib/roomAssets";

export const STAGE_W = 1240;
export const STAGE_H = 800;

export const ROOM_GRID_SIZE = 6;
export const TILE_SCALE = 5.5;
export const ROOM_ORIGIN_X = 620;
export const ROOM_ORIGIN_Y = 240;

export const TILE_STEP_X = 16 * TILE_SCALE; // 88
export const TILE_STEP_Y = 8 * TILE_SCALE; // 44

export interface StageRect {
  readonly left: number;
  readonly top: number;
  readonly width: number;
  readonly height: number;
}

export interface GroundedSpriteLayout {
  readonly spriteRect: StageRect;
  readonly hitboxRect: StageRect;
}

/**
 * Converts a stage pixel rectangle (in 1240x800 space) to responsive CSS percentage coordinates.
 */
export function rectToPctStyle(rect: StageRect): React.CSSProperties {
  return {
    left: `${(rect.left / STAGE_W) * 100}%`,
    top: `${(rect.top / STAGE_H) * 100}%`,
    width: `${(rect.width / STAGE_W) * 100}%`,
    height: `${(rect.height / STAGE_H) * 100}%`,
  };
}

/**
 * Computes exact ground-flush sprite and opaque-hitbox rectangles from a prop's
 * metadata (`opaqueBox`, `bottomPad`, and `frameWidth`/`frameHeight`).
 */
export function computeGroundedLayout(
  meta: RoomSpriteMeta,
  anchorX: number,
  anchorY: number,
  scale: number,
): GroundedSpriteLayout {
  const frameW = meta.frameWidth ?? meta.width;
  const frameH = meta.frameHeight ?? meta.height;
  const renderW = frameW * scale;
  const renderH = frameH * scale;
  const opaqueBottom = (frameH - meta.bottomPad) * scale;
  const opaqueCenterX = (meta.opaqueBox.x + meta.opaqueBox.width / 2) * scale;

  const left = anchorX - opaqueCenterX;
  const top = anchorY - opaqueBottom;

  return {
    spriteRect: {
      left,
      top,
      width: renderW,
      height: renderH,
    },
    hitboxRect: {
      left: left + meta.opaqueBox.x * scale,
      top: top + meta.opaqueBox.y * scale,
      width: meta.opaqueBox.width * scale,
      height: meta.opaqueBox.height * scale,
    },
  };
}

export interface PlacedTile {
  readonly key: string;
  readonly variant: RoomTileVariant;
  readonly rect: StageRect;
  readonly zIndex: number;
}

const SE_WALL_SEQUENCE = [1, 0, 2, 3, 1, 0] as const;
const SW_WALL_SEQUENCE = [0, 2, 1, 3, 0, 2] as const;

export function buildRoomTiles(): {
  readonly seWalls: readonly PlacedTile[];
  readonly swWalls: readonly PlacedTile[];
  readonly cornerWall: PlacedTile;
  readonly floorTiles: readonly PlacedTile[];
} {
  const wallW = 48 * TILE_SCALE; // 264
  const wallH = 64 * TILE_SCALE; // 352
  const wallOffsetX = 24 * TILE_SCALE; // 132
  const wallOffsetY = 45 * TILE_SCALE; // 247.5

  const floorW = 32 * TILE_SCALE; // 176
  const floorH = 32 * TILE_SCALE; // 176
  const floorOffsetX = 16 * TILE_SCALE; // 88

  const seWalls: PlacedTile[] = [];
  const swWalls: PlacedTile[] = [];

  for (let i = 0; i < ROOM_GRID_SIZE; i++) {
    const seAx = ROOM_ORIGIN_X - i * TILE_STEP_X;
    const seAy = ROOM_ORIGIN_Y + i * TILE_STEP_Y;
    const seVariant = ROOM_WALL_TILES.se[SE_WALL_SEQUENCE[i % SE_WALL_SEQUENCE.length]];
    seWalls.push({
      key: `wall-se-${i}`,
      variant: seVariant,
      rect: {
        left: seAx - wallOffsetX,
        top: seAy - wallOffsetY,
        width: wallW,
        height: wallH,
      },
      zIndex: 10 + i,
    });

    const swAx = ROOM_ORIGIN_X + i * TILE_STEP_X;
    const swAy = ROOM_ORIGIN_Y + i * TILE_STEP_Y;
    const swVariant = ROOM_WALL_TILES.sw[SW_WALL_SEQUENCE[i % SW_WALL_SEQUENCE.length]];
    swWalls.push({
      key: `wall-sw-${i}`,
      variant: swVariant,
      rect: {
        left: swAx - wallOffsetX,
        top: swAy - wallOffsetY,
        width: wallW,
        height: wallH,
      },
      zIndex: 10 + i,
    });
  }

  const cornerWall: PlacedTile = {
    key: "wall-corner",
    variant: ROOM_WALL_TILES.corner,
    rect: {
      left: ROOM_ORIGIN_X - wallOffsetX,
      top: ROOM_ORIGIN_Y - wallOffsetY,
      width: wallW,
      height: wallH,
    },
    zIndex: 9,
  };

  const floorTiles: PlacedTile[] = [];
  for (let r = 0; r < ROOM_GRID_SIZE; r++) {
    for (let c = 0; c < ROOM_GRID_SIZE; c++) {
      const ax = ROOM_ORIGIN_X + (c - r) * TILE_STEP_X;
      const ay = ROOM_ORIGIN_Y + (c + r) * TILE_STEP_Y;
      const variantIdx = (r * 5 + c * 3 + ((r * c) % 3)) % ROOM_FLOOR_TILES.length;
      floorTiles.push({
        key: `floor-${r}-${c}`,
        variant: ROOM_FLOOR_TILES[variantIdx],
        rect: {
          left: ax - floorOffsetX,
          top: ay,
          width: floorW,
          height: floorH,
        },
        zIndex: 20 + r + c,
      });
    }
  }

  return { seWalls, swWalls, cornerWall, floorTiles };
}

export interface PixelStar {
  readonly id: string;
  readonly x: number;
  readonly y: number;
  readonly size: 2 | 3 | 4;
  readonly color: string;
  readonly delay: string;
  readonly duration: string;
  readonly cross?: boolean;
}

/** Deterministic twinkling pixel starfield positioned strictly outside the 2.5D diamond room. */
export const COSMOS_STARS: readonly PixelStar[] = [
  // Upper-left cosmos
  { id: "s1", x: 34, y: 74, size: 3, color: "#fef3c7", delay: "0s", duration: "3.1s", cross: true },
  { id: "s2", x: 86, y: 122, size: 2, color: "#bae6fd", delay: "0.7s", duration: "2.8s" },
  { id: "s3", x: 142, y: 66, size: 2, color: "#ddd6fe", delay: "1.4s", duration: "3.6s" },
  { id: "s4", x: 184, y: 144, size: 3, color: "#fde68a", delay: "0.3s", duration: "2.9s" },
  { id: "s5", x: 248, y: 88, size: 4, color: "#fef3c7", delay: "1.9s", duration: "3.8s", cross: true },
  { id: "s6", x: 308, y: 54, size: 2, color: "#bae6fd", delay: "0.5s", duration: "2.6s" },
  { id: "s7", x: 374, y: 92, size: 2, color: "#fde68a", delay: "2.2s", duration: "3.4s" },
  { id: "s8", x: 438, y: 46, size: 3, color: "#ddd6fe", delay: "1.1s", duration: "3.0s" },
  { id: "s9", x: 52, y: 218, size: 2, color: "#fef3c7", delay: "1.6s", duration: "2.7s" },
  { id: "s10", x: 28, y: 312, size: 3, color: "#bae6fd", delay: "0.8s", duration: "3.5s", cross: true },
  { id: "s11", x: 64, y: 392, size: 2, color: "#fde68a", delay: "2.4s", duration: "2.9s" },
  { id: "s12", x: 38, y: 478, size: 2, color: "#ddd6fe", delay: "0.4s", duration: "3.3s" },

  // Upper-right cosmos
  { id: "s13", x: 784, y: 44, size: 2, color: "#fef3c7", delay: "1.2s", duration: "3.1s" },
  { id: "s14", x: 866, y: 86, size: 3, color: "#bae6fd", delay: "0.2s", duration: "3.7s", cross: true },
  { id: "s15", x: 944, y: 112, size: 2, color: "#fde68a", delay: "1.8s", duration: "2.8s" },
  { id: "s16", x: 1024, y: 146, size: 3, color: "#ddd6fe", delay: "0.9s", duration: "3.2s" },
  { id: "s17", x: 1094, y: 86, size: 2, color: "#fef3c7", delay: "2.1s", duration: "2.6s" },
  { id: "s18", x: 1172, y: 118, size: 4, color: "#fde68a", delay: "0.6s", duration: "3.9s", cross: true },
  { id: "s19", x: 1206, y: 184, size: 2, color: "#bae6fd", delay: "1.5s", duration: "3.0s" },
  { id: "s20", x: 1188, y: 274, size: 3, color: "#fef3c7", delay: "2.5s", duration: "3.3s" },
  { id: "s21", x: 1212, y: 368, size: 2, color: "#ddd6fe", delay: "0.4s", duration: "2.7s" },
  { id: "s22", x: 1196, y: 454, size: 2, color: "#fde68a", delay: "1.3s", duration: "3.4s" },

  // Lower-left & lower-right cosmos margins
  { id: "s23", x: 46, y: 586, size: 3, color: "#bae6fd", delay: "0.7s", duration: "3.6s", cross: true },
  { id: "s24", x: 88, y: 652, size: 2, color: "#fef3c7", delay: "1.9s", duration: "2.9s" },
  { id: "s25", x: 54, y: 724, size: 2, color: "#ddd6fe", delay: "0.2s", duration: "3.1s" },
  { id: "s26", x: 146, y: 752, size: 3, color: "#fde68a", delay: "2.3s", duration: "3.5s" },
  { id: "s27", x: 248, y: 736, size: 2, color: "#bae6fd", delay: "1.0s", duration: "2.8s" },
  { id: "s28", x: 356, y: 762, size: 2, color: "#fef3c7", delay: "0.5s", duration: "3.2s" },
  { id: "s29", x: 892, y: 762, size: 2, color: "#ddd6fe", delay: "1.7s", duration: "3.0s" },
  { id: "s30", x: 1004, y: 742, size: 3, color: "#fef3c7", delay: "0.9s", duration: "3.4s", cross: true },
  { id: "s31", x: 1114, y: 754, size: 2, color: "#bae6fd", delay: "2.1s", duration: "2.7s" },
  { id: "s32", x: 1192, y: 696, size: 3, color: "#fde68a", delay: "1.1s", duration: "3.6s" },
  { id: "s33", x: 1208, y: 598, size: 2, color: "#ddd6fe", delay: "0.3s", duration: "2.9s" },
];

export interface FairyBulb {
  readonly x: number;
  readonly y: number;
  readonly color: string;
  readonly delay: string;
}

function buildFairyBulbs(): {
  readonly leftPath: string;
  readonly rightPath: string;
  readonly bulbs: readonly FairyBulb[];
} {
  // SE crown runs from (92, 300) to (620, 36); SW crown runs from (620, 36) to (1148, 300)
  const palette = ["#fde68a", "#fbbf24", "#fbcfe8", "#bae6fd", "#fed7aa"];
  const leftLoops = 6;
  const rightLoops = 6;
  const bulbs: FairyBulb[] = [];

  const leftSegments: string[] = ["M 92 300"];
  for (let i = 0; i < leftLoops; i++) {
    const t0 = i / leftLoops;
    const t1 = (i + 1) / leftLoops;
    const tm = (t0 + t1) / 2;
    const x1 = 92 + (620 - 92) * t1;
    const y1 = 300 + (36 - 300) * t1;
    const cx = 92 + (620 - 92) * tm;
    const cy = 300 + (36 - 300) * tm + 17;
    leftSegments.push(`Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`);

    // Two bulbs per loop
    for (const u of [0.3, 0.7]) {
      const lx = 92 + (620 - 92) * (t0 + (t1 - t0) * u);
      const sag = 4 * u * (1 - u) * 8.5;
      const ly = 300 + (36 - 300) * (t0 + (t1 - t0) * u) + sag + 3;
      const idx = bulbs.length;
      bulbs.push({
        x: lx,
        y: ly,
        color: palette[idx % palette.length],
        delay: `${((idx * 0.37) % 2.1).toFixed(2)}s`,
      });
    }
  }

  const rightSegments: string[] = ["M 620 36"];
  for (let i = 0; i < rightLoops; i++) {
    const t0 = i / rightLoops;
    const t1 = (i + 1) / rightLoops;
    const tm = (t0 + t1) / 2;
    const x1 = 620 + (1148 - 620) * t1;
    const y1 = 36 + (300 - 36) * t1;
    const cx = 620 + (1148 - 620) * tm;
    const cy = 36 + (300 - 36) * tm + 17;
    rightSegments.push(`Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`);

    for (const u of [0.3, 0.7]) {
      const rx = 620 + (1148 - 620) * (t0 + (t1 - t0) * u);
      const sag = 4 * u * (1 - u) * 8.5;
      const ry = 36 + (300 - 36) * (t0 + (t1 - t0) * u) + sag + 3;
      const idx = bulbs.length;
      bulbs.push({
        x: rx,
        y: ry,
        color: palette[idx % palette.length],
        delay: `${((idx * 0.41) % 2.1).toFixed(2)}s`,
      });
    }
  }

  return {
    leftPath: leftSegments.join(" "),
    rightPath: rightSegments.join(" "),
    bulbs,
  };
}

export const FAIRY_LIGHTS_DATA = buildFairyBulbs();

export type RoomWeatherMood = "clear" | "cloudy" | "rain" | "storm";

export interface PropAnchorPlacement {
  readonly anchorX: number;
  readonly anchorY: number;
  readonly scale: number;
  readonly zIndex: number;
}

/**
 * Grounded floor coordinates for the Mansion Study armchair (beside the Starlight Rug)
 * and antique globe (right floor corner beside the katana stand), keeping zero hitbox
 * overlap with all existing props.
 */
export const MANSION_PROP_LAYOUT = {
  mansion_armchair: {
    anchorX: 394,
    anchorY: 548,
    scale: 0.72,
    zIndex: 44,
  },
  mansion_globe: {
    anchorX: 1072,
    anchorY: 514,
    scale: 0.62,
    zIndex: 44,
  },
} as const satisfies Record<"mansion_armchair" | "mansion_globe", PropAnchorPlacement>;

export interface PixelRainStreak {
  readonly id: string;
  readonly x: number;
  readonly height: number;
  readonly width: 1.5 | 2;
  readonly delay: string;
  readonly duration: string;
  readonly opacity: number;
  readonly stormOnly?: boolean;
}

/**
 * Deterministic pixel-art rain streaks rendered strictly behind the room shell over
 * the dark starry cosmos when weather is "rain" or "storm".
 */
export const PIXEL_RAIN_STREAKS: readonly PixelRainStreak[] = Array.from(
  { length: 42 },
  (_, idx) => {
    const x = Math.round(28 + ((idx * 179) % (STAGE_W - 56)));
    const height = 10 + ((idx * 7) % 11);
    const width: 1.5 | 2 = idx % 3 === 0 ? 2 : 1.5;
    const duration = `${(0.88 + ((idx * 13) % 7) * 0.08).toFixed(2)}s`;
    const delay = `-${((idx * 0.23) % 1.4).toFixed(2)}s`;
    const opacity = Number((0.26 + ((idx * 11) % 6) * 0.05).toFixed(2));
    return {
      id: `rain-${idx}`,
      x,
      height,
      width,
      delay,
      duration,
      opacity,
      stormOnly: idx % 3 === 2,
    };
  },
);
