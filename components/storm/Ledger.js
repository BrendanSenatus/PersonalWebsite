import { Mark, Mono } from "../ui";

// What the evidence shows, what it doesn't settle, and what was never tested. See design.md accuracy rules.
const rows = [
  {
    kind: "verified",
    name: "Verified",
    items: [
      <>
        <b className="font-bold text-ink">Network.</b> The same external nmap scan found <Mono nowrap>22/tcp open ssh</Mono>{" "}
        before containment and no longer found the host after.
      </>,
      <>
        <b className="font-bold text-ink">Identity.</b> The Microsoft Entra admin center showed the test account Enabled
        before containment and Disabled after.
      </>,
    ],
  },
  {
    kind: "observed",
    name: "Observed",
    items: [
      "“Host seems down” fits the Deny rule, but a stopped VM looks the same. nmap itself says the host may be up and blocking its probes.",
    ],
  },
  {
    kind: "untested",
    name: "Untested",
    dashes: true,
    items: [
      "Whether the VM kept running after containment.",
      "Whether an SSH session that was already open survives the switch to Deny. The scan only tried new connections.",
      "A sign-in with the disabled account. I checked its status in Entra, not a rejected sign-in.",
      "Ending sessions that were already signed in. Disabling the account alone may leave them active, and I didn't build session revocation.",
    ],
  },
];

export default function Ledger() {
  return (
    <div>
      {rows.map((r) => (
        <div key={r.kind} className="border-t border-rule py-[18px] lg:flex lg:items-start lg:gap-6 lg:py-[22px]">
          <h4 className="flex items-center gap-2.5 text-[17px] font-bold leading-6 lg:w-[200px] lg:flex-none">
            <Mark kind={r.kind} size={18} />
            {r.name}
          </h4>
          <ul className="mt-2 flex-1 space-y-2.5 text-[16px] leading-[25px] text-ink-2 lg:mt-0">
            {r.items.map((item, i) => (
              <li key={i} className={r.dashes ? "relative pl-[18px]" : ""}>
                {r.dashes && (
                  <span aria-hidden="true" className="absolute left-0 top-0 text-muted">
                    –
                  </span>
                )}
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
      <div className="border-t border-rule pt-4">
        <p className="text-[16px] font-semibold leading-[25px]">
          The compromise is simulated, and containment is something I start. Nothing in the lab detects a compromise on
          its own.
        </p>
        <p className="cap mt-2">
          Verified: checked directly, before and after. Observed: seen, but it doesn&apos;t settle the question. Untested:
          not checked, or not built.
        </p>
      </div>
    </div>
  );
}
