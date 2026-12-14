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
