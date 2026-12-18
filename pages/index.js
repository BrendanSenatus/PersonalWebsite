import Image from "next/image";
import Seo from "../components/Seo";
import StormLifecycle from "../components/StormLifecycle";
import { ArrowLink, ButtonLink, Label, SectionHeading } from "../components/ui";
import { projects, site } from "../data/site";

const credentials = [
  { value: "Centene", detail: "Cloud & AI Security Incident Response internship, 2026" },
  { value: "~3 hrs → ~10 min", detail: "Azure lab setup time, after automating it", metric: true },
  { value: "Security+", detail: "CompTIA certified" },
  { value: "May 2027", detail: "B.S. Cybersecurity, Kennesaw State" },
];

const experience = [
  { org: "Centene", role: "Cloud & AI Security Incident Response Analyst Intern", dates: "May–Aug 2026" },
  { org: "Handshake AI Fellowship", role: "AI Trainer & Reviewer, AI safety and security", dates: "Jun–Oct 2026" },
  {
    org: "Kennesaw State University",
    role: "First-Year Researcher, adversarial attacks on AI in healthcare",
    dates: "2023–2024",
  },
  { org: "Kennesaw Society of Black Computing Professionals", role: "Event Coordinator", dates: "2024–2025" },
];

const principles = [
  {
    title: "Verify from the attacker's side",
    text: "My first external scan of STORM came back with all 1,000 scanned ports filtered, even though its network rule allowed all inbound traffic. The security group had never been attached to the subnet. I check that a control is enforced, not just configured.",
  },
  {
    title: "Keep a person behind destructive changes",
    text: "In STORM, containment and teardown run through the pipeline, but only after I trigger them. Automation does the work consistently; a person decides when it happens.",
  },
  {
    title: "Find where the signal stops",
    text: "When my home lab's IDS alerts weren't showing up in Kibana, I checked each stage in turn: the sensor's raw alerts, the log shipper, its connection to Elasticsearch, and the index Kibana was searching.",
  },
  {
    title: "Scope access like it will be misused",
    text: "Reviewing AI agents' actions in the Handshake AI Fellowship, the most common root cause of unsafe behavior was over-scoped permissions on cloud resources, the same lesson STORM's pipeline taught me. Least privilege applies to agents as much as to people.",
  },
];

export default function Home() {
  const [storm, ...moreProjects] = projects;

  return (
    <>
      <Seo />
      <div className="wrap">
        {/* Hero */}
        <section aria-labelledby="hero-name" className="flex flex-wrap items-center gap-x-16 gap-y-12 pb-[72px] pt-14 sm:pt-20">
          <div className="min-w-0 flex-[1_1_520px]">
            <h1
              id="hero-name"
              className="font-serif text-[clamp(56px,8vw,104px)] font-medium leading-[0.98] tracking-[-0.025em]"
            >
              Brendan Senatus
            </h1>
            <p className="mt-[18px] font-serif text-[30px] italic leading-snug text-ink-2">
              Cloud security &amp; incident response
            </p>
            <p className="mt-6 max-w-[600px] text-[19px] text-ink-2">
              I build and validate cloud security controls through infrastructure automation, threat detection and
              incident-response testing. Previously a Cloud &amp; AI Security Incident Response Analyst Intern at
              Centene.
            </p>
            <p className="mt-6 font-mono text-sm text-muted">
              Kennesaw State University · B.S.&nbsp;Cybersecurity, May&nbsp;2027 · CompTIA&nbsp;Security+
            </p>
            <p className="mt-4 flex max-w-[600px] items-baseline gap-2.5 text-base">
              <span aria-hidden="true" className="h-2 w-2 flex-none bg-signal" />
              <span>{site.availability}</span>
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/projects">View projects</ButtonLink>
              <ButtonLink href={site.resume} variant="secondary" download>
                Download résumé
              </ButtonLink>
              <ButtonLink href={site.linkedin} variant="secondary" external>
                LinkedIn
              </ButtonLink>
            </div>
          </div>
          <div className="w-full max-w-[340px] flex-[0_1_340px]">
            <div className="relative aspect-[4/5] border border-ink">
              <Image
                src="/brendan-tight.jpg"
                alt="Portrait of Brendan Senatus"
                fill
                priority
                sizes="340px"
                className="object-cover object-[50%_18%]"
              />
            </div>
          </div>
        </section>

        {/* Credentials */}
        <section aria-label="At a glance" className="flex flex-wrap gap-x-8 border-b border-t border-b-rule border-t-ink">
          {credentials.map((c) => (
            <div key={c.value} className="flex-[1_1_200px] py-[26px]">
              <p
                className={
                  c.metric
                    ? "whitespace-nowrap font-mono text-[22px] leading-[1.55] text-signal"
                    : "font-serif text-[28px] font-medium leading-snug"
                }
              >
                {c.value}
              </p>
              <p className="mt-1 text-[15px] leading-normal text-muted">{c.detail}</p>
            </div>
          ))}
        </section>

        {/* Featured project */}
        <section aria-labelledby="featured-title" className="pt-24">
          <Label className="mb-3">Featured project · Centene internship, summer 2026</Label>
          <h2
            id="featured-title"
            className="max-w-[880px] font-serif text-[clamp(32px,4vw,46px)] font-medium leading-[1.12]"
          >
            {storm.title}
          </h2>
          <p className="mt-7 max-w-[780px] font-serif text-[21px] leading-[1.55]">
            Security teams rehearse incident response in test environments. Building one by hand took about three
            hours. I automated the setup with Terraform and GitLab CI/CD, cutting it to about ten minutes. Containment
            runs through the same pipeline: I change two settings in code, approve the run, and it blocks new
            inbound connections and disables the user account treated as compromised.
          </p>
          <div className="mt-10">
            <StormLifecycle />
          </div>
          <dl className="mt-7 flex flex-wrap gap-x-12 gap-y-4 text-[15px]">
            <div className="flex-[1_1_200px]">
              <dt className="font-mono text-[13px] text-muted">Role</dt>
              <dd className="mt-1">Designed and built it</dd>
            </div>
            <div className="flex-[1_1_200px]">
              <dt className="font-mono text-[13px] text-muted">Measured result</dt>
              <dd className="mt-1">Setup time cut from ~3 hours to ~10 minutes</dd>
            </div>
            <div className="flex-[1_1_200px]">
              <dt className="font-mono text-[13px] text-muted">Verified with</dt>
              <dd className="mt-1">External nmap scans and the Microsoft Entra portal</dd>
            </div>
          </dl>
          <div className="mt-4">
            <ArrowLink href={storm.href}>Read the full walkthrough</ArrowLink>
          </div>
        </section>

        {/* Experience preview */}
        <section aria-labelledby="experience-title" className="pt-24">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <SectionHeading id="experience-title">Experience</SectionHeading>
            <ArrowLink href="/experience">Full experience</ArrowLink>
          </div>
          <ul>
            {experience.map((e, i) => (
              <li
                key={e.org}
                className={`flex flex-wrap justify-between gap-x-6 gap-y-1 py-[18px] ${
                  i === 0 ? "border-t border-ink" : "border-t border-rule"
                } ${i === experience.length - 1 ? "border-b border-b-rule" : ""}`}
              >
                <span>
                  <b className="font-semibold">{e.org}</b>
                  <span className="text-ink-2"> · {e.role}</span>
                </span>
                <span className="font-mono text-sm text-muted">{e.dates}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* More projects */}
        <section aria-labelledby="more-title" className="pt-24">
          <SectionHeading id="more-title" className="mb-6">
            More projects
          </SectionHeading>
          <div className="grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {moreProjects.map((p) => (
              <article key={p.slug} className="border-t border-ink pt-5">
                <Label>{p.context}</Label>
                <h3 className="mt-2 font-serif text-[28px] font-medium leading-tight">{p.title}</h3>
                <p className="mt-3 text-ink-2">{p.summary}</p>
                {p.credit && <p className="mt-2 text-[15px] text-muted">{p.credit}</p>}
                <Label className="mt-3">{p.stack}</Label>
                <div className="mt-1">
                  <ArrowLink href={p.href} external={p.external}>
                    {p.external ? "View on GitHub" : "Read more"}
                  </ArrowLink>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* How I approach security */}
        <section aria-labelledby="approach-title" className="pt-24">
          <SectionHeading id="approach-title" className="mb-6">
            How I approach security
          </SectionHeading>
          <div className="grid gap-x-10 gap-y-8 md:grid-cols-2">
            {principles.map((p) => (
              <div key={p.title} className="border-t border-ink pt-5">
                <h3 className="font-serif text-[22px] font-semibold leading-snug">{p.title}</h3>
                <p className="mt-2.5 text-base text-ink-2">{p.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section aria-labelledby="contact-title" className="mt-24 border-t-2 border-ink pb-2 pt-14">
          <h2 id="contact-title" className="font-serif text-[clamp(36px,4.4vw,52px)] font-medium leading-[1.1]">
            Let&apos;s connect.
          </h2>
          <p className="mt-[18px] max-w-[620px] text-[19px] text-ink-2">
            I&apos;m graduating in May 2027 and looking for full-time roles in cloud security engineering and incident
            response.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={`mailto:${site.email}`}>Email me</ButtonLink>
            <ButtonLink href={site.linkedin} variant="secondary" external>
              LinkedIn
            </ButtonLink>
            <ButtonLink href={site.resume} variant="secondary" download>
              Download résumé
            </ButtonLink>
          </div>
        </section>
      </div>
    </>
  );
}
