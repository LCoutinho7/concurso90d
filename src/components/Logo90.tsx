import React, { useId } from 'react';

interface Logo90Props {
  className?: string;
  primaryColor?: string; // Color for the "9" and outer ring of "0". Defaults to "currentColor"
  accentColor?: string;  // Color for target center & arrow. Defaults to "#22C55E"
}

export const Logo90: React.FC<Logo90Props> = ({
  className = "h-9 w-auto",
  primaryColor = "currentColor",
  accentColor = "#22C55E",
}) => {
  const maskId = useId();

  return (
    <svg
      viewBox="0 0 160 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Logo Concurso 90D"
    >
      <defs>
        {/* Mask to cut out a transparent gap in the outer ring where the arrow passes */}
        <mask id={maskId}>
          <rect x="0" y="0" width="160" height="110" fill="white" />
          <path
            d="M 152,18 L 112,58"
            stroke="black"
            strokeWidth="11"
            strokeLinecap="round"
          />
        </mask>
      </defs>

      {/* --- THE NUMBER 9 --- */}
      <path
        d="M 42,12 
           C 59,12 71,24 71,40 
           C 71,51 65,60 57,65 
           L 36,102 
           L 20,102 
           L 42,63 
           C 25,60 15,48 15,35 
           C 15,21 27,12 42,12 Z
           M 42,25 
           C 34,25 28,31 28,38 
           C 28,45 34,51 42,51 
           C 50,51 56,45 56,38 
           C 56,31 50,25 42,25 Z"
        fill={primaryColor}
        fillRule="evenodd"
      />

      {/* --- THE TARGET "0" --- */}
      {/* Outer ring with transparent gap mask */}
      <circle
        cx="112"
        cy="58"
        r="28"
        stroke={primaryColor}
        strokeWidth="11"
        fill="none"
        mask={`url(#${maskId})`}
      />

      {/* Inner Green Ring */}
      <circle
        cx="112"
        cy="58"
        r="15"
        stroke={accentColor}
        strokeWidth="6"
        fill="none"
      />

      {/* Inner Green Center Dot */}
      <circle
        cx="112"
        cy="58"
        r="5"
        fill={accentColor}
      />

      {/* --- THE GREEN ARROW / DART --- */}
      {/* Arrow Shaft */}
      <path
        d="M 150,20 L 114,56"
        stroke={accentColor}
        strokeWidth="5"
        strokeLinecap="round"
      />

      {/* Arrow Head Pointing into Center */}
      <polygon
        points="112,58 123,49 119,61"
        fill={accentColor}
      />

      {/* Arrow Fletching / Feathers at top right */}
      <path
        d="M 143,15 L 151,12 L 153,20 M 147,21 L 155,18 L 157,26"
        stroke={accentColor}
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
};
