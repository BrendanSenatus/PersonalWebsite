import Image from "next/image";
import Seo from "../components/Seo";
import { Arrow, ArrowLink, ButtonLink, Eyebrow, H2, Mono, Tilde } from "../components/ui";
import { irLab, projects, site } from "../data/site";

const experience = [
  { org: "Centene", role: "Cloud & AI Security Incident Response Analyst Intern", dates: "May–Aug 2026" },
  { org: "Handshake AI Fellowship", role: "AI Trainer & Reviewer, AI safety, security and coding", dates: "Jun–Oct 2026" },
  {
    org: "Kennesaw State University",
    role: "First-Year Researcher, adversarial attacks on AI in healthcare",
    dates: "2023–2024",
  },
  { org: "Kennesaw Society of Black Computing Professionals", role: "Event Coordinator", dates: "2024–2025" },
];

const principles = [
  {
    title: "Keep a person behind destructive changes",
    text: "In my incident-response lab, containment and teardown run through the pipeline, but only after I trigger them. Automation does the work consistently; a person decides when it happens.",
  },
  {
    title: "Find where the signal stops",
    text: "When my home lab's IDS alerts weren't showing up in Kibana, I checked each stage in turn: the sensor's raw alerts, the log shipper, its connection to Elasticsearch, and the index Kibana was searching.",
  },
  {
    title: "Scope access like it will be misused",
    text: "Reviewing AI agents' actions in the Handshake AI Fellowship, the most common root cause of unsafe behavior was over-scoped permissions on cloud resources, the same lesson my lab's pipeline taught me. Least privilege applies to agents as much as to people.",
  },
];

const credentials = [
  {
    term: "Centene",
    detail: (
      <>
        Cloud &amp; AI Security Incident Response Analyst Intern, <span className="whitespace-nowrap">May–Aug 2026</span>
      </>
    ),
  },
  {
    term: (
      <>
        <Tilde />
        10 min
      </>
    ),
    detail: (
      <>
        to set up my Azure incident-response lab after I automated it, as demonstrated. By hand it was estimated at{" "}
        <span className="whitespace-nowrap">~3 hrs</span>.
      </>
    ),
  },
  { term: "Security+", detail: "CompTIA certified" },
  { term: "May 2027", detail: "B.S. Cybersecurity, minor in Computer Science · Kennesaw State University" },
];

const beats = [
  {
    title: "The defect",
    text: "The network security group (NSG) had a rule allowing all inbound traffic, yet an external nmap scan showed all 1,000 scanned ports filtered. Reading back through the Terraform, I found the group had been created but never associated with the subnet or the network interface, so its rule applied to nothing. With no NSG attached, Azure blocks inbound traffic to a Standard public IP by default.",
  },
  {
    title: "The fix",
    text: (
      <>
        I added an <Mono>azurerm_subnet_network_security_group_association</Mono> resource and deployed it through the
        pipeline. The next external scan showed <Mono nowrap>22/tcp open ssh</Mono>: the exposure the exercise needs.
      </>
    ),
    shot: {
      src: "/storm/evidence/nmap-before-crop.png",
      width: 750,
      height: 171,
      alt: "nmap output: host is up, 22/tcp open ssh, OpenSSH 8.9p1 Ubuntu. The lab's IP address is covered.",
      caption: "Before containment, 29 June 2026, 13:20. Cropped; the lab's IP is covered.",
    },
  },
  {
    title: "The check",
    text: "After containment switched the rule to Deny, the same scan lost the host. That fits the rule, but a stopped VM looks the same, so I count it as observed, not proven.",
    shot: {
      src: "/storm/evidence/nmap-after-crop.png",
      width: 750,
      height: 116,
      alt: "nmap output: Note: Host seems down. 0 hosts up.",
      caption: "After containment, 16:36 the same day. Cropped.",
    },
  },
];

export default function Home() {
  const [storm, ...moreProjects] = projects;

  return (
    <>
      <Seo />

      {/* Hero */}
      <section aria-labelledby="hero-name" className="bg-field text-on-field">
        <div className="wrap lg:grid lg:grid-cols-[minmax(0,1fr)_clamp(300px,34vw,440px)] lg:gap-12">
          <div className="pb-9 pt-3.5 lg:pb-14 lg:pt-8">
            <div className="flex items-center gap-4 lg:block">
              <div className="relative h-[124px] w-[100px] flex-none lg:hidden">
                <Image
                  src="/brendan-tight.jpg"
                  alt="Portrait of Brendan Senatus"
                  fill
                  priority
                  sizes="100px"
                  className="object-cover object-[50%_18%]"
                />
              </div>
              <div className="flex min-w-0 flex-col lg:flex-col-reverse">
                <h1
                  id="hero-name"
                  className="d-name text-[42px] leading-[39px] lg:mt-2 lg:text-[clamp(72px,7.8vw,100px)] lg:leading-[0.96]"
                >
                  Brendan <br className="lg:hidden" />
                  Senatus
                </h1>
                <p className="eb mt-[9px] lg:mt-0 lg:text-[16px] lg:leading-[22px]">{site.specialization}</p>
              </div>
            </div>
            <p className="d-quote mt-5 text-[24px] leading-[30px] lg:text-[31px] lg:leading-[38px]">{site.statement}</p>
            <ArrowLink href="#story" className="text-[15px]">
              The network rule that applied to nothing
            </ArrowLink>
            <dl className="mt-[18px] grid grid-cols-[88px_minmax(0,1fr)] gap-x-3.5 gap-y-2.5 text-[14px] leading-5 text-on-field-2 lg:mt-[22px] lg:max-w-[664px] lg:grid-cols-[128px_minmax(0,1fr)] lg:gap-y-[9px] lg:text-[15px] lg:leading-[22px]">
              {credentials.map((c, i) => (
                <div key={i} className="contents">
                  <dt className="d-small text-[17px] font-[650] leading-[22px] text-brass lg:text-[19px]">{c.term}</dt>
                  <dd>{c.detail}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-[18px] text-[15px] leading-[22px] text-on-field">
              Looking for full-time roles in cloud security engineering and incident response.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
              <ButtonLink href="/projects" variant="light" className="px-0 sm:px-[22px]">
                See my work
              </ButtonLink>
              <ButtonLink href={site.resume} variant="light-outline" download className="px-0 sm:px-[22px]">
                Download résumé
              </ButtonLink>
              <div className="col-span-2 flex gap-5 sm:ml-2 sm:gap-6">
                <ArrowLink href={site.linkedin} external className="text-[15px] lg:text-[16px]">
                  LinkedIn
                </ArrowLink>
                <ArrowLink href={site.github} external className="text-[15px] lg:text-[16px]">
                  GitHub
                </ArrowLink>
              </div>
            </div>
          </div>
          <div className="relative hidden aspect-[440/616] self-end lg:block">
            <Image
              src="/brendan-tight.jpg"
              alt="Portrait of Brendan Senatus"
              fill
              priority
              sizes="(min-width: 1294px) 440px, 34vw"
              className="object-cover object-[50%_16%]"
            />
          </div>
        </div>
      </section>

      {/* Why I check from the outside */}
      <section id="story" aria-labelledby="story-title" className="wrap scroll-mt-6 pt-16 lg:pt-[104px]">
        <Eyebrow>Why I check from the outside</Eyebrow>
        <H2 id="story-title" className="mt-2.5">
          The vulnerable environment that wasn&apos;t
        </H2>
        <p className="mt-3.5 max-w-[780px] text-[19px] leading-[29px] text-ink-2 lg:text-[22px] lg:leading-[34px]">
          My incident-response lab needs an exposed target before there&apos;s anything to contain. My first deployment
          didn&apos;t have one, even though the code said it should.
        </p>
        <div className="mt-7 lg:mt-11 lg:grid lg:grid-cols-3 lg:gap-10">
          {beats.map((b) => (
            <div key={b.title} className="min-w-0 border-t-2 border-ink pb-7 pt-4 lg:pb-0 lg:pt-[18px]">
              <h3 className="d text-[21px] leading-[26px] lg:text-[23px] lg:leading-7">{b.title}</h3>
              <p className="mt-2 text-[15px] leading-[23px] text-ink-2 lg:mt-2.5 lg:text-[16px] lg:leading-[25px]">{b.text}</p>
              {b.shot && (
                <figure className="mt-[18px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={b.shot.src}
                    alt={b.shot.alt}
                    width={b.shot.width}
                    height={b.shot.height}
                    loading="lazy"
                    className="block h-auto w-full border border-rule"
                  />
                  <figcaption className="cap mt-2">{b.shot.caption}</figcaption>
                </figure>
              )}
            </div>
          ))}
        </div>
        <blockquote className="d-quote mt-2 text-[24px] leading-[31px] lg:mt-[60px] lg:max-w-[960px] lg:text-[32px] lg:leading-[42px]">
          Creating a security control isn&apos;t the same as enforcing it. A control can exist and look right in the code
          and the portal while applying to nothing. I verify from the outside.
        </blockquote>
      </section>

      {/* Featured project */}
      <section aria-labelledby="featured-title" className="wrap pt-[72px] lg:pt-[120px]">
        <Eyebrow>Featured project · Centene internship, summer 2026</Eyebrow>
        <h2 id="featured-title" className="d mt-2.5 max-w-[900px] text-[32px] leading-9 lg:text-[52px] lg:leading-[56px]">
          {storm.title}
        </h2>
        <p className="mt-3 max-w-[760px] text-[16px] leading-6 text-ink-2">
          I designed and built it on my own. {irLab.teamNote}
        </p>
        <div className="mt-5 lg:mt-8 lg:grid lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start lg:gap-[72px]">
          <p className="text-[19px] leading-[29px] lg:text-[22px] lg:leading-[34px]">
            Security teams rehearse incident response in test environments. I automated building one on Azure with
            Terraform and GitLab CI/CD. I start containment through the same pipeline: each action is one setting in
            code, and after I approve the apply job, Terraform switches the inbound network rule from Allow to Deny, or
            disables the Microsoft Entra ID test account treated as compromised.
          </p>
          <dl className="mt-6 grid grid-cols-2 gap-x-5 border-t border-rule lg:mt-0 lg:block">
            <div className="border-b border-rule py-4">
              <dt className="d text-[34px] leading-10 text-green lg:text-[44px] lg:leading-[46px]">
                <Tilde />
                10 min
              </dt>
              <dd className="mt-1 text-[15px] leading-[22px] text-ink-2">
                <b className="font-bold text-ink">Demonstrated.</b> Setting up the lab through the pipeline.
              </dd>
            </div>
            <div className="border-b border-rule py-4">
              <dt className="d text-[34px] leading-10 text-muted lg:text-[44px] lg:leading-[46px]">
                <Tilde />3 hrs
              </dt>
              <dd className="mt-1 text-[15px] leading-[22px] text-ink-2">
                <b className="font-bold text-ink">Estimated.</b> Setting it up by hand, before I automated it.
              </dd>
            </div>
          </dl>
        </div>
        <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-2">
          <ButtonLink href={storm.href} variant="dark" className="w-full sm:w-auto">
            Read the walkthrough
            <Arrow className="ml-2" />
          </ButtonLink>
          <ArrowLink href={`${storm.href}#evidence`} className="text-[16px]">
            See the evidence
          </ArrowLink>
          <p className="w-full text-[15px] leading-[22px] text-muted sm:w-auto">{storm.stack}</p>
        </div>
      </section>

      {/* Experience preview */}
      <section
        aria-labelledby="exp-title"
        className="wrap pt-[72px] lg:grid lg:grid-cols-[minmax(0,1fr)_272px] lg:items-start lg:gap-[72px] lg:pt-[120px]"
      >
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-x-4">
            <H2 id="exp-title">Experience</H2>
            <ArrowLink href="/experience" className="text-[16px]">
              Full experience
            </ArrowLink>
          </div>
          <ul className="mt-4 border-t-2 border-ink">
            {experience.map((e) => (
              <li
                key={e.org}
                className="border-b border-rule py-3.5 text-[16px] leading-[23px] lg:flex lg:justify-between lg:gap-6 lg:py-[17px] lg:leading-6"
              >
                <p>
                  <b className="font-bold">{e.org}</b>
                  <span className="hidden text-ink-2 lg:inline"> · </span>
                  <span className="block text-[15px] leading-[22px] text-ink-2 lg:inline lg:text-[16px] lg:leading-6">
                    {e.role}
                  </span>
                </p>
                <p className="mt-0.5 whitespace-nowrap text-[14px] leading-5 text-muted lg:mt-0 lg:text-[16px] lg:leading-6">
                  {e.dates}
                </p>
              </li>
            ))}
          </ul>
        </div>
        <figure className="mt-5 flex items-end gap-3.5 lg:mt-0 lg:block">
          <div className="relative h-[200px] w-[150px] flex-none lg:h-[360px] lg:w-[272px]">
            <Image
              src="/brendan-summit.jpg"
              alt="Brendan at Centene's 2026 Intern Summit, holding a skateboard"
              fill
              sizes="(min-width: 1024px) 272px, 150px"
              className="object-cover object-top"
            />
          </div>
          <figcaption className="cap lg:mt-2">
            At Centene&apos;s 2026 Intern Summit, holding a skateboard my intern team designed and built.
          </figcaption>
        </figure>
      </section>

      {/* More projects */}
      <section aria-labelledby="more-title" className="wrap pt-[72px] lg:pt-[120px]">
        <H2 id="more-title">More projects</H2>
        <ul className="mt-4 border-t-2 border-ink">
          {moreProjects.map((p) => (
            <li key={p.slug} className="border-b border-rule py-5 lg:grid lg:grid-cols-[288px_minmax(0,1fr)] lg:gap-11 lg:py-7">
              <div>
                <Eyebrow className="!text-[14px]">{p.context}</Eyebrow>
                <h3 className="d mt-1.5 text-[22px] leading-[27px] lg:text-[25px] lg:leading-[30px]">{p.title}</h3>
              </div>
              <div className="mt-2.5 max-w-[760px] lg:mt-0">
                <p className="text-[15px] leading-[23px] text-ink-2 lg:text-[16px] lg:leading-[25px]">{p.summary}</p>
                {p.credit && <p className="mt-2 text-[15px] leading-[22px] text-muted">{p.credit}</p>}
                <p className="mt-2.5 text-[14px] leading-5 text-muted">{p.stack}</p>
                <ArrowLink href={p.href} external={p.external} className="text-[16px]">
                  {p.external ? "View on GitHub" : "Read more"}
                </ArrowLink>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* How I approach security */}
      <section aria-labelledby="approach-title" className="wrap pt-12 lg:pt-[120px]">
        <H2 id="approach-title">How I approach security</H2>
        <p className="mt-3 max-w-[700px] text-[15px] leading-[23px] text-ink-2 lg:text-[16px] lg:leading-[25px]">
          Checking from the outside is the first. Three more from the same work:
        </p>
        <div className="mt-6 lg:grid lg:grid-cols-3 lg:gap-10">
          {principles.map((p) => (
            <div key={p.title} className="border-t-2 border-ink pb-6 pt-4 lg:pb-0 lg:pt-[18px]">
              <h3 className="d text-[21px] leading-[26px] lg:text-[23px] lg:leading-7">{p.title}</h3>
              <p className="mt-2.5 text-[15px] leading-[23px] text-ink-2 lg:text-[16px] lg:leading-[25px]">{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section aria-labelledby="contact-title" className="mt-14 bg-field text-on-field lg:mt-[120px]">
        <div className="wrap pb-10 pt-14 lg:pb-[72px] lg:pt-[88px]">
          <h2 id="contact-title" className="d text-[40px] leading-[44px] lg:text-[60px] lg:leading-[64px]">
            Let&apos;s connect.
          </h2>
          <p className="mt-4 max-w-[620px] text-[17px] leading-[27px] text-on-field-2 lg:text-[20px] lg:leading-[31px]">
            I&apos;m graduating in May 2027 and looking for full-time roles in cloud security engineering and incident
            response.
          </p>
          <div className="mt-7 grid gap-2.5 sm:flex sm:flex-wrap sm:gap-3">
            <ButtonLink href={`mailto:${site.email}`} variant="light">
              Email me
            </ButtonLink>
            <ButtonLink href={site.linkedin} variant="light-outline" external>
              LinkedIn
            </ButtonLink>
            <ButtonLink href={site.resume} variant="light-outline" download>
              Download résumé
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
