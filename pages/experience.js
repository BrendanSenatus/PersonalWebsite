import Image from "next/image";
import Seo from "../components/Seo";
import { ArrowLink, ButtonLink, Label } from "../components/ui";
import { site } from "../data/site";

const roles = [
  {
    org: "Centene",
    role: "Cloud & AI Security Incident Response Analyst Intern",
    dates: "May 2026 – August 2026",
    bullets: [
      "Built STORM, an incident-response test environment on Azure using Terraform and GitLab CI/CD, cutting setup time from about three hours to about ten minutes. Containment actions (network isolation and account disablement) run through the pipeline behind manual approval.",
      "Built an automated containment action that disables a compromised identity in Microsoft Entra ID and switches a network security group rule to Deny, then verified each side: an external nmap scan against a deliberately exposed host for the network, and the account's status in Entra for the identity.",
      "Diagnosed repeated CI/CD pipeline failures across configuration and cloud provider behavior, tracing causes including a region restriction, and carried each one through root cause analysis to a documented fix.",
      "Revised 3 incident response runbooks, keeping the technical documentation analysts follow during an investigation current and repeatable across the team.",
      "Presented STORM to SOC analysts, walking them through the automated setup and the engineering decisions behind it.",
      "Shadowed cloud security incident response analysts on live AWS and Azure tickets, seeing real detection and response workflows.",
      "Shadowed cloud security engineers on infrastructure changes and got exposure to AI security work.",
      "Applied RBAC and managed secrets through CI/CD variables, and limited the pipeline identity's role-assignment rights with a condition that blocks privileged administrator roles.",
    ],
    link: { href: "/projects/storm", label: "Read the STORM walkthrough" },
    photo: {
      src: "/brendan-summit.jpg",
      width: 1001,
      height: 2103,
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

export default function Experience() {
  return (
    <>
      <Seo
        title="Experience"
        description="Brendan Senatus's experience: Cloud & AI Security Incident Response Analyst Intern at Centene, AI trainer and reviewer for AI safety and security in the Handshake AI Fellowship, adversarial AI research at Kennesaw State, and KSBCP Event Coordinator."
        path="/experience"
      />
      <div className="wrap">
        <header className="pb-12 pt-16">
          <h1 className="font-serif text-[clamp(44px,6vw,64px)] font-medium leading-[1.05]">Experience</h1>
          <p className="mt-4 max-w-[640px] text-[19px] text-ink-2">{site.availability}</p>
        </header>

        {roles.map((r, i) => (
          <section
            key={r.org}
            aria-labelledby={`role-${i}`}
            className={`border-t border-ink py-10 ${i === roles.length - 1 ? "border-b border-b-rule" : ""}`}
          >
            <div className="flex flex-wrap gap-x-12 gap-y-8">
              <div className="min-w-0 flex-[1_1_520px]">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h2 id={`role-${i}`} className="font-serif text-[30px] font-medium leading-tight">
                    {r.org}
                  </h2>
                  <Label as="span">{r.dates}</Label>
                </div>
                <p className="mt-1 font-medium">{r.role}</p>
                <ul className="mt-5 list-disc space-y-2.5 pl-6 text-ink-2 marker:text-muted">
                  {r.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                {r.link && (
                  <div className="mt-3">
                    <ArrowLink href={r.link.href}>{r.link.label}</ArrowLink>
                  </div>
                )}
              </div>
              {r.photo && (
                <figure className={r.photo.portrait ? "w-full max-w-[260px] flex-[0_1_260px]" : "w-full max-w-[420px] flex-[0_1_420px]"}>
                  <div className="border border-ink">
                    <Image
                      src={r.photo.src}
                      alt={r.photo.alt}
                      width={r.photo.width}
                      height={r.photo.height}
                      sizes={r.photo.portrait ? "260px" : "420px"}
                      className="h-auto w-full"
                    />
                  </div>
                  <figcaption className="mt-2 text-[15px] text-muted">{r.photo.caption}</figcaption>
                </figure>
              )}
            </div>
          </section>
        ))}

        <div className="mt-10">
          <ButtonLink href={site.resume} download>
            Download résumé
          </ButtonLink>
        </div>
      </div>
    </>
  );
}
