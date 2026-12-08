// Gizmora logo as a React component (works in Next.js / React, no extra deps).
// Usage:
//   <Logo />                      -> full logo (icon + name), white on dark backgrounds
//   <Logo variant="light" />      -> navy text, for white backgrounds
//   <LogoIcon size={32} />        -> only the power-button G

const COLORS = {
  dark: { ring: "#FFFFFF", bar: "#2F6BFF", iz: "#FFFFFF", mora: "#4D86FF" },
  light: { ring: "#0F1B3D", bar: "#2F6BFF", iz: "#0F1B3D", mora: "#2F6BFF" },
};

export function LogoIcon({ size = 32, variant = "dark", className = "" }) {
  const c = COLORS[variant];
  return (
    <svg
      width={size}
      height={size}
      viewBox="-26 -26 52 52"
      className={className}
      role="img"
      aria-label="Gizmora"
    >
      <path
        d="M17.34 -13.54 A22 22 0 1 0 17.34 13.54"
        fill="none"
        stroke={c.ring}
        strokeWidth="6"
        strokeLinecap="round"
      />
      <line x1="1" y1="0" x2="21" y2="0" stroke={c.bar} strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

export default function Logo({ variant = "dark", height = 36, className = "" }) {
  const c = COLORS[variant];
  // Native artwork box: x 36..318, y 12..68 (282 x 56). Scale by height.
  const width = (height * 282) / 56;
  return (
    <svg
      width={width}
      height={height}
      viewBox="36 12 282 56"
      className={className}
      role="img"
      aria-label="Gizmora"
    >
      <g transform="translate(64,40)">
        <path
          d="M17.34 -13.54 A22 22 0 1 0 17.34 13.54"
          fill="none"
          stroke={c.ring}
          strokeWidth="6"
          strokeLinecap="round"
        />
        <line x1="1" y1="0" x2="21" y2="0" stroke={c.bar} strokeWidth="6" strokeLinecap="round" />
      </g>
      <g transform="translate(-8,0)">
        <g fill="none" stroke={c.iz} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="112" y1="32" x2="112" y2="62" />
          <path d="M126 32 H146 L126 62 H146" />
        </g>
        <circle cx="112" cy="20" r="3.8" fill={c.bar} />
        <g fill="none" stroke={c.mora} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M160 32 V62" />
          <path d="M160 42 A10 10 0 0 1 180 42 V62" />
          <path d="M180 42 A10 10 0 0 1 200 42 V62" />
          <circle cx="229" cy="47" r="15" />
          <path d="M258 32 V62" />
          <path d="M258 45 C258 35 265 32 274 32" />
          <circle cx="304" cy="47" r="15" />
          <path d="M319 32 V62" />
        </g>
      </g>
    </svg>
  );
}
