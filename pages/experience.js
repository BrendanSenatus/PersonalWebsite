import Image from "next/image";
import Seo from "../components/Seo";
import { ArrowLink, Bullets, ButtonLink } from "../components/ui";
import { site } from "../data/site";

const roles = [
  {
    org: "Centene",
    role: "Cloud & AI Security Incident Response Analyst Intern",
    dates: "May 2026 – August 2026",
    bullets: [
      "Independently built an Azure incident-response test environment using Terraform and GitLab CI/CD, demonstrating setup in approximately 10 minutes against an estimated 3-hour manual build.",
      "Implemented manually approved network and identity containment through GitLab CI/CD, validating external reachability changes with Nmap and account disablement through Microsoft Entra ID.",
      "Diagnosed repeated CI/CD pipeline failures across configuration and cloud provider behavior, tracing causes including a region restriction, and carried each one through root cause analysis to a documented fix.",
      "Revised 3 incident response runbooks, keeping the technical documentation analysts follow during an investigation current and repeatable across the team.",
      "Applied RBAC and managed secrets through CI/CD variables, and limited the pipeline identity's role-assignment rights with a condition that blocks privileged administrator roles.",
    ],
    more: [
      "Presented the environment to SOC analysts, explaining the automated deployment process and engineering decisions behind it.",
      "Shadowed cloud security incident response analysts on live AWS and Azure tickets, seeing real detection and response workflows.",
      "Shadowed cloud security engineers on infrastructure changes and got exposure to AI security work.",
    ],
    link: { href: "/projects/storm", label: "Read the walkthrough" },
    photo: {
      src: "/brendan-summit.jpg",
      alt: "Brendan at Centene's 2026 Intern Summit, wearing his intern badge and holding a skateboard",
      caption: "At Centene's 2026 Intern Summit, holding a skateboard my intern team designed and built.",
      portrait: true,
    },
  },
  {
    org: "Handshake AI Fellowship",
    role: "AI Trainer & Reviewer: AI safety, security and coding · Remote",
    dates: "June 2026 – October 2026",
    bullets: [
      "Assessed AI agents' actions for security risk, tracing unsafe behavior to its root cause in identity and access management, most often permissions on cloud resources scoped too broadly.",
      "Reviewed and debugged 70+ code samples written by frontier AI models, scoring each on a 1–7 rubric and naming the specific failure behind every rejection.",
    ],
  },
  {
    org: "Kennesaw State University",
    role: "First-Year Researcher",
    dates: "September 2023 – May 2024",
    bullets: [
      "Researched adversarial attacks on AI models, focusing on healthcare applications.",
      "Examined real case studies of cyberattacks on U.S. healthcare systems to find common weaknesses and points of attack, and to guide preventive security steps.",
    ],
  },
  {
    org: "Kennesaw Society of Black Computing Professionals",
    role: "Event Coordinator",
    dates: "June 2024 – December 2025",
    bullets: [
      "Coordinated with the executive leadership team to secure spaces that fit each event's requirements.",
      "Helped set up a partnership between Fiserv and KSBCP that expanded mentorship for underclassmen and added technical workshops and résumé reviews.",
    ],
    photo: {
      src: "/KSBCP.jpg",
      width: 1186,
      height: 614,
      alt: "Brendan with fellow KSBCP executive board members at an event",
      caption: "KSBCP e-board members and me.",
    },
  },
];

const bulletText = "text-[16px] leading-[25px] text-ink-2 lg:text-[18px] lg:leading-[29px]";

function Portrait({ photo }) {
  return (
    <figure>
      <div className="relative h-[250px] w-[180px] lg:h-[336px] lg:w-[240px]">
        <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 240px, 180px" className="object-cover object-top" />
      </div>
      <figcaption className="cap mt-2 max-w-[240px]">{photo.caption}</figcaption>
    </figure>
  );
}

function Landscape({ photo }) {
  return (
    <figure className="max-w-[560px]">
      <Image
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        sizes="(min-width: 1024px) 560px, 100vw"
        className="h-auto w-full"
      />
      <figcaption className="cap mt-2">{photo.caption}</figcaption>
    </figure>
  );
}

export default function Experience() {
  return (
    <>
      <Seo
        title="Experience"
        description="Brendan Senatus's experience: Cloud & AI Security Incident Response Analyst Intern at Centene, AI trainer and reviewer for AI safety, security and coding in the Handshake AI Fellowship, adversarial AI research at Kennesaw State, and KSBCP Event Coordinator."
        path="/experience"
      />

      <section aria-labelledby="page-title" className="bg-field text-on-field">
        <div className="wrap pb-9 pt-7 lg:pb-16 lg:pt-14">
          <h1 id="page-title" className="d text-[42px] leading-[46px] tracking-[-0.02em] lg:text-[64px] lg:leading-[66px]">
            Experience
          </h1>
          <p className="mt-3.5 max-w-[640px] text-[17px] leading-[26px] text-on-field-2 lg:text-[20px] lg:leading-[30px]">
            {site.availability}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1">
            <ButtonLink href={site.resume} variant="light" download>
              Download résumé
            </ButtonLink>
            <ArrowLink href={site.linkedin} external className="text-[16px]">
              LinkedIn
            </ArrowLink>
          </div>
        </div>
      </section>

      <div className="wrap pb-24 pt-2 lg:pb-32 lg:pt-14">
        {roles.map((r, i) => (
          <section
            key={r.org}
            aria-labelledby={`role-${i}`}
            className={`${i === 0 ? "border-t-2 border-ink" : "border-t border-rule"} pb-8 pt-6 lg:grid lg:gap-14 lg:pb-12 lg:pt-10 ${
              r.photo?.portrait ? "lg:grid-cols-[300px_minmax(0,1fr)_240px]" : "lg:grid-cols-[300px_minmax(0,1fr)]"
            }`}
          >
            <div>
              <h2 id={`role-${i}`} className="d text-[26px] leading-[30px] lg:text-[30px] lg:leading-[35px]">
                {r.org}
              </h2>
              <p className="mt-2 text-[16px] font-semibold leading-6">{r.role}</p>
              <p className="mt-1 text-[15px] font-semibold leading-[22px] text-brass-text">{r.dates}</p>
            </div>
            <div className="mt-4 max-w-[760px] lg:mt-0">
              <Bullets items={r.bullets} className={bulletText} />
              {r.more && (
                <details className="group mt-1">
                  <summary className="al list-none text-[16px]">
                    <span className="group-open:hidden">Show {r.more.length} more</span>
                    <span className="hidden group-open:inline">Show fewer</span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 16 16"
                      className="ml-1.5 h-4 w-4 fill-none stroke-current stroke-[1.75] [stroke-linecap:round] [stroke-linejoin:round] group-open:rotate-180"
                    >
                      <path d="M4 6l4 4 4-4" />
                    </svg>
                  </summary>
                  <Bullets items={r.more} className={`mt-1 ${bulletText}`} />
                </details>
              )}
              {r.link && (
                <div className="mt-1">
                  <ArrowLink href={r.link.href} className="text-[16px]">
                    {r.link.label}
                  </ArrowLink>
                </div>
              )}
              {r.photo && !r.photo.portrait && (
                <div className="mt-6 lg:mt-7">
                  <Landscape photo={r.photo} />
                </div>
              )}
            </div>
            {r.photo?.portrait && (
              <div className="mt-6 lg:mt-0">
                <Portrait photo={r.photo} />
              </div>
            )}
          </section>
        ))}
        <div className="border-t border-rule pt-7">
          <ButtonLink href={site.resume} variant="dark" download>
            Download résumé
          </ButtonLink>
        </div>
      </div>
    </>
  );
}
