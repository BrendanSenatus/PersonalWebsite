// Containment as two lanes through the same GitLab pipeline. Operator-initiated: see design.md accuracy rules.
// Desktop is drawn on a 1152 × 460 grid and scales with its column; phones get a vertical version.
const GREEN = "#1D6B4C";
const BRASS = "#8C6A1F";
const BRASS_TEXT = "#6E5214";
const INK = "#0F2620";
const INK2 = "#3D5249";
const MUTED = "#55675E";

const LABEL =
  "Containment as two lanes through the same GitLab pipeline. Network lane: storm_nsg_access changes from Allow to Deny. " +
  "Identity lane: storm_user_account_enabled changes from true to false. Each change goes through commit and push, then " +
  "validate and plan, which run automatically, then apply, which waits for my approval. The network result is checked " +
  "from outside with nmap, which reports the host seems down. The account is checked in the Entra admin center, which " +
  "shows Disabled.";

function T({ x, y, children, size = 14, weight = 400, fill = INK2, mono = false, anchor = "start" }) {
  return (
    <text
      x={x}
      y={y}
      fontSize={mono ? size - 1.5 : size}
      fontWeight={weight}
      fill={fill}
      textAnchor={anchor}
      className={mono ? "font-mono" : "font-sans"}
    >
      {children}
    </text>
  );
}

function Station({ x, y, color }) {
  return <circle cx={x} cy={y} r="7" fill="#FFFFFF" stroke={color} strokeWidth="4" />;
}

function Terminus({ x, y, color, r }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={color} />
      <circle cx={x} cy={y} r={r - 4} fill="#FFFFFF" />
      <circle cx={x} cy={y} r={Math.max(r - 8, 2)} fill={color} />
    </g>
  );
}

function Capsule({ x, y, manual, horizontal }) {
  const [w, h] = horizontal ? [43, 19] : [19, 43];
  return (
    <rect
      x={x - w / 2}
      y={y - h / 2}
      width={w}
      height={h}
      rx="9.5"
      fill={manual ? INK : "#FFFFFF"}
      stroke={INK}
      strokeWidth="3"
    />
  );
}

const lane = { fill: "none", strokeWidth: 4, strokeLinecap: "round", strokeLinejoin: "round" };

function Desktop() {
  const stops = [
    { x: 392, name: "Commit and push", notes: [] },
    { x: 510, name: "validate", notes: ["automatic"] },
    { x: 618, name: "plan", notes: ["automatic"] },
    { x: 740, name: "apply", notes: ["manual: waits for", "my approval"], manual: true },
  ];
  return (
    <svg role="img" aria-label={LABEL} viewBox="0 0 1152 460" className="hidden h-auto w-full lg:block">
      <path d="M28 84 H250 L330 214 H808 L888 84 H936" stroke={GREEN} {...lane} />
      <path d="M28 372 H250 L330 230 H808 L888 372 H936" stroke={BRASS} {...lane} />
      <Station x={28} y={84} color={GREEN} />
      <Station x={28} y={372} color={BRASS} />
      <Terminus x={940} y={84} color={GREEN} r={11} />
      <Terminus x={940} y={372} color={BRASS} r={11} />

      <T x={0} y={15} size={15} weight={700} fill={GREEN}>Network</T>
      <T x={0} y={36} mono>storm_nsg_access</T>
      <T x={0} y={56} mono>&quot;Allow&quot; → &quot;Deny&quot;</T>
      <T x={0} y={411} size={15} weight={700} fill={BRASS_TEXT}>Identity</T>
      <T x={0} y={432} mono>storm_user_account_enabled</T>
      <T x={0} y={452} mono>true → false</T>

      <T x={569} y={183} fill={MUTED} anchor="middle">The same GitLab pipeline</T>
      {stops.map((s) => (
        <g key={s.name}>
          <Capsule x={s.x} y={222} manual={s.manual} />
          <T x={s.x} y={273} weight={700} fill={INK} anchor="middle">{s.name}</T>
          {s.notes.map((n, i) => (
            <T key={n} x={s.x} y={293 + i * 20} anchor="middle">{n}</T>
          ))}
        </g>
      ))}

      <T x={966} y={69} weight={700} fill={INK}>Rule: Deny</T>
      <T x={966} y={89}>Checked from outside: nmap</T>
      <T x={966} y={109}>says “host seems down”</T>
      <T x={966} y={357} weight={700} fill={INK}>Account disabled</T>
      <T x={966} y={377}>Checked in the Entra admin</T>
      <T x={966} y={397}>center: “Disabled”</T>
    </svg>
  );
}

function Phone() {
  const stops = [
    { y: 190, name: "Commit and push", note: "" },
    { y: 250, name: "validate", note: "automatic" },
    { y: 306, name: "plan", note: "automatic" },
    { y: 372, name: "apply", note: "manual: waits for my approval", manual: true },
  ];
  return (
    <svg role="img" aria-label={LABEL} viewBox="0 0 350 600" className="h-auto w-full max-w-[420px] lg:hidden">
      <path d="M14 12 V452" stroke={GREEN} {...lane} />
      <path d="M34 96 V540" stroke={BRASS} {...lane} />
      <Station x={14} y={12} color={GREEN} />
      <Station x={34} y={96} color={BRASS} />

      <T x={64} y={15} size={15} weight={700} fill={GREEN}>Network</T>
      <T x={64} y={36} mono>storm_nsg_access</T>
      <T x={64} y={56} mono>&quot;Allow&quot; → &quot;Deny&quot;</T>
      <T x={64} y={99} size={15} weight={700} fill={BRASS_TEXT}>Identity</T>
      <T x={64} y={120} mono>storm_user_account_enabled</T>
      <T x={64} y={140} mono>true → false</T>

      {stops.map((s) => (
        <g key={s.name}>
          <Capsule x={24} y={s.y} manual={s.manual} horizontal />
          <text x={64} y={s.y + 5} fontSize="14" fill={INK2} className="font-sans">
            <tspan fontWeight="700" fill={INK}>
              {s.name}
            </tspan>
            {s.note && ` · ${s.note}`}
          </text>
        </g>
      ))}

      <Terminus x={14} y={452} color={GREEN} r={9} />
      <Terminus x={34} y={540} color={BRASS} r={9} />
      <T x={64} y={457} weight={700} fill={INK}>Rule: Deny</T>
      <T x={64} y={477}>Checked from outside: nmap says</T>
      <T x={64} y={497}>“host seems down”</T>
      <T x={64} y={545} weight={700} fill={INK}>Account disabled</T>
      <T x={64} y={565}>Checked in the Entra admin center:</T>
      <T x={64} y={585}>“Disabled”</T>
    </svg>
  );
}

export default function ContainmentDiagram() {
  return (
    <figure>
      <Desktop />
      <Phone />
      <figcaption className="cap mt-4 max-w-[760px] lg:mt-5">
        Each lane has its own check. The nmap scan says nothing about the account, and the Entra admin center says
        nothing about the network. I ran the two actions as separate changes, each with its own approval.
      </figcaption>
    </figure>
  );
}
