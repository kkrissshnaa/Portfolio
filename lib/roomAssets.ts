export interface RoomOpaqueBox {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

export interface RoomShadowMeta {
  readonly src: string;
  readonly width: number;
  readonly height: number;
  readonly opaqueBox: RoomOpaqueBox;
  readonly bottomPad: number;
}

export type RoomPackId =
  | "iso_rooms"
  | "ternkiln_office"
  | "east_asia"
  | "mansion_study"
  | "icons_essential"
  | "complete_ui_flat"
  | "reffpixels"
  | "ui_pack2"
  | "m3x6"
  | "sra_pixel_fonts";

export interface RoomCreditEntry {
  readonly id: RoomPackId;
  readonly packName: string;
  readonly author: string;
  readonly license: string;
  readonly attributionNote: string;
  readonly nativeTilePx: readonly [number, number];
}

export type RoomWallDirection = "SW" | "SE" | "corner";
export type RoomTileKind = "wall" | "floor";

export interface RoomTileVariant {
  readonly id: string;
  readonly kind: RoomTileKind;
  readonly facing: RoomWallDirection | "floor";
  readonly variantIndex: number;
  readonly src: string;
  readonly width: number;
  readonly height: number;
  readonly opaqueBox: RoomOpaqueBox;
  readonly bottomPad: number;
  readonly label: string;
  readonly packId: RoomPackId;
  readonly packCredit: string;
}

export interface RoomWallTileSet {
  readonly sw: readonly RoomTileVariant[];
  readonly se: readonly RoomTileVariant[];
  readonly corner: RoomTileVariant;
  readonly all: readonly RoomTileVariant[];
}

export type RoomPropId =
  | "fireplace_lit_SW_64x64_12f"
  | "floor_lamp_on_brass"
  | "bookcase_low_walnut_SW"
  | "chest_walnut_SW"
  | "rug_star_purple"
  | "monstera_terracotta"
  | "painting_hills_SW"
  | "desktop-computer-with-monitor_sw"
  | "coffee-mug-and-thermos_sw"
  | "wall-clock_sw"
  | "wall-clock_se"
  | "wall-picture-landscape_sw"
  | "wall-picture-landscape_se"
  | "jp4_03_bonsai_pine_pot_2x"
  | "jp3_02_bowl_ramen_2x"
  | "jp1_07_katana_wooden_stand_2x"
  | "mansion_armchair"
  | "mansion_globe";

export type RoomPropFacing = "SW" | "SE" | "neutral";
export type RoomPropPlacement = "floor" | "wall" | "tabletop";
export type RoomInteractionHint =
  | "launch-desktop"
  | "open-projects"
  | "open-skills"
  | "open-about"
  | "open-terminal"
  | "open-recycle"
  | "switch-wallpaper"
  | "toggle-lamp"
  | "toggle-fire"
  | "inspect";

export interface RoomSpriteMeta {
  readonly id: RoomPropId;
  readonly src: string;
  readonly shadowSrc?: string;
  readonly shadow?: RoomShadowMeta;
  readonly width: number;
  readonly height: number;
  /**
   * Pixel bounds of non-transparent pixels (`alpha > 0`).
   * For sprite sheets with `frameWidth`, this describes each rendered frame
   * (consistent across all 12 frames of `fireplace_lit_SW_64x64_12f`), while
   * `sheetOpaqueBox` captures the full strip.
   */
  readonly opaqueBox: RoomOpaqueBox;
  readonly sheetOpaqueBox?: RoomOpaqueBox;
  /** Transparent pixel rows below `opaqueBox` for flush surface placement. */
  readonly bottomPad: number;
  readonly frameWidth?: number;
  readonly frameHeight?: number;
  readonly frameCount?: number;
  readonly fps?: number;
  /** Suggested integer nearest-neighbor scale multiplier alongside 3x `iso_rooms`. */
  readonly scaleHint: number;
  readonly facing: RoomPropFacing;
  readonly placement: RoomPropPlacement;
  readonly label: string;
  readonly packId: RoomPackId;
  readonly packCredit: string;
  readonly interactionText: string;
  readonly suggestedAction: RoomInteractionHint;
}

export const ROOM_CREDITS: Record<RoomPackId, RoomCreditEntry> = {
  iso_rooms: {
    id: "iso_rooms",
    packName: "Isometric Rooms (FREE)",
    author: "Isometric Rooms Asset Pack",
    license:
      "Personal & commercial use allowed in games/videos; editing and combining allowed; no standalone redistribution.",
    attributionNote: "Credit optional",
    nativeTilePx: [32, 16],
  },
  ternkiln_office: {
    id: "ternkiln_office",
    packName: "Ternkiln Cozy Iso Office (Free Set v1.1.3)",
    author: "Ternkiln Studio",
    license:
      "Ternkiln Free Asset License (2026) — free for commercial & non-commercial projects, modifiable; no standalone redistribution.",
    attributionNote: "Credit appreciated, not required",
    nativeTilePx: [80, 40],
  },
  east_asia: {
    id: "east_asia",
    packName: "Pixel Worlds: East Asia Props (2x)",
    author: "SdavGha (base art generated with Krea 2 Turbo)",
    license:
      "Krea 2 Community License v.1 — free for personal & commercial use, editable; no standalone redistribution or AI/ML training.",
    attributionNote: "No attribution required",
    nativeTilePx: [128, 64],
  },
  mansion_study: {
    id: "mansion_study",
    packName: "Mansion Study (Free version)",
    author: "Mansion Study Pixel Art Pack",
    license:
      "Free for games, streams, and videos including monetized use; editing allowed; no standalone redistribution or resale.",
    attributionNote: "Credit optional",
    nativeTilePx: [24, 24],
  },
  icons_essential: {
    id: "icons_essential",
    packName: "Icons Essential (v1.2)",
    author: "Crusenho Agus Hennihuno (https://crusenho.itch.io)",
    license:
      "CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/) — commercial & personal use and adaptation allowed with attribution, license link, and change notice.",
    attributionNote: "Attribution required (CC BY 4.0)",
    nativeTilePx: [16, 16],
  },
  complete_ui_flat: {
    id: "complete_ui_flat",
    packName: "Complete UI Essential Pack (Free)",
    author: "Crusenho Agus Hennihuno (https://crusenho.itch.io)",
    license:
      "CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/) — commercial & personal use and adaptation allowed with attribution, license link, and change notice.",
    attributionNote: "Attribution required (CC BY 4.0)",
    nativeTilePx: [32, 32],
  },
  reffpixels: {
    id: "reffpixels",
    packName: "Pixelart App Icons v5",
    author: "Pablo Rodriguez (@ReffPixels, https://www.reffpixels.com/)",
    license:
      "Free for non-commercial personal use ONLY — never resell, distribute, or use in a commercial project.",
    attributionNote: "Non-commercial personal use only",
    nativeTilePx: [24, 24],
  },
  ui_pack2: {
    id: "ui_pack2",
    packName: "UI Assets Pack 2",
    author: "UI Assets Pack 2",
    license:
      "Bundled UI sprite sheets (time & weather badges, letters, wax seals, pixel cursors); personal portfolio integration.",
    attributionNote: "Check source pack terms before commercial redistribution",
    nativeTilePx: [32, 32],
  },
  m3x6: {
    id: "m3x6",
    packName: "m3x6 Pixel Font",
    author: "Daniel Linssen",
    license:
      "Bundled bitmap pixel font (`m3x6.ttf`, 16px native grid) used for compact UI coordinates and pixel hints.",
    attributionNote: "Daniel Linssen (`m3x6`)",
    nativeTilePx: [16, 16],
  },
  sra_pixel_fonts: {
    id: "sra_pixel_fonts",
    packName: "SRA Free Pixel Font Pack",
    author: "LanaRo (SRAFreePixelFontPack)",
    license:
      "Bundled pixel font suite (`PixelHigh.ttf`, `PixelMiddle.ttf`, `PixelSmall.ttf`) used for retro HUD and OS accents.",
    attributionNote: "LanaRo (SRAFreePixelFontPack)",
    nativeTilePx: [16, 16],
  },
};

function buildStarryWallVariants(
  facing: "SW" | "SE",
  opaqueBox: RoomOpaqueBox,
): readonly RoomTileVariant[] {
  return [1, 2, 3, 4].map((variantIndex) => ({
    id: `starry_${facing}_${variantIndex}`,
    kind: "wall" as const,
    facing,
    variantIndex,
    src: `/assets/room/iso/starry_${facing}_${variantIndex}.png`,
    width: 48,
    height: 64,
    opaqueBox,
    bottomPad: 10,
    label: `Starry Night Wall (${facing} #${variantIndex})`,
    packId: "iso_rooms" as const,
    packCredit: ROOM_CREDITS.iso_rooms.packName,
  }));
}

const STARRY_SW_TILES = buildStarryWallVariants("SW", {
  x: 24,
  y: 5,
  width: 19,
  height: 49,
});

const STARRY_SE_TILES = buildStarryWallVariants("SE", {
  x: 5,
  y: 5,
  width: 19,
  height: 49,
});

const STARRY_CORNER_TILE: RoomTileVariant = {
  id: "starry_corner",
  kind: "wall",
  facing: "corner",
  variantIndex: 0,
  src: "/assets/room/iso/starry_corner.png",
  width: 48,
  height: 64,
  opaqueBox: { x: 21, y: 3, width: 6, height: 43 },
  bottomPad: 18,
  label: "Starry Night Wall Corner Cap",
  packId: "iso_rooms",
  packCredit: ROOM_CREDITS.iso_rooms.packName,
};

export const ROOM_WALL_TILES: RoomWallTileSet = {
  sw: STARRY_SW_TILES,
  se: STARRY_SE_TILES,
  corner: STARRY_CORNER_TILE,
  all: [...STARRY_SW_TILES, ...STARRY_SE_TILES, STARRY_CORNER_TILE],
};

export const ROOM_FLOOR_TILES: readonly RoomTileVariant[] = [
  1, 2, 3, 4, 5, 6, 7, 8,
].map((variantIndex) => {
  const padded = String(variantIndex).padStart(2, "0");
  return {
    id: `honey_planks_${padded}`,
    kind: "floor" as const,
    facing: "floor" as const,
    variantIndex,
    src: `/assets/room/iso/honey_planks_${padded}.png`,
    width: 32,
    height: 32,
    opaqueBox: { x: 0, y: 0, width: 32, height: 21 },
    bottomPad: 11,
    label: `Honey Wood Plank Floor #${padded}`,
    packId: "iso_rooms" as const,
    packCredit: ROOM_CREDITS.iso_rooms.packName,
  };
});

export const ROOM_PROPS: Record<RoomPropId, RoomSpriteMeta> = {
  fireplace_lit_SW_64x64_12f: {
    id: "fireplace_lit_SW_64x64_12f",
    src: "/assets/room/iso/fireplace_lit_SW_64x64_12f.png",
    shadowSrc: "/assets/room/iso/shadows/fireplace_lit_SW.png",
    shadow: {
      src: "/assets/room/iso/shadows/fireplace_lit_SW.png",
      width: 64,
      height: 64,
      opaqueBox: { x: 11, y: 33, width: 53, height: 27 },
      bottomPad: 4,
    },
    width: 768,
    height: 64,
    opaqueBox: { x: 10, y: 6, width: 44, height: 53 },
    sheetOpaqueBox: { x: 10, y: 6, width: 748, height: 53 },
    bottomPad: 5,
    frameWidth: 64,
    frameHeight: 64,
    frameCount: 12,
    fps: 10,
    scaleHint: 3,
    facing: "SW",
    placement: "floor",
    label: "Cozy Stone Fireplace",
    packId: "iso_rooms",
    packCredit: ROOM_CREDITS.iso_rooms.packName,
    interactionText:
      "Crackling stone hearth keeping late-night coding sessions warm.",
    suggestedAction: "toggle-fire",
  },
  floor_lamp_on_brass: {
    id: "floor_lamp_on_brass",
    src: "/assets/room/iso/floor_lamp_on_brass.png",
    shadowSrc: "/assets/room/iso/shadows/floor_lamp_on_brass.png",
    shadow: {
      src: "/assets/room/iso/shadows/floor_lamp_on_brass.png",
      width: 64,
      height: 64,
      opaqueBox: { x: 28, y: 44, width: 17, height: 7 },
      bottomPad: 13,
    },
    width: 64,
    height: 64,
    opaqueBox: { x: 26, y: 18, width: 12, height: 33 },
    bottomPad: 13,
    scaleHint: 3,
    facing: "neutral",
    placement: "floor",
    label: "Brass Floor Lamp",
    packId: "iso_rooms",
    packCredit: ROOM_CREDITS.iso_rooms.packName,
    interactionText: "Warm amber glow over the studio corner. Toggle ambient light.",
    suggestedAction: "toggle-lamp",
  },
  bookcase_low_walnut_SW: {
    id: "bookcase_low_walnut_SW",
    src: "/assets/room/iso/bookcase_low_walnut_SW.png",
    shadowSrc: "/assets/room/iso/shadows/bookcase_low_walnut_SW.png",
    shadow: {
      src: "/assets/room/iso/shadows/bookcase_low_walnut_SW.png",
      width: 64,
      height: 64,
      opaqueBox: { x: 15, y: 37, width: 45, height: 21 },
      bottomPad: 6,
    },
    width: 64,
    height: 64,
    opaqueBox: { x: 14, y: 21, width: 35, height: 36 },
    bottomPad: 7,
    scaleHint: 3,
    facing: "SW",
    placement: "floor",
    label: "Walnut Bookshelf",
    packId: "iso_rooms",
    packCredit: ROOM_CREDITS.iso_rooms.packName,
    interactionText:
      "Systems manuals, distributed algorithms & AI notes — open Skills.",
    suggestedAction: "open-skills",
  },
  chest_walnut_SW: {
    id: "chest_walnut_SW",
    src: "/assets/room/iso/chest_walnut_SW.png",
    shadowSrc: "/assets/room/iso/shadows/chest_walnut_SW.png",
    shadow: {
      src: "/assets/room/iso/shadows/chest_walnut_SW.png",
      width: 64,
      height: 64,
      opaqueBox: { x: 20, y: 41, width: 29, height: 14 },
      bottomPad: 9,
    },
    width: 64,
    height: 64,
    opaqueBox: { x: 19, y: 33, width: 26, height: 22 },
    bottomPad: 9,
    scaleHint: 3,
    facing: "SW",
    placement: "floor",
    label: "Walnut Storage Chest",
    packId: "iso_rooms",
    packCredit: ROOM_CREDITS.iso_rooms.packName,
    interactionText:
      "Brass-bound archive trunk holding retired drafts — open Recycle Bin.",
    suggestedAction: "open-recycle",
  },
  rug_star_purple: {
    id: "rug_star_purple",
    src: "/assets/room/iso/rug_star_purple.png",
    width: 64,
    height: 64,
    opaqueBox: { x: 11, y: 38, width: 42, height: 22 },
    bottomPad: 4,
    scaleHint: 3,
    facing: "neutral",
    placement: "floor",
    label: "Starlight Woven Rug",
    packId: "iso_rooms",
    packCredit: ROOM_CREDITS.iso_rooms.packName,
    interactionText: "Indigo & gold star-woven studio rug anchoring the room.",
    suggestedAction: "inspect",
  },
  monstera_terracotta: {
    id: "monstera_terracotta",
    src: "/assets/room/iso/monstera_terracotta.png",
    shadowSrc: "/assets/room/iso/shadows/monstera_terracotta.png",
    shadow: {
      src: "/assets/room/iso/shadows/monstera_terracotta.png",
      width: 64,
      height: 64,
      opaqueBox: { x: 26, y: 39, width: 30, height: 14 },
      bottomPad: 11,
    },
    width: 64,
    height: 64,
    opaqueBox: { x: 17, y: 22, width: 28, height: 29 },
    bottomPad: 13,
    scaleHint: 3,
    facing: "neutral",
    placement: "floor",
    label: "Monstera Plant",
    packId: "iso_rooms",
    packCredit: ROOM_CREDITS.iso_rooms.packName,
    interactionText: "Leafy monstera thriving beside the desk.",
    suggestedAction: "open-about",
  },
  painting_hills_SW: {
    id: "painting_hills_SW",
    src: "/assets/room/iso/painting_hills_SW.png",
    width: 64,
    height: 64,
    opaqueBox: { x: 24, y: 36, width: 14, height: 17 },
    bottomPad: 11,
    scaleHint: 3,
    facing: "SW",
    placement: "wall",
    label: "Golden Hills Painting",
    packId: "iso_rooms",
    packCredit: ROOM_CREDITS.iso_rooms.packName,
    interactionText: "Gilded landscape print — click to cycle XP desktop wallpaper.",
    suggestedAction: "switch-wallpaper",
  },
  "desktop-computer-with-monitor_sw": {
    id: "desktop-computer-with-monitor_sw",
    src: "/assets/room/office/desktop-computer-with-monitor_sw.png",
    width: 36,
    height: 44,
    opaqueBox: { x: 0, y: 0, width: 36, height: 44 },
    bottomPad: 0,
    scaleHint: 2,
    facing: "SW",
    placement: "tabletop",
    label: "Workstation PC",
    packId: "ternkiln_office",
    packCredit: ROOM_CREDITS.ternkiln_office.packName,
    interactionText:
      "Krishna's Portfolio OS workstation — launch Fullscreen Desktop showcase.",
    suggestedAction: "launch-desktop",
  },
  "coffee-mug-and-thermos_sw": {
    id: "coffee-mug-and-thermos_sw",
    src: "/assets/room/office/coffee-mug-and-thermos_sw.png",
    width: 14,
    height: 15,
    opaqueBox: { x: 0, y: 0, width: 14, height: 15 },
    bottomPad: 0,
    scaleHint: 2,
    facing: "SW",
    placement: "tabletop",
    label: "Coffee Mug & Thermos",
    packId: "ternkiln_office",
    packCredit: ROOM_CREDITS.ternkiln_office.packName,
    interactionText: "Fresh pour fueling late-night full-stack builds.",
    suggestedAction: "inspect",
  },
  "wall-clock_sw": {
    id: "wall-clock_sw",
    src: "/assets/room/office/wall-clock_sw.png",
    width: 19,
    height: 21,
    opaqueBox: { x: 0, y: 0, width: 19, height: 21 },
    bottomPad: 0,
    scaleHint: 2,
    facing: "SW",
    placement: "wall",
    label: "Studio Wall Clock (SW)",
    packId: "ternkiln_office",
    packCredit: ROOM_CREDITS.ternkiln_office.packName,
    interactionText: "IST (UTC+5:30) — New Delhi studio local time.",
    suggestedAction: "open-terminal",
  },
  "wall-clock_se": {
    id: "wall-clock_se",
    src: "/assets/room/office/wall-clock_se.png",
    width: 19,
    height: 21,
    opaqueBox: { x: 0, y: 0, width: 19, height: 21 },
    bottomPad: 0,
    scaleHint: 2,
    facing: "SE",
    placement: "wall",
    label: "Studio Wall Clock (SE)",
    packId: "ternkiln_office",
    packCredit: ROOM_CREDITS.ternkiln_office.packName,
    interactionText: "IST (UTC+5:30) — New Delhi studio local time.",
    suggestedAction: "open-terminal",
  },
  "wall-picture-landscape_sw": {
    id: "wall-picture-landscape_sw",
    src: "/assets/room/office/wall-picture-landscape_sw.png",
    width: 30,
    height: 37,
    opaqueBox: { x: 0, y: 0, width: 30, height: 37 },
    bottomPad: 0,
    scaleHint: 2,
    facing: "SW",
    placement: "wall",
    label: "Bliss Meadow Frame (SW)",
    packId: "ternkiln_office",
    packCredit: ROOM_CREDITS.ternkiln_office.packName,
    interactionText:
      "Framed green hills artwork — click to cycle XP desktop wallpaper.",
    suggestedAction: "switch-wallpaper",
  },
  "wall-picture-landscape_se": {
    id: "wall-picture-landscape_se",
    src: "/assets/room/office/wall-picture-landscape_se.png",
    width: 30,
    height: 37,
    opaqueBox: { x: 0, y: 0, width: 30, height: 37 },
    bottomPad: 0,
    scaleHint: 2,
    facing: "SE",
    placement: "wall",
    label: "Bliss Meadow Frame (SE)",
    packId: "ternkiln_office",
    packCredit: ROOM_CREDITS.ternkiln_office.packName,
    interactionText:
      "Framed green hills artwork — click to cycle XP desktop wallpaper.",
    suggestedAction: "switch-wallpaper",
  },
  jp4_03_bonsai_pine_pot_2x: {
    id: "jp4_03_bonsai_pine_pot_2x",
    src: "/assets/room/east_asia/jp4_03_bonsai_pine_pot_2x.png",
    width: 60,
    height: 84,
    opaqueBox: { x: 0, y: 0, width: 60, height: 66 },
    bottomPad: 18,
    scaleHint: 1,
    facing: "neutral",
    placement: "tabletop",
    label: "Pine Bonsai",
    packId: "east_asia",
    packCredit: ROOM_CREDITS.east_asia.packName,
    interactionText:
      "Carefully pruned pine bonsai — patience and clean architecture.",
    suggestedAction: "open-about",
  },
  jp3_02_bowl_ramen_2x: {
    id: "jp3_02_bowl_ramen_2x",
    src: "/assets/room/east_asia/jp3_02_bowl_ramen_2x.png",
    width: 28,
    height: 48,
    opaqueBox: { x: 0, y: 0, width: 28, height: 22 },
    bottomPad: 26,
    scaleHint: 1,
    facing: "neutral",
    placement: "tabletop",
    label: "Midnight Ramen Bowl",
    packId: "east_asia",
    packCredit: ROOM_CREDITS.east_asia.packName,
    interactionText: "Steaming late-night bowl of ramen beside the setup.",
    suggestedAction: "inspect",
  },
  jp1_07_katana_wooden_stand_2x: {
    id: "jp1_07_katana_wooden_stand_2x",
    src: "/assets/room/east_asia/jp1_07_katana_wooden_stand_2x.png",
    width: 92,
    height: 88,
    opaqueBox: { x: 2, y: 0, width: 90, height: 78 },
    bottomPad: 10,
    scaleHint: 1,
    facing: "SW",
    placement: "floor",
    label: "Katana Display Stand",
    packId: "east_asia",
    packCredit: ROOM_CREDITS.east_asia.packName,
    interactionText:
      "Dual katana display stand — open shipped engineering Projects.",
    suggestedAction: "open-projects",
  },
  mansion_armchair: {
    id: "mansion_armchair",
    src: "/assets/room/mansion_study/armchair_front-right.png",
    width: 144,
    height: 144,
    opaqueBox: { x: 2, y: 2, width: 140, height: 142 },
    bottomPad: 0,
    scaleHint: 0.72,
    facing: "SE",
    placement: "floor",
    label: "Study Armchair",
    packId: "mansion_study",
    packCredit: ROOM_CREDITS.mansion_study.packName,
    interactionText:
      "Fireside reading chair tucked beside the starlight rug.",
    suggestedAction: "inspect",
  },
  mansion_globe: {
    id: "mansion_globe",
    src: "/assets/room/mansion_study/globe_front-left.png",
    width: 96,
    height: 144,
    opaqueBox: { x: 14, y: 18, width: 74, height: 126 },
    bottomPad: 0,
    scaleHint: 0.62,
    facing: "SW",
    placement: "floor",
    label: "Antique Study Globe",
    packId: "mansion_study",
    packCredit: ROOM_CREDITS.mansion_study.packName,
    interactionText:
      "Brass-meridian antique globe pinned to New Delhi · 28.6139° N, 77.2090° E.",
    suggestedAction: "inspect",
  },
};

export const ROOM_ASSETS = {
  wallTiles: ROOM_WALL_TILES,
  floorTiles: ROOM_FLOOR_TILES,
  props: ROOM_PROPS,
  credits: ROOM_CREDITS,
} as const;
