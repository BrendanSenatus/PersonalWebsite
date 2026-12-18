import Image from "next/image";
import Seo from "../../components/Seo";
import { ArrowLink, Label } from "../../components/ui";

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

function H2({ id, children }) {
  return (
    <h2 id={id} className="font-serif text-[clamp(28px,3.4vw,36px)] font-medium leading-tight">
      {children}
    </h2>
  );
}

function C({ children }) {
  return <code className="font-mono text-[0.9em] [overflow-wrap:anywhere]">{children}</code>;
}

export default function HomeLab() {
  return (
    <>
      <Seo
        title="Cloud security home lab"
        description="A security monitoring home lab by Brendan Senatus: Suricata IDS alerts and Linux sign-in logs shipped by Filebeat into Elasticsearch and Kibana, with custom Kibana visualizations."
        path="/projects/home-lab"
      />
      <div className="wrap">
        <article>
          <header className="pt-14">
            <ArrowLink href="/projects" back>All projects</ArrowLink>
            <Label className="mt-6">Personal project · 2025</Label>
            <h1 className="mt-3 max-w-[900px] font-serif text-[clamp(38px,5vw,56px)] font-medium leading-[1.08]">
              Cloud security home lab: network and host events in one place
            </h1>
            <dl className="mt-8 flex flex-wrap gap-x-12 gap-y-4 text-[15px]">
              <div className="flex-[1_1_180px]">
                <dt className="font-mono text-[13px] text-muted">Role</dt>
                <dd className="mt-1">Built and configured it</dd>
              </div>
              <div className="flex-[1_1_180px]">
                <dt className="font-mono text-[13px] text-muted">Stack</dt>
                <dd className="mt-1">Suricata · Filebeat · Elastic Agent · Elasticsearch · Kibana</dd>
              </div>
              <div className="flex-[1_1_180px]">
                <dt className="font-mono text-[13px] text-muted">Built on</dt>
                <dd className="mt-1">VMware Fusion: Ubuntu Server and Kali Linux VMs</dd>
              </div>
              <div className="flex-[1_1_180px]">
                <dt className="font-mono text-[13px] text-muted">Tested with</dt>
                <dd className="mt-1">Controlled IDS triggers and local failed SSH logins</dd>
              </div>
            </dl>
          </header>

          <section aria-labelledby="short" className="mt-12 border-t border-rule pt-8">
            <Label as="h2" className="mb-2">
              <span id="short">The short version</span>
            </Label>
            <p className="max-w-[780px] font-serif text-[22px] leading-[1.55]">
              Security teams watch two kinds of signals: what happens on a machine, and what crosses the network. I set
              up a lab that collects both in one searchable place. Suricata watches network traffic and flags known
              attack patterns, Filebeat ships those alerts along with the server&apos;s sign-in logs to Elasticsearch,
              and Kibana shows them. I tested it with controlled triggers, not live attacks.
            </p>
          </section>

          <section aria-labelledby="architecture" className="mt-20">
            <H2 id="architecture">How the data flows</H2>
            <p className="mt-3 max-w-[720px] text-ink-2">
              Two separate telemetry paths end in the same place. Standalone Filebeat handles both.
            </p>
            <div className="mt-6 max-w-[900px] space-y-6 border border-ink p-6">
              {paths.map((p) => (
                <div key={p.name}>
                  <Label as="h3" className="mb-2">
                    {p.name}
                  </Label>
                  <Chain steps={p.steps} />
                </div>
              ))}
              <div className="border-t border-rule pt-6">
                <Label as="h3" className="mb-2">
                  Management, separate from both paths
                </Label>
                <Chain steps={management} dashed />
                <p className="mt-3 text-[15px] text-ink-2">
                  Elastic Agent, enrolled in Fleet, ran alongside for centralized management and system telemetry.
                </p>
              </div>
            </div>
          </section>

          <section aria-labelledby="built" className="mt-20">
            <H2 id="built">What I built</H2>
            <ul className="mt-5 max-w-[760px] list-disc space-y-2 pl-6 marker:text-muted">
              <li>
                Suricata IDS on the Ubuntu server, writing alerts to <C>eve.json</C>
              </li>
              <li>
                Standalone Filebeat collecting <C>eve.json</C> and <C>auth.log</C> and shipping both to Elasticsearch
              </li>
              <li>Elasticsearch and Kibana for storage and search, with Elastic Agent enrolled in Fleet</li>
              <li>
                Two custom Kibana visualizations: &ldquo;SSH Brute Force Attempts by Host&rdquo;, which I added to
                Filebeat&apos;s built-in SSH dashboard, and &ldquo;Failed SSH Logins by Host&rdquo;
              </li>
            </ul>
          </section>

          <section aria-labelledby="testing" className="mt-20">
            <H2 id="testing">How I tested it</H2>
            <ul className="mt-5 max-w-[760px] list-disc space-y-3 pl-6 marker:text-muted">
              <li>
                <b className="font-semibold">Network alerts:</b> <C>curl http://testmynids.org/uid/index.html</C>, a
                harmless request built to trip a known IDS signature. Suricata raised SID 2100498, &ldquo;GPL
                ATTACK_RESPONSE id check returned root.&rdquo; Ordinary package-manager traffic also matched SID
                2013504, an informational APT user-agent signature.
              </li>
              <li>
                <b className="font-semibold">Sign-in logs:</b> failed SSH logins against the server itself (localhost)
                with a test username.
              </li>
            </ul>
            <div className="mt-10 space-y-10">
              <figure>
                <div className="border border-ink">
                  <Image
                    src="/home-lab/elk-monitoring.png"
                    alt="Kibana Discover filtered to event_type alert, showing 8 Suricata alerts on May 13, 2025."
                    width={2940}
                    height={1669}
                    sizes="(min-width: 1120px) 1024px, 100vw"
                    className="h-auto w-full"
                  />
                </div>
                <figcaption className="mt-3 max-w-[760px] text-[15px] text-ink-2">
                  Kibana Discover filtered to <C>event_type:&quot;alert&quot;</C>: eight Suricata alerts on May 13,
                  2025, including both test signatures.
                </figcaption>
              </figure>
              <figure>
                <div className="border border-ink">
                  <Image
                    src="/home-lab/ssh-login-attempts.png"
                    alt="Kibana SSH dashboard showing login attempts over time, brute force attempts by host, targeted usernames and a map of source locations."
                    width={2940}
                    height={1382}
                    sizes="(min-width: 1120px) 1024px, 100vw"
                    className="h-auto w-full"
                  />
                </div>
                <figcaption className="mt-3 max-w-[760px] text-[15px] text-ink-2">
                  Filebeat&apos;s built-in SSH dashboard, extended with my own panel, &ldquo;SSH Brute Force Attempts by
                  Host&rdquo;. The data comes from local test logins, which is why every attempt is from 127.0.0.1.
                </figcaption>
              </figure>
            </div>
          </section>

          <section aria-labelledby="wrong" className="mt-20">
            <H2 id="wrong">What went wrong: Suricata alerts that didn&apos;t show up in Kibana</H2>
            <p className="mt-3 max-w-[720px] text-ink-2">
              Suricata was raising alerts, but Kibana showed nothing. Instead of assuming the detector was broken, I
              worked through the pipeline one stage at a time:
            </p>
            <ol className="mt-5 max-w-[760px] list-decimal space-y-3 pl-6 marker:font-mono marker:text-muted">
              <li>
                <b className="font-semibold">Sensor.</b>{" "}
                <C>jq &apos;select(.event_type == &quot;alert&quot;)&apos; /var/log/suricata/eve.json</C> showed the
                alerts were being written.
              </li>
              <li>
                <b className="font-semibold">Connection.</b> <C>filebeat test output</C> confirmed Filebeat could reach
                Elasticsearch.
              </li>
              <li>
                <b className="font-semibold">Shipper.</b> Running Filebeat in the foreground to watch its inputs failed
                with &ldquo;data path already locked by another beat.&rdquo; The Filebeat service already held the data
                directory. Killing the process didn&apos;t help, because systemd restarted it right away: a managed service
                has to be stopped, not killed. Once the lock was free, Filebeat started harvesting both{" "}
                <C>auth.log</C> and <C>eve.json</C> and connected to Elasticsearch.
              </li>
              <li>
                <b className="font-semibold">Search.</b> Kibana defaulted to the <C>logs-*</C> index pattern, while
                standalone Filebeat writes <C>filebeat-*</C> indices. Searching <C>filebeat-*</C> showed the alerts.
              </li>
            </ol>
            <p className="mt-6 max-w-[760px] text-ink-2">
              The alerts appeared in Kibana (screenshot above). I never isolated a single root cause. What I took away is
              the method:
            </p>
            <p className="mt-4 max-w-[760px] font-serif text-[21px] leading-[1.5]">
              When detections go missing, find the stage where the signal stops before deciding what&apos;s broken.
            </p>
          </section>

          <section aria-labelledby="disk" className="mt-20">
            <H2 id="disk">Another one: Elasticsearch ran out of room</H2>
            <p className="mt-3 max-w-[760px] text-ink-2">
              The server&apos;s disk filled up: 93% of 9.8 GB was in use when I checked, and Kibana had stopped working.
              Elasticsearch protects itself as a disk nears full; by default it makes indices read-only at 95%. I
              didn&apos;t capture an error confirming that&apos;s what happened, but after I cleaned up storage and
              recovered the services, Elasticsearch came back. In a real deployment
              that&apos;s a log retention problem: storage has to be planned and monitored, or the monitoring itself goes
              down.
            </p>
          </section>

          <section aria-labelledby="limits" className="mt-20">
            <H2 id="limits">Known limitations</H2>
            <ul className="mt-5 max-w-[760px] list-disc space-y-2 pl-6 marker:text-muted">
              <li>Filebeat talked to Elasticsearch over plain HTTP; TLS was turned off in the lab.</li>
              <li>
                The configuration uses Filebeat&apos;s deprecated <C>log</C> input; it should move to{" "}
                <C>filestream</C>.
              </li>
              <li>
                Elastic Agent and standalone Filebeat ran side by side. I didn&apos;t check whether both collected the
                same sign-in events.
              </li>
              <li>All test data was generated locally; the lab never saw real attack traffic.</li>
            </ul>
          </section>

          <div className="mt-16">
            <ArrowLink href="https://github.com/BrendanSenatus/Cloud-Security-Home-Lab" external>
              Configuration and dashboard exports on GitHub
            </ArrowLink>
          </div>
        </article>
      </div>
    </>
  );
}
