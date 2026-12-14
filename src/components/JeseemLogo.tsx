import React from "react";

interface JeseemLogoProps {
  variant?: "white" | "brand" | "dark";
  showTagline?: boolean;
  className?: string;
}

/**
 * Vector recreation of the Jeseem Tours & Travels wordmark with orbital flight swoosh
 * and paper-plane arrow as featured on Jeseem's official brand identity & posters.
 */
export function JeseemLogo({
  variant = "white",
  showTagline = false,
  className = "h-10 w-auto",
}: JeseemLogoProps) {
  const mainColor =
    variant === "white"
      ? "#FFFFFF"
      : variant === "brand"
      ? "#D81B60"
      : "#111111";

  const subColor =
    variant === "white"
      ? "rgba(255,255,255,0.92)"
      : variant === "brand"
      ? "#D81B60"
      : "#374151";

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        viewBox="0 0 300 104"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-auto"
        aria-label="Jeseem Tours & Travels"
      >
        {/* Curved flight-path orbital swoosh wrapping cleanly outside the J */}
        <path
          d="M 48 16 C 10 26, 2 68, 34 89 C 64 104, 96 86, 110 64"
          stroke={mainColor}
          strokeWidth="3.8"
          strokeLinecap="round"
          fill="none"
        />
        {/* Paper-plane / jet arrow at top of orbit */}
        <path
          d="M 44 9 L 64 13 L 49 23 L 50 16 Z"
          fill={mainColor}
        />

        {/* Stylized italic geometric wordmark "Jeseem" */}
        <text
          x="38"
          y="60"
          fill={mainColor}
          fontFamily="var(--font-jakarta), 'Plus Jakarta Sans', system-ui, sans-serif"
          fontSize="50"
          fontWeight="700"
          fontStyle="italic"
          letterSpacing="-1.5"
        >
          Jeseem
        </text>

        {/* Tracked lowercase sub-label "tours & travels" */}
        <text
          x="84"
          y="78"
          fill={subColor}
          fontFamily="var(--font-jakarta), 'Plus Jakarta Sans', system-ui, sans-serif"
          fontSize="12.5"
          fontWeight="600"
          letterSpacing="5.6"
        >
          tours &amp; travels
        </text>

        {showTagline && (
          <text
            x="104"
            y="96"
            fill={subColor}
            fontFamily="var(--font-jakarta), 'Plus Jakarta Sans', system-ui, sans-serif"
            fontSize="10"
            fontWeight="600"
            letterSpacing="1.6"
            opacity="0.85"
          >
            Save • Plan • Go
          </text>
        )}
      </svg>
    </div>
  );
}
