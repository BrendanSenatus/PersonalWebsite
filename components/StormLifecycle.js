// STORM's lifecycle as four steps. Containment is operator-initiated: see design.md accuracy rules.
const steps = [
  {
    name: "Deploy",
    text: "Terraform builds an Ubuntu VM, its network, Key Vault, SQL database and an Entra ID user",
    border: "border border-ink",
  },
  {
    name: "Expose",
    tag: "simulated",
    text: "An inbound rule opens the VM to the internet, and one user account is treated as compromised",
    border: "border border-dashed border-ink",
  },
  {
    name: "Contain",
    text: "I change two variables and approve the run: the rule flips to Deny and the account is disabled",
    border: "border-2 border-signal",
    accent: true,
  },
  {
    name: "Tear down",
    text: "The pipeline's destroy stage removes the environment when the exercise ends",
    border: "border border-ink",
  },
];

function Arrow() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-6 w-6 shrink-0 rotate-90 self-center fill-none stroke-muted stroke-[1.5] lg:rotate-0"
    >
      <path d="M4 12h15M14 7l5 5-5 5" />
    </svg>
  );
}

export default function StormLifecycle() {
  return (
    <figure className="border border-ink">
      <figcaption className="flex flex-wrap justify-between gap-x-4 gap-y-1 border-b border-rule px-5 py-3 font-mono text-[13px] text-muted">
        <span>STORM lifecycle</span>
        <span>Terraform · GitLab CI/CD · Azure</span>
      </figcaption>
      <ol className="flex flex-col gap-3 px-5 py-7 lg:flex-row lg:items-stretch">
        {steps.map((step, i) => (
          <li key={step.name} className="flex flex-col items-center gap-3 lg:flex-1 lg:flex-row lg:items-stretch">
            <div className={`w-full flex-1 px-4 pb-[18px] pt-4 ${step.border}`}>
              <p className={`font-serif text-[22px] font-semibold leading-snug ${step.accent ? "text-signal" : ""}`}>
                {step.name}
                {step.tag && (
                  <span className="ml-2 align-middle font-mono text-xs font-normal text-muted">{step.tag}</span>
                )}
              </p>
              <p className="mt-1.5 text-sm leading-normal text-ink-2">{step.text}</p>
            </div>
            {i < steps.length - 1 && <Arrow />}
          </li>
        ))}
      </ol>
      <p className="border-t border-rule px-5 py-3.5 text-[15px] text-ink-2">
        Validate and plan run on every push. Apply and destroy run only when I trigger them, so every change to the
        environment has a person behind it.
      </p>
    </figure>
  );
}
