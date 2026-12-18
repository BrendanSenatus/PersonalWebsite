// Simple 16×16 line icons for the architecture map. Stand-ins, not Azure's official icon set.
const PATHS = {
  nsg: <path d="M2 3h12l-4.5 5.5V13l-3 1.5V8.5z" />,
  vm: (
    <>
      <rect x="1.5" y="2.5" width="13" height="9" rx="1" />
      <path d="M6 14.5h4M8 11.5v3" />
    </>
  ),
  storage: (
    <>
      <rect x="2" y="2.5" width="12" height="11" rx="1" />
      <path d="M2 6.2h12M2 9.8h12" />
    </>
  ),
  key: (
    <>
      <circle cx="5.5" cy="8" r="3" />
      <path d="M8.5 8h6M12.5 8v2.5M14.5 8v2" />
    </>
  ),
  sql: (
    <>
      <ellipse cx="8" cy="3.5" rx="5.5" ry="2" />
      <path d="M2.5 3.5v9c0 1.1 2.5 2 5.5 2s5.5-.9 5.5-2v-9M2.5 8c0 1.1 2.5 2 5.5 2s5.5-.9 5.5-2" />
    </>
  ),
  user: (
    <>
      <circle cx="8" cy="5" r="3" />
      <path d="M2.5 14.5c.8-3 3-4.5 5.5-4.5s4.7 1.5 5.5 4.5" />
    </>
  ),
  sp: (
    <>
      <rect x="1.5" y="3" width="13" height="10" rx="1.5" />
      <circle cx="5.5" cy="8" r="1.7" />
      <path d="M9 6.8h3M9 9.4h3" />
    </>
  ),
  app: (
    <>
      <rect x="2" y="2" width="5" height="5" rx="0.5" />
      <rect x="9" y="2" width="5" height="5" rx="0.5" />
      <rect x="2" y="9" width="5" height="5" rx="0.5" />
      <rect x="9" y="9" width="5" height="5" rx="0.5" />
    </>
  ),
  portal: (
    <>
      <rect x="1.5" y="2.5" width="13" height="11" rx="1" />
      <path d="M1.5 5.5h13M4 8.5h5" />
    </>
  ),
  person: (
    <>
      <circle cx="8" cy="4.5" r="2.5" />
      <path d="M3.5 14c.6-2.8 2.4-4.2 4.5-4.2s3.9 1.4 4.5 4.2" />
    </>
  ),
  repo: <path d="M3.5 2.5h7l2 2v9h-9zM6 7h4M6 9.5h4" />,
  pipeline: (
    <>
      <circle cx="3" cy="8" r="1.8" />
      <circle cx="8" cy="8" r="1.8" />
      <circle cx="13" cy="8" r="1.8" />
      <path d="M4.8 8h1.4M9.8 8h1.4" />
    </>
  ),
  vnet: <path d="M5.5 3L2 8l3.5 5M10.5 3L14 8l-3.5 5" />,
  subnet: <rect x="2.5" y="2.5" width="11" height="11" strokeDasharray="2.2 2" />,
  laptop: (
    <>
      <rect x="3" y="3" width="10" height="7" rx="0.5" />
      <path d="M1.5 12.5h13" />
    </>
  ),
  ip: (
    <>
      <circle cx="8" cy="8" r="5.5" />
      <path d="M2.5 8h11M8 2.5c2 2 2 9 0 11M8 2.5c-2 2-2 9 0 11" />
    </>
  ),
};

const STROKE = { fill: "none", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" };

// Inside an SVG: draws the icon with its top-left corner at (x, y)
export function SvgIcon({ name, x, y, color = "#3D5249" }) {
  return (
    <g transform={`translate(${x} ${y})`} stroke={color} {...STROKE}>
      {PATHS[name]}
    </g>
  );
}

// In HTML
export function Icon({ name, color = "#3D5249", className = "" }) {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className={`mt-0.5 flex-none ${className}`} stroke={color} {...STROKE}>
      {PATHS[name]}
    </svg>
  );
}
