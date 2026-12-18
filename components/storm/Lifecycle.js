// One run of the exercise, on a rail: horizontal on desktop, vertical on phones.
// Containment is operator-initiated and the compromise is simulated: see design.md accuracy rules.
const steps = [
  {
    num: "01",
    title: "Deploy",
    text: "I start the apply job, and Terraform builds the lab: network, Ubuntu VM, storage, Key Vault, SQL and Entra ID objects.",
  },
  {
    num: "02",
    title: "Expose",
    simulated: true,
    text: "The inbound rule is set to Allow and one Entra ID account is treated as compromised. From outside, nmap finds SSH open.",
  },
  {
    num: "03",
    title: "Contain",
    text: "For each action, I change one variable, push, and approve the apply job. The rule goes to Deny; the account is disabled.",
  },
  {
    num: "04",
    title: "Verify",
    text: "I check each side on its own: the same external nmap scan for the network, the Entra admin center for the account.",
  },
  {
    num: "05",
    title: "Tear down",
    text: "A manual destroy job removes the lab. It didn't always run clean; Key Vault now purges on destroy so its name can be reused.",
  },
];

function dotStyle(title) {
  if (title === "Contain") return "border-green bg-green";
  if (title === "Expose") return "border-dashed border-ink bg-white";
  return "border-ink bg-white";
}

export default function Lifecycle() {
  return (
    <div className="relative">
      <span aria-hidden="true" className="absolute inset-x-0 top-[7px] hidden h-0.5 bg-rule lg:block" />
      <ol className="relative lg:grid lg:grid-cols-5 lg:gap-x-7">
        {steps.map((s, i) => (
          <li key={s.title} className={`relative pl-10 lg:pl-0 lg:pt-[34px] ${i < steps.length - 1 ? "pb-[26px] lg:pb-0" : ""}`}>
            {i < steps.length - 1 && (
              <span aria-hidden="true" className="absolute bottom-[-2px] left-[7px] top-[18px] w-0.5 bg-rule lg:hidden" />
            )}
            <span
              aria-hidden="true"
              className={`absolute left-0 top-1 h-4 w-4 rounded-full border-2 lg:top-0 ${dotStyle(s.title)}`}
            />
            <p aria-hidden="true" className="d text-[15px] leading-[22px] text-brass-deep lg:text-[28px] lg:leading-[30px]">
              {s.num}
            </p>
            <h3 className={`d text-[22px] leading-7 lg:mt-1.5 lg:text-[24px] lg:leading-[30px] ${s.title === "Contain" ? "text-green" : ""}`}>
              {s.title}
            </h3>
            <p className="mt-1 text-[16px] leading-[25px] text-ink-2 lg:mt-2 lg:text-[15.5px] lg:leading-6">
              {s.simulated && <b className="font-bold text-ink">Simulated. </b>}
              {s.text}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
