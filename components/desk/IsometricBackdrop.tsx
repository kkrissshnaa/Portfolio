import React, { useId } from "react";

export interface IsometricBackdropProps {
  className?: string;
}

/**
 * Cozy 2D isometric indie-game room backdrop and trapezoidal walnut table
 * featuring a subtle isometric wall grid, warm desk lamp cone glow, small
 * isometric potted plant, steaming pixel coffee mug, indie cartridge, and
 * sticky-note edge details.
 */
export function IsometricBackdrop({ className = "" }: IsometricBackdropProps) {
  const uid = useId().replace(/:/g, "");
  const gridId = `isoRoomGrid-${uid}`;
  const wallId = `wallBg-${uid}`;
  const coneId = `lampConeGlow-${uid}`;
  const poolId = `deskLampPool-${uid}`;
  const woodId = `tableTopWood-${uid}`;
  const edgeId = `tableFrontEdge-${uid}`;
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <svg
        viewBox="0 0 1240 800"
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-full block overflow-visible"
      >
        <defs>
          {/* Subtle Isometric Room Grid */}
          <pattern
            id={gridId}
            width="48"
            height="28"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 24 0 L 48 14 L 24 28 L 0 14 Z"
              fill="none"
              stroke="#7c6ea0"
              strokeOpacity="0.09"
              strokeWidth="1"
            />
          </pattern>

          <linearGradient id={wallId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#14111e" />
            <stop offset="100%" stopColor="#1c1729" />
          </linearGradient>

          <radialGradient id={coneId} cx="14%" cy="32%" r="48%">
            <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.28" />
            <stop offset="35%" stopColor="#f59e0b" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
          </radialGradient>

          <radialGradient id={poolId} cx="22%" cy="62%" r="34%">
            <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.22" />
            <stop offset="55%" stopColor="#d97706" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#d97706" stopOpacity="0" />
          </radialGradient>

          <linearGradient id={woodId} x1="0.1" y1="0" x2="0.95" y2="1">
            <stop offset="0%" stopColor="#9f6a46" />
            <stop offset="38%" stopColor="#7f5134" />
            <stop offset="78%" stopColor="#623c26" />
            <stop offset="100%" stopColor="#4c2e1d" />
          </linearGradient>

          <linearGradient id={edgeId} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#5c3823" />
            <stop offset="50%" stopColor="#492b1b" />
            <stop offset="100%" stopColor="#351e12" />
          </linearGradient>
        </defs>

        {/* Framed Indie Room Backdrop */}
        <rect
          x="16"
          y="12"
          width="1208"
          height="776"
          rx="14"
          fill={`url(#${wallId})`}
          stroke="#2a233b"
          strokeWidth="2"
        />
        <rect
          x="18"
          y="14"
          width="1204"
          height="460"
          rx="12"
          fill={`url(#${gridId})`}
        />

        {/* Room Corner Molding & Baseboard */}
        <line
          x1="18"
          y1="435"
          x2="1222"
          y2="435"
          stroke="#2f2742"
          strokeWidth="2"
        />

        {/* Muted Background Shelf Silhouette (Left Upper Wall) */}
        <g opacity="0.45">
          <polygon
            points="58,108 214,108 222,116 50,116"
            fill="#2b233c"
            stroke="#100d17"
            strokeWidth="1.2"
          />
          <rect x="74" y="82" width="14" height="26" rx="1.5" fill="#463b5e" />
          <rect x="91" y="76" width="12" height="32" rx="1.5" fill="#5e4b45" />
          <rect x="106" y="86" width="16" height="22" rx="1.5" fill="#32555a" />
          <rect x="164" y="88" width="24" height="20" rx="2" fill="#382f4c" />
        </g>

        {/* Muted Framed Pixel Landscape Art (Right Upper Wall) */}
        <g opacity="0.48">
          <rect
            x="1044"
            y="78"
            width="110"
            height="82"
            rx="3"
            fill="#241e33"
            stroke="#3d3454"
            strokeWidth="2"
          />
          <rect x="1053" y="87" width="92" height="64" fill="#171422" />
          <circle cx="1116" cy="108" r="10" fill="#e59a2d" opacity="0.7" />
          <polygon points="1053,151 1084,119 1110,151" fill="#2c4e52" />
          <polygon points="1090,151 1122,114 1145,151" fill="#3a334e" />
        </g>

        {/* Warm Ambient Lamp Halo Across Wall */}
        <rect x="18" y="14" width="1204" height="680" fill={`url(#${coneId})`} />

        {/* Desk Under-Floor Drop Shadow */}
        <polygon
          points="20,768 1220,768 1188,794 52,794"
          fill="#06040b"
          opacity="0.72"
        />

        {/* Trapezoidal Isometric Table — Extruded Front Slab & Under-Bevel */}
        <polygon
          points="26,746 1214,746 1214,775 26,775"
          fill={`url(#${edgeId})`}
          stroke="#130c09"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <polygon
          points="26,775 1214,775 1200,784 40,784"
          fill="#26160e"
          stroke="#0e0805"
          strokeWidth="1.5"
        />

        {/* Trapezoidal Isometric Table — Main Tabletop Surface */}
        <polygon
          points="178,434 1062,434 1214,746 26,746"
          fill={`url(#${woodId})`}
          stroke="#170f0b"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />

        {/* Subtle Perspective Wood Plank Lines */}
        <g stroke="#3f2517" strokeOpacity="0.32" strokeWidth="1.2">
          <line x1="158" y1="478" x2="1082" y2="478" />
          <line x1="126" y1="544" x2="1114" y2="544" />
          <line x1="88" y1="620" x2="1152" y2="620" />
          <line x1="52" y1="696" x2="1188" y2="696" />
        </g>

        {/* Warm Front Edge Chamfer Highlight */}
        <line
          x1="28"
          y1="746"
          x2="1212"
          y2="746"
          stroke="#c3885e"
          strokeOpacity="0.52"
          strokeWidth="2"
        />

        {/* Warm Desk Lamp Light Pool on Left Tabletop */}
        <polygon
          points="178,434 1062,434 1214,746 26,746"
          fill={`url(#${poolId})`}
        />

        {/* Warm Retro Articulated Desk Lamp (Back-Left Desk Corner) */}
        <g transform="translate(0, 0)">
          {/* Lamp base shadow */}
          <ellipse cx="122" cy="472" rx="34" ry="11" fill="#23140d" opacity="0.55" />
          {/* Lamp base */}
          <polygon
            points="92,462 146,462 154,471 84,471"
            fill="#282236"
            stroke="#100d17"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <polygon
            points="98,452 140,452 146,462 92,462"
            fill="#3b324e"
            stroke="#100d17"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Articulated arms */}
          <line
            x1="114"
            y1="454"
            x2="78"
            y2="340"
            stroke="#1b1625"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <line
            x1="114"
            y1="454"
            x2="78"
            y2="340"
            stroke="#4e4366"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <line
            x1="78"
            y1="340"
            x2="136"
            y2="246"
            stroke="#1b1625"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <line
            x1="78"
            y1="340"
            x2="136"
            y2="246"
            stroke="#5c4f78"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <circle cx="78" cy="340" r="6.5" fill="#e86838" stroke="#130f1c" strokeWidth="1.5" />
          {/* Warm terracotta shade */}
          <polygon
            points="122,238 158,242 186,278 106,274"
            fill="#d96b38"
            stroke="#130f1c"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          {/* Glowing bulb rim */}
          <ellipse cx="146" cy="276" rx="34" ry="7" fill="#fde68a" opacity="0.88" />
          {/* Soft translucent light cone */}
          <polygon
            points="114,278 180,278 280,535 55,535"
            fill="#fbbf24"
            opacity="0.065"
          />
        </g>

        {/* Small Isometric Potted Plant (Left Desk Corner) */}
        <g transform="translate(150, 540)">
          {/* Cast shadow */}
          <ellipse cx="8" cy="18" rx="32" ry="12" fill="#1e110a" opacity="0.48" />
          {/* Terracotta pot body (front + shaded right + rim) */}
          <polygon
            points="-22,-18 18,-18 14,14 -16,14"
            fill="#c9653b"
            stroke="#1b120e"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <polygon
            points="18,-18 28,-24 22,8 14,14"
            fill="#944423"
            stroke="#1b120e"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Pot rim */}
          <polygon
            points="-26,-26 22,-26 29,-31 -19,-31"
            fill="#df7a4f"
            stroke="#1b120e"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <polygon
            points="-26,-26 22,-26 20,-17 -24,-17"
            fill="#b9562e"
            stroke="#1b120e"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Soil */}
          <polygon
            points="-20,-27 18,-27 23,-30 -15,-30"
            fill="#3b261c"
          />
          {/* Crisp indie pixel-styled foliage */}
          <path
            d="M 0,-28 C -14,-44 -28,-48 -32,-62 C -14,-64 -4,-48 0,-34 Z"
            fill="#4ca874"
            stroke="#152c21"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M 2,-28 C 16,-44 30,-48 34,-62 C 18,-64 6,-48 2,-34 Z"
            fill="#398a5d"
            stroke="#152c21"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M 0,-30 C -8,-52 -8,-72 2,-82 C 12,-70 10,-50 2,-30 Z"
            fill="#61c289"
            stroke="#152c21"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M -4,-30 C -22,-36 -34,-34 -40,-42 C -26,-48 -14,-42 -4,-32 Z"
            fill="#56b57e"
            stroke="#152c21"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </g>

        {/* Steaming Pixel Coffee Mug (Left-Mid Desk) */}
        <g transform="translate(234, 608)">
          {/* Shadow */}
          <ellipse cx="5" cy="14" rx="25" ry="10" fill="#1e110a" opacity="0.48" />
          {/* Mug isometric handle */}
          <path
            d="M 16,-14 C 28,-14 29,4 15,5"
            fill="none"
            stroke="#1b1414"
            strokeWidth="6.5"
            strokeLinecap="round"
          />
          <path
            d="M 16,-14 C 28,-14 29,4 15,5"
            fill="none"
            stroke="#ddd2be"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {/* Mug cylinder body */}
          <path
            d="M -18,-22 L -16,9 C -16,15 16,15 16,9 L 18,-22 Z"
            fill="#ede4d3"
            stroke="#17121b"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          {/* Right side shading */}
          <path
            d="M 4,-20 L 4,13 C 11,13 16,11 16,9 L 18,-22 Z"
            fill="#cfc3ad"
            opacity="0.72"
          />
          {/* Burnt-orange indie band */}
          <path
            d="M -17,-6 Q 0,-1 17,-6 L 16.5,1 Q 0,6 -16.5,1 Z"
            fill="#e86838"
          />
          {/* Rim & coffee meniscus */}
          <ellipse
            cx="0"
            cy="-22"
            rx="18"
            ry="6.5"
            fill="#f7f1e5"
            stroke="#17121b"
            strokeWidth="1.5"
          />
          <ellipse cx="0" cy="-21.5" rx="14" ry="4.4" fill="#3a2016" />
          <ellipse cx="-3" cy="-22" rx="6" ry="1.8" fill="#5e3726" opacity="0.7" />

          {/* Gentle Rising Pixel Steam Puffs */}
          <g fill="#f8fafc">
            <rect x="-7" y="-36" width="4" height="4" rx="1" opacity="0.55">
              <animate
                attributeName="y"
                values="-34;-52;-34"
                dur="3.4s"
                repeatCount="indefinite"
              />
              <animate
                attributeName="opacity"
                values="0.6;0.08;0.6"
                dur="3.4s"
                repeatCount="indefinite"
              />
            </rect>
            <rect x="2" y="-42" width="4.5" height="4.5" rx="1" opacity="0.45">
              <animate
                attributeName="y"
                values="-38;-60;-38"
                dur="4.1s"
                repeatCount="indefinite"
              />
              <animate
                attributeName="opacity"
                values="0.5;0.05;0.5"
                dur="4.1s"
                repeatCount="indefinite"
              />
            </rect>
            <rect x="-2" y="-48" width="3.5" height="3.5" rx="1" opacity="0.35">
              <animate
                attributeName="y"
                values="-44;-66;-44"
                dur="3.8s"
                repeatCount="indefinite"
              />
              <animate
                attributeName="opacity"
                values="0.42;0.04;0.42"
                dur="3.8s"
                repeatCount="indefinite"
              />
            </rect>
          </g>
        </g>

        {/* Retro Indie Game Cartridge (Front-Left Desk Detail) */}
        <g transform="translate(132, 682)">
          <polygon
            points="-36,12 24,12 34,26 -28,26"
            fill="#1e110a"
            opacity="0.45"
          />
          {/* Cartridge bottom edge */}
          <polygon
            points="-34,12 24,12 32,20 -26,20"
            fill="#2b2738"
            stroke="#110e18"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          {/* Cartridge top body */}
          <polygon
            points="-28,-12 26,-12 34,14 -26,14"
            fill="#4e4763"
            stroke="#110e18"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Cartridge grip ridges */}
          <line x1="-22" y1="-8" x2="18" y2="-8" stroke="#685f82" strokeWidth="1.2" />
          <line x1="-23" y1="-4" x2="19" y2="-4" stroke="#685f82" strokeWidth="1.2" />
          {/* Indie sticker label */}
          <polygon
            points="-18,-1 20,-1 24,10 -16,10"
            fill="#2c8a88"
            stroke="#182328"
            strokeWidth="1"
          />
          <text
            x="4"
            y="7"
            textAnchor="middle"
            fill="#fef3c7"
            fontSize="6.5"
            fontWeight="800"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
          >
            XP-DEV
          </text>
        </g>

        {/* Sticky Note Detail (Front-Left Desk Edge) */}
        <g transform="translate(242, 694)">
          <polygon
            points="-26,14 26,14 30,18 -24,18"
            fill="#1c1009"
            opacity="0.38"
          />
          <polygon
            points="-24,-14 24,-14 30,14 -24,14"
            fill="#f7d774"
            stroke="#2a2012"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          {/* Curled sticky corner */}
          <polygon points="18,14 30,14 24,6" fill="#d9b44a" />
          <line x1="-16" y1="-6" x2="14" y2="-6" stroke="#8c6d1f" strokeWidth="1.3" />
          <line x1="-16" y1="0" x2="10" y2="0" stroke="#8c6d1f" strokeWidth="1.3" />
          <line x1="-16" y1="6" x2="4" y2="6" stroke="#8c6d1f" strokeWidth="1.3" />
        </g>

        {/* Subtle Pen & Coaster Accent on Far Back-Right Edge (kept clear of mousepad) */}
        <g transform="translate(1055, 472)" opacity="0.88">
          <polygon
            points="-22,-6 18,-6 24,4 -18,4"
            fill="#282334"
            stroke="#110d17"
            strokeWidth="1.2"
          />
          <line
            x1="-14"
            y1="-2"
            x2="16"
            y2="-2"
            stroke="#e86838"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </g>
      </svg>
    </div>
  );
}

export default IsometricBackdrop;
