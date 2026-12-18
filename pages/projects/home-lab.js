import Image from "next/image";
import Seo from "../../components/Seo";
import { ArrowLink, BackLink, Bullets, Eyebrow, H2, Mono } from "../../components/ui";

const paths = [
  {
    name: "Host sign-in logs",
    steps: ["Ubuntu server", "auth.log", "Filebeat", "Elasticsearch", "Kibana"],
  },
  {
    name: "Network intrusion alerts",
    steps: ["Network traffic", "Suricata IDS", "eve.json", "Filebeat", "Elasticsearch", "Kibana"],
  },
];

const management = ["Fleet", "Elastic Agent", "System integration"];

function Chain({ steps, dashed = false }) {
  return (
    <ol className="flex flex-wrap items-center gap-x-2 gap-y-2">
      {steps.map((s, i) => (
        <li key={`${s}-${i}`} className="flex items-center gap-x-2">
          <span
            className={`inline-block px-3 py-1.5 font-mono text-[14px] ${
              dashed ? "border border-dashed border-muted text-ink-2" : "border border-ink"
            }`}
          >
            {s}
          </span>
          {i < steps.length - 1 && (
            <span aria-hidden="true" className="text-muted">
              →
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}

function Section({ id, title, children }) {
  return (
    <section aria-labelledby={id} className="pt-[72px] lg:pt-28">
      <H2 id={id} className="max-w-[900px]">
        {title}
      </H2>
      {children}
    </section>
  );
}

const body = "text-[17px] leading-[27px] text-ink-2 lg:text-[18px] lg:leading-[29px]";

export default function HomeLab() {
  return (
    <>
      <Seo
        title="Cloud security home lab"
        description="A security monitoring home lab by Brendan Senatus: Suricata IDS alerts and Linux sign-in logs shipped by Filebeat into Elasticsearch and Kibana, with custom Kibana visualizations."
        path="/projects/home-lab"
      />

      <section aria-labelledby="page-title" className="bg-field text-on-field">
        <div className="wrap pb-9 pt-2 lg:pb-14 lg:pt-6">
          <BackLink href="/projects">All projects</BackLink>
          <Eyebrow className="mt-3.5 lg:mt-5">Personal project · 2025</Eyebrow>
          <h1
            id="page-title"
            className="d mt-2.5 max-w-[900px] text-[36px] leading-10 tracking-[-0.018em] lg:text-[60px] lg:leading-[64px]"
          >
            Cloud security home lab: network and host events in one place
          </h1>
          <dl className="mt-6 lg:mt-10 lg:grid lg:grid-cols-4 lg:gap-8">
            {[
              ["Role", "Built and configured it"],
              ["Stack", "Suricata · Filebeat · Elastic Agent · Elasticsearch · Kibana"],
              ["Built on", "VMware Fusion: Ubuntu Server and Kali Linux VMs"],
              ["Tested with", "Controlled IDS triggers and local failed SSH logins"],
            ].map(([term, detail]) => (
              <div key={term} className="border-t border-on-field/20 py-3 lg:pb-0 lg:pt-3.5">
                <dt className="text-[14px] font-semibold leading-5 text-brass">{term}</dt>
                <dd className="mt-0.5 text-[15px] leading-[22px] text-on-field lg:mt-1 lg:text-[15.5px] lg:leading-[23px]">
                  {detail}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className="wrap pb-24 lg:pb-32">
        <article>
          <section aria-labelledby="short" className="pt-10 lg:pt-[72px]">
            <h2 id="short" className="eb">
              The short version
            </h2>
            <p className="mt-2.5 max-w-[820px] text-[20px] leading-[31px] lg:text-[24px] lg:leading-[37px]">
              Security teams watch two kinds of signals: what happens on a machine, and what crosses the network. I set up
              a lab that collects both in one searchable place. Suricata watches network traffic and flags known attack
              patterns, Filebeat ships those alerts along with the server&apos;s sign-in logs to Elasticsearch, and Kibana
              shows them. I tested it with controlled triggers, not live attacks.
            </p>
          </section>

          <Section id="architecture" title="How the data flows">
            <p className={`mt-3.5 max-w-[760px] ${body}`}>
              Two separate telemetry paths end in the same place. Standalone Filebeat handles both.
            </p>
            <div className="mt-6 max-w-[900px] space-y-6 border-y-2 border-ink py-6">
              {paths.map((p) => (
                <div key={p.name}>
                  <h3 className="eb mb-2.5">{p.name}</h3>
                  <Chain steps={p.steps} />
                </div>
              ))}
              <div className="border-t border-rule pt-6">
                <h3 className="eb mb-2.5">Management, separate from both paths</h3>
                <Chain steps={management} dashed />
                <p className="mt-3 text-[15px] leading-[23px] text-ink-2">
                  Elastic Agent, enrolled in Fleet, ran alongside for centralized management and system telemetry.
                </p>
              </div>
            </div>
          </Section>

          <Section id="built" title="What I built">
            <Bullets
              className={`mt-5 max-w-[760px] ${body}`}
              items={[
                <>
                  Suricata IDS on the Ubuntu server, writing alerts to <Mono nowrap>eve.json</Mono>
                </>,
                <>
                  Standalone Filebeat collecting <Mono nowrap>eve.json</Mono> and <Mono nowrap>auth.log</Mono> and shipping
                  both to Elasticsearch
                </>,
                "Elasticsearch and Kibana for storage and search, with Elastic Agent enrolled in Fleet",
                <>
                  Two custom Kibana visualizations: &ldquo;SSH Brute Force Attempts by Host&rdquo;, which I added to
                  Filebeat&apos;s built-in SSH dashboard, and &ldquo;Failed SSH Logins by Host&rdquo;
                </>,
              ]}
            />
          </Section>

          <Section id="testing" title="How I tested it">
            <Bullets
              className={`mt-5 max-w-[760px] ${body}`}
              items={[
                <>
                  <b className="font-bold text-ink">Network alerts:</b>{" "}
                  <Mono>curl http://testmynids.org/uid/index.html</Mono>, a harmless request built to trip a known IDS
                  signature. Suricata raised SID 2100498, &ldquo;GPL ATTACK_RESPONSE id check returned root.&rdquo;
                  Ordinary package-manager traffic also matched SID 2013504, an informational APT user-agent signature.
                </>,
                <>
                  <b className="font-bold text-ink">Sign-in logs:</b> failed SSH logins against the server itself
                  (localhost) with a test username.
                </>,
              ]}
            />
            <div className="mt-10 space-y-10">
              <figure>
                <Image
                  src="/home-lab/elk-monitoring.png"
                  alt="Kibana Discover filtered to event_type alert, showing 8 Suricata alerts on May 13, 2025."
                  width={2940}
                  height={1669}
                  sizes="(min-width: 1280px) 1152px, 100vw"
                  className="h-auto w-full border border-rule"
                />
                <figcaption className="cap mt-2 max-w-[760px]">
                  Kibana Discover filtered to <Mono nowrap>event_type:&quot;alert&quot;</Mono>: eight Suricata alerts on
                  May 13, 2025, including both test signatures.
                </figcaption>
              </figure>
              <figure>
                <Image
                  src="/home-lab/ssh-login-attempts.png"
                  alt="Kibana SSH dashboard showing login attempts over time, brute force attempts by host, targeted usernames and a map of source locations."
                  width={2940}
                  height={1382}
                  sizes="(min-width: 1280px) 1152px, 100vw"
                  className="h-auto w-full border border-rule"
                />
                <figcaption className="cap mt-2 max-w-[760px]">
                  Filebeat&apos;s built-in SSH dashboard, extended with my own panel, &ldquo;SSH Brute Force Attempts by
                  Host&rdquo;. The data comes from local test logins, which is why every attempt is from 127.0.0.1.
                </figcaption>
              </figure>
            </div>
          </Section>

          <Section id="wrong" title="What went wrong: Suricata alerts that didn't show up in Kibana">
            <p className={`mt-3.5 max-w-[760px] ${body}`}>
              Suricata was raising alerts, but Kibana showed nothing. Instead of assuming the detector was broken, I worked
              through the pipeline one stage at a time:
            </p>
            <ol className={`mt-5 max-w-[760px] space-y-3 ${body}`}>
              {[
                [
                  "Sensor.",
                  <>
                    <Mono>jq &apos;select(.event_type == &quot;alert&quot;)&apos; /var/log/suricata/eve.json</Mono> showed
                    the alerts were being written.
                  </>,
                ],
                [
                  "Connection.",
                  <>
                    <Mono nowrap>filebeat test output</Mono> confirmed Filebeat could reach Elasticsearch.
                  </>,
                ],
                [
                  "Shipper.",
                  <>
                    Running Filebeat in the foreground to watch its inputs failed with &ldquo;data path already locked by
                    another beat.&rdquo; The Filebeat service already held the data directory. Killing the process
                    didn&apos;t help, because systemd restarted it right away: a managed service has to be stopped, not
                    killed. Once the lock was free, Filebeat started harvesting both <Mono nowrap>auth.log</Mono> and{" "}
                    <Mono nowrap>eve.json</Mono> and connected to Elasticsearch.
                  </>,
                ],
                [
                  "Search.",
                  <>
                    Kibana defaulted to the <Mono nowrap>logs-*</Mono> index pattern, while standalone Filebeat writes{" "}
                    <Mono nowrap>filebeat-*</Mono> indices. Searching <Mono nowrap>filebeat-*</Mono> showed the alerts.
                  </>,
                ],
              ].map(([label, text], i) => (
                <li key={label} className="flex gap-3.5">
                  <span aria-hidden="true" className="d w-[18px] flex-none text-brass-text">
                    {i + 1}
                  </span>
                  <span>
                    <b className="font-bold text-ink">{label}</b> {text}
                  </span>
                </li>
              ))}
            </ol>
            <p className={`mt-6 max-w-[760px] ${body}`}>
              The alerts appeared in Kibana (screenshot above). I never isolated a single root cause. What I took away is
              the method:
            </p>
            <p className="d-quote mt-4 max-w-[880px] text-[23px] leading-[30px] lg:text-[30px] lg:leading-10">
              When detections go missing, find the stage where the signal stops before deciding what&apos;s broken.
            </p>
          </Section>

          <Section id="disk" title="Another one: Elasticsearch ran out of room">
            <p className={`mt-3.5 max-w-[760px] ${body}`}>
              The server&apos;s disk filled up: 93% of 9.8 GB was in use when I checked, and Kibana had stopped working.
              Elasticsearch protects itself as a disk nears full; by default it makes indices read-only at 95%. I
              didn&apos;t capture an error confirming that&apos;s what happened, but after I cleaned up storage and
              recovered the services, Elasticsearch came back. In a real deployment that&apos;s a log retention problem:
              storage has to be planned and monitored, or the monitoring itself goes down.
            </p>
          </Section>

          <Section id="limits" title="Known limitations">
            <Bullets
              className={`mt-5 max-w-[760px] ${body}`}
              items={[
                "Filebeat talked to Elasticsearch over plain HTTP; TLS was turned off in the lab.",
                <>
                  The configuration uses Filebeat&apos;s deprecated <Mono nowrap>log</Mono> input; it should move to{" "}
                  <Mono nowrap>filestream</Mono>.
                </>,
                "Elastic Agent and standalone Filebeat ran side by side. I didn't check whether both collected the same sign-in events.",
                "All test data was generated locally; the lab never saw real attack traffic.",
              ]}
            />
          </Section>

          <div className="mt-14">
            <ArrowLink href="https://github.com/BrendanSenatus/Cloud-Security-Home-Lab" external className="text-[16px]">
              Configuration and dashboard exports on GitHub
            </ArrowLink>
          </div>
        </article>
      </div>
    </>
  );
}
