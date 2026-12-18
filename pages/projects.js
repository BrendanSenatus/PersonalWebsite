import Seo from "../components/Seo";
import { ArrowLink, Eyebrow, Mark, Mono, Shot } from "../components/ui";
import { projects } from "../data/site";

function StormEvidence() {
  return (
    <div>
      <figure>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/storm/evidence/nmap-before-crop.png"
          alt="nmap before containment: host is up, 22/tcp open ssh. The lab's IP address is covered."
          width={750}
          height={171}
          loading="lazy"
          className="block h-auto w-full border border-rule"
        />
        <figcaption className="cap mt-1.5">
          Before containment, 13:20: <Mono nowrap>22/tcp open ssh</Mono>.
        </figcaption>
      </figure>
      <figure className="mt-3.5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/storm/evidence/nmap-after-crop.png"
          alt="nmap after containment: Host seems down, 0 hosts up."
          width={750}
          height={116}
          loading="lazy"
          className="block h-auto w-full border border-rule"
        />
        <figcaption className="cap mt-1.5">
          After containment, 16:36: “Host seems down.” The same external scan, 29 June 2026. Cropped; the lab&apos;s IP
          is covered.
        </figcaption>
      </figure>
    </div>
  );
}

function BlastRadiusEvidence() {
  const status = [
    {
      kind: "verified",
      name: "Done",
      text: "Phase 0: the FastAPI service on k3s runs non-root, read-only, with no capabilities and a seccomp profile. Falco alerts Discord on a shell in the pod.",
    },
    { kind: "observed", name: "Started", text: "Phase 1, beginning with a dedicated service account." },
    { kind: "untested", name: "Planned", text: "RBAC, network policy, Kyverno, CI scanning, an automated responder and AWS." },
  ];
  return (
    <div>
      <p className="d text-[40px] leading-[42px] lg:text-[44px] lg:leading-[46px]">53.85%</p>
      <p className="cap mt-1">
        Initial Kubescape baseline from my audit against NSA and CISA hardening guidance, covering 24 of 26 controls
        across 35 resources.
      </p>
      <ul className="mt-3.5">
        {status.map((s) => (
          <li key={s.name} className="flex gap-2.5 border-t border-rule py-2.5">
            <span className="pt-[3px]">
              <Mark kind={s.kind} size={15} />
            </span>
            <p className="text-[14.5px] leading-[21px] text-ink-2">
              <b className="font-bold text-ink">{s.name}.</b> {s.text}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function HomeLabEvidence() {
  return (
    <figure>
      <Shot
        src="/home-lab/elk-alerts-crop.png"
        width={2040}
        height={694}
        maxWidth={1020}
        phone={{ src: "/home-lab/elk-alerts-crop-phone.png", width: 700, height: 200 }}
        alt="Kibana Discover on the filebeat-* index pattern, filtered to event_type alert: 8 hits on May 13, 2025. The first alert shows alert.signature GPL ATTACK_RESPONSE id check returned root, signature ID 2,100,498."
      />
      <figcaption className="cap mt-2 max-w-[760px]">
        Kibana Discover on <Mono nowrap>filebeat-*</Mono>, filtered to <Mono nowrap>event_type:&quot;alert&quot;</Mono>:
        eight Suricata alerts on May 13, 2025. The first is SID 2100498, “GPL ATTACK_RESPONSE id check returned root.”
        Cropped.{" "}
        <a href="/home-lab/elk-monitoring.png" className="inline-flex min-h-[44px] items-center underline sm:min-h-0">
          Open the full screenshot
        </a>
      </figcaption>
    </figure>
  );
}

const evidenceFor = {
  storm: { Component: StormEvidence },
  "blast-radius": { Component: BlastRadiusEvidence },
  "home-lab": { Component: HomeLabEvidence, wide: true },
};

export default function Projects() {
  return (
    <>
      <Seo
        title="Projects"
        description="Cloud security projects by Brendan Senatus: an automated Azure incident-response test environment built during his Centene internship, BLAST RADIUS, a Kubernetes security lab, a security monitoring home lab, and a Microsoft Sentinel lab."
        path="/projects"
      />

      <section aria-labelledby="page-title" className="bg-field text-on-field">
        <div className="wrap pb-10 pt-7 lg:pb-16 lg:pt-14">
          <h1 id="page-title" className="d text-[42px] leading-[46px] tracking-[-0.02em] lg:text-[64px] lg:leading-[66px]">
            Projects
          </h1>
          <p className="mt-3.5 max-w-[640px] text-[17px] leading-[26px] text-on-field-2 lg:text-[20px] lg:leading-[30px]">
            Cloud security work from my Centene internship and personal labs, with technical walkthroughs, screenshots and
            source repositories where available.
          </p>
        </div>
      </section>

      <div className="wrap pb-24 pt-2 lg:pb-32 lg:pt-14">
        <ul>
          {projects.map((p, i) => {
            const ev = evidenceFor[p.slug];
            const Evidence = ev?.Component;
            return (
              <li
                key={p.slug}
                className={`${i === 0 ? "border-t-2 border-ink" : "border-t border-rule"} pb-[30px] pt-[22px] lg:pb-11 lg:pt-9 ${
                  Evidence && !ev.wide ? "lg:grid lg:grid-cols-[minmax(0,1fr)_448px] lg:gap-[72px]" : ""
                }`}
              >
                <div className="max-w-[760px]">
                  <Eyebrow className="!text-[14px]">{p.context}</Eyebrow>
                  <h2 className="d mt-2 text-[25px] leading-[30px] lg:text-[34px] lg:leading-[39px]">{p.title}</h2>
                  {/* The featured project leads with ownership; other credits follow the summary */}
                  {p.credit && i === 0 && (
                    <p className="mt-2.5 text-[15px] font-semibold leading-[22px] text-ink">{p.credit}</p>
                  )}
                  <p className="mt-3 text-[17px] leading-[27px] text-ink-2 lg:text-[18px] lg:leading-[29px]">{p.summary}</p>
                  {p.credit && i !== 0 && <p className="mt-2 text-[15px] leading-[22px] text-muted">{p.credit}</p>}
                  <p className="mt-3 text-[14px] leading-5 text-muted">{p.stack}</p>
                  <ArrowLink href={p.href} external={p.external} className="text-[16px]">
                    {p.external ? "View on GitHub" : "Read the walkthrough"}
                  </ArrowLink>
                </div>
                {Evidence && (
                  <div className={ev.wide ? "mt-5 lg:mt-6" : "mt-[18px] lg:mt-0 lg:pt-1"}>
                    <Evidence />
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
