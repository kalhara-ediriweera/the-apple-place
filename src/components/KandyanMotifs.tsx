import React from "react";

/**
 * Delicate Sri Lankan Kandyan Lotus Medallion inspired by The Apple Place brand mark.
 */
export function LotusMedallion({
  className = "w-6 h-6",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="tap-lotus-grad"
          x1="8"
          y1="8"
          x2="56"
          y2="56"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#D91E2A" />
          <stop offset="55%" stopColor="#EA6D1F" />
          <stop offset="100%" stopColor="#F5B82E" />
        </linearGradient>
      </defs>
      {/* 8-petal Kandyan geometric lotus-star */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
        <path
          key={angle}
          d="M32 6C36.2 13.5 36.2 21.5 32 28C27.8 21.5 27.8 13.5 32 6Z"
          stroke="url(#tap-lotus-grad)"
          strokeWidth="2.2"
          strokeLinejoin="round"
          transform={`rotate(${angle} 32 32)`}
        />
      ))}
      <circle
        cx="32"
        cy="32"
        r="5.5"
        stroke="url(#tap-lotus-grad)"
        strokeWidth="2.2"
      />
      <circle cx="32" cy="32" r="2" fill="url(#tap-lotus-grad)" />
    </svg>
  );
}

/**
 * Traditional Sri Lankan Kandyan "Mal Wel" (Liya Vela) floral vine ornament
 * for the navbar edges — featuring cream-and-crimson lotus rosettes, golden
 * scrolling Liya Pata leaves, and crimson-gold trailing tendrils.
 */
export function NavbarMalWelOrnament({
  side,
  className = "",
}: {
  side: "left" | "right";
  className?: string;
}) {
  const gradId = `tap-mw-gold-${side}`;
  const petalGradId = `tap-mw-petal-${side}`;

  return (
    <svg
      viewBox="0 0 240 84"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMinYMid meet"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={gradId}
          x1="0"
          y1="0"
          x2="240"
          y2="84"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#F5B82E" />
          <stop offset="55%" stopColor="#F8C94E" />
          <stop offset="100%" stopColor="#D91E2A" />
        </linearGradient>
        <linearGradient
          id={petalGradId}
          x1="0"
          y1="0"
          x2="60"
          y2="60"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FFF7DC" />
          <stop offset="100%" stopColor="#FDE29B" />
        </linearGradient>
      </defs>

      {/* Top & bottom connecting gold-crimson border rails extending from vine */}
      <path d="M0 3.5H240" stroke="#D91E2A" strokeWidth="1.5" strokeOpacity="0.85" />
      <path d="M0 7H220" stroke="#F5B82E" strokeWidth="1.2" strokeOpacity="0.85" />
      <path d="M0 80.5H240" stroke="#D91E2A" strokeWidth="1.4" strokeOpacity="0.75" />
      <path d="M0 77H215" stroke="#F5B82E" strokeWidth="1.1" strokeOpacity="0.75" />

      {/* Main swirling Kandyan Liya Vela stem */}
      <path
        d="M4 76C14 54 28 34 52 22C74 11 102 12 124 22C142 30 156 26 172 16C184 9 202 8 224 10"
        stroke="#C81D25"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <path
        d="M4 76C14 54 28 34 52 22C74 11 102 12 124 22C142 30 156 26 172 16C184 9 202 8 224 10"
        stroke={`url(#${gradId})`}
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Secondary lower vine wave */}
      <path
        d="M12 77C34 73 56 64 74 52C92 40 112 44 130 56C146 66 168 68 194 66"
        stroke="#C81D25"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M12 77C34 73 56 64 74 52C92 40 112 44 130 56C146 66 168 68 194 66"
        stroke="#F5B82E"
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Curling Kandyan Liya Pata leaves along the stems */}
      <path
        d="M54 20C58 10 70 7 79 12C70 15 65 20 62 26Z"
        fill="#F5B82E"
        stroke="#C81D25"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M84 48C82 36 92 27 104 30C96 36 93 43 92 51Z"
        fill="#F5B82E"
        stroke="#C81D25"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M122 24C129 14 143 13 151 20C141 22 135 27 131 33Z"
        fill="#F7C948"
        stroke="#C81D25"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M138 59C145 48 158 47 166 55C156 56 150 61 146 67Z"
        fill="#F5B82E"
        stroke="#C81D25"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />

      {/* Blooming Lotus Bud (Nelum Kakula) pointing inward */}
      <g transform="translate(178 13) rotate(12)">
        <path
          d="M0 8C8 1 18 1 25 8C18 15 8 15 0 8Z"
          fill={`url(#${petalGradId})`}
          stroke="#C81D25"
          strokeWidth="1.2"
        />
        <path
          d="M3 8C9 4 16 4 21 8C16 12 9 12 3 8Z"
          fill="#F5B82E"
          stroke="#C81D25"
          strokeWidth="1"
        />
      </g>

      {/* Hero 12-petal Kandyan Rosette Blossom (left corner centerpiece) */}
      <g transform="translate(38 38)">
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(
          (deg) => (
            <path
              key={deg}
              d="M0 -24C4.2 -17 4.2 -8 0 -4C-4.2 -8 -4.2 -17 0 -24Z"
              fill={`url(#${petalGradId})`}
              stroke="#C81D25"
              strokeWidth="1.25"
              strokeLinejoin="round"
              transform={`rotate(${deg})`}
            />
          )
        )}
        <circle
          cx="0"
          cy="0"
          r="9"
          fill="#F5B82E"
          stroke="#C81D25"
          strokeWidth="1.3"
        />
        <circle
          cx="0"
          cy="0"
          r="4.2"
          fill="#D91E2A"
          stroke="#FFF4D4"
          strokeWidth="1"
        />
      </g>

      {/* Secondary 10-petal Blossom along top-mid vine */}
      <g transform="translate(106 23)">
        {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((deg) => (
          <path
            key={deg}
            d="M0 -14C2.8 -9.5 2.8 -4.5 0 -2C-2.8 -4.5 -2.8 -9.5 0 -14Z"
            fill={`url(#${petalGradId})`}
            stroke="#C81D25"
            strokeWidth="1.1"
            strokeLinejoin="round"
            transform={`rotate(${deg})`}
          />
        ))}
        <circle
          cx="0"
          cy="0"
          r="5"
          fill="#F5B82E"
          stroke="#C81D25"
          strokeWidth="1.1"
        />
        <circle cx="0" cy="0" r="2.2" fill="#D91E2A" />
      </g>

      {/* Small accent rosette on lower vine */}
      <g transform="translate(115 58)">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <path
            key={deg}
            d="M0 -9.5C2 -6.2 2 -3 0 -1.5C-2 -3 -2 -6.2 0 -9.5Z"
            fill={`url(#${petalGradId})`}
            stroke="#C81D25"
            strokeWidth="1"
            strokeLinejoin="round"
            transform={`rotate(${deg})`}
          />
        ))}
        <circle cx="0" cy="0" r="3.4" fill="#F5B82E" stroke="#C81D25" strokeWidth="1" />
      </g>

      {/* Fine trailing filigree curl */}
      <path
        d="M194 66C208 66 216 58 220 53"
        stroke="#F5B82E"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="222" cy="51" r="2" fill="#D91E2A" />
      <circle cx="228" cy="10" r="2" fill="#F5B82E" />
    </svg>
  );
}

/**
 * Full-width top & bottom crimson-gold Kandyan double hairline trim for navbar.
 */
export function NavbarKandyanTrim() {
  return (
    <>
      <div
        className="pointer-events-none absolute top-0 left-0 right-0 h-[2px]"
        style={{
          background:
            "linear-gradient(90deg, #D91E2A 0%, #F5B82E 35%, #FDEBD0 50%, #F5B82E 65%, #D91E2A 100%)",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 right-0 flex flex-col gap-[2px]"
        aria-hidden="true"
      >
        <div
          className="w-full h-[1.5px] opacity-75"
          style={{
            background:
              "linear-gradient(90deg, #D91E2A 0%, #F5B82E 25%, #F5B82E 75%, #D91E2A 100%)",
          }}
        />
        <div
          className="w-full h-[1.5px] opacity-80"
          style={{
            background:
              "linear-gradient(90deg, #C81D25 0%, #D91E2A 20%, #F5B82E 50%, #D91E2A 80%, #C81D25 100%)",
          }}
        />
      </div>
    </>
  );
}

/**
 * Traditional Sri Lankan Liya Vela floral filigree divider.
 */
export function LiyaVelaDivider({
  className = "w-full",
}: {
  className?: string;
}) {
  return (
    <div
      className={`flex items-center justify-center gap-4 select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 220 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-5 w-36 sm:w-52 opacity-85"
      >
        <defs>
          <linearGradient
            id="tap-filigree-l"
            x1="0"
            y1="12"
            x2="220"
            y2="12"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#F5B82E" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#F5B82E" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#D91E2A" />
          </linearGradient>
        </defs>
        <path
          d="M4 12H165C174 12 178 4 186 4C194 4 196 12 204 12C210 12 213 8 218 8"
          stroke="url(#tap-filigree-l)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M125 12C133 12 138 20 147 20C156 20 160 12 168 12"
          stroke="url(#tap-filigree-l)"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <circle cx="186" cy="12" r="2.2" fill="#F5B82E" />
        <circle cx="147" cy="12" r="1.8" fill="#D91E2A" />
      </svg>

      <LotusMedallion className="w-7 h-7 shrink-0" />

      <svg
        viewBox="0 0 220 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-5 w-36 sm:w-52 opacity-85 scale-x-[-1]"
      >
        <defs>
          <linearGradient
            id="tap-filigree-r"
            x1="0"
            y1="12"
            x2="220"
            y2="12"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#F5B82E" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#F5B82E" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#D91E2A" />
          </linearGradient>
        </defs>
        <path
          d="M4 12H165C174 12 178 4 186 4C194 4 196 12 204 12C210 12 213 8 218 8"
          stroke="url(#tap-filigree-r)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M125 12C133 12 138 20 147 20C156 20 160 12 168 12"
          stroke="url(#tap-filigree-r)"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <circle cx="186" cy="12" r="2.2" fill="#F5B82E" />
        <circle cx="147" cy="12" r="1.8" fill="#D91E2A" />
      </svg>
    </div>
  );
}

/**
 * Repeating subtle Kandyan petal border strip for footer / section accents.
 */
export function KandyanFiligreeBorder() {
  return (
    <div className="w-full overflow-hidden h-3 flex items-center opacity-80" aria-hidden="true">
      <div
        className="w-full h-[2px]"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, #D91E2A 20%, #F5B82E 50%, #D91E2A 80%, transparent 100%)",
        }}
      />
    </div>
  );
}
